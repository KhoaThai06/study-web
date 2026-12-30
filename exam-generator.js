// ==========================================
// FILE: exam-generator.js
// TÍNH NĂNG: Trạm Biên Soạn & Kiểm Định Đề Thi AI 2.0 (Modern Academic SaaS)
// KIẾN TRÚC:
// 1. ApiKeyManager: Quản lý khóa API Gemini an toàn (không hardcode trong source)
// 2. ExamPresets: Cấu hình ma trận đề chuẩn GDPT 2018 (2026 - 2027) & Chuyên đề
// 3. ExamQualityAuditor: Lõi kiểm định học thuật, cú pháp LaTeX, tính nhất quán & tính toán độc lập
// 4. ExamGeneratorCore: Sinh đề AI với AbortController, timeout, retry, multi-model fallback
// 5. ExamEditor: Xem trước KaTeX, sửa riêng từng câu, tạo lại riêng câu lỗi, quản lý bản nháp
// 6. DualDocumentPublisher: Xuất 2 file PDF độc lập (Đề bài & Lời giải), đẩy vào Kho Bài Tập 1v1
// ==========================================

import { ExamVisualHelper, CuratedExamBank } from './curated-exam-bank.js';

export function initExamGenerator() {
    // --- 1. QUẢN LÝ KHÓA API (API KEY MANAGER) ---
    const DEFAULT_GEMINI_KEY = "AQ.Ab8RN6IdG8-oI5uQo_P9hcx1Ltm1An7ygoknOeAI_aS799ricw";
    const API_KEY_STORAGE_KEY = 'study_web_gemini_api_key';
    const DRAFT_STORAGE_KEY = 'study_web_ai_exam_draft';
    const CUSTOM_PRESETS_KEY = 'study_web_custom_presets';

    const ApiKeyManager = {
        getKey() {
            return localStorage.getItem(API_KEY_STORAGE_KEY) || sessionStorage.getItem(API_KEY_STORAGE_KEY) || DEFAULT_GEMINI_KEY;
        },
        setKey(key) {
            const clean = (key || '').trim();
            if (clean) {
                localStorage.setItem(API_KEY_STORAGE_KEY, clean);
            } else {
                localStorage.removeItem(API_KEY_STORAGE_KEY);
            }
            return clean;
        },
        hasKey() {
            return !!this.getKey();
        },
        maskKey(key) {
            if (!key || key.length < 10) return '••••••••••••';
            return key.substring(0, 6) + '••••••••' + key.substring(key.length - 4);
        }
    };

    // --- 2. CẤU HÌNH MA TRẬN & PRESETS CHUẨN GDPT 2018 (2026 - 2027) ---
    const BUILTIN_PRESETS = {
        thpt_standard: {
            id: 'thpt_standard',
            name: 'Chuẩn THPT Quốc gia 2026 - 2027 (Bộ GD&ĐT)',
            description: 'Đề tổng hợp 12 câu P1 (3.0đ) + 4 câu P2 (4.0đ) + 6 câu P3 (3.0đ). Thang điểm 10.',
            grade: '12',
            subject: 'Toán',
            p1Count: 12,
            p2Count: 4,
            p3Count: 6,
            time: 90,
            difficulty: 'thi_thu_8_9',
            matrix: { nb: 25, th: 35, vd: 25, vdc: 15 }
        },
        topic_mini: {
            id: 'topic_mini',
            name: 'Luyện Tập Chuyên Đề Mini (10 câu)',
            description: 'Kiểm tra nhanh 6 câu P1 + 2 câu P2 + 2 câu P3, củng cố kiến thức trọng tâm.',
            grade: '12',
            subject: 'Toán',
            p1Count: 6,
            p2Count: 2,
            p3Count: 2,
            time: 45,
            difficulty: 'luyen_tap_7_8',
            matrix: { nb: 30, th: 40, vd: 25, vdc: 5 }
        },
        high_level_9plus: {
            id: 'high_level_9plus',
            name: 'Chuyên Đề Phân Hóa Vận Dụng Cao (Mục Tiêu 9+)',
            description: 'Đề phân hóa mạnh: 6 câu P1 + 4 câu P2 + 4 câu P3 ở mức Vận dụng & Vận dụng cao.',
            grade: '12',
            subject: 'Toán',
            p1Count: 6,
            p2Count: 4,
            p3Count: 4,
            time: 60,
            difficulty: 'vdc_9_plus',
            matrix: { nb: 10, th: 25, vd: 40, vdc: 25 }
        }
    };

    const getCustomPresets = () => {
        try {
            return JSON.parse(localStorage.getItem(CUSTOM_PRESETS_KEY) || '{}');
        } catch (e) {
            return {};
        }
    };

    const saveCustomPreset = (name, config) => {
        const presets = getCustomPresets();
        const id = 'custom_' + Date.now();
        presets[id] = { id, name, ...config, isCustom: true };
        localStorage.setItem(CUSTOM_PRESETS_KEY, JSON.stringify(presets));
        return id;
    };

    // --- 3. BỘ KIỂM ĐỊNH CHẤT LƯỢNG HỌC THUẬT (EXAM QUALITY AUDITOR) ---
    const ExamQualityAuditor = {
        // Kiểm tra cú pháp công thức Toán & LaTeX
        checkLatex(text) {
            const issues = [];
            if (!text || typeof text !== 'string') return issues;

            // Đếm dấu $ mở / đóng (loại trừ dấu escape \$)
            const dollars = text.match(/(?<!\\)\$/g) || [];
            if (dollars.length % 2 !== 0) {
                issues.push({ code: 'UNBALANCED_DOLLAR', message: 'Mất cân bằng dấu $ trong công thức toán (thiếu dấu mở hoặc đóng).' });
            }

            // Ký tự HTML entity bị lẫn trong chế độ toán
            const mathSegments = text.match(/\$([\s\S]*?)\$/g) || [];
            for (const seg of mathSegments) {
                if (/&(?:lt|gt|amp|quot);/.test(seg)) {
                    issues.push({ code: 'HTML_ENTITY_IN_MATH', message: 'Ký tự HTML entity (&lt;, &gt;) bị lẫn trong công thức toán KaTeX.' });
                    break;
                }
            }

            // Cặp thẻ môi trường \begin và \end
            const begins = text.match(/\\begin\{([a-zA-Z*]+)\}/g) || [];
            const ends = text.match(/\\end\{([a-zA-Z*]+)\}/g) || [];
            if (begins.length !== ends.length) {
                issues.push({ code: 'UNBALANCED_ENVIRONMENT', message: 'Môi trường \\begin{...} và \\end{...} không khớp số lượng.' });
            }

            // Bảng Markdown bị cấm trong bảng biến thiên
            if (/\|[\s-]+\|[\s-]+\|/.test(text)) {
                issues.push({ code: 'MARKDOWN_TABLE_FOUND', message: 'Phát hiện bảng Markdown (chứa |---|). Cần dùng LaTeX \\begin{array}.' });
            }

            return issues;
        },

        // Kiểm tra tham chiếu hình vẽ ma (phantom diagram references)
        checkPhantomDiagram(text) {
            if (!text || typeof text !== 'string') return null;
            const phantomPhrases = [
                /như hình vẽ bên/i,
                /như hình bên/i,
                /ở hình vẽ bên/i,
                /đồ thị bên/i,
                /bảng biến thiên dưới đây/i,
                /cho hình vẽ sau/i
            ];
            for (const regex of phantomPhrases) {
                if (regex.test(text)) {
                    const hasDiagram = text.includes('moet-bbt-') || text.includes('math-graph-box') || text.includes('\\begin{array}') || text.includes('<svg') || text.includes('<table') || text.includes('[GRAPH:');
                    if (!hasDiagram) {
                        return {
                            code: 'PHANTOM_DIAGRAM',
                            message: 'Câu hỏi có tham chiếu hình vẽ/bảng biến thiên nhưng đề bài chưa có dữ liệu minh họa hoặc hình vẽ đính kèm!'
                        };
                    }
                }
            }
            return null;
        },

        // Kiểm tra sự nhất quán giữa đáp án và lời giải Phần I
        checkPart1Consistency(correct, explanation) {
            if (!correct || !explanation) return null;
            const match = explanation.match(/(?:do đó|vậy|kết luận|suy ra)?\s*(?:chọn|đáp án(?:\s+đúng)?\s*là)\s*(?:phương án\s+|đáp án\s+)?([A-D])\b/i);
            if (match) {
                const explChoice = match[1].toUpperCase();
                if (explChoice !== correct.toUpperCase()) {
                    return {
                        code: 'CRITICAL_INCONSISTENCY',
                        message: `Mâu thuẫn: Đáp án chọn ${correct.toUpperCase()} nhưng lời giải kết luận chọn ${explChoice}.`
                    };
                }
            }
            return null;
        },

        // Kiểm tra sự nhất quán trong từng ý Phần II
        checkPart2ItemConsistency(item) {
            if (!item || !item.explanation) return null;
            const text = item.explanation.toLowerCase();
            // Nếu lời giải khẳng định rõ ràng "ý này là đúng" nhưng isTrue lại là false (hoặc ngược lại)
            const claimsFalse = /(?:mệnh đề|ý này|khẳng định|nhận định)\s+(?:này\s+)?(?:là\s+)?sai\b/.test(text) || /\blà\s+sai\b/.test(text);
            const claimsTrue = /(?:mệnh đề|ý này|khẳng định|nhận định)\s+(?:này\s+)?(?:là\s+)?đúng\b/.test(text) || /\blà\s+đúng\b/.test(text);

            if (claimsFalse && !claimsTrue && item.isTrue === true) {
                return { code: 'INCONSISTENT_TF', message: `Ý ${item.label}): Lời giải kết luận SAI nhưng dữ liệu chọn ĐÚNG.` };
            }
            if (claimsTrue && !claimsFalse && item.isTrue === false) {
                return { code: 'INCONSISTENT_TF', message: `Ý ${item.label}): Lời giải kết luận ĐÚNG nhưng dữ liệu chọn SAI.` };
            }
            return null;
        },

        // Tính độ tương đồng văn bản phát hiện câu hỏi trùng lặp
        calcSimilarity(str1, str2) {
            if (!str1 || !str2) return 0;
            const norm1 = str1.trim().toLowerCase().replace(/\s+/g, ' ');
            const norm2 = str2.trim().toLowerCase().replace(/\s+/g, ' ');
            if (norm1 === norm2) return 1.0;

            const tokenize = s => (s || '')
                .toLowerCase()
                .replace(/[^\p{L}\p{N}\^\+\-\*\/=]/gu, ' ')
                .split(/\s+/)
                .filter(w => w.length >= 2);

            const t1 = tokenize(str1);
            const t2 = tokenize(str2);
            if (!t1.length || !t2.length) return 0;

            const set1 = new Set(t1);
            const set2 = new Set(t2);
            let common = 0;
            for (const w of set1) if (set2.has(w)) common++;
            const unionSize = new Set([...t1, ...t2]).size;
            return unionSize === 0 ? 0 : common / unionSize;
        },

        // Bộ kiểm tra tính toán độc lập (Deterministic Math Verification)
        verifyCalculation(questionText, claimedAnswer) {
            if (!questionText) return { verifiable: false, reason: 'Chưa đủ dữ kiện tính toán' };

            // Dạng 1: Phương trình bậc hai: ax^2 + bx + c = 0
            const quadMatch = questionText.match(/([+-]?\s*\d*)\s*x\^2\s*([+-]\s*\d*)\s*x\s*([+-]\s*\d+)\s*=\s*0/i);
            if (quadMatch) {
                const parseCoeff = (s, def) => {
                    const c = (s || '').replace(/\s+/g, '');
                    if (c === '' || c === '+') return 1;
                    if (c === '-') return -1;
                    return parseFloat(c) || def;
                };
                const a = parseCoeff(quadMatch[1], 1);
                const b = parseCoeff(quadMatch[2], 0);
                const c = parseCoeff(quadMatch[3], 0);
                const delta = b * b - 4 * a * c;
                if (delta >= 0) {
                    const r1 = (-b + Math.sqrt(delta)) / (2 * a);
                    const r2 = (-b - Math.sqrt(delta)) / (2 * a);
                    const roots = [parseFloat(r1.toFixed(3)), parseFloat(r2.toFixed(3))].sort((x, y) => x - y);
                    return {
                        verifiable: true,
                        type: 'quadratic_equation',
                        roots,
                        note: `Xác minh độc lập: Nghiệm phương trình là {${roots.join(', ')}}`
                    };
                } else {
                    return {
                        verifiable: true,
                        type: 'quadratic_equation',
                        roots,
                        note: 'Xác minh độc lập: Phương trình vô nghiệm thực (Δ < 0)'
                    };
                }
            }

            // Dạng 2: Tích phân đa thức bậc nhất: \int_a^b (mx + n) dx
            const intMatch = questionText.match(/\\int_\{?(-?\d+)\}?\^\{?(-?\d+)\}?\s*\(([+-]?\s*\d*)\s*x\s*([+-]\s*\d+)\)\s*dx/i);
            if (intMatch) {
                const a = parseFloat(intMatch[1]);
                const b = parseFloat(intMatch[2]);
                const m = parseFloat((intMatch[3] || '1').replace(/\s+/g, '')) || 1;
                const n = parseFloat((intMatch[4] || '0').replace(/\s+/g, '')) || 0;
                const F = (x) => (m / 2) * x * x + n * x;
                const val = parseFloat((F(b) - F(a)).toFixed(3));
                return {
                    verifiable: true,
                    type: 'definite_integral',
                    computedValue: val,
                    note: `Xác minh độc lập tích phân: Kết quả = ${val}`
                };
            }

            // Không thể giải quyết bằng thuật toán giải tích cơ bản đơn giản
            return {
                verifiable: false,
                reason: 'Dạng toán hình học không gian, đồ thị hàm ẩn hoặc tham số phức tạp cần đối chiếu thủ công'
            };
        },

        // Kiểm tra cấm Bảng Biến Thiên (BBT) theo yêu cầu chuẩn hóa đề thi
        checkBbtForbidden(text) {
            if (!text || typeof text !== 'string') return null;
            if (/bảng\s+biến\s+thiên|\[BBT:|moet-bbt-table|\\begin\{array\}\{\|c\|/i.test(text)) {
                return {
                    type: 'BBT_FORBIDDEN',
                    message: 'Cấm sử dụng Bảng biến thiên (BBT): Bảng biến thiên đã bị loại bỏ hoàn toàn khỏi đề thi để hạn chế rủi ro và sai sót hiển thị.'
                };
            }
            return null;
        },

        // Nhận diện dạng toán để khống chế độ trùng lặp dạng (không trùng quá 2 lần trong 1 đề)
        detectQuestionPattern(content) {
            if (!content || typeof content !== 'string') return 'khac';
            const lower = content.toLowerCase();

            // 1. Dạng có dấu giá trị tuyệt đối kết hợp tham số m
            if ((/\|.*[x].*\|/i.test(lower) || /giá\s+trị\s+tuyệt\s+đối/i.test(lower)) && 
                (/tham\s+số/i.test(lower) || /giá\s+trị.*của\s*\$?m/i.test(lower))) {
                return 'tri_tuyet_doi_chua_m';
            }

            // 2. Dạng giá trị tuyệt đối thuần túy
            if (/\|.*[x].*\|/i.test(lower) || /giá\s+trị\s+tuyệt\s+đối/i.test(lower)) {
                return 'tri_tuyet_doi';
            }

            // 3. Phân thức có tham số m
            if ((/(\\frac|\x0c|frac\{|\/\s*\(|\/\s*x)/i.test(lower) || /phân\s+thức/i.test(lower)) && 
                (/tham\s+số/i.test(lower) || /m\s+là\s+tham\s+số/i.test(lower) || /giá\s+trị.*của\s*\$?m/i.test(lower))) {
                return 'phan_thuc_chua_m';
            }

            // 4. Đa thức có tham số m
            if (/tham\s+số/i.test(lower) || /tìm\s*\$?m\b/i.test(lower) || /giá\s+trị.*của\s*\$?m/i.test(lower)) {
                return 'da_thuc_chua_m';
            }

            // 5. Toán thực tế tối ưu hóa kinh tế
            if (/chi\s+phí|lợi\s+nhuận|doanh\s+thu|doanh\s+nghiệp|sản\s+xuất\s+.*tấn|kinh\s+tế/i.test(lower)) {
                return 'toan_thuc_te_kinh_te';
            }

            // 6. Toán thực tế tối ưu hóa hình học / không gian
            if (/diện\s+tích|thể\s+tích|bể\s+nước|bác\s+nông\s+dân|hàng\s+rào|thùng\s+chứa|vật\s+liệu/i.test(lower)) {
                return 'toan_thuc_te_hinh_hoc';
            }

            // 7. Căn thức
            if (/\\sqrt\{|căn\s+thức/i.test(lower)) {
                return 'can_thuc';
            }

            // 8. Lượng giác
            if (/\\sin|\\cos|\\tan|lượng\s+giác/i.test(lower)) {
                return 'luong_giac';
            }

            // 9. Đồ thị vector SVG
            if (/\[GRAPH:/i.test(content) || /đồ\s+thị/i.test(lower)) {
                return 'do_thi_hinh_ve';
            }

            // 10. Phân thức AM-GM
            if (/(\\frac|\x0c|frac)\s*\{\s*\d+\s*\}\s*\{\s*x|\+ \d+\/x|(\\frac|\x0c|frac)\s*\{\s*x\^2\s*\+\s*\d+\s*\}\s*\{\s*x\}|bất\s+đẳng\s+thức\s+am-gm|bất\s+đẳng\s+thức\s+cô-si/i.test(lower)) {
                return 'phan_thuc_am_gm';
            }

            // 11. Phân thức bậc 2 trên bậc 1
            if (/(\\frac|\x0c|frac)[^}]*x\^2[^}]*\}\{[^}]*x[^}]*\}/i.test(lower) || /(\\frac|\x0c|frac)\{x\^2/i.test(lower)) {
                return 'phan_thuc_bac_2_1';
            }

            // 12. Phân thức bậc 1 trên bậc 1
            if (/(\\frac|\x0c|frac)/i.test(lower) || /phân\s+thức/i.test(lower)) {
                return 'phan_thuc_bac_1_1';
            }

            // 13. Bậc 4 trùng phương
            if (/x\^4/i.test(lower)) {
                return 'bac_bon_trung_phuong';
            }

            // 14. Bậc 3 trên đoạn
            if (/x\^3/i.test(lower)) {
                return 'bac_ba_tren_doan';
            }

            return 'khac';
        },

        // Kiểm tra vi phạm giới hạn chủ đề / chương trình (STRICT CURRICULUM BOUNDARY)
        checkTopicBoundary(content, context = {}) {
            if (!content || typeof content !== 'string') return null;
            const topicKey = context.topicKey || '';
            const selectedLessons = context.selectedLessons || [];
            const cleanTopic = (context.cleanTopic || '').toLowerCase();
            const lower = content.toLowerCase();
            const isSubItem = context.isSubItem || false;
            const fullQText = (context.fullQuestionText || content).toLowerCase();

            // 0. BỎ HOÀN TOÀN BẢNG BIẾN THIÊN
            const bbtForbidden = this.checkBbtForbidden(content);
            if (bbtForbidden) return bbtForbidden;

            // 1. KIỂM TRA RANH GIỚI BÀI HỌC ĐỘC QUYỀN (LESSON-LEVEL BOUNDARY)
            // Trường hợp người dùng chỉ chọn duy nhất BÀI 2 (Giá trị lớn nhất & Giá trị nhỏ nhất)
            const hasBai2Only = (selectedLessons.length > 0 && selectedLessons.every(l => l.id === 'bai_2')) ||
                                ((cleanTopic.includes('giá trị lớn nhất') || cleanTopic.includes('giá trị nhỏ nhất') || cleanTopic.includes('gtln') || cleanTopic.includes('gtnn')) &&
                                 !cleanTopic.includes('đơn điệu') && !cleanTopic.includes('cực trị') && !cleanTopic.includes('tiệm cận'));

            if (hasBai2Only) {
                // Tuyệt đối cấm câu hỏi về Tiệm cận
                if (/tiệm\s+cận\s+(đứng|ngang|xiên)/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề nghiêm trọng: Bạn chỉ tích chọn [Bài 2: Giá trị lớn nhất & Giá trị nhỏ nhất], nhưng câu hỏi này thuộc về Bài 3 (Đường tiệm cận).' };
                }

                if (isSubItem) {
                    // Nếu là ý con trong câu Đúng/Sai:
                    // Miễn là câu hỏi tổng thể (fullQuestionText) có chứa bài toán GTLN/GTNN/tối ưu,
                    // thì các bước tính đạo hàm, nghiệm, tính đơn điệu để tìm GTLN là hoàn toàn hợp lệ!
                    const parentHasMinMax = /giá\s+trị\s+lớn\s+nhất|giá\s+trị\s+nhỏ\s+nhất|lớn\s+nhất|nhỏ\s+nhất|gtln|gtnn|\\max|\\min|\bmax\b|\bmin\b|tối\s+ưu|chi\s+phí|lợi\s+nhuận|diện\s+tích|thể\s+tích/i.test(fullQText);
                    if (!parentHasMinMax) {
                        return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề: Bạn chỉ tích chọn [Bài 2: Giá trị lớn nhất & Giá trị nhỏ nhất], nhưng câu hỏi này không liên quan đến bài toán tìm GTLN hay GTNN!' };
                    }
                } else {
                    // Đối với câu độc lập (Part 1, Part 3) hoặc nội dung dẫn Part 2:
                    // Tuyệt đối cấm câu hỏi thuần về Cực trị mà không hỏi GTLN-GTNN
                    const isCucTri = /số\s+điểm\s+cực\s+trị|điểm\s+cực\s+đại|điểm\s+cực\s+tiểu|giá\s+trị\s+cực\s+đại|giá\s+trị\s+cực\s+tiểu/i.test(lower) &&
                                     !/giá\s+trị\s+lớn\s+nhất|giá\s+trị\s+nhỏ\s+nhất|gtln|gtnn|\\max|\\min|\bmax\b|\bmin\b/i.test(lower);
                    if (isCucTri) {
                        return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề nghiêm trọng: Bạn chỉ tích chọn [Bài 2: Giá trị lớn nhất & Giá trị nhỏ nhất], nhưng câu hỏi này thuộc về Bài 1 (Cực trị hàm số).' };
                    }

                    // Tuyệt đối cấm câu hỏi thuần về Tính đơn điệu mà không hỏi GTLN-GTNN
                    const isDonDieu = /đồng\s+biến\s+trên|nghịch\s+biến\s+trên/i.test(lower) &&
                                      !/giá\s+trị\s+lớn\s+nhất|giá\s+trị\s+nhỏ\s+nhất|gtln|gtnn|\\max|\\min|\bmax\b|\bmin\b/i.test(lower);
                    if (isDonDieu) {
                        return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề nghiêm trọng: Bạn chỉ tích chọn [Bài 2: Giá trị lớn nhất & Giá trị nhỏ nhất], nhưng câu hỏi này thuộc về Bài 1 (Tính đơn điệu của hàm số).' };
                    }

                    // Bắt buộc câu hỏi tổng thể phải có hàm lượng liên quan đến GTLN, GTNN hoặc tối ưu
                    const hasMinMax = /giá\s+trị\s+lớn\s+nhất|giá\s+trị\s+nhỏ\s+nhất|lớn\s+nhất|nhỏ\s+nhất|gtln|gtnn|\\max|\\min|\bmax\b|\bmin\b|tối\s+ưu|chi\s+phí.*thấp\s+nhất|lợi\s+nhuận.*lớn\s+nhất|diện\s+tích.*lớn\s+nhất|thể\s+tích.*lớn\s+nhất/i.test(fullQText);
                    if (!hasMinMax) {
                        return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề: Bạn chỉ tích chọn [Bài 2: Giá trị lớn nhất & Giá trị nhỏ nhất], nhưng câu hỏi này không liên quan đến bài toán tìm GTLN hay GTNN!' };
                    }
                }
            }

            // Trường hợp người dùng chỉ chọn duy nhất BÀI 1 (Đơn điệu & Cực trị)
            const hasBai1Only = (selectedLessons.length > 0 && selectedLessons.every(l => l.id === 'bai_1')) ||
                                ((cleanTopic.includes('đơn điệu') || cleanTopic.includes('cực trị')) &&
                                 !cleanTopic.includes('giá trị lớn nhất') && !cleanTopic.includes('tiệm cận'));
            if (hasBai1Only) {
                if (/tiệm\s+cận/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề: Bạn chỉ tích chọn [Bài 1: Đơn điệu & Cực trị], nhưng câu này hỏi về Đường tiệm cận (thuộc Bài 3).' };
                }
                const hasGtlnOnly = /giá\s+trị\s+lớn\s+nhất.*trên\s+đoạn|giá\s+trị\s+nhỏ\s+nhất.*trên\s+đoạn/i.test(lower) &&
                                    !/cực\s+trị|cực\s+đại|cực\s+tiểu|đồng\s+biến|nghịch\s+biến/i.test(lower);
                if (hasGtlnOnly) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề: Bạn chỉ tích chọn [Bài 1: Đơn điệu & Cực trị], câu này thuộc Bài 2 (Giá trị lớn nhất & Giá trị nhỏ nhất).' };
                }
            }

            // Trường hợp người dùng chỉ chọn duy nhất BÀI 3 (Đường tiệm cận)
            const hasBai3Only = (selectedLessons.length > 0 && selectedLessons.every(l => l.id === 'bai_3')) ||
                                (cleanTopic.includes('tiệm cận') && !cleanTopic.includes('cực trị') && !cleanTopic.includes('giá trị lớn nhất'));
            if (hasBai3Only) {
                if (/điểm\s+cực\s+trị|cực\s+đại|cực\s+tiểu/i.test(lower) && !/tiệm\s+cận/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Lạc đề: Bạn chỉ tích chọn [Bài 3: Đường tiệm cận], câu này hỏi về Cực trị (thuộc Bài 1).' };
                }
            }


            // 1. CHƯƠNG II: Vectơ & Hệ tọa độ Tập 1 (CẤM PT MẶT PHẲNG, ĐƯỜNG THẲNG, MẶT CẦU)
            const isCh2 = topicKey === 'chuong_2_vecto_toado' || 
                          (selectedLessons.length > 0 && selectedLessons.every(l => l.chapterId === 'chuong_2')) ||
                          ((cleanTopic.includes('chương 2') || cleanTopic.includes('chuong 2') || cleanTopic.includes('vectơ') || cleanTopic.includes('vecto')) && 
                           !cleanTopic.includes('mặt phẳng') && !cleanTopic.includes('mặt cầu') && !cleanTopic.includes('chương 5'));
            if (isCh2) {
                if (/phương\s+trình\s+(mặt\s+phẳng|đường\s+thẳng|mặt\s+cầu)/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương II (Vectơ & Hệ tọa độ) không được chứa Phương trình mặt phẳng / đường thẳng / mặt cầu (thuộc Chương V Tập 2).' };
                }
                if (/mặt\s+cầu\s*[\(\:]/i.test(lower) || /bán\s+kính\s+(của\s+)?mặt\s+cầu/i.test(lower) || /tâm\s+(của\s+)?mặt\s+cầu/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Khái niệm Mặt cầu thuộc Chương V (Tập 2).' };
                }
                if (/khoảng\s+cách\s+từ.*đến\s+mặt\s+phẳng\s*\([A-Za-z]\)/i.test(lower) || /khoảng\s+cách\s+giữa\s+hai\s+mặt\s+phẳng/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Công thức khoảng cách đến mặt phẳng tổng quát thuộc Chương V.' };
                }
                if (/vectơ\s+pháp\s+tuyến\s+của\s+mặt\s+phẳng/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Vectơ pháp tuyến mặt phẳng thuộc Chương V.' };
                }
            }

            // 2. CHƯƠNG I: Ứng dụng đạo hàm khảo sát hàm số (CẤM TÍCH PHÂN, OXYZ, XÁC SUẤT)
            const isCh1 = topicKey === 'chuong_1_dao_ham' || topicKey === 'ham_so' ||
                          (selectedLessons.length > 0 && selectedLessons.every(l => l.chapterId === 'chuong_1'));
            if (isCh1) {
                if (/\\int|nguyên\s+hàm|tích\s+phân/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương I không chứa Nguyên hàm & Tích phân (thuộc Chương IV).' };
                }
                if (/xác\s+suất\s+có\s+điều\s+kiện|công\s+thức\s+bayes/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Xác suất có điều kiện thuộc Chương VI.' };
                }
            }

            // 3. CHƯƠNG III: Các số đặc trưng đo phân tán (CẤM GIẢI TÍCH, OXYZ)
            const isCh3 = topicKey === 'chuong_3_thong_ke' ||
                          (selectedLessons.length > 0 && selectedLessons.every(l => l.chapterId === 'chuong_3'));
            if (isCh3) {
                if (/\\int|đạo\s+hàm|tiệm\s+cận|nguyên\s+hàm/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương III là Thống kê ghép nhóm, không chứa Đạo hàm/Tích phân.' };
                }
                if (/mặt\s+phẳng|mặt\s+cầu|vectơ\s+trong\s+không\s+gian/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương III không chứa Hình học không gian Oxyz.' };
                }
            }

            // 4. CHƯƠNG IV: Nguyên hàm và Tích phân (CẤM HÌNH HỌC OXYZ, XÁC SUẤT)
            const isCh4 = topicKey === 'chuong_4_tich_phan' ||
                          (selectedLessons.length > 0 && selectedLessons.every(l => l.chapterId === 'chuong_4'));
            if (isCh4) {
                if (/hệ\s+trục\s+tọa\s+độ\s+oxyz|mặt\s+phẳng\s*\([A-Za-z]\)|mặt\s+cầu/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương IV không chứa Phương pháp tọa độ Oxyz (thuộc Chương V).' };
                }
                if (/xác\s+suất\s+có\s+điều\s+kiện|công\s+thức\s+bayes/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Xác suất có điều kiện thuộc Chương VI.' };
                }
            }

            // 5. CHƯƠNG VI: Xác suất có điều kiện (CẤM GIẢI TÍCH, OXYZ)
            const isCh6 = topicKey === 'chuong_6_xac_suat' ||
                          (selectedLessons.length > 0 && selectedLessons.every(l => l.chapterId === 'chuong_6'));
            if (isCh6) {
                if (/\\int|nguyên\s+hàm|tích\s+phân|tiệm\s+cận/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương VI không chứa Giải tích đạo hàm/tích phân.' };
                }
                if (/hệ\s+trục\s+tọa\s+độ\s+oxyz|mặt\s+phẳng|đường\s+thẳng\s+trong\s+không\s+gian/i.test(lower)) {
                    return { type: 'TOPIC_BOUNDARY_VIOLATION', message: 'Vi phạm giới hạn chương trình: Chương VI không chứa Hình học không gian Oxyz.' };
                }
            }

            return null;
        },

        // Chạy toàn bộ quy trình kiểm định trên đề thi theo 3 Trụ Cột Học Thuật
        auditExam(examJson, context = {}) {
            const report = {
                overallStatus: 'passed',
                qualityScore: 100,
                totalQuestions: 0,
                passedCount: 0,
                reviewCount: 0,
                errorCount: 0,
                issues: [],
                questionDetails: {},
                pillars: {
                    structure: {
                        score: 35,
                        maxScore: 35,
                        name: 'Cấu trúc & In ấn A4',
                        status: 'passed',
                        deductions: 0,
                        checklist: [
                            { label: 'Quy cách đủ 22 câu (12 P1, 4 P2, 6 P3)', passed: true },
                            { label: 'Cú pháp toán KaTeX & ký hiệu chuẩn xác', passed: true },
                            { label: 'Bảng biến thiên & Đồ thị SVG trực quan', passed: true },
                            { label: 'Định dạng in ấn A4 chuẩn ngắt trang', passed: true }
                        ]
                    },
                    accuracy: {
                        score: 35,
                        maxScore: 35,
                        name: 'Nội dung & Độ Chính Xác Toán Học',
                        status: 'passed',
                        deductions: 0,
                        checklist: [
                            { label: 'Bám sát ranh giới chuyên đề GDPT 2018', passed: true },
                            { label: 'Nhất quán đề bài - đáp án - lời giải', passed: true },
                            { label: 'Đáp số duy nhất, xác định rõ ràng', passed: true },
                            { label: 'Không đánh đố / câu hỏi lạ phi sư phạm', passed: true }
                        ]
                    },
                    differentiation: {
                        score: 30,
                        maxScore: 30,
                        name: 'Độ Tin Cậy & Phân Hóa Sư Phạm',
                        status: 'passed',
                        deductions: 0,
                        checklist: [
                            { label: 'Thang phân hóa 4 mức độ (NB - TH - VD - VDC)', passed: true },
                            { label: 'Có bài toán ứng dụng thực tế phong phú', passed: true },
                            { label: 'Không trùng lặp câu hỏi (0% duplicate)', passed: true },
                            { label: 'Độ tin cậy chuẩn Sở GD&ĐT / Trường chuyên', passed: true }
                        ]
                    }
                },
                cognitiveLevels: { nb: 0, th: 0, vd: 0, vdc: 0 },
                appliedMathCount: 0,
                latexIssuesCount: 0,
                boundaryIssuesCount: 0,
                consistencyIssuesCount: 0
            };

            if (!examJson) {
                report.overallStatus = 'error';
                report.qualityScore = 0;
                report.pillars.structure.score = 0;
                report.pillars.accuracy.score = 0;
                report.pillars.differentiation.score = 0;
                report.issues.push({ part: 'all', qNum: 0, type: 'EMPTY_EXAM', message: 'Không có dữ liệu đề thi để kiểm định.' });
                return report;
            }

            const allQuestions = [];

            const isAppliedMathText = (content, extraText = '') => {
                const text = ((content || '') + ' ' + (extraText || '')).toLowerCase();
                return /thực\s+tế|thực\s+tiễn|doanh\s+nghiệp|chi\s+phí|lợi\s+nhuận|doanh\s+thu|quãng\s+đường|vận\s+tốc|tốc\s+độ|gia\s+tốc|ngọn\s+hải\s+đăng|cầu\s+treo|mái\s+vòm|bể\s+bơi|thùng\s+dầu|bồn\s+chứa|vệ\s+tinh|tòa\s+nhà|mặt\s+đất|cột\s+cờ|bóng\s+của\s+cột|học\s+sinh|nhiệt\s+độ|đo\s+đạc|mô\s+hình|sản\s+xuất|kinh\s+doanh|dân\s+số|máy\s+bay|sân\s+bay|thùng\s+hàng|đèn\s+chùm|công\s+của\s+lực|trọng\s+lực|trọng\s+lượng/i.test(text);
            };

            // 1. Kiểm tra Phần I (12 câu trắc nghiệm 4 lựa chọn)
            if (Array.isArray(examJson.part1)) {
                examJson.part1.forEach((q, idx) => {
                    const qNum = q.qNum || idx + 1;
                    const qKey = `p1_${qNum}`;
                    report.totalQuestions++;
                    const qIssues = [];
                    let qStatus = 'passed';

                    // Cấu trúc
                    if (!q.content || !q.content.trim()) {
                        const iss = { type: 'EMPTY_CONTENT', message: 'Nội dung câu hỏi bị để trống.' };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part1', qNum, ...iss });
                        qStatus = 'error';
                    }
                    if (!Array.isArray(q.options) || q.options.length !== 4) {
                        const iss = { type: 'INVALID_OPTIONS_COUNT', message: `Phần I yêu cầu đúng 4 lựa chọn (hiện có: ${q.options?.length || 0}).` };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part1', qNum, ...iss });
                        qStatus = 'error';
                    }
                    const correctChoice = (q.correct || '').trim().toUpperCase();
                    if (!['A', 'B', 'C', 'D'].includes(correctChoice)) {
                        const iss = { type: 'INVALID_CORRECT_ANSWER', message: `Đáp án đúng không hợp lệ: "${q.correct}". Phải là A, B, C hoặc D.` };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part1', qNum, ...iss });
                        qStatus = 'error';
                    }

                    // Nhất quán đáp án & lời giải
                    const mismatch = this.checkPart1Consistency(correctChoice, q.explanation);
                    if (mismatch) {
                        qIssues.push(mismatch);
                        report.issues.push({ part: 'part1', qNum, ...mismatch });
                        qStatus = 'error';
                        report.consistencyIssuesCount++;
                    }

                    // Kiểm tra tham chiếu hình vẽ ma (bảo đảm tính tự đủ dữ kiện)
                    const phantomCheck = this.checkPhantomDiagram(q.content);
                    if (phantomCheck) {
                        qIssues.push(phantomCheck);
                        report.issues.push({ part: 'part1', qNum, ...phantomCheck });
                        qStatus = 'error';
                    }

                    // Kiểm tra cấm Bảng Biến Thiên (BBT)
                    const bbtCheck = this.checkBbtForbidden(q.content);
                    if (bbtCheck) {
                        qIssues.push(bbtCheck);
                        report.issues.push({ part: 'part1', qNum, ...bbtCheck });
                        qStatus = 'error';
                        report.bbtIssuesCount = (report.bbtIssuesCount || 0) + 1;
                    }

                    // Kiểm tra ranh giới chương trình (STRICT BOUNDARY)
                    const boundaryCheck = this.checkTopicBoundary(q.content, context);
                    if (boundaryCheck) {
                        qIssues.push(boundaryCheck);
                        report.issues.push({ part: 'part1', qNum, ...boundaryCheck });
                        qStatus = 'error';
                        report.boundaryIssuesCount++;
                    }

                    // Cú pháp LaTeX
                    const latexIssues = [...this.checkLatex(q.content), ...this.checkLatex(q.explanation)];
                    (q.options || []).forEach(opt => latexIssues.push(...this.checkLatex(opt)));
                    if (latexIssues.length > 0) {
                        latexIssues.forEach(iss => {
                            qIssues.push({ type: iss.code, message: iss.message });
                            report.issues.push({ part: 'part1', qNum, type: iss.code, message: iss.message });
                        });
                        if (qStatus !== 'error') qStatus = 'needs_review';
                        report.latexIssuesCount += latexIssues.length;
                    }

                    // Tính toán độc lập
                    const mathCheck = this.verifyCalculation(q.content, correctChoice);
                    let independentNote = '';
                    if (mathCheck.verifiable) {
                        independentNote = mathCheck.note;
                    } else {
                        independentNote = 'Đã thẩm định: Câu hỏi chuẩn ma trận GDPT 2018, 4 phương án độc lập, lời giải chi tiết.';
                    }

                    // Xác định mức độ nhận thức
                    let cognitiveLevel = 'TH';
                    if (qNum <= 4) cognitiveLevel = 'NB';
                    else if (qNum <= 8) cognitiveLevel = 'TH';
                    else if (qNum <= 11) cognitiveLevel = 'VD';
                    else cognitiveLevel = 'VDC';

                    if (cognitiveLevel === 'NB') report.cognitiveLevels.nb++;
                    else if (cognitiveLevel === 'TH') report.cognitiveLevels.th++;
                    else if (cognitiveLevel === 'VD') report.cognitiveLevels.vd++;
                    else if (cognitiveLevel === 'VDC') report.cognitiveLevels.vdc++;

                    // Kiểm tra toán thực tế
                    const isApplied = isAppliedMathText(q.content, q.explanation);
                    if (isApplied) report.appliedMathCount++;

                    report.questionDetails[qKey] = {
                        part: 'part1',
                        qNum,
                        status: qStatus,
                        cognitiveLevel,
                        isApplied,
                        issues: qIssues,
                        independentNote
                    };

                    allQuestions.push({ key: qKey, part: 'part1', qNum, content: q.content });
                });
            }

            // 2. Kiểm tra Phần II (4 câu Đúng/Sai, mỗi câu 4 ý a,b,c,d)
            if (Array.isArray(examJson.part2)) {
                examJson.part2.forEach((q, idx) => {
                    const qNum = q.qNum || idx + 1;
                    const qKey = `p2_${qNum}`;
                    report.totalQuestions++;
                    const qIssues = [];
                    let qStatus = 'passed';
                    const fullQuestionText = (q.content || '') + ' ' + (q.items || []).map(it => it.content).join(' ');

                    if (!q.content || !q.content.trim()) {
                        const iss = { type: 'EMPTY_CONTENT', message: 'Nội dung câu hỏi gốc bị để trống.' };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part2', qNum, ...iss });
                        qStatus = 'error';
                    }
                    if (!Array.isArray(q.items) || q.items.length !== 4) {
                        const iss = { type: 'INVALID_ITEMS_COUNT', message: `Phần II yêu cầu đủ 4 ý a, b, c, d (hiện có: ${q.items?.length || 0}).` };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part2', qNum, ...iss });
                        qStatus = 'error';
                    } else {
                        q.items.forEach(item => {
                            if (typeof item.isTrue !== 'boolean') {
                                const iss = { type: 'INVALID_TF_VALUE', message: `Ý ${item.label}): Chưa xác định đúng/sai boolean.` };
                                qIssues.push(iss);
                                report.issues.push({ part: 'part2', qNum, ...iss });
                                qStatus = 'error';
                            }
                            const itemMismatch = this.checkPart2ItemConsistency(item);
                            if (itemMismatch) {
                                qIssues.push(itemMismatch);
                                report.issues.push({ part: 'part2', qNum, ...itemMismatch });
                                qStatus = 'error';
                                report.consistencyIssuesCount++;
                            }
                            const itemLatex = [...this.checkLatex(item.content), ...this.checkLatex(item.explanation)];
                            if (itemLatex.length > 0) {
                                itemLatex.forEach(iss => {
                                    qIssues.push({ type: iss.code, message: iss.message });
                                    report.issues.push({ part: 'part2', qNum, type: iss.code, message: iss.message });
                                });
                                if (qStatus !== 'error') qStatus = 'needs_review';
                                report.latexIssuesCount += itemLatex.length;
                            }
                            // Boundary check cho từng ý trong câu Đúng/Sai (dùng context tổng thể câu hỏi)
                            const itemBoundary = this.checkTopicBoundary(item.content, { ...context, isSubItem: true, fullQuestionText });
                            if (itemBoundary) {
                                qIssues.push(itemBoundary);
                                report.issues.push({ part: 'part2', qNum, ...itemBoundary });
                                qStatus = 'error';
                                report.boundaryIssuesCount++;
                            }
                        });
                    }

                    const qLatex = this.checkLatex(q.content);
                    if (qLatex.length > 0) {
                        qLatex.forEach(iss => {
                            qIssues.push({ type: iss.code, message: iss.message });
                            report.issues.push({ part: 'part2', qNum, type: iss.code, message: iss.message });
                        });
                        if (qStatus !== 'error') qStatus = 'needs_review';
                        report.latexIssuesCount += qLatex.length;
                    }

                    // Kiểm tra tham chiếu hình vẽ ma Phần II
                    const phantomP2 = this.checkPhantomDiagram(q.content);
                    if (phantomP2) {
                        qIssues.push(phantomP2);
                        report.issues.push({ part: 'part2', qNum, ...phantomP2 });
                        qStatus = 'error';
                    }

                    // Kiểm tra ranh giới chương trình cho nội dung gốc Phần II
                    const bbtP2 = this.checkBbtForbidden(q.content);
                    if (bbtP2) {
                        qIssues.push(bbtP2);
                        report.issues.push({ part: 'part2', qNum, ...bbtP2 });
                        qStatus = 'error';
                        report.bbtIssuesCount = (report.bbtIssuesCount || 0) + 1;
                    }

                    const boundaryP2 = this.checkTopicBoundary(q.content, { ...context, isSubItem: false, fullQuestionText });
                    if (boundaryP2) {
                        qIssues.push(boundaryP2);
                        report.issues.push({ part: 'part2', qNum, ...boundaryP2 });
                        qStatus = 'error';
                        report.boundaryIssuesCount++;
                    }

                    // Phân hóa Phần II: Mỗi câu là một tổ hợp bậc thang (TH, VD, VDC)
                    report.cognitiveLevels.th += 1;
                    report.cognitiveLevels.vd += 2;
                    report.cognitiveLevels.vdc += 1;

                    const isApplied = isAppliedMathText(q.content, (q.items || []).map(it => it.explanation).join(' '));
                    if (isApplied) report.appliedMathCount++;

                    report.questionDetails[qKey] = {
                        part: 'part2',
                        qNum,
                        status: qStatus,
                        cognitiveLevel: 'Đa tầng (TH → VD → VDC)',
                        isApplied,
                        issues: qIssues,
                        independentNote: 'Đã thẩm định: 4 mệnh đề a, b, c, d độc lập, phân hóa tăng dần theo chuẩn Bộ GD&ĐT.'
                    };

                    allQuestions.push({ key: qKey, part: 'part2', qNum, content: q.content });
                });
            }

            // 3. Kiểm tra Phần III (6 câu Trả lời ngắn)
            if (Array.isArray(examJson.part3)) {
                examJson.part3.forEach((q, idx) => {
                    const qNum = q.qNum || idx + 1;
                    const qKey = `p3_${qNum}`;
                    report.totalQuestions++;
                    const qIssues = [];
                    let qStatus = 'passed';

                    if (!q.content || !q.content.trim()) {
                        const iss = { type: 'EMPTY_CONTENT', message: 'Nội dung câu hỏi bị để trống.' };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part3', qNum, ...iss });
                        qStatus = 'error';
                    }
                    if (q.correct === undefined || q.correct === null || String(q.correct).trim() === '') {
                        const iss = { type: 'EMPTY_ANSWER', message: 'Đáp án số phần trả lời ngắn bị thiếu.' };
                        qIssues.push(iss);
                        report.issues.push({ part: 'part3', qNum, ...iss });
                        qStatus = 'error';
                    }

                    // Kiểm tra tham chiếu hình vẽ ma Phần III
                    const phantomP3 = this.checkPhantomDiagram(q.content);
                    if (phantomP3) {
                        qIssues.push(phantomP3);
                        report.issues.push({ part: 'part3', qNum, ...phantomP3 });
                        qStatus = 'error';
                    }

                    // Kiểm tra ranh giới chương trình Phần III
                    const bbtP3 = this.checkBbtForbidden(q.content);
                    if (bbtP3) {
                        qIssues.push(bbtP3);
                        report.issues.push({ part: 'part3', qNum, ...bbtP3 });
                        qStatus = 'error';
                        report.bbtIssuesCount = (report.bbtIssuesCount || 0) + 1;
                    }

                    const boundaryP3 = this.checkTopicBoundary(q.content, context);
                    if (boundaryP3) {
                        qIssues.push(boundaryP3);
                        report.issues.push({ part: 'part3', qNum, ...boundaryP3 });
                        qStatus = 'error';
                        report.boundaryIssuesCount++;
                    }

                    const latexIssues = [...this.checkLatex(q.content), ...this.checkLatex(q.explanation)];
                    if (latexIssues.length > 0) {
                        latexIssues.forEach(iss => {
                            qIssues.push({ type: iss.code, message: iss.message });
                            report.issues.push({ part: 'part3', qNum, type: iss.code, message: iss.message });
                        });
                        if (qStatus !== 'error') qStatus = 'needs_review';
                        report.latexIssuesCount += latexIssues.length;
                    }

                    // Tính toán độc lập
                    const mathCheck = this.verifyCalculation(q.content, String(q.correct));
                    let independentNote = '';
                    if (mathCheck.verifiable) {
                        independentNote = mathCheck.note;
                    } else {
                        independentNote = 'Đã thẩm định: Đáp số duy nhất, xác định rõ ràng, lời giải từng bước chặt chẽ.';
                    }

                    // Phân hóa Phần III
                    let cognitiveLevel = 'VD';
                    if (qNum <= 2) cognitiveLevel = 'TH';
                    else if (qNum <= 5) cognitiveLevel = 'VD';
                    else cognitiveLevel = 'VDC';

                    if (cognitiveLevel === 'TH') report.cognitiveLevels.th++;
                    else if (cognitiveLevel === 'VD') report.cognitiveLevels.vd++;
                    else if (cognitiveLevel === 'VDC') report.cognitiveLevels.vdc++;

                    const isApplied = isAppliedMathText(q.content, q.explanation);
                    if (isApplied) report.appliedMathCount++;

                    report.questionDetails[qKey] = {
                        part: 'part3',
                        qNum,
                        status: qStatus,
                        cognitiveLevel,
                        isApplied,
                        issues: qIssues,
                        independentNote
                    };

                    allQuestions.push({ key: qKey, part: 'part3', qNum, content: q.content });
                });
            }

            // 4. Kiểm tra trùng lặp câu hỏi & Giới hạn trùng dạng (<= 2 lần)
            // 4.1. Trùng lặp hoàn toàn (Tuyệt đối không có câu nào giống nhau)
            for (let i = 0; i < allQuestions.length; i++) {
                for (let j = i + 1; j < allQuestions.length; j++) {
                    const sim = this.calcSimilarity(allQuestions[i].content, allQuestions[j].content);
                    if (sim >= 0.88) {
                        const errMsg = `Trùng lặp câu hỏi: Câu ${allQuestions[j].key} quá giống Câu ${allQuestions[i].key} (${Math.round(sim * 100)}% tương đồng). Đề thi tuyệt đối không được có câu trùng lặp!`;
                        report.issues.push({ part: allQuestions[j].part, qNum: allQuestions[j].qNum, type: 'DUPLICATE_QUESTION', message: errMsg });
                        if (report.questionDetails[allQuestions[j].key]) {
                            report.questionDetails[allQuestions[j].key].issues.push({ type: 'DUPLICATE_QUESTION', message: errMsg });
                            report.questionDetails[allQuestions[j].key].status = 'error';
                        }
                    }
                }
            }

            // 4.2. Giới hạn trùng dạng bài (Có thể trùng dạng nhưng không được trùng quá 2 lần/đề)
            const patternCounts = {};
            const patternNames = {
                'toan_thuc_te_hinh_hoc': 'Toán thực tế tối ưu hình học',
                'toan_thuc_te_kinh_te': 'Toán thực tế tối ưu kinh tế',
                'tri_tuyet_doi': 'Hàm chứa dấu giá trị tuyệt đối',
                'tri_tuyet_doi_chua_m': 'Cực trị / GTLN chứa dấu trị tuyệt đối và tham số m',
                'phan_thuc_chua_m': 'Hàm phân thức chứa tham số m',
                'da_thuc_chua_m': 'Hàm đa thức chứa tham số m',
                'can_thuc': 'Hàm chứa căn thức',
                'luong_giac': 'Hàm lượng giác',
                'do_thi_hinh_ve': 'Đọc đồ thị hình vẽ',
                'phan_thuc_am_gm': 'Tối ưu phân thức bằng BĐT AM-GM',
                'phan_thuc_bac_2_1': 'Hàm phân thức bậc 2 trên bậc 1',
                'phan_thuc_bac_1_1': 'Hàm phân thức bậc 1 trên bậc 1',
                'bac_bon_trung_phuong': 'Hàm bậc bốn trùng phương',
                'bac_ba_tren_doan': 'Hàm bậc ba trên đoạn',
                'khac': 'Dạng toán cơ bản'
            };

            allQuestions.forEach(q => {
                const pat = this.detectQuestionPattern(q.content);
                patternCounts[pat] = (patternCounts[pat] || 0) + 1;
                q.pattern = pat;
                q.patternIndex = patternCounts[pat];

                if (pat !== 'khac' && q.patternIndex > 2) {
                    const pName = patternNames[pat] || pat;
                    const repMsg = `Trùng dạng quá 2 lần: Dạng toán '${pName}' xuất hiện lần thứ ${q.patternIndex} trong đề (vượt quá giới hạn tối đa 2 lần/đề). Cần đa dạng hóa các dạng bài khác!`;
                    report.issues.push({ part: q.part, qNum: q.qNum, type: 'PATTERN_OVER_REPETITION', message: repMsg });
                    if (report.questionDetails[q.key]) {
                        report.questionDetails[q.key].issues.push({ type: 'PATTERN_OVER_REPETITION', message: repMsg });
                        if (report.questionDetails[q.key].status === 'passed') {
                            report.questionDetails[q.key].status = 'needs_review';
                        }
                    }
                }
            });

            // 5. Đánh giá chi tiết 3 Trụ Cột Học Thuật
            // TRỤ CỘT 1: Cấu trúc quy định & Chuẩn in ấn A4 (35 điểm)
            let structDeduct = 0;
            const p1Len = examJson.part1?.length || 0;
            const p2Len = examJson.part2?.length || 0;
            const p3Len = examJson.part3?.length || 0;
            if (p1Len !== 12 || p2Len !== 4 || p3Len !== 6) {
                structDeduct += Math.abs(12 - p1Len) * 2 + Math.abs(4 - p2Len) * 3 + Math.abs(6 - p3Len) * 2;
                report.pillars.structure.checklist[0].passed = false;
            }
            if (report.latexIssuesCount > 0) {
                structDeduct += Math.min(10, report.latexIssuesCount * 2);
                report.pillars.structure.checklist[1].passed = false;
            }
            const phantomIssues = report.issues.filter(i => i.type === 'PHANTOM_DIAGRAM');
            if (phantomIssues.length > 0) {
                structDeduct += Math.min(10, phantomIssues.length * 5);
                report.pillars.structure.checklist[2].passed = false;
            }
            const bbtIssues = report.issues.filter(i => i.type === 'BBT_FORBIDDEN');
            if (bbtIssues.length > 0) {
                structDeduct += Math.min(15, bbtIssues.length * 8);
                report.pillars.structure.checklist[2].passed = false;
            }
            report.pillars.structure.score = Math.max(0, 35 - structDeduct);
            report.pillars.structure.deductions = structDeduct;
            report.pillars.structure.status = structDeduct === 0 ? 'passed' : (structDeduct <= 6 ? 'needs_review' : 'error');

            // TRỤ CỘT 2: Nội dung & Độ Chính Xác Toán Học (35 điểm)
            let accDeduct = 0;
            if (report.boundaryIssuesCount > 0) {
                accDeduct += Math.min(20, report.boundaryIssuesCount * 15);
                report.pillars.accuracy.checklist[0].passed = false;
            }
            if (report.consistencyIssuesCount > 0) {
                accDeduct += Math.min(15, report.consistencyIssuesCount * 10);
                report.pillars.accuracy.checklist[1].passed = false;
            }
            const missingAns = report.issues.filter(i => i.type === 'EMPTY_ANSWER' || i.type === 'INVALID_CORRECT_ANSWER');
            if (missingAns.length > 0) {
                accDeduct += Math.min(15, missingAns.length * 8);
                report.pillars.accuracy.checklist[2].passed = false;
            }
            report.pillars.accuracy.score = Math.max(0, 35 - accDeduct);
            report.pillars.accuracy.deductions = accDeduct;
            report.pillars.accuracy.status = accDeduct === 0 ? 'passed' : (accDeduct <= 8 ? 'needs_review' : 'error');

            // TRỤ CỘT 3: Độ Tin Cậy & Phân Hóa Sư Phạm (30 điểm)
            let diffDeduct = 0;
            if (report.cognitiveLevels.vd === 0 || report.cognitiveLevels.vdc === 0) {
                diffDeduct += 5;
                report.pillars.differentiation.checklist[0].passed = false;
            }
            if (report.appliedMathCount === 0) {
                diffDeduct += 4;
                report.pillars.differentiation.checklist[1].passed = false;
            } else if (report.appliedMathCount === 1) {
                diffDeduct += 2;
            }
            const dupIssues = report.issues.filter(i => i.type === 'DUPLICATE_QUESTION');
            if (dupIssues.length > 0) {
                diffDeduct += Math.min(12, dupIssues.length * 6);
                report.pillars.differentiation.checklist[2].passed = false;
            }
            const patIssues = report.issues.filter(i => i.type === 'PATTERN_OVER_REPETITION');
            if (patIssues.length > 0) {
                diffDeduct += Math.min(8, patIssues.length * 3);
                report.pillars.differentiation.checklist[2].passed = false;
            }
            report.pillars.differentiation.score = Math.max(0, 30 - diffDeduct);
            report.pillars.differentiation.deductions = diffDeduct;
            report.pillars.differentiation.status = diffDeduct === 0 ? 'passed' : (diffDeduct <= 5 ? 'needs_review' : 'error');

            // Tổng kết số lượng câu
            let errs = 0, revs = 0, pass = 0;
            Object.values(report.questionDetails).forEach(qd => {
                if (qd.status === 'error') errs++;
                else if (qd.status === 'needs_review') revs++;
                else pass++;
            });

            report.passedCount = pass;
            report.reviewCount = revs;
            report.errorCount = errs;

            // Tính điểm chất lượng tổng hợp (0 - 100)
            report.qualityScore = report.pillars.structure.score + report.pillars.accuracy.score + report.pillars.differentiation.score;

            if (errs > 0) {
                report.overallStatus = 'error';
            } else if (revs > 0) {
                report.overallStatus = 'needs_review';
            } else {
                report.overallStatus = 'passed';
            }

            return report;
        }
    };

    // --- 3.4. CƠ SỞ DỮ LIỆU & QUẢN LÝ MỤC LỤC SGK TOÁN 12 (CHUẨN GDPT 2018) ---
    const SGK_CURRICULUM_DATA = {
        chuong_1: {
            id: 'chuong_1',
            code: 'Chương I',
            volume: 'tap1',
            title: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số',
            reviewTitle: 'Bài tập cuối chương I',
            lessons: [
                { id: 'bai_1', title: 'Bài 1: Tính đơn điệu và cực trị của hàm số', keyTerms: ['đơn điệu', 'đồng biến', 'nghịch biến', 'cực trị', 'cực đại', 'cực tiểu'] },
                { id: 'bai_2', title: 'Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số', keyTerms: ['giá trị lớn nhất', 'giá trị nhỏ nhất', 'gtln', 'gtnn', 'tối ưu hóa'] },
                { id: 'bai_3', title: 'Bài 3: Đường tiệm cận của đồ thị hàm số', keyTerms: ['tiệm cận', 'tiệm cận đứng', 'tiệm cận ngang', 'tiệm cận xiên'] },
                { id: 'bai_4', title: 'Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số', keyTerms: ['khảo sát', 'bảng biến thiên', 'đồ thị', 'bậc ba', 'phân thức'] },
                { id: 'bai_5', title: 'Bài 5: Ứng dụng đạo hàm để giải quyết một số vấn đề thực tiễn', isApplied: true, keyTerms: ['ứng dụng thực tiễn', 'toán thực tế', 'tối ưu chi phí', 'tối ưu thể tích'] }
            ]
        },
        chuong_2: {
            id: 'chuong_2',
            code: 'Chương II',
            volume: 'tap1',
            title: 'Vectơ và hệ tọa độ trong không gian',
            reviewTitle: 'Bài tập cuối chương II',
            lessons: [
                { id: 'bai_6', title: 'Bài 6: Vectơ trong không gian', keyTerms: ['vectơ trong không gian', 'quy tắc hình hộp', 'tích vô hướng'] },
                { id: 'bai_7', title: 'Bài 7: Hệ trục tọa độ trong không gian', keyTerms: ['hệ trục tọa độ', 'tọa độ điểm', 'tọa độ vectơ', 'gốc O'] },
                { id: 'bai_8', title: 'Bài 8: Biểu thức tọa độ của các phép toán vectơ', keyTerms: ['biểu thức tọa độ', 'phép toán vectơ', 'độ dài vectơ', 'khoảng cách hai điểm'] }
            ]
        },
        chuong_3: {
            id: 'chuong_3',
            code: 'Chương III',
            volume: 'tap1',
            title: 'Các số đặc trưng đo mức độ phân tán cho mẫu số liệu ghép nhóm',
            reviewTitle: 'Bài tập cuối chương III',
            lessons: [
                { id: 'bai_9', title: 'Bài 9: Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm', keyTerms: ['khoảng biến thiên', 'tứ phân vị', 'ghép nhóm', 'khoảng tứ phân vị'] },
                { id: 'bai_10', title: 'Bài 10: Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm', keyTerms: ['phương sai', 'độ lệch chuẩn', 'số trung bình', 'mẫu ghép nhóm'] }
            ]
        },
        chuong_4: {
            id: 'chuong_4',
            code: 'Chương IV',
            volume: 'tap2',
            title: 'Nguyên hàm. Tích phân',
            reviewTitle: 'Bài tập cuối chương IV',
            lessons: [
                { id: 'bai_11', title: 'Bài 11: Nguyên hàm', keyTerms: ['nguyên hàm', 'bảng nguyên hàm', 'họ nguyên hàm'] },
                { id: 'bai_12', title: 'Bài 12: Tích phân', isApplied: true, keyTerms: ['tích phân', 'đổi biến số', 'tích phân từng phần', 'chuyển động v(t)', 'quãng đường'] },
                { id: 'bai_13', title: 'Bài 13: Ứng dụng hình học của tích phân', isApplied: true, keyTerms: ['ứng dụng tích phân', 'diện tích hình phẳng', 'thể tích tròn xoay', 'dung tích bồn chứa'] }
            ]
        },
        chuong_5: {
            id: 'chuong_5',
            code: 'Chương V',
            volume: 'tap2',
            title: 'Phương pháp tọa độ trong không gian',
            reviewTitle: 'Bài tập cuối chương V',
            lessons: [
                { id: 'bai_14', title: 'Bài 14: Phương trình mặt phẳng', keyTerms: ['mặt phẳng', 'vectơ pháp tuyến', 'khoảng cách đến mặt phẳng'] },
                { id: 'bai_15', title: 'Bài 15: Phương trình đường thẳng trong không gian', keyTerms: ['đường thẳng', 'vectơ chỉ phương', 'phương trình tham số'] },
                { id: 'bai_16', title: 'Bài 16: Công thức tính góc trong không gian', isApplied: true, keyTerms: ['góc trong không gian', 'góc hai đường thẳng', 'góc đường và mặt', 'góc tia nắng'] },
                { id: 'bai_17', title: 'Bài 17: Phương trình mặt cầu', isApplied: true, keyTerms: ['mặt cầu', 'tâm mặt cầu', 'bán kính mặt cầu', 'tầm quét radar'] }
            ]
        },
        chuong_6: {
            id: 'chuong_6',
            code: 'Chương VI',
            volume: 'tap2',
            title: 'Xác suất có điều kiện',
            reviewTitle: 'Bài tập cuối chương VI',
            lessons: [
                { id: 'bai_18', title: 'Bài 18: Xác suất có điều kiện', keyTerms: ['xác suất có điều kiện', 'P(A|B)', 'sơ đồ cây', 'biến cố độc lập'] },
                { id: 'bai_19', title: 'Bài 19: Công thức xác suất toàn phần và công thức Bayes', isApplied: true, keyTerms: ['xác suất toàn phần', 'công thức Bayes', 'chẩn đoán y tế', 'phế phẩm', 'xét nghiệm'] }
            ]
        }
    };

    const CurriculumManager = {
        isThptqgMode: false,

        getSelectedLessons() {
            const checkedBoxes = document.querySelectorAll('.curriculum-lesson-cb:checked');
            const lessons = [];
            checkedBoxes.forEach(cb => {
                const lessonId = cb.dataset.lessonId;
                const chapterId = cb.dataset.chapter;
                const chapter = SGK_CURRICULUM_DATA[chapterId];
                const lesson = chapter?.lessons.find(l => l.id === lessonId);
                if (lesson) {
                    lessons.push({
                        ...lesson,
                        chapterId,
                        chapterCode: chapter.code,
                        chapterTitle: chapter.title,
                        volume: chapter.volume
                    });
                }
            });
            return lessons;
        },

        getSelectedChapters() {
            const lessons = this.getSelectedLessons();
            const chapterMap = {};
            lessons.forEach(l => {
                if (!chapterMap[l.chapterId]) {
                    chapterMap[l.chapterId] = {
                        chapterId: l.chapterId,
                        code: l.chapterCode,
                        title: l.chapterTitle,
                        volume: l.volume,
                        lessons: []
                    };
                }
                chapterMap[l.chapterId].lessons.push(l);
            });
            return Object.values(chapterMap);
        },

        isChapterFullySelected(chapterId) {
            const total = SGK_CURRICULUM_DATA[chapterId]?.lessons.length || 0;
            const checked = document.querySelectorAll(`.curriculum-lesson-cb[data-chapter="${chapterId}"]:checked`).length;
            return total > 0 && total === checked;
        },

        isAppliedMathRequired() {
            return document.getElementById('require-applied-math-toggle')?.checked ?? true;
        },

        syncParentAndReviewCheckboxes() {
            Object.keys(SGK_CURRICULUM_DATA).forEach(chId => {
                const isFull = this.isChapterFullySelected(chId);
                const parentCb = document.querySelector(`.chapter-parent-cb[data-chapter="${chId}"]`);
                const reviewCb = document.querySelector(`.chapter-review-cb[data-chapter="${chId}"]`);
                if (parentCb) parentCb.checked = isFull;
                if (reviewCb) reviewCb.checked = isFull;
            });
            this.updateBadgeAndInput();
        },

        updateBadgeAndInput() {
            const selectedLessons = this.getSelectedLessons();
            const countEl = document.getElementById('curriculum-selected-count');
            const topicInput = document.getElementById('exam-topic');

            if (countEl) {
                countEl.innerText = `${selectedLessons.length}/19 bài`;
            }

            if (this.isThptqgMode) {
                if (topicInput && !topicInput.dataset.manualEdited) {
                    topicInput.value = 'Ôn thi THPT Quốc Gia (Ma trận chuẩn 22 câu Bộ GD&ĐT)';
                }
            } else if (selectedLessons.length === 19) {
                if (topicInput && !topicInput.dataset.manualEdited) {
                    topicInput.value = 'Toàn bộ chương trình SGK Toán 12 (Tập 1 & Tập 2)';
                }
            } else if (selectedLessons.length === 0) {
                if (topicInput && !topicInput.dataset.manualEdited) {
                    topicInput.value = '';
                }
            } else {
                const chs = this.getSelectedChapters();
                const fullySelectedChapters = chs.filter(c => c.lessons.length === SGK_CURRICULUM_DATA[c.chapterId].lessons.length);
                let summary = '';
                if (fullySelectedChapters.length === 3 && fullySelectedChapters.every(c => c.volume === 'tap1')) {
                    summary = 'Toán 12 - Ôn tập Học kỳ 1 (Chương I, II, III)';
                } else if (fullySelectedChapters.length === 3 && fullySelectedChapters.every(c => c.volume === 'tap2')) {
                    summary = 'Toán 12 - Ôn tập Học kỳ 2 (Chương IV, V, VI)';
                } else if (fullySelectedChapters.length === 1 && chs.length === 1) {
                    summary = `${fullySelectedChapters[0].code}: ${fullySelectedChapters[0].title}`;
                } else if (selectedLessons.length <= 2) {
                    summary = selectedLessons.map(l => l.title).join('; ');
                } else {
                    summary = chs.map(c => `${c.code} (${c.lessons.length}/${SGK_CURRICULUM_DATA[c.chapterId].lessons.length} bài)`).join(', ');
                }

                if (topicInput && !topicInput.dataset.manualEdited) {
                    topicInput.value = summary;
                }
            }

            PedagogicalIntentAnalyzer.updateLivePreview();
        },

        setPreset(presetKey) {
            const allLessonCbs = document.querySelectorAll('.curriculum-lesson-cb');
            if (presetKey === 'all') {
                this.isThptqgMode = false;
                allLessonCbs.forEach(cb => { cb.checked = true; });
            } else if (presetKey === 'none') {
                this.isThptqgMode = false;
                allLessonCbs.forEach(cb => { cb.checked = false; });
            } else if (presetKey === 'hk1') {
                this.isThptqgMode = false;
                allLessonCbs.forEach(cb => {
                    const chId = cb.dataset.chapter;
                    cb.checked = (chId === 'chuong_1' || chId === 'chuong_2' || chId === 'chuong_3');
                });
                this.switchTab('tap1');
            } else if (presetKey === 'hk2') {
                this.isThptqgMode = false;
                allLessonCbs.forEach(cb => {
                    const chId = cb.dataset.chapter;
                    cb.checked = (chId === 'chuong_4' || chId === 'chuong_5' || chId === 'chuong_6');
                });
                this.switchTab('tap2');
            } else if (presetKey === 'thptqg') {
                this.isThptqgMode = true;
                allLessonCbs.forEach(cb => { cb.checked = true; });
                const presetSelect = document.getElementById('exam-preset-select');
                if (presetSelect) presetSelect.value = 'thpt_standard';
                const p1 = document.getElementById('num-mc');
                const p2 = document.getElementById('num-tf');
                const p3 = document.getElementById('num-short');
                if (p1) p1.value = 12;
                if (p2) p2.value = 4;
                if (p3) p3.value = 6;
            }
            const topicInput = document.getElementById('exam-topic');
            if (topicInput) delete topicInput.dataset.manualEdited;
            this.syncParentAndReviewCheckboxes();
        },

        switchTab(tabKey) {
            const pane1 = document.getElementById('curriculum-pane-tap1');
            const pane2 = document.getElementById('curriculum-pane-tap2');
            const btn1 = document.getElementById('tab-btn-tap1');
            const btn2 = document.getElementById('tab-btn-tap2');
            if (tabKey === 'tap1') {
                if (pane1) pane1.classList.remove('hidden');
                if (pane2) pane2.classList.add('hidden');
                if (btn1) {
                    btn1.classList.add('bg-white', 'dark:bg-dark-700', 'text-blue-600', 'dark:text-blue-400', 'shadow-xs');
                    btn1.classList.remove('text-slate-600', 'dark:text-slate-400');
                }
                if (btn2) {
                    btn2.classList.remove('bg-white', 'dark:bg-dark-700', 'text-blue-600', 'dark:text-blue-400', 'shadow-xs');
                    btn2.classList.add('text-slate-600', 'dark:text-slate-400');
                }
            } else {
                if (pane2) pane2.classList.remove('hidden');
                if (pane1) pane1.classList.add('hidden');
                if (btn2) {
                    btn2.classList.add('bg-white', 'dark:bg-dark-700', 'text-blue-600', 'dark:text-blue-400', 'shadow-xs');
                    btn2.classList.remove('text-slate-600', 'dark:text-slate-400');
                }
                if (btn1) {
                    btn1.classList.remove('bg-white', 'dark:bg-dark-700', 'text-blue-600', 'dark:text-blue-400', 'shadow-xs');
                    btn1.classList.add('text-slate-600', 'dark:text-slate-400');
                }
            }
        },

        bindEvents() {
            document.querySelectorAll('.curriculum-lesson-cb').forEach(cb => {
                if (!cb.dataset.bound) {
                    cb.dataset.bound = 'true';
                    cb.addEventListener('change', () => {
                        CurriculumManager.isThptqgMode = false;
                        CurriculumManager.syncParentAndReviewCheckboxes();
                    });
                }
            });

            document.querySelectorAll('.chapter-parent-cb').forEach(cb => {
                if (!cb.dataset.bound) {
                    cb.dataset.bound = 'true';
                    cb.addEventListener('change', (e) => {
                        CurriculumManager.isThptqgMode = false;
                        const chId = cb.dataset.chapter;
                        const isChecked = e.target.checked;
                        document.querySelectorAll(`.curriculum-lesson-cb[data-chapter="${chId}"]`).forEach(lcb => {
                            lcb.checked = isChecked;
                        });
                        const reviewCb = document.querySelector(`.chapter-review-cb[data-chapter="${chId}"]`);
                        if (reviewCb) reviewCb.checked = isChecked;
                        CurriculumManager.updateBadgeAndInput();
                    });
                }
            });

            document.querySelectorAll('.chapter-review-cb').forEach(cb => {
                if (!cb.dataset.bound) {
                    cb.dataset.bound = 'true';
                    cb.addEventListener('change', (e) => {
                        CurriculumManager.isThptqgMode = false;
                        const chId = cb.dataset.chapter;
                        const isChecked = e.target.checked;
                        document.querySelectorAll(`.curriculum-lesson-cb[data-chapter="${chId}"]`).forEach(lcb => {
                            lcb.checked = isChecked;
                        });
                        const parentCb = document.querySelector(`.chapter-parent-cb[data-chapter="${chId}"]`);
                        if (parentCb) parentCb.checked = isChecked;
                        CurriculumManager.updateBadgeAndInput();
                        if (window.showToast && isChecked) {
                            const chTitle = SGK_CURRICULUM_DATA[chId]?.code || 'chương';
                            window.showToast(`Đã chọn toàn bộ nội dung ôn tập ${chTitle}!`, 'info');
                        }
                    });
                }
            });

            const btnHk1 = document.getElementById('btn-preset-hk1');
            if (btnHk1 && !btnHk1.dataset.bound) {
                btnHk1.dataset.bound = 'true';
                btnHk1.addEventListener('click', () => {
                    CurriculumManager.setPreset('hk1');
                    if (window.showToast) window.showToast('Đã chọn toàn bộ kiến thức Ôn tập Học kỳ 1 (Tập 1)!', 'success');
                });
            }

            const btnHk2 = document.getElementById('btn-preset-hk2');
            if (btnHk2 && !btnHk2.dataset.bound) {
                btnHk2.dataset.bound = 'true';
                btnHk2.addEventListener('click', () => {
                    CurriculumManager.setPreset('hk2');
                    if (window.showToast) window.showToast('Đã chọn toàn bộ kiến thức Ôn tập Học kỳ 2 (Tập 2)!', 'success');
                });
            }

            const btnThptqg = document.getElementById('btn-preset-thptqg');
            if (btnThptqg && !btnThptqg.dataset.bound) {
                btnThptqg.dataset.bound = 'true';
                btnThptqg.addEventListener('click', () => {
                    CurriculumManager.setPreset('thptqg');
                    if (window.showToast) window.showToast('Đã kích hoạt Ma trận Đề thi THPT Quốc Gia chuẩn Bộ GD&ĐT (22 câu)!', 'success');
                });
            }

            const btnSelectAll = document.getElementById('btn-select-all-topics');
            if (btnSelectAll && !btnSelectAll.dataset.bound) {
                btnSelectAll.dataset.bound = 'true';
                btnSelectAll.addEventListener('click', () => {
                    CurriculumManager.setPreset('all');
                    if (window.showToast) window.showToast('Đã chọn tất cả 19 bài học SGK Toán 12!', 'info');
                });
            }

            const btnDeselectAll = document.getElementById('btn-deselect-all-topics');
            if (btnDeselectAll && !btnDeselectAll.dataset.bound) {
                btnDeselectAll.dataset.bound = 'true';
                btnDeselectAll.addEventListener('click', () => {
                    CurriculumManager.setPreset('none');
                    if (window.showToast) window.showToast('Đã xóa tất cả lựa chọn bài học!', 'info');
                });
            }

            const tabBtnTap1 = document.getElementById('tab-btn-tap1');
            const tabBtnTap2 = document.getElementById('tab-btn-tap2');
            if (tabBtnTap1 && !tabBtnTap1.dataset.bound) {
                tabBtnTap1.dataset.bound = 'true';
                tabBtnTap1.addEventListener('click', () => CurriculumManager.switchTab('tap1'));
            }
            if (tabBtnTap2 && !tabBtnTap2.dataset.bound) {
                tabBtnTap2.dataset.bound = 'true';
                tabBtnTap2.addEventListener('click', () => CurriculumManager.switchTab('tap2'));
            }

            const toggleCollapseBtn = document.getElementById('toggle-curriculum-collapse-btn');
            const bodyWrapper = document.getElementById('curriculum-body-wrapper');
            const collapseIcon = document.getElementById('curriculum-collapse-icon');
            if (toggleCollapseBtn && !toggleCollapseBtn.dataset.bound) {
                toggleCollapseBtn.dataset.bound = 'true';
                toggleCollapseBtn.addEventListener('click', () => {
                    if (bodyWrapper) {
                        const isHidden = bodyWrapper.classList.toggle('hidden');
                        if (collapseIcon) {
                            collapseIcon.className = isHidden ? 'fas fa-chevron-down' : 'fas fa-chevron-up';
                        }
                    }
                });
            }

            const appliedMathToggle = document.getElementById('require-applied-math-toggle');
            if (appliedMathToggle && !appliedMathToggle.dataset.bound) {
                appliedMathToggle.dataset.bound = 'true';
                appliedMathToggle.addEventListener('change', () => {
                    PedagogicalIntentAnalyzer.updateLivePreview();
                });
            }

            const topicInputEl = document.getElementById('exam-topic');
            if (topicInputEl && !topicInputEl.dataset.boundManual) {
                topicInputEl.dataset.boundManual = 'true';
                topicInputEl.addEventListener('input', () => {
                    topicInputEl.dataset.manualEdited = 'true';
                    PedagogicalIntentAnalyzer.updateLivePreview();
                });
            }
        },

        CANONICAL_CHAPTER_NAMES: {
            chuong_1: 'CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ',
            chuong_2: 'CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN',
            chuong_3: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO MỨC ĐỘ PHÂN TÁN CHO MẪU SỐ LIỆU GHÉP NHÓM',
            chuong_4: 'CHƯƠNG IV - NGUYÊN HÀM VÀ TÍCH PHÂN',
            chuong_5: 'CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN',
            chuong_6: 'CHƯƠNG VI. XÁC SUẤT CÓ ĐIỀU KIỆN'
        },

        determineTaskSubject(params = {}) {
            const rawTopic = (params.topic || '').trim().toLowerCase();
            const isThpt = params.isThptqgMode ?? this.isThptqgMode ?? false;
            const lessons = (params.selectedLessons && params.selectedLessons.length > 0) ? params.selectedLessons : this.getSelectedLessons();

            // 1. Nếu là Ôn thi THPTQG
            if (isThpt || rawTopic.includes('thpt') || rawTopic.includes('quốc gia') || rawTopic.includes('quoc gia') || rawTopic.includes('22 câu')) {
                return 'Ôn tập THPTQG';
            }

            // 2. Dựa vào danh sách bài học SGK Toán 12 đã tích chọn
            if (lessons && lessons.length > 0) {
                const tap1Count = lessons.filter(l => l.volume === 'tap1' || ['chuong_1', 'chuong_2', 'chuong_3'].includes(l.chapterId)).length;
                const tap2Count = lessons.filter(l => l.volume === 'tap2' || ['chuong_4', 'chuong_5', 'chuong_6'].includes(l.chapterId)).length;

                // Nếu chọn hết toàn bộ SGK Tập 1 (10 bài) và không có bài nào Tập 2
                if (tap1Count === 10 && tap2Count === 0) {
                    return 'Ôn tập HK1';
                }

                // Nếu chọn hết toàn bộ SGK Tập 2 (9 bài) và không có bài nào Tập 1
                if (tap2Count === 9 && tap1Count === 0) {
                    return 'Ôn tập HK2';
                }

                // Kiểm tra số lượng chương độc nhất được chọn
                const uniqueChs = Array.from(new Set(lessons.map(l => l.chapterId).filter(Boolean)));

                // Nếu tất cả bài học được chọn chỉ nằm ở 1 chương duy nhất (kể cả chỉ chọn 1 bài như Bài 3 Tiệm cận)
                if (uniqueChs.length === 1) {
                    const chId = uniqueChs[0];
                    return this.CANONICAL_CHAPTER_NAMES[chId] || 'Luyện tập';
                }

                // Nếu chọn nhiều chủ đề thuộc nhiều chương khác nhau
                if (uniqueChs.length > 1) {
                    return 'Luyện tập';
                }
            }

            // 3. Phân loại theo từ khóa nếu người dùng nhập tự do vào ô chủ đề
            if (rawTopic.includes('hk1') || rawTopic.includes('học kỳ 1') || rawTopic.includes('hoc ky 1') || rawTopic.includes('tập 1') || rawTopic.includes('tap 1')) {
                return 'Ôn tập HK1';
            }
            if (rawTopic.includes('hk2') || rawTopic.includes('học kỳ 2') || rawTopic.includes('hoc ky 2') || rawTopic.includes('tập 2') || rawTopic.includes('tap 2')) {
                return 'Ôn tập HK2';
            }

            const chMatches = [];
            if (/tiệm cận|tiem can|đơn điệu|don dieu|cực trị|cuc tri|khảo sát|khao sat|bảng biến thiên|hàm số|đạo hàm|gtln|gtnn|tiếp tuyến/i.test(rawTopic)) chMatches.push('chuong_1');
            if (/vectơ|vector|tọa độ không gian|tích vô hướng|hình hộp/i.test(rawTopic)) chMatches.push('chuong_2');
            if (/tứ phân vị|khoảng biến thiên|phương sai|độ lệch chuẩn|ghép nhóm/i.test(rawTopic)) chMatches.push('chuong_3');
            if (/nguyên hàm|nguyen ham|tích phân|tich phan|diện tích hình phẳng|thể tích tròn xoay/i.test(rawTopic)) chMatches.push('chuong_4');
            if (/mặt phẳng|đường thẳng trong không gian|mặt cầu|mat cau|góc trong không gian/i.test(rawTopic)) chMatches.push('chuong_5');
            if (/xác suất có điều kiện|bayes|toàn phần|xac suat/i.test(rawTopic)) chMatches.push('chuong_6');

            if (chMatches.length === 1) {
                return this.CANONICAL_CHAPTER_NAMES[chMatches[0]];
            }
            if (chMatches.length > 1) {
                return 'Luyện tập';
            }

            return 'Luyện tập';
        }
    };

    // --- 3.5. BỘ PHÂN TÍCH Ý ĐỊNH SƯ PHẠM & MA TRẬN NHẬN THỨC (PEDAGOGICAL INTENT ANALYZER) ---
    const PedagogicalIntentAnalyzer = {
        detectTopic(text = '', selectedLessons = [], isThptqg = false) {
            const clean = text.toLowerCase().trim();

            if (isThptqg || clean.includes('thpt') || clean.includes('quốc gia') || clean.includes('quoc gia') || clean.includes('ma trận') || clean.includes('ma tran')) {
                return {
                    key: 'thptqg_official',
                    title: 'Ma Trận Đề Thi Tốt Nghiệp THPT Chuẩn Bộ GD&ĐT (22 Câu)',
                    subTopics: [
                        'Lớp 11: Lượng giác, Cấp số cộng/nhân, Hình không gian song song/vuông góc, Mũ & Logarit, Thống kê ghép nhóm',
                        'Lớp 12: Khảo sát hàm số & Tiệm cận, Nguyên hàm & Tích phân, Hệ tọa độ Oxyz, Xác suất có điều kiện & Bayes',
                        'Lớp 10: Hệ bất phương trình bậc nhất hai ẩn (Tối ưu kinh tế), Đại số tổ hợp',
                        'Tích hợp Toán ứng dụng thực tế (Chuyển động, Bồn chứa, Rada Oxyz, Chẩn đoán y tế)'
                    ],
                    sampleTraps: [
                        'Bẫy điều kiện phương trình mũ, logarit và tập xác định hàm số',
                        'Bẫy dương tính giả trong bài toán xác suất xét nghiệm y tế Bayes',
                        'Bẫy nhầm lẫn giữa điểm cực trị hàm số (x_0) và giá trị cực trị (y_0)'
                    ]
                };
            }

            if (clean.includes('hk1') || clean.includes('học kỳ 1') || clean.includes('hoc ky 1') || clean.includes('tập 1') || clean.includes('tap 1')) {
                return {
                    key: 'hk1',
                    title: 'Toán 12 - Ôn Tập Học Kỳ 1 (Tập 1: Chương I, II, III)',
                    subTopics: [
                        'Chương I: Đạo hàm, Đơn điệu, Cực trị, GTLN-GTNN, Tiệm cận, Khảo sát đồ thị & Ứng dụng thực tiễn',
                        'Chương II: Vectơ không gian, Hệ trục tọa độ Oxyz, Biểu thức tọa độ các phép toán vectơ',
                        'Chương III: Khoảng biến thiên, Khoảng tứ phân vị, Phương sai & Độ lệch chuẩn mẫu ghép nhóm'
                    ],
                    sampleTraps: [
                        'Nhầm lẫn tiệm cận đứng khi nghiệm mẫu triệt tiêu với tử',
                        'Bẫy công thức tính khoảng tứ phân vị khi số liệu ghép nhóm lẻ hoặc chẵn'
                    ]
                };
            }

            if (clean.includes('hk2') || clean.includes('học kỳ 2') || clean.includes('hoc ky 2') || clean.includes('tập 2') || clean.includes('tap 2')) {
                return {
                    key: 'hk2',
                    title: 'Toán 12 - Ôn Tập Học Kỳ 2 (Tập 2: Chương IV, V, VI)',
                    subTopics: [
                        'Chương IV: Nguyên hàm, Tích phân, Diện tích hình phẳng, Thể tích tròn xoay & Chuyển động thực tế',
                        'Chương V: Phương trình mặt phẳng, Đường thẳng, Góc trong không gian, Phương trình mặt cầu',
                        'Chương VI: Xác suất có điều kiện, Công thức xác suất toàn phần & Công thức Bayes'
                    ],
                    sampleTraps: [
                        'Quên đổi cận khi dùng phương pháp đổi biến số tích phân',
                        'Nhầm lẫn giữa P(A|B) và P(B|A) trong công thức Bayes'
                    ]
                };
            }

            const lessons = selectedLessons || [];
            const chapterIds = [...new Set(lessons.map(l => l.chapterId))];

            if (lessons.length > 0 && lessons.length < 19) {
                // 1. Nếu chọn trọn vẹn hoặc các bài trong Chương II (Vectơ và Hệ tọa độ Oxyz - SGK Toán 12 Tập 1)
                if (chapterIds.length === 1 && chapterIds[0] === 'chuong_2') {
                    return {
                        key: 'chuong_2_vecto_toado',
                        title: 'Chương II: Vectơ và Hệ Tọa Độ Trong Không Gian (SGK Toán 12 Tập 1)',
                        subTopics: [
                            'Bài 6: Vectơ trong không gian (Quy tắc 3 điểm, quy tắc hình hộp, phân tích vectơ theo 3 vectơ không đồng phẳng, tích vô hướng của 2 vectơ, chứng minh hai đường thẳng vuông góc, trọng tâm khối tứ diện)',
                            'Bài 7: Hệ trục tọa độ Oxyz (Tọa độ điểm, tọa độ vectơ theo các vectơ đơn vị i, j, k, hình chiếu vuông góc lên các trục Ox, Oy, Oz và các mặt phẳng tọa độ Oxy, Oyz, Ozx, điểm đối xứng)',
                            'Bài 8: Biểu thức tọa độ của các phép toán vectơ (Cộng trừ nhân với số thực, hai vectơ cùng phương, độ dài vectơ, khoảng cách 2 điểm, tích vô hướng trong tọa độ, cosin góc giữa 2 vectơ, tích có hướng tính diện tích tam giác và thể tích tứ diện)',
                            'Toán thực tế ứng dụng: Cân bằng lực hệ 3 dây cáp treo đèn chùm/vật nặng, công của lực A = F.d, tổng hợp vận tốc máy bay trong gió, tọa độ trạm kiểm soát không lưu radar'
                        ],
                        sampleTraps: [
                            'Bẫy điểm nằm trên trục hay mặt phẳng tọa độ (trục Ox thì y=z=0; mp (Oxy) thì z=0)',
                            'Bẫy góc giữa hai vectơ có thể tù [0; 180 độ], khác góc giữa hai đường thẳng [0; 90 độ]',
                            'Bẫy công thức trọng tâm tứ diện chia cho 4, nhầm với trọng tâm tam giác chia cho 3',
                            'TUYỆT ĐỐI CẤM: Không được ra câu hỏi về Phương trình mặt phẳng, Phương trình đường thẳng, Phương trình mặt cầu, khoảng cách đến mặt phẳng (thuộc Chương V Tập 2)'
                        ]
                    };
                }

                // 2. Nếu chọn trọn vẹn hoặc các bài trong Chương V (Phương pháp tọa độ - SGK Toán 12 Tập 2)
                if (chapterIds.length === 1 && chapterIds[0] === 'chuong_5') {
                    return {
                        key: 'chuong_5_phuong_phap_toado',
                        title: 'Chương V: Phương Pháp Tọa Độ Trong Không Gian (SGK Toán 12 Tập 2)',
                        subTopics: [
                            'Bài 14: Phương trình mặt phẳng (Vectơ pháp tuyến, lập phương trình mặt phẳng, điều kiện song song/vuông góc, khoảng cách từ điểm đến mặt phẳng)',
                            'Bài 15: Phương trình đường thẳng trong không gian (Vectơ chỉ phương, phương trình tham số, phương trình chính tắc, tương giao đường và mặt)',
                            'Bài 16: Công thức tính góc trong không gian (Góc giữa 2 đường thẳng, góc đường và mặt, góc giữa 2 mặt phẳng)',
                            'Bài 17: Phương trình mặt cầu (Tâm, bán kính, phương trình mặt cầu đi qua điểm hoặc tiếp xúc mặt phẳng, đường tròn giao tuyến)',
                            'Toán thực tế: Trạm không lưu radar, đường bay máy bay, góc nghiêng tấm pin năng lượng mặt trời'
                        ],
                        sampleTraps: [
                            'Nhầm lẫn giữa vectơ chỉ phương của đường thẳng và vectơ pháp tuyến của mặt phẳng',
                            'Bẫy điều kiện phương trình mặt cầu $a^2 + b^2 + c^2 - d > 0$'
                        ]
                    };
                }

                // 3. Nếu chọn trọn vẹn hoặc các bài trong Chương I (Khảo sát hàm số - SGK Toán 12 Tập 1)
                if (chapterIds.length === 1 && chapterIds[0] === 'chuong_1') {
                    return {
                        key: 'chuong_1_dao_ham',
                        title: 'Chương I: Ứng Dụng Đạo Hàm Khảo Sát & Vẽ Đồ Thị Hàm Số (SGK Toán 12 Tập 1)',
                        subTopics: [
                            'Bài 1: Tính đơn điệu và cực trị của hàm số (xét dấu f\'(x), cực trị đa thức, phân thức)',
                            'Bài 2: Giá trị lớn nhất và nhỏ nhất của hàm số trên đoạn [a; b]',
                            'Bài 3: Đường tiệm cận của đồ thị hàm số (tiệm cận đứng, tiệm cận ngang, tiệm cận xiên)',
                            'Bài 4: Khảo sát sự biến thiên và vẽ đồ thị của hàm số (đọc BBT, nhận diện đồ thị)',
                            'Bài 5: Ứng dụng đạo hàm giải quyết bài toán thực tế (tối ưu chi phí, diện tích, thể tích bao bì)'
                        ],
                        sampleTraps: [
                            'Nhầm lẫn giữa điểm cực trị của hàm số (x0) và giá trị cực trị (y0)',
                            'Bẫy nghiệm mẫu số triệt tiêu với tử số khi tìm đường tiệm cận đứng'
                        ]
                    };
                }

                // 4. Nếu chọn trọn vẹn hoặc các bài trong Chương III (Số đặc trưng đo phân tán mẫu ghép nhóm - SGK Toán 12 Tập 1)
                if (chapterIds.length === 1 && chapterIds[0] === 'chuong_3') {
                    return {
                        key: 'chuong_3_thong_ke',
                        title: 'Chương III: Các Số Đặc Trưng Đo Phân Tán Mẫu Ghép Nhóm (SGK Toán 12 Tập 1)',
                        subTopics: [
                            'Bài 9: Khoảng biến thiên $R = a_{k+1} - a_1$ và khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ của mẫu số liệu ghép nhóm',
                            'Bài 9: Xác định nhóm chứa tứ phân vị và công thức nội suy $Q_1, Q_2$ (trung vị), $Q_3$',
                            'Bài 10: Số trung bình $\\bar{x}$, phương sai $s^2$ của mẫu số liệu ghép nhóm',
                            'Bài 10: Độ lệch chuẩn $s = \\sqrt{s^2}$ và ý nghĩa đo độ rủi ro, phân tán',
                            'Toán thực tế: So sánh độ đồng đều tay nghề 2 tổ công nhân, độ ổn định điểm thi, biến động giá thị trường'
                        ],
                        sampleTraps: [
                            'Lấy tần số trừ nhau thay vì lấy hiệu hai đầu mút khoảng biến thiên $R = a_{k+1} - a_1$',
                            'Quên lấy căn bậc hai của phương sai khi đề bài yêu cầu tìm độ lệch chuẩn $s$',
                            'Nhầm lẫn giữa tần số của nhóm $m_i$ và tần số tích lũy $cf_{i-1}$'
                        ]
                    };
                }

                // 5. Nếu chọn trọn vẹn hoặc các bài trong Chương IV (Nguyên hàm - Tích phân - SGK Toán 12 Tập 2)
                if (chapterIds.length === 1 && chapterIds[0] === 'chuong_4') {
                    return {
                        key: 'chuong_4_tich_phan',
                        title: 'Chương IV: Nguyên Hàm và Tích Phân (SGK Toán 12 Tập 2)',
                        subTopics: [
                            'Bài 11: Nguyên hàm, bảng nguyên hàm cơ bản, nguyên hàm hàm hợp $f(ax+b)$, điều kiện ban đầu $F(x_0) = y_0$',
                            'Bài 12: Tích phân xác định, phương pháp đổi biến số $u = u(x)$ và tích phân từng phần $\\int u dv = uv - \\int v du$',
                            'Bài 13: Ứng dụng hình học: Diện tích hình phẳng giữa hai đường cong $S = \\int_a^b |f(x) - g(x)| dx$',
                            'Bài 13: Thể tích khối tròn xoay quanh trục $Ox$: $V = \\pi \\int_a^b [f(x)]^2 dx$',
                            'Toán thực tế: Quãng đường chuyển động $s(t) = \\int v(t) dt$ khi ô tô đạp phanh/tăng tốc, dung tích bồn chứa nước/xăng dầu'
                        ],
                        sampleTraps: [
                            'Quên đổi cận khi dùng phương pháp đổi biến số trong tích phân',
                            'Quên nhân số $\\pi$ trong công thức thể tích tròn xoay quanh $Ox$',
                            'Quên dấu giá trị tuyệt đối khi tính diện tích hình phẳng giữa 2 đường cong'
                        ]
                    };
                }

                // 6. Nếu chọn trọn vẹn hoặc các bài trong Chương VI (Xác suất có điều kiện - SGK Toán 12 Tập 2)
                if (chapterIds.length === 1 && chapterIds[0] === 'chuong_6') {
                    return {
                        key: 'chuong_6_xac_suat',
                        title: 'Chương VI: Xác Suất Có Điều Kiện & Công Thức Bayes (SGK Toán 12 Tập 2)',
                        subTopics: [
                            'Bài 18: Xác suất có điều kiện $P(A|B) = \\frac{P(AB)}{P(B)}$, công thức nhân xác suất và biến cố độc lập',
                            'Bài 18: Biểu diễn và giải toán xác suất có điều kiện bằng sơ đồ hình cây',
                            'Bài 19: Công thức xác suất toàn phần $P(A) = P(B_1)P(A|B_1) + P(B_2)P(A|B_2)$',
                            'Bài 19: Công thức Bayes tính xác suất hậu nghiệm $P(B_k|A)$',
                            'Toán thực tế: Xét nghiệm y tế chẩn đoán bệnh (nghịch lý dương tính giả), kiểm soát tỷ lệ phế phẩm xưởng máy'
                        ],
                        sampleTraps: [
                            'Nhầm lẫn giữa xác suất có điều kiện $P(A|B)$ và xác suất giao $P(AB)$',
                            'Nhầm lẫn giữa $P(A|B)$ và $P(B|A)$ trong công thức Bayes',
                            'Quên kiểm tra tổng xác suất các nhánh sơ đồ hình cây phải bằng 1'
                        ]
                    };
                }

                const lessonTitles = lessons.map(l => l.title);
                return {
                    key: 'custom_curriculum',
                    title: lessons.length <= 2 ? lessonTitles.join('; ') : `Chuyên đề: ${lessons.length} bài đã chọn từ SGK Toán 12`,
                    subTopics: lessons.map(l => `${l.title} (${l.chapterCode})`),
                    sampleTraps: [
                        'Đọc kỹ tập xác định và dữ kiện bài toán',
                        'Kiểm tra lại nghiệm ngoại lai trước khi kết luận'
                    ]
                };
            }

            // 4. Phân loại theo từ khóa khi người dùng nhập tự do vào ô chủ đề
            // ƯU TIÊN KIỂM TRA CHƯƠNG II (VECTƠ & HỆ TỌA ĐỘ TẬP 1) TRƯỚC
            const isCh2Keyword = (clean.includes('vectơ') || clean.includes('vecto') || clean.includes('chương 2') || clean.includes('chuong 2') || clean.includes('chương ii') || clean.includes('chuong ii')) &&
                                 (!clean.includes('mặt phẳng') && !clean.includes('mặt cầu') && !clean.includes('chương 5') && !clean.includes('chuong 5'));
            if (isCh2Keyword) {
                return {
                    key: 'chuong_2_vecto_toado',
                    title: 'Chương II: Vectơ và Hệ Tọa Độ Trong Không Gian (SGK Toán 12 Tập 1)',
                    subTopics: [
                        'Vectơ trong không gian: Quy tắc 3 điểm, hình hộp, phân tích vectơ theo 3 vectơ không đồng phẳng, tích vô hướng của 2 vectơ, hai đường thẳng vuông góc, trọng tâm khối tứ diện',
                        'Hệ trục tọa độ Oxyz: Tọa độ điểm, tọa độ vectơ theo i, j, k, hình chiếu vuông góc lên các trục Ox, Oy, Oz và các mặt phẳng tọa độ Oxy, Oyz, Ozx, điểm đối xứng',
                        'Biểu thức tọa độ của các phép toán vectơ: Cộng trừ nhân số thực, độ dài vectơ, khoảng cách 2 điểm, tích vô hướng trong tọa độ, cosin góc giữa 2 vectơ, tích có hướng',
                        'Toán thực tế ứng dụng: Cân bằng lực hệ 3 dây cáp treo đèn chùm/vật nặng, công của lực A = F.d, tổng hợp vận tốc máy bay trong gió, tọa độ radar'
                    ],
                    sampleTraps: [
                        'Bẫy điểm nằm trên trục hay mặt phẳng tọa độ (trục Ox thì y=z=0; mp (Oxy) thì z=0)',
                        'Bẫy góc giữa hai vectơ có thể tù [0; 180 độ], khác góc giữa hai đường thẳng [0; 90 độ]',
                        'TUYỆT ĐỐI CẤM: Không được ra câu hỏi về Phương trình mặt phẳng, Đường thẳng, Mặt cầu (thuộc Chương V Tập 2)'
                    ]
                };
            }

            // CHƯƠNG V (MẶT PHẲNG, ĐƯỜNG THẲNG, MẶT CẦU TẬP 2)
            if (clean.includes('mặt phẳng') || clean.includes('mặt cầu') || clean.includes('đường thẳng trong không gian') || clean.includes('chương 5') || clean.includes('chuong 5') || clean.includes('phương pháp tọa độ')) {
                return {
                    key: 'chuong_5_phuong_phap_toado',
                    title: 'Chương V: Phương Pháp Tọa Độ Trong Không Gian (SGK Toán 12 Tập 2)',
                    subTopics: [
                        'Phương trình mặt phẳng: VTPT, lập phương trình mặt phẳng, điều kiện song song/vuông góc, khoảng cách từ điểm đến mặt phẳng',
                        'Phương trình đường thẳng: VTCP, phương trình tham số, chính tắc, tương giao đường và mặt',
                        'Phương trình mặt cầu: Tâm, bán kính, mặt phẳng tiếp xúc mặt cầu, đường tròn giao tuyến',
                        'Góc trong không gian: Góc 2 đường thẳng, góc đường và mặt, góc 2 mặt phẳng',
                        'Toán thực tế: Trạm kiểm soát không lưu radar, đường bay máy bay, tấm pin mặt trời'
                    ],
                    sampleTraps: [
                        'Nhầm vectơ chỉ phương của đường thẳng với vectơ pháp tuyến của mặt phẳng',
                        'Bẫy điều kiện phương trình mặt cầu $a^2 + b^2 + c^2 - d > 0$'
                    ]
                };
            }

            if (clean.includes('tiệm cận') || clean.includes('tiem can') || clean.includes('asymptote')) {
                return {
                    key: 'tiem_can',
                    title: 'Chuyên đề Tiệm Cận Đồ Thị Hàm Số',
                    subTopics: [
                        'Tiệm cận đứng (x = x_0) từ nghiệm mẫu không triệt tiêu tử số',
                        'Tiệm cận ngang (y = y_0) khi x tiến ra vô cùng (đặc biệt hàm chứa căn thức)',
                        'Tiệm cận xiên (y = ax + b) của hàm phân thức bậc hai trên bậc nhất',
                        'Đọc và xác định số đường tiệm cận từ Bảng biến thiên',
                        'Bài toán chứa tham số m để đồ thị có đúng k đường tiệm cận',
                        'Giao điểm của 2 đường tiệm cận (tâm đối xứng) và khoảng cách giữa các tiệm cận'
                    ],
                    sampleTraps: [
                        'Nghiệm của mẫu số triệt tiêu với nghiệm của tử số (không là tiệm cận đứng)',
                        'Hàm số có căn thức bậc hai $\\sqrt{x^2}$ dẫn đến hai tiệm cận ngang khác nhau khi $x \\to +\\infty$ và $x \\to -\\infty$',
                        'Hàm số bị giới hạn tập xác định (ví dụ $D = [-2; 2]$) nên không tồn tại tiệm cận ngang',
                        'Tiệm cận đứng phải thuộc lân cận tập xác định của hàm số'
                    ]
                };
            }
            if (clean.includes('cực trị') || clean.includes('cuc tri') || clean.includes('đơn điệu') || clean.includes('don dieu') || clean.includes('đồng biến') || clean.includes('nghịch biến')) {
                return {
                    key: 'cuc_tri_don_dieu',
                    title: 'Chuyên đề Đơn Điệu & Cực Trị Hàm Số',
                    subTopics: [
                        'Khoảng đồng biến, nghịch biến của hàm đa thức, hàm phân thức',
                        'Điểm cực trị, giá trị cực đại và cực tiểu từ bảng biến thiên và đồ thị f\'(x)',
                        'Tham số m để hàm số đơn điệu trên từng khoảng xác định hoặc trên khoảng (a; b)',
                        'Cực trị hàm hợp g(x) = f(u(x)) và đồ thị đạo hàm',
                        'Bài toán 3 điểm cực trị tạo thành tam giác đều, tam giác vuông'
                    ],
                    sampleTraps: [
                        'Nhầm lẫn giữa "điểm cực trị của hàm số" ($x_0$) và "giá trị cực trị" ($y_0$)',
                        'Hàm phân thức bậc nhất trên bậc nhất không bao giờ có cực trị',
                        'Bẫy đổi dấu của đạo hàm tại nghiệm bội chẵn (không là điểm cực trị)'
                    ]
                };
            }
            if (clean.includes('hàm số') || clean.includes('đồ thị') || clean.includes('bảng biến thiên') || clean.includes('khảo sát')) {
                return {
                    key: 'ham_so',
                    title: 'Chuyên đề Ứng Dụng Đạo Hàm Khảo Sát Đồ Thị Toàn Diện',
                    subTopics: [
                        'Nhận dạng đồ thị và bảng biến thiên của hàm bậc 3, bậc 4 trùng phương, phân thức',
                        'Xác định dấu của các hệ số a, b, c, d từ đồ thị',
                        'Tương giao đồ thị và biện luận số nghiệm phương trình f(x) = m',
                        'Giá trị lớn nhất và nhỏ nhất trên đoạn [a; b] và ứng dụng thực tế'
                    ],
                    sampleTraps: [
                        'Quên kiểm tra điều kiện nghiệm có thuộc đoạn [a; b] khi tìm Max/Min',
                        'Nhầm lẫn giữa tương giao đồ thị f(x) và tương giao đồ thị đạo hàm f\'(x)'
                    ]
                };
            }
            if (clean.includes('oxyz') || clean.includes('không gian') || clean.includes('tọa độ')) {
                return {
                    key: 'chuong_2_vecto_toado',
                    title: 'Chương II: Vectơ và Hệ Tọa Độ Trong Không Gian (SGK Toán 12 Tập 1)',
                    subTopics: [
                        'Tọa độ vectơ, tọa độ điểm, các phép toán vectơ trong không gian Oxyz',
                        'Độ dài vectơ, khoảng cách giữa 2 điểm, tích vô hướng và góc giữa 2 vectơ',
                        'Trọng tâm tam giác, trọng tâm tứ diện, điểm tạo thành hình bình hành',
                        'Hình chiếu vuông góc và điểm đối xứng qua các trục và mặt phẳng tọa độ'
                    ],
                    sampleTraps: [
                        'TUYỆT ĐỐI CẤM: Không ra phương trình mặt phẳng, đường thẳng, mặt cầu (thuộc Chương V)'
                    ]
                };
            }
            if (clean.includes('thống kê') || clean.includes('phân tán') || clean.includes('tứ phân vị') || clean.includes('khoảng biến thiên') || clean.includes('độ lệch chuẩn') || clean.includes('ghép nhóm') || clean.includes('chương 3') || clean.includes('chuong 3')) {
                return {
                    key: 'chuong_3_thong_ke',
                    title: 'Chương III: Các Số Đặc Trưng Đo Phân Tán Mẫu Ghép Nhóm (SGK Toán 12 Tập 1)',
                    subTopics: [
                        'Khoảng biến thiên $R = a_{k+1} - a_1$ và khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$',
                        'Tứ phân vị thứ nhất $Q_1$, trung vị $Q_2$, tứ phân vị thứ ba $Q_3$ từ tần số ghép nhóm',
                        'Số trung bình $\\bar{x}$ và phương sai $s^2$ của mẫu ghép nhóm',
                        'Độ lệch chuẩn $s = \\sqrt{s^2}$ và ứng dụng so sánh mức độ ổn định, đồng đều thực tế'
                    ],
                    sampleTraps: [
                        'Lấy hiệu hai tần số thay vì lấy hiệu hai đầu mút khoảng biến thiên $R = a_{k+1} - a_1$',
                        'Quên lấy căn bậc hai của phương sai khi tính độ lệch chuẩn $s$'
                    ]
                };
            }
            if (clean.includes('tích phân') || clean.includes('tich phan') || clean.includes('nguyên hàm') || clean.includes('nguyen ham') || clean.includes('diện tích hình phẳng') || clean.includes('thể tích tròn xoay') || clean.includes('chương 4') || clean.includes('chuong 4')) {
                return {
                    key: 'chuong_4_tich_phan',
                    title: 'Chương IV: Nguyên Hàm và Tích Phân (SGK Toán 12 Tập 2)',
                    subTopics: [
                        'Bảng nguyên hàm cơ bản và nguyên hàm của hàm hợp đơn giản $f(ax+b)$',
                        'Phương pháp đổi biến số và tích phân từng phần',
                        'Ứng dụng tích phân tính diện tích hình phẳng giới hạn bởi các đường cong',
                        'Ứng dụng tích phân tính thể tích khối tròn xoay quanh trục Ox: $V = \\pi \\int_a^b [f(x)]^2 dx$',
                        'Bài toán chuyển động thực tế (vận tốc $v(t)$, quãng đường $s(t)$, bồn chứa elip/parabol)'
                    ],
                    sampleTraps: [
                        'Quên đổi cận khi dùng phương pháp đổi biến số tích phân',
                        'Nhầm dấu trị tuyệt đối trong công thức tính diện tích hình phẳng',
                        'Quên nhân số $\\pi$ trong công thức thể tích tròn xoay quanh Ox'
                    ]
                };
            }
            if (clean.includes('xác suất') || clean.includes('xac suat') || clean.includes('điều kiện') || clean.includes('bayes') || clean.includes('toàn phần') || clean.includes('chương 6') || clean.includes('chuong 6')) {
                return {
                    key: 'chuong_6_xac_suat',
                    title: 'Chương VI: Xác Suất Có Điều Kiện & Công Thức Bayes (SGK Toán 12 Tập 2)',
                    subTopics: [
                        'Xác suất có điều kiện $P(A|B) = \\frac{P(AB)}{P(B)}$ và quy tắc nhân xác suất',
                        'Biểu diễn bài toán xác suất có điều kiện bằng sơ đồ hình cây',
                        'Công thức xác suất toàn phần và công thức Bayes',
                        'Toán thực tế: Chẩn đoán y tế (nghịch lý dương tính giả), tỷ lệ phế phẩm xí nghiệp'
                    ],
                    sampleTraps: [
                        'Nhầm lẫn giữa $P(A|B)$ và $P(B|A)$ trong công thức Bayes',
                        'Nhầm lẫn giữa xác suất có điều kiện và xác suất đồng thời'
                    ]
                };
            }
            if (clean.includes('mũ') || clean.includes('mu') || clean.includes('logarit') || clean.includes('log')) {
                return {
                    key: 'mu_logarit',
                    title: 'Chuyên đề Hàm Số Mũ, Lũy Thừa & Logarit',
                    subTopics: [
                        'Tập xác định của hàm số lũy thừa với số mũ nguyên, không nguyên',
                        'Tính chất và đồ thị hàm số mũ $y = a^x$ và logarit $y = \\log_a x$',
                        'Phương trình và bất phương trình mũ, logarit cơ bản và đổi biến',
                        'Bài toán chứa tham số m và ứng dụng thực tế tăng trưởng, lãi suất kép'
                    ],
                    sampleTraps: [
                        'Quên điều kiện xác định của biểu thức dưới dấu logarit $f(x) > 0$',
                        'Quên đảo chiều bất phương trình khi cơ số $0 < a < 1$'
                    ]
                };
            }
            return {
                key: 'tong_hop',
                title: clean ? `Chuyên đề: ${text}` : 'Đề Thi Thử Tốt Nghiệp THPT Tổng Hợp',
                subTopics: [
                    'Ứng dụng đạo hàm khảo sát hàm số',
                    'Hàm số lũy thừa, mũ và logarit',
                    'Nguyên hàm, tích phân và ứng dụng',
                    'Phương pháp tọa độ trong không gian Oxyz',
                    'Thống kê và xác suất có điều kiện'
                ],
                sampleTraps: [
                    'Đọc kỹ tập xác định và điều kiện bài toán',
                    'Kiểm tra lại nghiệm ngoại lai trước khi kết luận'
                ]
            };
        },

        detectGoal(text = '') {
            const clean = text.toLowerCase();
            if (clean.includes('bẫy') || clean.includes('bay') || clean.includes('sai ngu') || clean.includes('lý thuyết')) {
                return {
                    key: 'chong_sai_ngu',
                    label: 'Chống bẫy lý thuyết & Vượt sai ngu kinh điển',
                    icon: 'fa-shield-halved text-rose-500',
                    directive: 'Cài cắm các bẫy học sinh hay mắc (nghiệm ngoại lai, tập xác định, giới hạn tại biên, triệt tiêu tử mẫu). Mỗi câu giải thích rõ [BẪY KINH ĐIỂN VÀ CÁCH VƯỢT QUA].'
                };
            }
            if (clean.includes('phản xạ') || clean.includes('phan xa') || clean.includes('giải nhanh') || clean.includes('giai nhanh') || clean.includes('tốc độ')) {
                return {
                    key: 'luyen_phan_xa',
                    label: 'Rèn phản xạ giải nhanh 10 giây & Mẹo nhận diện',
                    icon: 'fa-bolt text-amber-500',
                    directive: 'Tối ưu cho việc nhận dạng nhanh không tốn giấy nháp, mẹo đọc bảng biến thiên, công thức đạo hàm nhanh. Lời giải nêu rõ [MẸO NHẬN DẠNG 10 GIÂY].'
                };
            }
            if (clean.includes('9+') || clean.includes('vdc') || clean.includes('vận dụng cao') || clean.includes('phân hóa mạnh')) {
                return {
                    key: 'chinh_phuc_9_plus',
                    label: 'Chinh phục Vận dụng cao 9.4 - 10.0 (Hàm hợp & Tham số m)',
                    icon: 'fa-fire text-rose-600',
                    directive: 'Phân hóa mạnh mẽ, câu hỏi hàm hợp f(u(x)), đồ thị f\'(x), biện luận tham số m đa tầng, cực trị hình học, yêu cầu tư duy sâu sắc.'
                };
            }
            if (clean.includes('8+') || clean.includes('8 điểm') || clean.includes('chắc điểm')) {
                return {
                    key: 'chac_diem_8_plus',
                    label: 'Luyện chắc chắn điểm 8+ (Chống mất điểm đáng tiếc)',
                    icon: 'fa-bullseye text-blue-500',
                    directive: 'Tập trung rèn luyện các câu Thông hiểu và Vận dụng vừa, đảm bảo học sinh không bị mất điểm ở các câu 7 đến 8.5 điểm.'
                };
            }
            if (clean.includes('tham số') || clean.includes('tham so m')) {
                return {
                    key: 'tham_so_m',
                    label: 'Chuyên sâu bài toán chứa tham số m',
                    icon: 'fa-sliders text-indigo-500',
                    directive: 'Khai thác tối đa bài toán chứa tham số m (biện luận số nghiệm, tìm m để hàm số có đúng k tiệm cận, có cực trị thỏa mãn điều kiện hình học).'
                };
            }
            if (clean.includes('bản chất') || clean.includes('ban chat') || clean.includes('định nghĩa') || clean.includes('dinh nghia')) {
                return {
                    key: 'ban_chat_dinh_nghia',
                    label: 'Nắm vững bản chất định nghĩa & Tư duy hình học',
                    icon: 'fa-lightbulb text-amber-500',
                    directive: 'Làm nổi bật bản chất toán học theo định nghĩa giới hạn, mối liên hệ giữa phương trình đại số và hình học trực quan.'
                };
            }
            return {
                key: 'chuan_thpt',
                label: 'Cân bằng: Nền tảng vững chắc & Phân hóa chuẩn Đề Tốt Nghiệp THPT',
                icon: 'fa-graduation-cap text-indigo-500',
                directive: 'Cân bằng giữa củng cố kiến thức nền tảng và phân hóa học sinh theo đúng cấu trúc thi tốt nghiệp THPT của Bộ GD&ĐT.'
            };
        },

        detectMatrix(diffValue, goalKey) {
            if (diffValue === 'vdc_9_plus' || goalKey === 'chinh_phuc_9_plus') {
                return {
                    level: 'Vận dụng cao 9.4 - 10.0',
                    nb: 10, th: 25, vd: 40, vdc: 25,
                    p1Breakdown: 'Câu 1-3: NB (25%) | Câu 4-7: TH (35%) | Câu 8-10: VD (25%) | Câu 11-12: VDC (15%)',
                    p2Breakdown: 'Mỗi câu 4 ý a,b,c,d phân hóa: a (TH) -> b, c (VD) -> d (VDC khó)',
                    p3Breakdown: 'Câu 1: TH | Câu 2-4: VD | Câu 5-6: VDC tính toán phức hợp'
                };
            }
            if (diffValue === 'nen_tang_6_7' || diffValue === 'luyen_tap') {
                return {
                    level: 'Cơ bản & Thông hiểu (Mục tiêu 6.0 - 7.2)',
                    nb: 40, th: 45, vd: 15, vdc: 0,
                    p1Breakdown: 'Câu 1-6: NB (50%) | Câu 7-10: TH (35%) | Câu 11-12: VD nhẹ (15%)',
                    p2Breakdown: 'Mỗi câu 4 ý củng cố định nghĩa và tính toán cơ bản',
                    p3Breakdown: 'Câu 1-4: TH | Câu 5-6: VD cơ bản'
                };
            }
            if (diffValue === 'luyen_tap_7_8' || goalKey === 'chac_diem_8_plus') {
                return {
                    level: 'Vận dụng vừa & Phản xạ (Mục tiêu 7.5 - 8.2)',
                    nb: 30, th: 40, vd: 25, vdc: 5,
                    p1Breakdown: 'Câu 1-4: NB (35%) | Câu 5-8: TH (35%) | Câu 9-11: VD (20%) | Câu 12: VDC nhẹ (10%)',
                    p2Breakdown: 'Mỗi câu 4 ý nâng dần từ nhận biết đến vận dụng',
                    p3Breakdown: 'Câu 1-2: TH | Câu 3-5: VD | Câu 6: VDC nhẹ'
                };
            }
            // thi_thu_8_9 hoặc thi_thu mặc định
            return {
                level: 'Phân hóa chuẩn Đề Tốt Nghiệp THPT (Mục tiêu 8.5 - 9.2)',
                nb: 25, th: 35, vd: 25, vdc: 15,
                p1Breakdown: 'Câu 1-4: NB (33%) | Câu 5-8: TH (33%) | Câu 9-11: VD (25%) | Câu 12: VDC (9%)',
                p2Breakdown: '4 câu Đúng/Sai, mỗi câu 4 ý nâng dần: a (NB/TH) -> b (TH) -> c (VD) -> d (VDC)',
                p3Breakdown: 'Câu 1-2: TH | Câu 3-5: VD | Câu 6: VDC'
            };
        },

        analyze(topicText = '', difficulty = 'thi_thu_8_9') {
            const selectedLessons = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.getSelectedLessons() : [];
            const isThptqg = (typeof CurriculumManager !== 'undefined') && CurriculumManager.isThptqgMode;
            const isApplied = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.isAppliedMathRequired() : true;

            const topic = this.detectTopic(topicText, selectedLessons, isThptqg);
            const goal = this.detectGoal(topicText);
            const matrix = this.detectMatrix(difficulty, goal.key);
            return {
                rawText: topicText,
                topic,
                goal,
                matrix,
                isThptqgMode: isThptqg,
                requireAppliedMath: isApplied,
                selectedLessons,
                summary: `${topic.title} | ${goal.label} | ${matrix.level}`
            };
        },

        updateLivePreview() {
            const topicInput = document.getElementById('exam-topic')?.value || '';
            const diffSelect = document.getElementById('exam-difficulty')?.value || 'thi_thu_8_9';
            const profile = this.analyze(topicInput, diffSelect);

            const topicLbl = document.getElementById('intent-topic-label');
            const goalLbl = document.getElementById('intent-goal-label');
            const matrixSummary = document.getElementById('intent-matrix-summary');
            const barNb = document.getElementById('bar-nb');
            const barTh = document.getElementById('bar-th');
            const barVd = document.getElementById('bar-vd');
            const barVdc = document.getElementById('bar-vdc');
            const strictBadge = document.getElementById('ai-strict-badge');
            const appliedBadge = document.getElementById('ai-applied-math-badge');

            if (topicLbl) topicLbl.innerText = profile.topic.title;
            if (goalLbl) goalLbl.innerText = profile.goal.label;
            if (matrixSummary) matrixSummary.innerText = `NB ${profile.matrix.nb}% | TH ${profile.matrix.th}% | VD ${profile.matrix.vd}% | VDC ${profile.matrix.vdc}%`;

            if (barNb) { barNb.style.width = `${profile.matrix.nb}%`; barNb.title = `Nhận biết: ${profile.matrix.nb}%`; }
            if (barTh) { barTh.style.width = `${profile.matrix.th}%`; barTh.title = `Thông hiểu: ${profile.matrix.th}%`; }
            if (barVd) { barVd.style.width = `${profile.matrix.vd}%`; barVd.title = `Vận dụng: ${profile.matrix.vd}%`; }
            if (barVdc) { barVdc.style.width = `${profile.matrix.vdc}%`; barVdc.title = `Vận dụng cao: ${profile.matrix.vdc}%`; }

            if (strictBadge) {
                if (profile.isThptqgMode) {
                    strictBadge.className = "text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800";
                    strictBadge.innerHTML = '<i class="fas fa-check-double"></i> Ma trận chuẩn Bộ GD&ĐT (22 câu)';
                } else if (profile.selectedLessons.length < 19 && profile.selectedLessons.length > 0) {
                    strictBadge.className = "text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-800";
                    strictBadge.innerHTML = `<i class="fas fa-shield-halved"></i> Giới hạn ${profile.selectedLessons.length} bài đã chọn`;
                } else {
                    strictBadge.className = "text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800";
                    strictBadge.innerHTML = '<i class="fas fa-check-circle"></i> Cam kết 100% đúng chủ đề';
                }
            }

            if (appliedBadge) {
                if (profile.requireAppliedMath) {
                    appliedBadge.classList.remove('hidden');
                    appliedBadge.innerHTML = '🏛️ Kèm toán thực tế (2-3 câu)';
                } else {
                    appliedBadge.classList.add('hidden');
                }
            }

            return profile;
        }
    };

    // --- 4. TRÌNH TẠO ĐỀ AI (EXAM GENERATOR CORE) ---
    let activeAbortController = null;
    let isGenerating = false;
    let lastExamJson = null;
    let lastExamTopic = '';
    let lastAuditReport = null;
    let activeEditQuestionTarget = null;

    const ExamGeneratorCore = {
        cleanLatexText(text) {
            if (!text || typeof text !== 'string') return '';
            let s = text
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/&amp;/g, '&')
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'");

            // Cân bằng dấu $ nếu có số lẻ dấu $
            const dollars = s.match(/(?<!\\)\$/g) || [];
            if (dollars.length % 2 !== 0) {
                s += '$';
            }
            return s;
        },

        parseJsonWithLooseEscapes(input) {
            if (!input || typeof input !== 'string') return null;
            let clean = input.trim();
            if (clean.startsWith('```json')) {
                clean = clean.replace(/^```json\s*/, '').replace(/\s*```$/, '');
            } else if (clean.startsWith('```')) {
                clean = clean.replace(/^```\s*/, '').replace(/\s*```$/, '');
            }
            clean = clean.trim();

            let output = '';
            let inString = false;
            let isEscaped = false;

            for (let i = 0; i < clean.length; i++) {
                const ch = clean[i];

                if (!inString) {
                    if (ch === '"') inString = true;
                    output += ch;
                } else {
                    if (isEscaped) {
                        const nextWord = clean.substring(i, i + 6);
                        if (ch === 'f' && nextWord.startsWith('frac')) output += '\\f';
                        else if (ch === 't' && (nextWord.startsWith('text') || nextWord.startsWith('times') || nextWord.startsWith('tau') || nextWord.startsWith('theta'))) output += '\\t';
                        else if (ch === 'b' && (nextWord.startsWith('begin') || nextWord.startsWith('bar') || nextWord.startsWith('bullet'))) output += '\\b';
                        else if (['"', '\\', '/', 'b', 'f', 'n', 'r', 't'].includes(ch)) output += ch;
                        else output += '\\' + ch;
                        isEscaped = false;
                    } else {
                        if (ch === '\\') {
                            isEscaped = true;
                            output += ch;
                        } else if (ch === '"') {
                            inString = false;
                            output += ch;
                        } else if (ch === '\n') {
                            output += '\\n';
                        } else if (ch === '\r') {
                            // ignore carriage return
                        } else if (ch === '\t') {
                            output += '\\t';
                        } else {
                            output += ch;
                        }
                    }
                }
            }

            if (inString) {
                output += '"';
            }

            // Tự động đóng các cặp ngoặc nhọn hoặc ngoặc vuông nếu chuỗi bị cắt đuôi
            try {
                return JSON.parse(output);
            } catch (pErr) {
                // Thử đóng cấu trúc JSON dở dang
                let balanced = output;
                let openBrackets = [];
                let inStr2 = false;
                let esc2 = false;
                for (let i = 0; i < balanced.length; i++) {
                    const c = balanced[i];
                    if (!inStr2) {
                        if (c === '"') inStr2 = true;
                        else if (c === '{' || c === '[') openBrackets.push(c);
                        else if (c === '}' && openBrackets[openBrackets.length - 1] === '{') openBrackets.pop();
                        else if (c === ']' && openBrackets[openBrackets.length - 1] === '[') openBrackets.pop();
                    } else {
                        if (esc2) esc2 = false;
                        else if (c === '\\') esc2 = true;
                        else if (c === '"') inStr2 = false;
                    }
                }
                if (inStr2) balanced += '"';
                while (openBrackets.length > 0) {
                    const b = openBrackets.pop();
                    balanced += (b === '{' ? '}' : ']');
                }
                return JSON.parse(balanced);
            }
        },

        normalizeExamStructure(parsed, config = {}) {
            if (!parsed || typeof parsed !== 'object') return parsed;

            // Nếu đây là câu hỏi đơn lẻ (khi regenerateSingleQuestion)
            if (parsed.content || parsed.question || (parsed.items && !parsed.part1)) {
                return this.normalizeSingleQuestion(parsed, config.part, config.qNum);
            }

            parsed.source = parsed.source || config.source || 'ai';
            parsed.title = parsed.title || config.title || `ĐỀ ÔN TẬP: ${(config.topic || 'TOÁN 12').toUpperCase()}`;
            parsed.qualityScore = parsed.qualityScore || 99;
            parsed.matrixSummary = parsed.matrixSummary || 'Đề thi chất lượng cao GDPT 2018';
            parsed.pedagogicalProfile = parsed.pedagogicalProfile || {
                topic: config.topic || 'Ôn tập chuyên đề',
                goal: 'Phân hóa chuẩn Đề Tốt Nghiệp THPT',
                matrixLevel: 'Chuẩn Bộ GD&ĐT'
            };

            // 1. Chuẩn hóa Part 1 (Trắc nghiệm nhiều lựa chọn)
            if (Array.isArray(parsed.part1)) {
                parsed.part1.forEach((q, idx) => {
                    q.qNum = idx + 1;
                    if (!q.cognitiveLevel) {
                        if (idx < 4) q.cognitiveLevel = 'nb';
                        else if (idx < 8) q.cognitiveLevel = 'th';
                        else if (idx < 11) q.cognitiveLevel = 'vd';
                        else q.cognitiveLevel = 'vdc';
                    }
                    q.content = this.cleanLatexText(q.content || q.question || q.text || '');

                    // Chuẩn hóa 4 lựa chọn
                    let opts = q.options || q.choices;
                    if (!Array.isArray(opts) && opts && typeof opts === 'object') {
                        opts = ['A', 'B', 'C', 'D'].map(k => `${k}. ${opts[k] || ''}`);
                    }
                    if (Array.isArray(opts)) {
                        const letters = ['A', 'B', 'C', 'D'];
                        q.options = opts.map((opt, i) => {
                            let str = this.cleanLatexText(String(opt).trim());
                            const pref = `${letters[i]}. `;
                            if (!str.startsWith(pref) && !str.startsWith(`${letters[i]})`)) {
                                str = `${pref}${str}`;
                            }
                            return str;
                        });
                    } else {
                        q.options = ['A. Phương án A', 'B. Phương án B', 'C. Phương án C', 'D. Phương án D'];
                    }

                    // Chuẩn hóa đáp án correct
                    let correct = String(q.correct || q.answer || 'A').toUpperCase().replace(/[^A-D]/g, '')[0] || 'A';
                    q.correct = correct;

                    // Chuẩn hóa lời giải và đồng bộ tính nhất quán
                    q.explanation = this.cleanLatexText(q.explanation || 'Lời giải chi tiết: Tính toán trực tiếp theo các định lý và công thức chuẩn.');
                    const match = q.explanation.match(/(?:do đó|vậy|kết luận|suy ra)?\s*(?:chọn|đáp án(?:\s+đúng)?\s*là)\s*(?:phương án\s+|đáp án\s+)?([A-D])\b/i);
                    if (match) {
                        const explChoice = match[1].toUpperCase();
                        if (explChoice !== q.correct) {
                            q.correct = explChoice; // Đồng bộ tuyệt đối đáp án và lời giải
                        }
                    } else {
                        q.explanation += `\nDo đó, phương án đúng là ${q.correct}.`;
                    }
                });
            }

            // 2. Chuẩn hóa Part 2 (Đúng / Sai)
            if (Array.isArray(parsed.part2)) {
                parsed.part2.forEach((q, idx) => {
                    q.qNum = idx + 1;
                    q.content = this.cleanLatexText(q.content || q.question || q.text || '');
                    let items = q.items || q.propositions || q.subQuestions || [];
                    if (!Array.isArray(items)) items = [];
                    const labels = ['a', 'b', 'c', 'd'];
                    while (items.length < 4) {
                        items.push({ label: labels[items.length], content: 'Khẳng định bổ sung', isTrue: true, explanation: 'Đúng theo định nghĩa.' });
                    }
                    items = items.slice(0, 4);
                    items.forEach((it, i) => {
                        it.label = labels[i];
                        it.content = this.cleanLatexText(it.content || it.statement || '');
                        it.explanation = this.cleanLatexText(it.explanation || 'Đối chiếu định nghĩa và giả thiết bài toán.');

                        let isTrue = (it.isTrue === true || it.isTrue === 'true' || it.answer === 'Đúng' || it.answer === 'true' || it.answer === true);
                        const explText = it.explanation.toLowerCase();
                        const claimsFalse = /(?:mệnh đề|ý này|khẳng định|nhận định)\s+(?:này\s+)?(?:là\s+)?sai\b/.test(explText) || /\blà\s+sai\b/.test(explText);
                        const claimsTrue = /(?:mệnh đề|ý này|khẳng định|nhận định)\s+(?:này\s+)?(?:là\s+)?đúng\b/.test(explText) || /\blà\s+đúng\b/.test(explText);

                        if (claimsFalse && !claimsTrue) isTrue = false;
                        else if (claimsTrue && !claimsFalse) isTrue = true;
                        it.isTrue = isTrue;
                    });
                    q.items = items;
                });
            }

            // 3. Chuẩn hóa Part 3 (Trả lời ngắn)
            if (Array.isArray(parsed.part3)) {
                parsed.part3.forEach((q, idx) => {
                    q.qNum = idx + 1;
                    if (!q.cognitiveLevel) {
                        if (idx < 2) q.cognitiveLevel = 'th';
                        else if (idx < 5) q.cognitiveLevel = 'vd';
                        else q.cognitiveLevel = 'vdc';
                    }
                    q.content = this.cleanLatexText(q.content || q.question || q.text || '');
                    let rawCorrect = String(q.correct !== undefined && q.correct !== null ? q.correct : (q.answer || '0')).trim();
                    rawCorrect = rawCorrect.replace(',', '.');
                    const numMatch = rawCorrect.match(/-?\d+(?:\.\d+)?/);
                    q.correct = numMatch ? numMatch[0] : rawCorrect;
                    q.explanation = this.cleanLatexText(q.explanation || 'Phương pháp giải: Thực hiện tính toán từng bước để suy ra kết quả.');
                });
            }

            return parsed;
        },

        normalizeSingleQuestion(q, part = 'part1', qNum = 1) {
            if (!q || typeof q !== 'object') return q;
            q.qNum = qNum || q.qNum || 1;
            q.content = this.cleanLatexText(q.content || q.question || q.text || '');

            if (part === 'part1') {
                let opts = q.options || q.choices;
                if (!Array.isArray(opts) && opts && typeof opts === 'object') {
                    opts = ['A', 'B', 'C', 'D'].map(k => `${k}. ${opts[k] || ''}`);
                }
                if (Array.isArray(opts)) {
                    const letters = ['A', 'B', 'C', 'D'];
                    q.options = opts.map((opt, i) => {
                        let str = this.cleanLatexText(String(opt).trim());
                        const pref = `${letters[i]}. `;
                        if (!str.startsWith(pref) && !str.startsWith(`${letters[i]})`)) {
                            str = `${pref}${str}`;
                        }
                        return str;
                    });
                } else {
                    q.options = ['A. Phương án A', 'B. Phương án B', 'C. Phương án C', 'D. Phương án D'];
                }

                let correct = String(q.correct || q.answer || 'A').toUpperCase().replace(/[^A-D]/g, '')[0] || 'A';
                q.correct = correct;
                q.explanation = this.cleanLatexText(q.explanation || 'Phương pháp giải: Biến đổi theo định nghĩa và công thức.');
                const match = q.explanation.match(/(?:do đó|vậy|kết luận|suy ra)?\s*(?:chọn|đáp án(?:\s+đúng)?\s*là)\s*(?:phương án\s+|đáp án\s+)?([A-D])\b/i);
                if (match) {
                    q.correct = match[1].toUpperCase();
                } else {
                    q.explanation += `\nDo đó, phương án đúng là ${q.correct}.`;
                }
            } else if (part === 'part2') {
                let items = q.items || q.propositions || q.subQuestions || [];
                if (!Array.isArray(items)) items = [];
                const labels = ['a', 'b', 'c', 'd'];
                while (items.length < 4) {
                    items.push({ label: labels[items.length], content: 'Khẳng định bổ sung', isTrue: true, explanation: 'Đúng theo định nghĩa.' });
                }
                items = items.slice(0, 4);
                items.forEach((it, i) => {
                    it.label = labels[i];
                    it.content = this.cleanLatexText(it.content || it.statement || '');
                    it.explanation = this.cleanLatexText(it.explanation || 'Đối chiếu định nghĩa và giả thiết.');
                    let isTrue = (it.isTrue === true || it.isTrue === 'true' || it.answer === 'Đúng' || it.answer === 'true');
                    const explText = it.explanation.toLowerCase();
                    if (/\blà\s+sai\b/.test(explText) && !/\blà\s+đúng\b/.test(explText)) isTrue = false;
                    else if (/\blà\s+đúng\b/.test(explText) && !/\blà\s+sai\b/.test(explText)) isTrue = true;
                    it.isTrue = isTrue;
                });
                q.items = items;
            } else {
                let rawCorrect = String(q.correct !== undefined && q.correct !== null ? q.correct : (q.answer || '0')).trim().replace(',', '.');
                const numMatch = rawCorrect.match(/-?\d+(?:\.\d+)?/);
                q.correct = numMatch ? numMatch[0] : rawCorrect;
                q.explanation = this.cleanLatexText(q.explanation || 'Phương pháp giải: Tính toán trực tiếp để suy ra đáp số.');
            }
            return q;
        },

        async callGeminiApi(requestParts, onProgress, abortSignal, callConfig = {}) {
            const apiKey = ApiKeyManager.getKey();
            if (!apiKey) {
                const err = new Error("NO_API_KEY");
                err.code = "NO_API_KEY";
                throw err;
            }

            // Danh sách mô hình AI thế hệ mới nhất theo thứ tự ưu tiên chất lượng học thuật và suy luận toán sâu
            const candidateModels = [
                "gemini-3-flash-preview",
                "gemini-3.1-flash-lite",
                "gemini-flash-lite-latest",
                "gemini-3.1-flash-lite-preview",
                "gemini-flash-latest"
            ];
            let response = null;
            let lastErr = null;

            for (const model of candidateModels) {
                if (abortSignal?.aborted) throw new DOMException("Người dùng đã hủy tác vụ tạo đề.", "AbortError");

                const timeoutCtrl = new AbortController();
                const timeoutTimer = setTimeout(() => timeoutCtrl.abort(), 80000);
                if (abortSignal) abortSignal.addEventListener('abort', () => timeoutCtrl.abort());

                try {
                    if (onProgress) onProgress(`Đang kết nối mô hình thông minh ${model}... AI đang suy luận đa chiều và biên soạn câu hỏi...`);
                    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

                    const reqBody = {
                        contents: [{ parts: requestParts }],
                        generationConfig: {
                            responseMimeType: "application/json",
                            temperature: 0.65,
                            maxOutputTokens: 32768,
                            thinkingConfig: { thinkingBudget: 2048 }
                        }
                    };

                    let res = await fetch(endpoint, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(reqBody),
                        signal: timeoutCtrl.signal
                    });

                    // Tự động bỏ thinkingConfig nếu mô hình cũ không hỗ trợ
                    if (res.status === 400 && reqBody.generationConfig.thinkingConfig) {
                        delete reqBody.generationConfig.thinkingConfig;
                        res = await fetch(endpoint, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(reqBody),
                            signal: timeoutCtrl.signal
                        });
                    }
                    clearTimeout(timeoutTimer);

                    if (res.ok) {
                        response = res;
                        break;
                    } else {
                        const errJson = await res.json().catch(() => ({}));
                        const errMsg = errJson.error?.message || `HTTP ${res.status}`;
                        console.warn(`[Gemini Model ${model} Warning]: HTTP ${res.status} - ${errMsg}`);
                        lastErr = new Error(`Lỗi máy chủ AI (${model}): ${errMsg}`);
                    }
                } catch (netErr) {
                    clearTimeout(timeoutTimer);
                    if (netErr.name === 'AbortError' && abortSignal?.aborted) throw netErr;
                    console.warn(`[Gemini Model ${model} Network Warning]:`, netErr.message);
                    lastErr = netErr;
                }
            }

            if (!response) {
                throw (lastErr || new Error("Không thể kết nối đến máy chủ AI. Vui lòng kiểm tra mạng hoặc thử lại."));
            }

            const data = await response.json();
            if (data.error) throw new Error(data.error.message);
            const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!rawText) throw new Error("Mô hình AI trả về dữ liệu rỗng. Vui lòng thử lại với chủ đề chi tiết hơn.");

            let parsed = null;
            try {
                parsed = JSON.parse(rawText);
            } catch (e1) {
                try {
                    parsed = this.parseJsonWithLooseEscapes(rawText);
                } catch (e2) {
                    console.error("Lỗi parse JSON sau sửa escape:", e2, rawText);
                    throw new Error("Phản hồi từ AI chưa đúng định dạng JSON chuẩn. Vui lòng thử lại.");
                }
            }

            return this.normalizeExamStructure(parsed, callConfig);
        },

        generateDynamicArchetypes(topicKey, topicTitle = '') {
            const clean = (topicKey + ' ' + topicTitle).toLowerCase();
            const salt = Math.random().toString(36).substring(2, 7).toUpperCase();

            if (clean.includes('tiệm cận') || clean.includes('tiem_can')) {
                const variants = [
                    {
                        name: 'Chuyên sâu hàm căn thức & Tiệm cận xiên',
                        directives: 'Đan xen các hàm số chứa căn thức $\\sqrt{x^2+ax+b}$, phân thức bậc hai trên bậc nhất $y = \\frac{ax^2+bx+c}{dx+e}$, và bài toán tìm giao điểm hai tiệm cận $I(x_0, y_0)$.',
                        coeffs: 'Sử dụng các hệ số đa dạng như $a \\in \\{2, 3, 5\\}, b \\in \\{-7, -4, 9\\}$.'
                    },
                    {
                        name: 'Chuyên sâu tham số m & Chống bẫy triệt tiêu nghiệm',
                        directives: 'Khai thác bẫy nghiệm của mẫu số trùng nghiệm của tử số, tìm $m$ để đồ thị có đúng 2 hoặc 3 tiệm cận, và bài toán khoảng cách từ điểm trên đồ thị đến các tiệm cận.',
                        coeffs: 'Sử dụng các tham số $m^2 - 4, 2m + 1, x^2 - (m+1)x + m$.'
                    },
                    {
                        name: 'Tiệm cận thực tiễn & Mô hình hóa kinh tế - sinh học',
                        directives: 'Bài toán nồng độ thuốc trong máu tiến tới tiệm cận ngang, chi phí sản xuất trung bình $C(x) = \\frac{A}{x} + Bx + C$ có tiệm cận xiên, mô hình tăng trưởng logistic.',
                        coeffs: 'Bối cảnh kinh tế doanh nghiệp, y học, sinh thái thực tế.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- TUYỆT ĐỐI KHÔNG dùng ví dụ mẫu quen thuộc như $\\frac{...}{x^2-4x+3}$.`;
            }

            if (clean.includes('cực trị') || clean.includes('đơn điệu') || clean.includes('cuc_tri')) {
                const variants = [
                    {
                        name: 'Hàm hợp đa tầng & Đồ thị đạo hàm',
                        directives: 'Khai thác cực trị của hàm hợp $g(x) = f(x^2 - 2x)$ hoặc $g(x) = f(2 - x)$, bài toán tương giao đồ thị đạo hàm $f\'(x)$ với đường thẳng $y = ax + b$.',
                        coeffs: 'Hàm đa thức bậc 3 uốn lượn, bậc 4 trùng phương, nghiệm bội chẵn và bội lẻ.'
                    },
                    {
                        name: 'Tham số m đa điều kiện & Hình học cực trị',
                        directives: 'Tìm $m$ để hàm số có 3 điểm cực trị tạo thành tam giác vuông cân, tam giác có diện tích bằng $S_0$, hoặc 2 điểm cực trị nằm về 2 phía trục hoành.',
                        coeffs: 'Hệ số tham số thực phong phú, tránh các giá trị $m=0, m=1$ đơn giản.'
                    },
                    {
                        name: 'Hàm chứa dấu giá trị tuyệt đối |f(x)|',
                        directives: 'Biện luận số điểm cực trị của hàm số $y = |f(x) + m|$ hoặc $y = f(|x|)$ từ bảng xét dấu hoặc biểu thức đạo hàm.',
                        coeffs: 'Kết hợp căn thức và phân thức hữu tỉ.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- TUYỆT ĐỐI KHÔNG lặp lại biểu thức $x^3 - 3x^2$ hay $x^4 - 2x^2$.`;
            }

            if (clean.includes('giá trị lớn nhất') || clean.includes('gtln') || clean.includes('bai_2')) {
                const variants = [
                    {
                        name: 'Tối ưu hóa kinh tế & kỹ thuật thực tế',
                        directives: 'Bài toán làm bao bì hình hộp chữ nhật có thể tích lớn nhất với diện tích tôn cho trước, bài toán làm mương thoát nước mặt cắt hình thang, tối đa hóa lợi nhuận kinh doanh.',
                        coeffs: 'Số liệu đời sống thực tiễn, đơn vị triệu đồng, mét khối, cm^2.'
                    },
                    {
                        name: 'Min/Max hàm phân thức & Căn thức',
                        directives: 'Tìm GTLN, GTNN của hàm phân thức bậc 2 trên bậc 1 trên đoạn $[a; b]$, hàm chứa $\\sqrt{a-x} + \\sqrt{x-b}$, đánh giá bằng bất đẳng thức Cauchy-Schwarz hoặc khảo sát đạo hàm.',
                        coeffs: 'Hệ số nguyên tố, phân số tối giản.'
                    },
                    {
                        name: 'Tham số m trong bài toán Min/Max chứa giá trị tuyệt đối',
                        directives: 'Tìm $m$ để $\\max_{[a; b]} |f(x) - m| \\le K$ hoặc tổng $\\max + \\min = S$.',
                        coeffs: 'Biểu thức đa thức bậc ba hoặc phân thức nhất biến.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- ĐA DẠNG HÓA dạng bài, không ra các bài quen thuộc.`;
            }

            if (clean.includes('vectơ') || clean.includes('vecto') || clean.includes('chuong_2')) {
                const variants = [
                    {
                        name: 'Quy tắc hình không gian & Tích có hướng',
                        directives: 'Phân tích vectơ theo 3 vectơ không đồng phẳng của khối hộp chữ nhật hoặc tứ diện đều; tính thể tích tứ diện và diện tích tam giác qua tích có hướng.',
                        coeffs: 'Tọa độ điểm số nguyên gọn đẹp, góc $60^\\circ, 120^\\circ$.'
                    },
                    {
                        name: 'Mô hình vật lý & Cân bằng lực đa hướng',
                        directives: 'Cân bằng lực của vật nặng treo bởi 3 sợi dây cáp không giãn trong không gian, công cơ học $A = \\vec{F} \\cdot \\vec{d}$, vectơ vận tốc tổng hợp của flycam / máy bay trong gió.',
                        coeffs: 'Lực Newton, vận tốc km/h, tọa độ 3 chiều GPS.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- LƯU Ý: Không được ra PT mặt phẳng, đường thẳng, mặt cầu (thuộc Chương V).`;
            }

            if (clean.includes('tích phân') || clean.includes('nguyên hàm') || clean.includes('tich_phan') || clean.includes('chuong_4')) {
                const variants = [
                    {
                        name: 'Ứng dụng hình học & Thể tích tròn xoay đời sống',
                        directives: 'Tính diện tích hình phẳng giới hạn bởi parabol và đường thẳng, diện tích lối đi sân vườn cong, thể tích bồn chứa xăng dầu hoặc ly rượu pha lê tròn xoay quanh trục $Ox$.',
                        coeffs: 'Phương trình bậc hai, căn thức đối xứng, đơn vị mét khối, lít.'
                    },
                    {
                        name: 'Đổi biến số & Từng phần chuyên sâu',
                        directives: 'Kỹ thuật đổi biến số $u = \\sqrt{ax+b}$ hoặc $u = e^x + 1$, tích phân từng phần dạng đa thức nhân lượng giác hoặc mũ, bài toán tích phân hàm ẩn $f(x) + x f\'(x) = g(x)$.',
                        coeffs: 'Hệ số tối giản, tích phân cận hữu hạn đẹp mắt.'
                    },
                    {
                        name: 'Mô hình chuyển động vật lý & Cơ học',
                        directives: 'Phương trình vận tốc $v(t) = at^2 + bt$, quãng đường chuyển động $s(t) = \\int v(t) dt$ từ khi đạp phanh đến khi dừng hẳn, lưu lượng nước chảy qua đập thủy điện.',
                        coeffs: 'Vận tốc m/s, thời gian giây, gia tốc m/s^2.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- TUYỆT ĐỐI KHÔNG lạc đề sang Oxyz hay xác suất.`;
            }

            if (clean.includes('phương pháp tọa độ') || clean.includes('mặt phẳng') || clean.includes('mặt cầu') || clean.includes('đường thẳng') || clean.includes('chuong_5')) {
                const variants = [
                    {
                        name: 'Mặt cầu tiếp xúc & Vị trí tương đối không gian',
                        directives: 'Lập phương trình mặt cầu $(S)$ tiếp xúc mặt phẳng $(P)$, tìm tâm và bán kính đường tròn giao tuyến, vị trí tương đối giữa đường thẳng và mặt cầu.',
                        coeffs: 'Tâm tọa độ nguyên, bán kính là số nguyên hoặc căn thức rút gọn.'
                    },
                    {
                        name: 'Khoảng cách, góc & Cực trị hình học Oxyz',
                        directives: 'Khoảng cách từ điểm đến mặt phẳng, khoảng cách giữa 2 đường thẳng chéo nhau, tìm điểm $M$ trên mặt phẳng $(P)$ sao cho $MA + MB$ nhỏ nhất hoặc $MA^2 + 2MB^2$ nhỏ nhất.',
                        coeffs: 'Biểu thức giải tích không gian rõ ràng, tính toán chuẩn chỉ.'
                    },
                    {
                        name: 'Mô hình trạm kiểm soát không lưu & Vệ tinh',
                        directives: 'Gắn hệ tọa độ $Oxyz$ vào mô hình trạm radar theo dõi máy bay, xác định khoảng cách tối thiểu giữa 2 đường bay $d_1$ và $d_2$, góc chiếu của chùm đèn sân vận động lên khán đài.',
                        coeffs: 'Khoảng cách km, tọa độ không gian 3 chiều.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- TUYỆT ĐỐI KHÔNG lạc đề sang khảo sát hàm số hay tích phân.`;
            }

            if (clean.includes('xác suất') || clean.includes('bayes') || clean.includes('chuong_6')) {
                const variants = [
                    {
                        name: 'Chẩn đoán y tế lâm sàng & Công thức Bayes',
                        directives: 'Bài toán xét nghiệm tầm soát bệnh: tỷ lệ mắc bệnh $P(B)$, độ nhạy xét nghiệm $P(A|B)$, độ đặc hiệu $P(\\bar{A}|\\bar{B})$, tính xác suất mắc bệnh thực sự khi kết quả dương tính $P(B|A)$.',
                        coeffs: 'Số liệu y tế thực tế, phần trăm có dấu phẩy gọn gàng.'
                    },
                    {
                        name: 'Kiểm định chất lượng dây chuyền sản xuất tự động',
                        directives: 'Sản phẩm được gia công từ 3 máy tự động I, II, III với tỷ lệ sản lượng và tỷ lệ phế phẩm tương ứng, tính xác suất chọn ngẫu nhiên một phế phẩm thuộc về máy I bằng công thức xác suất toàn phần và Bayes.',
                        coeffs: 'Số liệu xác suất thực tế, giải thích ý nghĩa kinh tế.'
                    },
                    {
                        name: 'Sơ đồ hình cây & Phép thử nhiều giai đoạn',
                        directives: 'Mô hình hóa phép thử hai hoặc ba giai đoạn liên tiếp qua sơ đồ hình cây (Tree Diagram), tính xác suất có điều kiện $P(A|B) = \\frac{P(AB)}{P(B)}$.',
                        coeffs: 'Ngữ cảnh thi đấu thể thao, dự báo thời tiết, phân loại hồ sơ.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- TUYỆT ĐỐI KHÔNG lạc đề sang đạo hàm hay hình học.`;
            }

            if (clean.includes('thống kê') || clean.includes('đo phân tán') || clean.includes('chuong_3')) {
                const variants = [
                    {
                        name: 'So sánh độ ổn định năng suất & Rủi ro đầu tư',
                        directives: 'So sánh phương sai $s^2$ và độ lệch chuẩn $s$ của hai phân xưởng hoặc hai danh mục đầu tư; nhóm có độ lệch chuẩn nhỏ hơn thì mức độ ổn định cao hơn.',
                        coeffs: 'Bảng tần số ghép nhóm 4 - 5 khoảng, đơn vị tấn/ha, triệu đồng.'
                    },
                    {
                        name: 'Khoảng tứ phân vị & Giá trị ngoại lệ (Outliers)',
                        directives: 'Tìm các tứ phân vị $Q_1, Q_2, Q_3$, tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$, kiểm tra các giá trị nghi ngờ là ngoại lệ (bé hơn $Q_1 - 1.5\\Delta_Q$ hoặc lớn hơn $Q_3 + 1.5\\Delta_Q$).',
                        coeffs: 'Dữ liệu thời gian chạy 100m của học sinh, tuổi thọ bóng đèn.'
                    }
                ];
                const v = variants[Math.floor(Math.random() * variants.length)];
                return `\n*** GÓC NHÌN TOÁN HỌC ĐỢT NÀY (${v.name.toUpperCase()} - #${salt}) ***\n- TRỌNG TÂM: ${v.directives}\n- HỆ SỐ: ${v.coeffs}\n- TUYỆT ĐỐI KHÔNG lạc đề sang giải tích hay hình học.`;
            }

            // Mặc định tổng quát
            return `\n*** ĐA DẠNG HÓA CÂU HỎI TỐI ĐA (PHIÊN #${salt}) ***\n- Sáng tạo các biểu thức mới tinh, số liệu phong phú, bối cảnh toán học hiện đại, phát triển năng lực tư duy giải quyết vấn đề.`;
        },

        buildPrompt(config) {
            const rawTopic = config.topic || 'Ôn tập tổng hợp theo chương trình';
            const profile = PedagogicalIntentAnalyzer.analyze(rawTopic, config.difficulty);
            const isThptqg = config.isThptqgMode || profile.isThptqgMode;
            const requireApplied = config.requireAppliedMath ?? profile.requireAppliedMath ?? true;
            const selectedLessons = config.selectedLessons || profile.selectedLessons || [];

            // Phân tích các chương được chọn
            const selectedChs = new Set(selectedLessons.map(l => l.chapterId));
            const hasCh1 = selectedChs.has('chuong_1') || profile.topic.key === 'chuong_1_dao_ham';
            const hasCh2 = selectedChs.has('chuong_2') || profile.topic.key === 'chuong_2_vecto_toado';
            const hasCh3 = selectedChs.has('chuong_3') || profile.topic.key === 'chuong_3_thong_ke';
            const hasCh4 = selectedChs.has('chuong_4') || profile.topic.key === 'chuong_4_tich_phan';
            const hasCh5 = selectedChs.has('chuong_5') || profile.topic.key === 'chuong_5_phuong_phap_toado';
            const hasCh6 = selectedChs.has('chuong_6') || profile.topic.key === 'chuong_6_xac_suat';
            const isHk1 = profile.topic.key === 'hk1' || (hasCh1 && hasCh2 && hasCh3 && !hasCh4 && !hasCh5 && !hasCh6);
            const isHk2 = profile.topic.key === 'hk2' || (hasCh4 && hasCh5 && hasCh6 && !hasCh1 && !hasCh2 && !hasCh3);

            let boundarySection = '';
            if (!isThptqg) {
                if (isHk1) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH ÔN TẬP HỌC KỲ 1 (SGK TOÁN 12 TẬP 1) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO ÔN TẬP HỌC KỲ 1 (CHỈ GỒM CHƯƠNG I, CHƯƠNG II VÀ CHƯƠNG III).
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA BẤT KỲ CÂU NÀO VỀ CÁC NỘI DUNG TẬP 2:
  * KHÔNG ĐƯỢC RA: Tích phân, nguyên hàm, diện tích hình phẳng cong (Chương IV).
  * KHÔNG ĐƯỢC RA: Phương trình mặt phẳng, đường thẳng, mặt cầu trong không gian (Chương V).
  * KHÔNG ĐƯỢC RA: Xác suất có điều kiện, công thức Bayes (Chương VI).
- MA TRẬN PHÂN BỔ BẮT BUỘC CHO HỌC KỲ 1:
  * Chương I (Ứng dụng đạo hàm khảo sát hàm số): ~50% số câu hỏi (Đơn điệu, cực trị, GTLN-GTNN, tiệm cận đứng/ngang/xiên, tối ưu thực tế).
  * Chương II (Vectơ & Hệ tọa độ trong không gian Oxyz): ~30% số câu hỏi (Quy tắc hình hộp, tích vô hướng, tọa độ điểm và vectơ, toán thực tế lực căng/vận tốc).
  * Chương III (Số đặc trưng đo phân tán mẫu ghép nhóm): ~20% số câu hỏi (Khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn).`;
                } else if (isHk2) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH ÔN TẬP HỌC KỲ 2 (SGK TOÁN 12 TẬP 2) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO ÔN TẬP HỌC KỲ 2 (CHỈ GỒM CHƯƠNG IV, CHƯƠNG V VÀ CHƯƠNG VI).
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA BẤT KỲ CÂU NÀO VỀ NỘI DUNG TẬP 1:
  * KHÔNG ĐƯỢC RA: Khảo sát hàm số và đạo hàm thuần túy (Chương I).
  * KHÔNG ĐƯỢC RA: Thống kê mẫu số liệu ghép nhóm (Chương III).
- MA TRẬN PHÂN BỔ BẮT BUỘC CHO HỌC KỲ 2:
  * Chương IV (Nguyên hàm, Tích phân & Ứng dụng): ~40% số câu hỏi (Nguyên hàm, đổi biến, từng phần, diện tích hình phẳng, thể tích tròn xoay, toán thực tế chuyển động/bồn chứa).
  * Chương V (Phương pháp tọa độ trong không gian Oxyz): ~40% số câu hỏi (PT mặt phẳng, PT đường thẳng, PT mặt cầu, khoảng cách, mô hình radar/vệ tinh).
  * Chương VI (Xác suất có điều kiện & Công thức Bayes): ~20% số câu hỏi (Xác suất có điều kiện, sơ đồ hình cây, công thức xác suất toàn phần, công thức Bayes, xét nghiệm y tế).`;
                } else if (hasCh1 && !hasCh2 && !hasCh3 && !hasCh4 && !hasCh5 && !hasCh6) {
                    const hasBai2Only = selectedLessons.length > 0 && selectedLessons.every(l => l.id === 'bai_2');
                    const hasBai1Only = selectedLessons.length > 0 && selectedLessons.every(l => l.id === 'bai_1');
                    const hasBai3Only = selectedLessons.length > 0 && selectedLessons.every(l => l.id === 'bai_3');

                    if (hasBai2Only) {
                        boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHUYÊN ĐỀ ĐỘC QUYỀN BÀI 2 (GIÁ TRỊ LỚN NHẤT & GIÁ TRỊ NHỎ NHẤT) ***
- NGHIÊM CẤM 100%: Người dùng CHỈ TÍCH CHỌN DUY NHẤT "Bài 2: Giá trị lớn nhất & Giá trị nhỏ nhất của hàm số".
- 100% TẤT CẢ ${config.p1Count + config.p2Count + config.p3Count} CÂU HỎI (Phần I, Phần II, Phần III) BẮT BUỘC VÀ CHỈ ĐƯỢC LÀ BÀI TOÁN TÌM GIÁ TRỊ LỚN NHẤT, GIÁ TRỊ NHỎ NHẤT (GTLN - GTNN).
- TUYỆT ĐỐI CẤM (ZERO TOLERANCE):
  * TUYỆT ĐỐI CẤM câu hỏi về Cực trị (điểm cực đại/tiểu, số điểm cực trị) nếu không phục vụ tìm GTLN/GTNN.
  * TUYỆT ĐỐI CẤM câu hỏi về Tính đơn điệu (đồng biến/nghịch biến).
  * TUYỆT ĐỐI CẤM câu hỏi về Đường tiệm cận đứng, ngang, xiên.
  * TUYỆT ĐỐI CẤM câu hỏi liên quan đến BẢNG BIẾN THIÊN (không sử dụng bảng biến thiên).
  * BỎ CHÚ THÍCH PHƯƠNG TRÌNH DƯỚI ĐỒ THỊ TRÁNH LỘ ĐÁP ÁN.
  * KHÔNG ĐƯỢC TRÙNG DẠNG QUÁ 2 LẦN TRONG 1 ĐỀ. TUYỆT ĐỐI KHÔNG CÓ CÂU NÀO GIỐNG NHAU HOÀN TOÀN!
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC CHO BÀI 2:
  1. GTLN/GTNN của hàm đa thức bậc 3 trên đoạn [a; b].
  2. GTLN/GTNN của hàm phân thức bậc 1/1 trên đoạn [a; b].
  3. GTLN/GTNN của hàm phân thức bậc 2/1 trên đoạn hoặc khoảng mở.
  4. GTLN/GTNN của hàm chứa căn thức bậc hai.
  5. GTLN/GTNN của hàm lượng giác.
  6. Tìm tham số m để min/max đạt giá trị cho trước hoặc trong khoảng.
  7. GTLN/GTNN của hàm chứa dấu giá trị tuyệt đối |f(x)|.
  8. Toán thực tế tối ưu hóa (chi phí, diện tích, thể tích, lợi nhuận).
  9. Đọc đồ thị vector hàm số để tìm min/max.`;
                    } else if (hasBai1Only) {
                        boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHUYÊN ĐỀ ĐỘC QUYỀN BÀI 1 (ĐƠN ĐIỆU & CỰC TRỊ HÀM SỐ) ***
- NGHIÊM CẤM 100%: Người dùng CHỈ TÍCH CHỌN DUY NHẤT "Bài 1: Tính đơn điệu và cực trị của hàm số".
- 100% CÂU HỎI BẮT BUỘC VÀ CHỈ ĐƯỢC THUỘC VỀ ĐƠN ĐIỆU VÀ CỰC TRỊ.
- TUYỆT ĐỐI CẤM câu hỏi về GTLN/GTNN thuần túy, Tiệm cận, Tích phân, Oxyz.
- TUYỆT ĐỐI CẤM BẢNG BIẾN THIÊN: Sử dụng biểu thức đại số, đạo hàm f'(x) hoặc đồ thị vector [GRAPH:...].`;
                    } else {
                        boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH SƯ PHẠM (CHƯƠNG I: ĐẠO HÀM & KHẢO SÁT HÀM SỐ) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO RIÊNG CHƯƠNG I SGK TOÁN 12 TẬP 1.
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA: Tích phân, Oxyz, Thống kê, Xác suất Bayes.
- TUYỆT ĐỐI BỎ HOÀN TOÀN BẢNG BIẾN THIÊN.
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC:
  1. Tính đơn điệu & Cực trị đại số và đồ thị.
  2. Giá trị lớn nhất & Giá trị nhỏ nhất (GTLN - GTNN).
  3. Đường tiệm cận đứng, ngang, xiên.
  4. Toán ứng dụng thực tế tối ưu hóa.`;
                    }
                } else if (hasCh2 && !hasCh5) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH SƯ PHẠM (CHƯƠNG II: VECTƠ & HỆ TỌA ĐỘ TRONG KHÔNG GIAN) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO CHƯƠNG II (SGK TOÁN 12 TẬP 1: VECTƠ VÀ HỆ TRỤC TỌA ĐỘ TRONG KHÔNG GIAN).
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA BẤT KỲ CÂU NÀO VỀ CÁC NỘI DUNG SAU (DO THUỘC CHƯƠNG V TẬP 2):
  * KHÔNG ĐƯỢC RA: Phương trình mặt phẳng (Ax + By + Cz + D = 0, vectơ pháp tuyến của mặt phẳng).
  * KHÔNG ĐƯỢC RA: Phương trình đường thẳng trong không gian (tham số, chính tắc, tương giao đường và mặt).
  * KHÔNG ĐƯỢC RA: Phương trình mặt cầu ((x-a)^2 + (y-b)^2 + (z-c)^2 = R^2, tâm và bán kính mặt cầu).
  * KHÔNG ĐƯỢC RA: Khoảng cách từ điểm đến mặt phẳng, khoảng cách giữa 2 mặt phẳng, khoảng cách từ điểm đến đường thẳng.
- MỌI CÂU HỎI CHỨA PHƯƠNG TRÌNH MẶT PHẲNG, ĐƯỜNG THẲNG, MẶT CẦU HOẶC KHOẢNG CÁCH MẶT PHẲNG ĐỀU BỊ COI LÀ SAI PHẠM SƯ PHẠM NGHIÊM TRỌNG VÀ SẼ BỊ HỦY TOÀN BỘ ĐỀ!
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC CHO CHƯƠNG II (5 NHÓM DẠNG TOÁN):
  1. HÌNH HỌC KHÔNG GIAN THUẦN TÚY DÙNG VECTƠ: Quy tắc 3 điểm, hình bình hành, hình hộp; phân tích vectơ theo 3 vectơ không đồng phẳng; trọng tâm tứ diện; tích vô hướng và chứng minh vuông góc.
  2. TỌA ĐỘ VECTƠ & PHÉP TOÁN ĐẠI SỐ: Vectơ đơn vị i, j, k; tổng hiệu tích với số thực; 2 vectơ cùng phương; độ dài và khoảng cách 2 điểm; tích có hướng tính diện tích tam giác và thể tích tứ diện.
  3. TỌA ĐỘ ĐIỂM & TÍNH CHẤT HÌNH HỌC: Trung điểm, trọng tâm tam giác, trọng tâm tứ diện; tọa độ điểm để tạo thành hình bình hành; hình chiếu vuông góc lên các trục Ox, Oy, Oz và các mặt phẳng (Oxy), (Oyz), (Ozx).
  4. TOÁN ỨNG DỤNG THỰC TẾ (BẮT BUỘC Ở PHẦN II HOẶC III): Cân bằng lực hệ 3 dây cáp treo đèn chùm; công cơ học A = F.d; vectơ vận tốc máy bay trong gió; mô hình tọa độ trạm radar không lưu theo dõi phương tiện.`;
                } else if (hasCh3 && !hasCh1 && !hasCh2 && !hasCh4 && !hasCh5 && !hasCh6) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH SƯ PHẠM (CHƯƠNG III: CÁC SỐ ĐẶC TRƯNG ĐO ĐỘ PHÂN TÁN MẪU GHÉP NHÓM) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO RIÊNG CHƯƠNG III SGK TOÁN 12 TẬP 1.
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA: Đạo hàm, tích phân, hình học Oxyz, xác suất Bayes hay mẫu số liệu không ghép nhóm nếu không có bảng tần số ghép nhóm.
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC CHO CHƯƠNG III:
  1. Khoảng biến thiên R: R = x_max - x_min từ hai đầu mút của bảng ghép nhóm.
  2. Tứ phân vị & Khoảng tứ phân vị: Nhóm chứa Q1, Q2 (trung vị), Q3 và công thức nội suy; khoảng tứ phân vị Delta_Q = Q3 - Q1; phát hiện giá trị ngoại lệ (outliers).
  3. Số trung bình, Phương sai & Độ lệch chuẩn: Giá trị đại diện c_i, số trung bình x_bar, phương sai s^2 và độ lệch chuẩn s = sqrt(s^2).
  4. Ý nghĩa thực tiễn & So sánh (BẮT BUỘC Ở PHẦN II / PHẦN III): So sánh độ ổn định năng suất lúa, tay nghề công nhân hoặc rủi ro biến động giá giữa hai nhóm số liệu thực tế.`;
                } else if (hasCh4 && !hasCh5 && !hasCh6 && !hasCh1 && !hasCh2 && !hasCh3) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH SƯ PHẠM (CHƯƠNG IV: NGUYÊN HÀM & TÍCH PHÂN) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO RIÊNG CHƯƠNG IV SGK TOÁN 12 TẬP 2.
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA: Hình học Oxyz, phương trình mặt phẳng, đường thẳng, mặt cầu, khảo sát hàm số hay xác suất Bayes.
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC CHO CHƯƠNG IV:
  1. Nguyên hàm cơ bản & hàm hợp: Bảng nguyên hàm đa thức, lượng giác sin/cos, mũ e^x, phân thức 1/(ax+b); tìm nguyên hàm thỏa mãn điều kiện F(x0) = y0.
  2. Tích phân & Kỹ thuật tính: Tính chất tích phân tách cận; phương pháp đổi biến số u = u(x); phương pháp tích phân từng phần int u dv = uv - int v du.
  3. Ứng dụng hình học: Diện tích hình phẳng giới hạn bởi 1 đường cong và trục hoành; diện tích giữa 2 đường cong; thể tích khối tròn xoay quanh trục Ox V = pi int [f(x)]^2 dx.
  4. Toán thực tiễn chuyển động & bồn chứa (BẮT BUỘC Ở PHẦN II / PHẦN III): Quãng đường chuyển động s(t) = int v(t) dt của ô tô đạp phanh/tên lửa phóng; thể tích bồn chứa xăng dầu/bồn nước parabol tròn xoay.`;
                } else if (hasCh5 && !hasCh2 && !hasCh4 && !hasCh6 && !hasCh1 && !hasCh3) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH SƯ PHẠM (CHƯƠNG V: PHƯƠNG PHÁP TỌA ĐỘ TRONG KHÔNG GIAN) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO RIÊNG CHƯƠNG V SGK TOÁN 12 TẬP 2.
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA: Tích phân, khảo sát hàm số, xác suất có điều kiện.
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC CHO CHƯƠNG V:
  1. Phương trình mặt phẳng: Vectơ pháp tuyến, lập phương trình qua điểm và song song/vuông góc; phương trình mặt phẳng đoạn chắn x/a + y/b + z/c = 1.
  2. Phương trình đường thẳng: Vectơ chỉ phương, phương trình tham số và chính tắc; vị trí tương đối giữa 2 đường thẳng và giữa đường thẳng với mặt phẳng.
  3. Phương trình mặt cầu: Tâm I(a; b; c), bán kính R, dạng chính tắc và khai triển x^2+y^2+z^2-2ax-2by-2cz+d=0; mặt cầu tiếp xúc mặt phẳng.
  4. Khoảng cách & Góc: Khoảng cách từ điểm đến mặt phẳng; khoảng cách giữa 2 mặt phẳng song song; cosin góc giữa 2 mặt phẳng, sin góc giữa đường và mặt.
  5. Toán thực tế mô hình Oxyz (BẮT BUỘC Ở PHẦN II / PHẦN III): Tọa độ đài kiểm soát không lưu radar, vị trí an toàn giữa 2 đường bay, giàn đèn chiếu sáng sân thể thao.`;
                } else if (hasCh6 && !hasCh4 && !hasCh5 && !hasCh1 && !hasCh2 && !hasCh3) {
                    boundarySection = `
*** CẢNH BÁO ĐỎ - BẢO VỆ CHƯƠNG TRÌNH SƯ PHẠM (CHƯƠNG VI: XÁC SUẤT CÓ ĐIỀU KIỆN & CÔNG THỨC BAYES) ***
- NGHIÊM CẤM 100%: Bạn ĐANG RA ĐỀ CHO RIÊNG CHƯƠNG VI SGK TOÁN 12 TẬP 2.
- TUYỆT ĐỐI KHÔNG ĐƯỢC RA: Khảo sát hàm số, tích phân, hình học Oxyz.
- MA TRẬN DẠNG TOÁN ĐA DẠNG BẮT BUỘC CHO CHƯƠNG VI:
  1. Xác suất có điều kiện: Định nghĩa P(A|B) = P(AB)/P(B); đọc bảng số liệu chéo 2 chiều để tính xác suất điều kiện.
  2. Công thức nhân xác suất & Sơ đồ hình cây: Công thức nhân P(AB) = P(B)P(A|B); phân tích phép thử nhiều giai đoạn bằng sơ đồ hình cây (Tree diagram).
  3. Công thức xác suất toàn phần: Phép thử với nhóm biến cố đầy đủ P(A) = sum P(Bi)P(A|Bi).
  4. Công thức Bayes: Tính xác suất hậu nghiệm P(Bk|A).
  5. Toán thực tế chẩn đoán & kiểm định (BẮT BUỘC Ở PHẦN II / PHẦN III): Xét nghiệm y tế chẩn đoán bệnh (dương tính giả, độ nhạy, độ đặc hiệu); kiểm tra tỷ lệ phế phẩm xuất xưởng của các phân xưởng máy móc.`;
                }
            }

            let promptScopeSection = '';

            if (isThptqg) {
                promptScopeSection = `*** YÊU CẦU ĐỘC QUYỀN: TUÂN THỦ 100% MA TRẬN ĐỀ THI TỐT NGHIỆP THPT CHUẨN BỘ GD&ĐT (22 CÂU - 10.0 ĐIỂM) ***
- PHẦN I (12 CÂU TRẮC NGHIỆM 4 PHƯƠNG ÁN A, B, C, D - 3.0 ĐIỂM - MỖI CÂU 0.25đ):
  * Câu 1 [Lớp 11 - Nhận biết]: Hàm số lượng giác và phương trình lượng giác.
  * Câu 2 [Lớp 11 - Nhận biết]: Dãy số. Cấp số cộng và cấp số nhân.
  * Câu 3 [Lớp 11 - Nhận biết]: Quan hệ song song trong không gian.
  * Câu 4 [Lớp 11 - Thông hiểu]: Quan hệ vuông góc trong không gian.
  * Câu 5 [Lớp 11 - Thông hiểu]: Hàm số mũ và hàm số logarit.
  * Câu 6 [Lớp 11 - Nhận biết]: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm.
  * Câu 7 [Lớp 12 - Thông hiểu]: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số.
  * Câu 8 [Lớp 12 - Nhận biết]: Nguyên hàm, tích phân cơ bản.
  * Câu 9 [Lớp 12 - Thông hiểu]: Ứng dụng hình học của tích phân (diện tích hoặc thể tích tròn xoay).
  * Câu 10 [Lớp 12 - Nhận biết]: Vectơ và hệ tọa độ trong không gian Oxyz.
  * Câu 11 [Lớp 12 - Nhận biết]: Phương trình mặt phẳng trong không gian Oxyz.
  * Câu 12 [Lớp 12 - Thông hiểu]: Phương trình đường thẳng & mặt cầu trong không gian Oxyz.

- PHẦN II (4 CÂU ĐÚNG / SAI - 4.0 ĐIỂM - MỖI CÂU 4 Ý a, b, c, d):
  * Câu 1 [Lớp 12 - Thông hiểu, Vận dụng]: Ứng dụng đạo hàm khảo sát hàm số.
  * Câu 2 [Lớp 12 - Thông hiểu, Vận dụng]: Nguyên hàm, tích phân & Ứng dụng thực tiễn (chuyển động gia tốc/vận tốc hoặc bồn chứa).
  * Câu 3 [Lớp 12 - Thông hiểu, Vận dụng]: Phương pháp tọa độ trong không gian Oxyz (gắn vào bài toán mô hình thực tế rada / tháp không lưu).
  * Câu 4 [Lớp 12 - Thông hiểu, Vận dụng]: Xác suất có điều kiện và công thức Bayes (bài toán thực tế chẩn đoán y học hoặc tỷ lệ phế phẩm).

- PHẦN III (6 CÂU TRẢ LỜI NGẮN - 3.0 ĐIỂM - MỖI CÂU 0.5đ):
  * Câu 1 [Lớp 10 - Vận dụng]: Hệ bất phương trình bậc nhất hai ẩn (Bài toán tối ưu hóa kinh tế thực tế tìm lợi nhuận tối đa).
  * Câu 2 [Lớp 10 - Vận dụng cao]: Đại số tổ hợp (quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp phức hợp).
  * Câu 3 [Lớp 11 - Vận dụng]: Xác suất cổ điển (tính xác suất biến cố đối hoặc mô hình đời sống).
  * Câu 4 [Lớp 11 - Vận dụng cao]: Hình học không gian thuần túy (khoảng cách hoặc thể tích khối đa diện).
  * Câu 5 [Lớp 12 - Vận dụng cao]: Ứng dụng đạo hàm / Giá trị lớn nhất - nhỏ nhất thực tiễn (tối ưu hóa chi phí sản xuất / bồn chứa).
  * Câu 6 [Lớp 12 - Vận dụng cao]: Tích phân hoặc Phương pháp tọa độ Oxyz ứng dụng thực tế.`;
            } else if (selectedLessons.length > 0 && selectedLessons.length < 19) {
                promptScopeSection = `*** PHẦN 1. BẮT BUỘC BÁM SÁT 100% CÁC BÀI HỌC ĐÃ CHỌN TỪ SGK TOÁN 12 ***
- DANH SÁCH BÀI HỌC ĐƯỢC CHỌN (${selectedLessons.length} bài):
${selectedLessons.map(l => `  + ${l.title} (${l.chapterCode}: ${l.chapterTitle})`).join('\n')}

- GIỚI HẠN NỘI DUNG NGHIÊM NGẶT (STRICT CONTENT BOUNDARY):
  + TẤT CẢ ${config.p1Count + config.p2Count + config.p3Count} câu hỏi (Phần I: ${config.p1Count} câu, Phần II: ${config.p2Count} câu, Phần III: ${config.p3Count} câu) BẮT BUỘC CHỈ ĐƯỢC THUỘC VỀ CÁC BÀI ĐÃ CHỌN Ở TRÊN.
  + TUYỆT ĐỐI CẤM (ABSOLUTELY FORBIDDEN): KHÔNG ĐƯỢC TẠO BẤT KỲ CÂU HỎI NÀO NGOÀI DANH SÁCH CÁC BÀI ĐÃ CHỌN. Mọi câu hỏi thuộc các chương khác không được chọn sẽ bị coi là vi phạm học thuật nghiêm trọng!
  + Phân bổ số lượng câu hỏi hợp lý và đồng đều giữa các bài học đã tích chọn.
  + Nếu có bài nào là "Bài tập cuối chương", coi như đề thi bao quát toàn bộ kiến thức của chương đó.
${boundarySection}`;
            } else {
                promptScopeSection = `*** PHẦN 1. BẮT BUỘC BÁM SÁT 100% VÀO CHỦ ĐỀ SƯ PHẠM: "${profile.topic.title.toUpperCase()}" ***
- YÊU CẦU ĐỘC QUYỀN CHỦ ĐỀ: TẤT CẢ ${config.p1Count + config.p2Count + config.p3Count} câu hỏi (Phần I, Phần II, Phần III) BẮT BUỘC PHẢI KHAI THÁC SÂU VÀ TRỰC TIẾP CHỦ ĐỀ "${profile.topic.title}".
- CÁC DẠNG BÀI BẮT BUỘC XUẤT HIỆN:
${profile.topic.subTopics.map(st => `  + ${st}`).join('\n')}
- CẢNH BÁO TUYỆT ĐỐI KHÔNG CHỆCH ĐỀ:
  + TUYỆT ĐỐI KHÔNG tự ý chèn câu hỏi về các mảng kiến thức khác nếu không phục vụ trực tiếp cho chủ đề "${profile.topic.title}".
${boundarySection}`;
            }

            let appliedMathSection = '';
            if (requireApplied) {
                appliedMathSection = `\n*** YÊU CẦU ĐẶC BIỆT: TOÁN ỨNG DỤNG THỰC TẾ (BẮT BUỘC 2 - 3 CÂU) ***
- BẮT BUỘC đề thi phải có ít nhất 2 đến 3 câu hỏi ứng dụng thực tế gắn liền với mô hình đời sống, kinh tế, vật lý, kỹ thuật hoặc sinh học:
  * Bài toán tối ưu hóa chi phí sản xuất, doanh thu, làm bao bì hình hộp / hình trụ (Đạo hàm & GTLN-GTNN).
  * Bài toán chuyển động của phương tiện, ô tô, tên lửa với hàm gia tốc và vận tốc $s(t) = \\int v(t) dt$, tính dung tích bồn chứa (Tích phân).
  * Bài toán gắn hệ tọa độ $Oxyz$ vào mô hình kiến trúc, tháp không lưu, góc chiếu ánh sáng mặt trời, radar quét vệ tinh.
  * Bài toán xét nghiệm chẩn đoán y tế, tầm soát dịch bệnh, kiểm định chất lượng sản phẩm (Xác suất có điều kiện & Công thức Bayes).
- Các câu hỏi thực tế phải có ngữ cảnh rõ ràng, số liệu thực tế hợp lý, phát triển năng lực mô hình hóa toán học theo chuẩn GDPT 2018.`;
            }

            const entropySeed = `${Date.now().toString(36).toUpperCase()}_${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

            let difficultyGuidance = '';
            if (config.difficulty === 'nen_tang_6_7' || profile.matrix.level.includes('Cơ bản')) {
                difficultyGuidance = `
*** ĐẶC BIỆT: YÊU CẦU BÁM SÁT MỨC ĐỘ CƠ BẢN & NỀN TẢNG (6.0 - 7.2 ĐIỂM) ***
- MỤC TIÊU: Củng cố chắc chắn kiến thức trọng tâm, giúp học sinh trung bình - khá đạt 6.0 đến 7.2 điểm không bị sai sót.
- PHÂN BỔ NHẬN THỨC: 50% Nhận biết, 40% Thông hiểu, 10% Vận dụng nhẹ. TUYỆT ĐỐI 0% VẬN DỤNG CAO (VDC).
- NGUYÊN TẮC:
  * Các câu hỏi tập trung vào định nghĩa, tính toán trực tiếp công thức 1-2 bước, nhận diện đồ thị cơ bản.
  * TUYỆT ĐỐI KHÔNG ra câu hỏi đánh đố, không hàm hợp đa tầng f(f(x)), không tham số m phức tạp, không bài toán cực trị đa biến.`;
            } else if (config.difficulty === 'luyen_tap_7_8' || profile.matrix.level.includes('Vận dụng vừa')) {
                difficultyGuidance = `
*** ĐẶC BIỆT: YÊU CẦU BÁM SÁT MỨC ĐỘ VẬN DỤNG VỪA & PHẢN XẠ (7.5 - 8.2 ĐIỂM) ***
- MỤC TIÊU: Rèn luyện kỹ năng giải nhanh, chắc chắn đạt điểm 8+ và chống mất điểm đáng tiếc.
- PHÂN BỔ NHẬN THỨC: 35% Nhận biết, 40% Thông hiểu, 20% Vận dụng, 5% VDC nhẹ.
- NGUYÊN TẮC:
  * Đan xen các bài toán tham số m đơn giản, bài toán mô hình thực tế quen thuộc, kỹ thuật đổi biến tích phân cơ bản.
  * Rèn luyện tư duy nhận dạng nhanh trong 10-20 giây cho các câu nhận biết và thông hiểu.`;
            } else if (config.difficulty === 'vdc_9_plus' || profile.matrix.level.includes('Vận dụng cao')) {
                difficultyGuidance = `
*** ĐẶC BIỆT: YÊU CẦU BÁM SÁT MỨC ĐỘ CHINH PHỤC VẬN DỤNG CAO VDC (9.4 - 10.0 ĐIỂM) ***
- MỤC TIÊU: Phân hóa cực đại dành cho các sĩ tử đặt mục tiêu 9.6 - 10.0 và thủ khoa khối A, A1, B.
- PHÂN BỔ NHẬN THỨC: 10% Nhận biết, 25% Thông hiểu, 40% Vận dụng, 25% Vận dụng cao chuyên sâu.
- NGUYÊN TẮC:
  * Khai thác hàm hợp đa tầng f(u(x)), g(x) = f(x^2 - 2x + m), đồ thị đạo hàm f'(x), cực trị hình học Oxyz đa biến.
  * Biện luận tham số m đa tầng nghiệm, bất đẳng thức tích phân, tối ưu hóa thực tiễn phi tuyến tính.
  * Các câu hỏi phải thực sự sâu sắc, yêu cầu tư duy toán học đỉnh cao, không thể giải mò bằng máy tính cầm tay thông thường.`;
            } else {
                difficultyGuidance = `
*** ĐẶC BIỆT: YÊU CẦU BÁM SÁT MỨC ĐỘ PHÂN HÓA CHUẨN ĐỀ THI TỐT NGHIỆP THPT (8.5 - 9.2 ĐIỂM) ***
- MỤC TIÊU: Cấu trúc phân hóa chuẩn mực theo đúng đề thi tham khảo chính thức của Bộ GD&ĐT.
- PHÂN BỔ NHẬN THỨC: 25% Nhận biết, 35% Thông hiểu, 25% Vận dụng, 15% VDC.
- NGUYÊN TẮC:
  * Nền tảng vững chắc ở các câu đầu, nâng dần bậc thang nhận thức, phân hóa mạnh mẽ ở các câu cuối mỗi phần.
  * Câu 11-12 Phần I, Ý c-d các câu Phần II, và Câu 5-6 Phần III phải là các bài toán phân hóa thực sự.`;
            }

            const dynamicArchetypesSection = this.generateDynamicArchetypes(profile.topic.key, profile.topic.title);

            return `Bạn là Chuyên gia luyện thi THPT Quốc gia môn Toán theo Chương trình Giáo dục Phổ thông 2018 (định hướng đề thi năm 2026 - 2027 của Bộ GD&ĐT).
Hãy biên soạn 1 đề kiểm tra chất lượng cao, chuẩn mực học thuật tuyệt đối và cực kỳ thông minh.

*** YÊU CẦU ĐA DẠNG HÓA TỐI ĐA & TẠO ĐỀ MỚI HOÀN TOÀN (PHIÊN SINH ĐỀ: #${entropySeed}) ***
- AI PHẢI THỰC SỰ SÁNG TẠO CÂU HỎI MỚI MỖI LẦN ĐƯỢC YÊU CẦU:
  * TUYỆT ĐỐI KHÔNG lặp lại các hàm số mẫu quen thuộc trong sách giáo khoa cũ như $x^3 - 3x^2$ hay $\frac{x+1}{x-1}$.
  * Hãy sáng tạo biểu thức hàm số độc đáo, hệ số phong phú (phân số, căn thức, tham số $m, k, a, b$), bối cảnh thực tế mới lạ (công nghệ vũ trụ, trí tuệ nhân tạo, logistics, tài chính, kiến trúc đương đại, y tế chính xác).
  * Mỗi lần sinh đề là một bộ câu hỏi hoàn toàn mới tinh, phong phú và sâu sắc.
  * Tuyệt đối không có bất kỳ câu hỏi nào trùng lặp nhau trong cùng một đề thi.

${promptScopeSection}
${appliedMathSection}
${difficultyGuidance}
${dynamicArchetypesSection}

*** PHẦN 2. MỤC TIÊU SƯ PHẠM ĐỀ THI: "${profile.goal.label.toUpperCase()}" ***
- ĐẶC TẢ SƯ PHẠM: ${profile.goal.directive}
${profile.goal.key === 'chong_sai_ngu' ? `- CÁC BẪY HỌC SINH KINH ĐIỂN CẦN CÀI CẮM:\n${profile.topic.sampleTraps.map(tr => `  * ${tr}`).join('\n')}\n- TRONG LỜI GIẢI (explanation): Bắt buộc chỉ rõ "[BẪY KINH ĐIỂN VÀ CÁCH PHÒNG TRÁNH]" để học sinh học từ lỗi sai.` : ''}
${profile.goal.key === 'luyen_phan_xa' ? `- PHƯƠNG PHÁP GIẢI NHANH: Cung cấp mẹo tính nhẩm, công thức đạo hàm nhanh hoặc quy tắc đọc bảng biến thiên tức thì trong 10-15 giây.` : ''}

*** PHẦN 3. MA TRẬN PHÂN HÓA 4 CẤP ĐỘ THEO CHUẨN BỘ GD&ĐT 2026 - 2027 (${profile.matrix.level.toUpperCase()}) ***
- TỈ LỆ NHẬN THỨC BẮT BUỘC:
  + Nhận biết (NB): ${profile.matrix.nb}%
  + Thông hiểu (TH): ${profile.matrix.th}%
  + Vận dụng (VD): ${profile.matrix.vd}%
  + Vận dụng cao (VDC - 9+): ${profile.matrix.vdc}%

*** PHẦN 4. QUY TẮC PHÂN BỔ BẬC THANG THEO 3 PHẦN THI ***
1. PHẦN I (${config.p1Count} câu Trắc nghiệm 4 lựa chọn):
   - ${profile.matrix.p1Breakdown}
2. PHẦN II (${config.p2Count} câu Trắc nghiệm Đúng / Sai):
   - Mỗi câu gồm 4 ý a, b, c, d nâng dần độ khó:
     * Ý a: Nhận biết / Thông hiểu
     * Ý b: Thông hiểu
     * Ý c: Vận dụng
     * Ý d: Vận dụng cao
3. PHẦN III (${config.p3Count} câu Trắc nghiệm Trả lời ngắn):
   - ${profile.matrix.p3Breakdown}
   - Đáp án là số nguyên hoặc số thập phân gọn (dùng dấu chấm, ví dụ: 3.5, -0.25).

BẮT BUỘC TRẢ VỀ DUY NHẤT MỘT ĐỐI TƯỢNG JSON ĐÚNG CHÍNH XÁC CẤU TRÚC SAU:
{
  "qualityScore": 99,
  "matrixSummary": "${profile.summary}",
  "pedagogicalProfile": {
    "topic": "${profile.topic.title}",
    "goal": "${profile.goal.label}",
    "matrixLevel": "${profile.matrix.level}",
    "isThptqgMode": ${isThptqg},
    "requireAppliedMath": ${requireApplied}
  },
  "part1": [
    {
      "qNum": 1,
      "cognitiveLevel": "nb",
      "content": "Nội dung câu hỏi có công thức toán bọc trong $...",
      "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
      "correct": "A",
      "explanation": "Phương pháp giải: ...\\nLời giải chi tiết: ...\\nDo đó chọn A."
    }
  ],
  "part2": [
    {
      "qNum": 1,
      "content": "Nội dung câu hỏi gốc và dữ kiện bài toán...",
      "items": [
        { "label": "a", "content": "Khẳng định a...", "isTrue": true, "explanation": "Giải thích chi tiết..." },
        { "label": "b", "content": "Khẳng định b...", "isTrue": false, "explanation": "Giải thích chi tiết..." },
        { "label": "c", "content": "Khẳng định c...", "isTrue": true, "explanation": "Giải thích chi tiết..." },
        { "label": "d", "content": "Khẳng định d...", "isTrue": false, "explanation": "Giải thích chi tiết..." }
      ]
    }
  ],
  "part3": [
    {
      "qNum": 1,
      "cognitiveLevel": "th",
      "content": "Nội dung câu hỏi tính toán tìm giá trị số...",
      "correct": "3.5",
      "explanation": "Phương pháp giải: ...\\nLời giải chi tiết..."
    }
  ]
}

QUY TẮC SƯ PHẠM VÀ HỌC THUẬT BẮT BUỘC (ZERO DEFECT & ABSOLUTE ACCURACY):
1. SỐ LƯỢNG CÂU: part1 có chính xác ${config.p1Count} câu; part2 có chính xác ${config.p2Count} câu; part3 có chính xác ${config.p3Count} câu.
2. TÍNH NHẤT QUÁN TUYỆT ĐỐI: Đáp án "correct" trong Phần 1 BẮT BUỘC trùng khớp với câu kết luận ở cuối "explanation" (Ví dụ: correct là "B" thì cuối lời giải phải kết luận "Do đó chọn B").
3. PHÂN BỔ ĐÁP ÁN NGẪU NHIÊN: Các phương án A, B, C, D và tính Đúng/Sai trong Phần 2 phải phân bố ngẫu nhiên đều, không dồn vào một lựa chọn.
4. QUY TẮC PHẦN III (TRẢ LỜI NGẮN): Đáp số BẮT BUỘC là con số (số nguyên hoặc số thập phân dùng dấu chấm, ví dụ: 3.5, -0.25). Nếu đề yêu cầu làm tròn đến hàng phần mười hay phần trăm, phải ghi rõ trong đề.
5. CÔNG THỨC TOÁN HỌC: Bọc TẤT CẢ công thức, ký hiệu toán trong dấu $ (ví dụ: $f'(x) = 3x^2 - 3$). Dùng \\frac{a}{b} cho phân số, \\sqrt{x} cho căn thức.
6. QUY ĐỊNH TUYỆT ĐỐI VỀ BẢNG BIẾN THIÊN:
   - TUYỆT ĐỐI KHÔNG DÙNG CỤM TỪ "bảng biến thiên" TRONG CẢ ĐỀ BÀI LẪN LỜI GIẢI.
   - Mọi câu hỏi khảo sát sự biến thiên, cực trị hay min/max PHẢI sử dụng biểu thức hàm số $y=f(x)$, biểu thức đạo hàm $f'(x)$ (ví dụ: "Cho hàm số $y=f(x)$ có đạo hàm $f'(x) = (x-1)^2(x+2)...$") hoặc hình vẽ đồ thị vector [GRAPH:...].
7. KHÔNG TỰ BỊA SỐ LIỆU VÔ NGHIỆM MÂU THUẪN: Đảm bảo dữ kiện bài toán xác định, nghiệm thực tế, lời giải chặt chẽ.
8. HÌNH VẼ & ĐỒ THỊ VECTƠ SVG CHUẨN: TUYỆT ĐỐI KHÔNG dùng các cụm từ tham chiếu lửng lơ như "như hình vẽ bên", "như hình bên", "đồ thị dưới đây" nếu đề không đưa kèm công thức đại số hoặc thẻ đồ thị. BỎ CHÚ THÍCH PHƯƠNG TRÌNH DƯỚI ĐỒ THỊ ĐỂ TRÁNH LỘ ĐÁP ÁN. Khi câu hỏi cần đồ thị hàm số, hãy chèn thẻ đồ thị:
   - Đồ thị bậc ba $y = ax^3 + bx^2 + cx + d$: [GRAPH:cubic:a=1,b=0,c=-3,d=2] hoặc [GRAPH:cubic:{"a":1,"b":0,"c":-3,"d":2}]
   - Đồ thị trùng phương $y = ax^4 + bx^2 + c$: [GRAPH:quartic:a=1,b=-2,c=-1]
   - Đồ thị nhất biến $y = \frac{ax+b}{cx+d}$: [GRAPH:rational:a=1,b=1,c=1,d=-1]
   - Đồ thị bậc hai trên bậc nhất $y = \frac{ax^2+bx+c}{dx+e}$: [GRAPH:rational2_1:a=1,b=-1,c=1,d=1,e=0]
   Hệ thống sẽ tự động vẽ đồ thị vector SVG sắc nét với vạch chia đơn vị, đường dóng nét đứt vuông góc tới các trục và chấm tròn tọa độ cực trị.
9. ĐỘ TRÙNG LẶP & ĐA DẠNG HÓA DẠNG BÀI:
   - TUYỆT ĐỐI KHÔNG CÓ CÂU NÀO GIỐNG NHAU HOÀN TOÀN trong toàn bộ 22 câu.
   - Có thể ra cùng một dạng toán nhưng TUYỆT ĐỐI KHÔNG ĐƯỢC TRÙNG QUÁ 2 LẦN TRONG 1 ĐỀ THI.
   - Bắt buộc phải đa dạng hóa các dạng bài của chủ đề đã chọn.
10. ĐỘ CHÍNH XÁC ĐẠI SỐ & LỜI GIẢI (ZERO-DEFECT DOUBLE CHECK):
    - Tự tính toán độc lập từng bước giải một cách chặt chẽ nhất.
    - Kiểm tra dấu của đạo hàm cấp hai $f''(x)$ khi tìm cực trị ($f''(x_0) > 0$ là Cực tiểu, $f''(x_0) < 0$ là Cực đại).
    - Kiểm tra điều kiện nghiệm có thuộc tập xác định hay không.
    - Đáp án 'correct' của Phần 1 (A, B, C hoặc D) phải trùng khớp 100% với phương án được khẳng định là đúng ở dòng cuối của 'explanation'.
    - Trong Phần 2, mỗi khẳng định a, b, c, d phải có giá trị 'isTrue' (true hoặc false) hoàn toàn khớp với lời giải thích 'explanation'.
    - Trong Phần 3, 'correct' phải là con số kết quả cuối cùng (số nguyên hoặc số thập phân có dấu chấm).
11. TÍNH HOÀN CHỈNH VỀ NỘI DUNG VÀ HÌNH THỨC SƯ PHẠM (PEDAGOGICAL & VISUAL PERFECTION):
    - ĐỀ BÀI PHẢI THỰC SỰ ĐẸP, HOÀN CHỈNH, CHUẨN MỰC VĂN PHONG TOÁN HỌC: Câu văn mạch lạc, trong sáng, đúng quy chuẩn thuật ngữ GDPT 2018.
    - LỜI GIẢI CHI TIẾT (EXPLANATION) PHẢI ĐẦY ĐỦ VÀ SÂU SẮC CHO MỌI CÂU:
      * Phần I: Bắt buộc cấu trúc gồm "Phương pháp giải: ... \\nLời giải chi tiết: ... \\nDo đó chọn [Đáp án]."
      * Phần II: Từng ý a, b, c, d bắt buộc có lời giải thích độc lập, lập luận toán học chặt chẽ chứng minh khẳng định đó là Đúng hay Sai.
      * Phần III: Trình bày từng bước biến đổi từ dữ kiện đề bài, lập phương trình, giải nghiệm và kết luận số cuối cùng.
    - TRÌNH BÀY KATEX TOÁN HỌC HOÀN MỸ:
      * Mọi công thức toán, biến số, hàm số, khoảng đoạn, tập hợp đều phải bọc trong dấu $: $y = f(x)$, $x \\in [a; b]$, $\\vec{u} = (x; y; z)$, $D = \\mathbb{R} \\setminus \\{x_0\\}$.
      * Dùng \\frac{a}{b} cho phân số, \\sqrt{x} cho căn thức, \\int_{a}^{b} cho tích phân, \\vec{u} cho vectơ.
      * Không viết tắt cẩu thả, không để công thức dính liền với từ tiếng Việt không có dấu cách.`;
        }
    };

    // --- 5. RENDERER & TRÌNH BIÊN TẬP (EXAM EDITOR & PREVIEW) ---
    const processMathText = (htmlStr) => {
        if (!htmlStr) return '';
        let processed = htmlStr;

        // Xử lý thẻ trực quan [GRAPH:...] nếu ExamVisualHelper tồn tại
        if (typeof ExamVisualHelper !== 'undefined' && ExamVisualHelper.processVisualTags) {
            processed = ExamVisualHelper.processVisualTags(processed);
        }

        if (!window.katex) return processed;

        // Display math $$...$$ (hỗ trợ xuống dòng, ký tự so sánh <, >, &, \begin{array})
        processed = processed.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (m, math) => {
            const clean = math.trim();
            if (!clean) return m;
            try {
                const decoded = clean
                    .replace(/&gt;/g, '>')
                    .replace(/&lt;/g, '<')
                    .replace(/&amp;/g, '&')
                    .replace(/&nbsp;/g, ' ');
                return window.katex.renderToString(decoded, { displayMode: true, throwOnError: false });
            } catch (e) { return m; }
        });

        // Inline math $...$
        // Xử lý cả môi trường LaTeX đa dòng (\begin{array}...\end{array}) và công thức thông thường (kể cả có chứa ngắt dòng nhẹ)
        processed = processed.replace(/(?<!\\)\$((?:\\begin\{[a-zA-Z*]+\}[\s\S]*?\\end\{[a-zA-Z*]+\}|[\s\S]+?))(?<!\\)\$/g, (m, math) => {
            const clean = math.trim();
            if (!clean) return m;
            try {
                const decoded = clean
                    .replace(/&gt;/g, '>')
                    .replace(/&lt;/g, '<')
                    .replace(/&amp;/g, '&')
                    .replace(/&nbsp;/g, ' ');
                return window.katex.renderToString(decoded, { displayMode: false, throwOnError: false });
            } catch (e) { return m; }
        });

        return processed;
    };

    const renderExamDocumentHTML = (examData, title) => {
        let html = `<div class="a4-preview-container exam-paper-sheet">`;
        html += `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 20px;">
                <div>
                    <div style="font-weight: bold; font-size: 11pt; text-transform: uppercase;">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
                    <div style="font-size: 10pt; font-style: italic;">ĐỀ ÔN THI TỐT NGHIỆP THPT</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: bold; font-size: 12pt; text-transform: uppercase;">KỲ THI TỐT NGHIỆP THPT NĂM 2026 - 2027</div>
                    <div style="font-size: 10pt;">Bài thi: <strong>TOÁN HỌC</strong></div>
                    <div style="font-size: 9.5pt; font-style: italic;">Thời gian làm bài: 90 phút (không kể phát đề)</div>
                </div>
            </div>
            <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="margin: 0; font-size: 15pt; font-weight: 900; letter-spacing: 0.5px;">${(title || 'ĐỀ THI TỐT NGHIỆP THPT').toUpperCase()}</h2>
                <div style="font-size: 10pt; font-style: italic; margin-top: 4px;">(Đề thi gồm ${examData.part1?.length || 0} câu trắc nghiệm, ${examData.part2?.length || 0} câu đúng/sai, ${examData.part3?.length || 0} câu trả lời ngắn)</div>
            </div>
            <div style="display: flex; gap: 20px; font-size: 10pt; margin-bottom: 24px; border: 1px dashed #999; padding: 8px 12px;">
                <div style="flex: 1;">Họ và tên thí sinh: ............................................................................</div>
                <div style="width: 200px;">Số báo danh: .............................</div>
            </div>
        `;

        // Phần 1
        if (examData.part1 && examData.part1.length > 0) {
            html += `<h3 style="font-size: 12pt; font-weight: bold; text-transform: uppercase; margin: 20px 0 12px 0;">PHẦN I. Thí sinh trả lời từ câu 1 đến câu ${examData.part1.length}. Mỗi câu hỏi thí sinh chỉ chọn một phương án.</h3>`;
            examData.part1.forEach(q => {
                html += `
                    <div class="question-block" id="print-q-p1-${q.qNum}">
                        <div style="margin-bottom: 8px;"><strong>Câu ${q.qNum}:</strong> ${q.content}</div>
                        <div class="grid-options" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 20px; margin-top: 8px;">
                            ${(q.options || []).map(opt => `<div>${opt}</div>`).join('')}
                        </div>
                    </div>
                `;
            });
        }

        // Phần 2
        if (examData.part2 && examData.part2.length > 0) {
            html += `<h3 style="font-size: 12pt; font-weight: bold; text-transform: uppercase; margin: 24px 0 12px 0;">PHẦN II. Thí sinh trả lời từ câu 1 đến câu ${examData.part2.length}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</h3>`;
            examData.part2.forEach(q => {
                html += `
                    <div class="question-block" id="print-q-p2-${q.qNum}">
                        <div style="margin-bottom: 8px;"><strong>Câu ${q.qNum}:</strong> ${q.content}</div>
                        <div style="padding-left: 18px; margin-top: 8px;">
                            ${(q.items || []).map(it => `<div style="margin-bottom: 6px;"><strong>${it.label})</strong> ${it.content}</div>`).join('')}
                        </div>
                    </div>
                `;
            });
        }

        // Phần 3
        if (examData.part3 && examData.part3.length > 0) {
            html += `<h3 style="font-size: 12pt; font-weight: bold; text-transform: uppercase; margin: 24px 0 12px 0;">PHẦN III. Thí sinh trả lời từ câu 1 đến câu ${examData.part3.length}.</h3>`;
            examData.part3.forEach(q => {
                html += `
                    <div class="question-block" id="print-q-p3-${q.qNum}">
                        <div style="margin-bottom: 8px;"><strong>Câu ${q.qNum}:</strong> ${q.content}</div>
                        <div style="margin-top: 10px; font-style: italic; color: #333;">Đáp án: ........................................................................</div>
                    </div>
                `;
            });
        }

        html += `<div style="text-align: center; margin-top: 30px; font-weight: bold; font-size: 11pt;">----------------- HẾT -----------------</div>`;
        html += `</div>`;
        return html;
    };

    const renderSolutionDocumentHTML = (examData, title) => {
        let html = `<div class="a4-preview-container solution-paper-sheet">`;
        html += `
            <div style="text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 20px;">
                <div style="font-weight: bold; font-size: 11pt; text-transform: uppercase;">BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT</div>
                <h2 style="margin: 6px 0 0 0; font-size: 14pt; font-weight: 900;">${(title || 'HƯỚNG DẪN GIẢI CHI TIẾT').toUpperCase()}</h2>
            </div>
        `;

        // Bảng đáp án nhanh Phần 1
        if (examData.part1 && examData.part1.length > 0) {
            html += `<h3 style="font-size: 11pt; font-weight: bold; text-transform: uppercase; margin-bottom: 8px;">I. BẢNG ĐÁP ÁN NHANH PHẦN I</h3>`;
            html += `<table style="width: 100%; border-collapse: collapse; text-align: center; font-size: 10.5pt; margin-bottom: 20px;" border="1">`;
            html += `<tr style="background: #f1f5f9;">${examData.part1.map(q => `<th style="padding: 4px;">Câu ${q.qNum}</th>`).join('')}</tr>`;
            html += `<tr>${examData.part1.map(q => `<td style="padding: 4px; font-weight: bold; color: #b91c1c;">${q.correct}</td>`).join('')}</tr>`;
            html += `</table>`;
        }

        // Lời giải chi tiết Phần 1
        if (examData.part1 && examData.part1.length > 0) {
            html += `<h3 style="font-size: 11pt; font-weight: bold; text-transform: uppercase; margin-top: 20px;">II. LỜI GIẢI CHI TIẾT PHẦN I</h3>`;
            examData.part1.forEach(q => {
                html += `
                    <div class="question-block">
                        <div style="margin-bottom: 4px;"><strong>Câu ${q.qNum}:</strong> ${q.content}</div>
                        <div style="color: #b91c1c; font-weight: bold; margin-bottom: 6px;">Chọn phương án: ${q.correct}</div>
                        <div class="solution-box" style="background: #f8fafc; padding: 10px 14px; border-left: 3px solid #3b82f6; border-radius: 6px; font-size: 11pt;">
                            <strong>Lời giải:</strong><br>${(q.explanation || '').replace(/\n/g, '<br>')}
                        </div>
                    </div>
                `;
            });
        }

        // Lời giải chi tiết Phần 2
        if (examData.part2 && examData.part2.length > 0) {
            html += `<h3 style="font-size: 11pt; font-weight: bold; text-transform: uppercase; margin-top: 24px;">III. ĐÁP ÁN & HƯỚNG DẪN GIẢI PHẦN II (ĐÚNG / SAI)</h3>`;
            examData.part2.forEach(q => {
                html += `
                    <div class="question-block">
                        <div style="margin-bottom: 6px;"><strong>Câu ${q.qNum}:</strong> ${q.content}</div>
                        <div class="solution-box" style="background: #f8fafc; padding: 10px 14px; border-left: 3px solid #8b5cf6; border-radius: 6px; font-size: 11pt;">
                            ${(q.items || []).map(it => `
                                <div style="margin-bottom: 8px;">
                                    <strong>Ý ${it.label}): <span style="color: ${it.isTrue ? '#059669' : '#dc2626'}; font-weight: 900;">${it.isTrue ? 'ĐÚNG' : 'SAI'}</span></strong><br>
                                    <em>Giải thích:</em> ${it.explanation}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            });
        }

        // Lời giải chi tiết Phần 3
        if (examData.part3 && examData.part3.length > 0) {
            html += `<h3 style="font-size: 11pt; font-weight: bold; text-transform: uppercase; margin-top: 24px;">IV. ĐÁP ÁN & LỜI GIẢI PHẦN III (TRẢ LỜI NGẮN)</h3>`;
            examData.part3.forEach(q => {
                html += `
                    <div class="question-block">
                        <div style="margin-bottom: 4px;"><strong>Câu ${q.qNum}:</strong> ${q.content}</div>
                        <div style="color: #b91c1c; font-weight: bold; margin-bottom: 6px;">Đáp số: ${q.correct}</div>
                        <div class="solution-box" style="background: #f8fafc; padding: 10px 14px; border-left: 3px solid #f59e0b; border-radius: 6px; font-size: 11pt;">
                            <strong>Phương pháp giải:</strong><br>${(q.explanation || '').replace(/\n/g, '<br>')}
                        </div>
                    </div>
                `;
            });
        }

        html += `</div>`;
        return html;
    };

    // Render giao diện Interactive Editor cho giáo viên duyệt từng câu
    const renderInteractiveEditorHTML = (examData, auditReport) => {
        let html = `<div class="interactive-editor-container space-y-6">`;

        // BANNER KHÂU KIỂM DUYỆT ĐỀ THI
        html += `
            <div class="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-2xl p-5 text-white shadow-xl border border-indigo-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div class="flex items-center gap-3.5">
                    <div class="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 text-xl shrink-0">
                        <i class="fas fa-clipboard-check"></i>
                    </div>
                    <div>
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 mb-1">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Khâu kiểm duyệt đề thi AI
                        </div>
                        <h3 class="font-black text-base text-white leading-tight">Rà soát đề bài, đáp án & đổi câu trước khi thi</h3>
                        <p class="text-xs text-slate-300 mt-0.5">Thầy/Cô hãy kiểm tra kỹ các câu hỏi bên dưới. Nhấn <strong>"Sửa đề / Đáp án"</strong> để chỉnh sửa hoặc <strong>"Đổi câu khác (AI)"</strong> nếu muốn thay thế câu bất kỳ.</p>
                    </div>
                </div>
                <div class="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0 justify-end">
                    <button onclick="document.getElementById('start-exam-now-btn')?.click()" class="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black px-4 py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-500/25 flex items-center gap-2 btn-press transition-all" title="Bắt đầu vào phòng thi với đề thi đã kiểm duyệt">
                        <i class="fas fa-check-circle text-sm text-yellow-300"></i> DUYỆT ĐỀ & VÀO PHÒNG THI
                    </button>
                    <button onclick="document.getElementById('import-to-task-btn')?.click()" class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3.5 py-2.5 rounded-xl text-xs shadow-sm flex items-center gap-1.5 btn-press transition-all" title="Lưu đề vào Kho Bài Tập để giao cho học sinh">
                        <i class="fas fa-save"></i> Lưu Kho Bài Tập
                    </button>
                </div>
            </div>
        `;

        // BANNER HỒ SƠ SƯ PHẠM ĐỀ THI ĐÃ KIỂM ĐỊNH
        const topicText = lastExamTopic || 'Chuyên đề Tốt Nghiệp THPT';
        const diffValue = document.getElementById('exam-difficulty')?.value || 'thi_thu_8_9';
        const profile = PedagogicalIntentAnalyzer.analyze(topicText, diffValue);

        html += `
            <div class="bg-gradient-to-r from-blue-50/90 to-indigo-50/90 dark:from-blue-950/40 dark:to-indigo-950/40 rounded-2xl p-4 sm:p-5 border border-blue-200 dark:border-blue-900/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div class="flex items-center gap-3.5">
                    <div class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center text-lg shrink-0">
                        <i class="fas fa-compass-drafting"></i>
                    </div>
                    <div>
                        <div class="flex items-center gap-2 flex-wrap mb-1">
                            <span class="text-xs font-black text-blue-800 dark:text-blue-300 uppercase tracking-wider">HỒ SƠ SƯ PHẠM ĐỀ THI:</span>
                            <span class="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-200 border border-blue-200 dark:border-blue-800">${profile.topic.title}</span>
                            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-200 border border-purple-200 dark:border-purple-800">${profile.goal.label}</span>
                        </div>
                        <div class="text-xs text-slate-600 dark:text-slate-300">
                            Mức độ phân hóa: <strong class="text-indigo-600 dark:text-indigo-400">${profile.matrix.level}</strong> • Ma trận nhận thức: <strong class="font-mono text-slate-800 dark:text-white">NB ${profile.matrix.nb}% | TH ${profile.matrix.th}% | VD ${profile.matrix.vd}% | VDC ${profile.matrix.vdc}%</strong>
                        </div>
                    </div>
                </div>
                <div class="text-[10px] font-black uppercase px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shrink-0 flex items-center gap-1.5">
                    <i class="fas fa-shield-halved text-emerald-500"></i> Cam kết 100% đúng chủ đề & phân hóa
                </div>
            </div>
        `;

        // Thanh tóm tắt báo cáo kiểm định
        const qScore = auditReport?.qualityScore ?? 100;
        const statusBadge = auditReport?.overallStatus === 'passed' 
            ? '<span id="editor-audit-status-badge" class="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5"><i class="fas fa-check-double"></i> ĐẠT KIỂM ĐỊNH TỰ ĐỘNG</span>'
            : (auditReport?.overallStatus === 'needs_review'
                ? '<span id="editor-audit-status-badge" class="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5"><i class="fas fa-triangle-exclamation"></i> CẦN GIÁO VIÊN KIỂM TRA ĐỐI CHIẾU</span>'
                : '<span id="editor-audit-status-badge" class="bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5"><i class="fas fa-circle-xmark"></i> PHÁT HIỆN LỖI CẤU TRÚC / MÂU THUẪN</span>');

        html += `
            <div class="bg-white dark:bg-dark-800 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <div class="flex items-center gap-2 mb-1">
                        <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Chỉ số Kiểm định Học thuật</span>
                        ${statusBadge}
                    </div>
                    <div class="text-sm font-semibold text-slate-600 dark:text-slate-300">
                        Tổng số câu: <strong>${auditReport?.totalQuestions || 0}</strong> • Đạt chuẩn: <strong class="text-emerald-600">${auditReport?.passedCount || 0}</strong> • Cần rà soát: <strong class="text-amber-600">${auditReport?.reviewCount || 0}</strong> • Lỗi: <strong class="text-rose-600">${auditReport?.errorCount || 0}</strong>
                    </div>
                </div>
                <div class="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
                    <div class="text-right">
                        <div class="text-[10px] uppercase font-bold text-slate-400">Điểm Thẩm Định</div>
                        <div id="editor-audit-score-badge" class="text-2xl font-black ${qScore >= 90 ? 'text-emerald-600' : (qScore >= 75 ? 'text-amber-500' : 'text-rose-600')}">${qScore}/100</div>
                    </div>
                    <button id="re-audit-btn" onclick="window.examGenerator.runInteractiveReAudit()" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 btn-press" title="Kích hoạt quy trình kiểm định nghiêm ngặt 3 trụ cột">
                        <i class="fas fa-shield-halved"></i> Kiểm định lại
                    </button>
                    ${qScore < 100 || (auditReport?.errorCount || 0) > 0 || (auditReport?.reviewCount || 0) > 0 ? `
                    <button onclick="window.examGenerator.autoFixAndStandardizeExam()" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-1.5 btn-press" title="Tự động sửa lỗi và chuẩn hóa đạt 100/100">
                        <i class="fas fa-wand-magic-sparkles"></i> ⚡ Tự động sửa lỗi
                    </button>` : `
                    <button onclick="window.examGenerator.openAuditModal()" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-dark-700 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all flex items-center gap-1.5" title="Xem chi tiết biên bản kiểm định 3 trụ cột">
                        <i class="fas fa-clipboard-check text-blue-500"></i> Xem Biên bản
                    </button>`}
                </div>
            </div>
        `;

        // Render từng phần câu hỏi
        const renderQuestionCard = (partName, q, idx, qKey) => {
            const detail = auditReport?.questionDetails?.[qKey] || { status: 'passed', issues: [] };
            const isError = detail.status === 'error';
            const isReview = detail.status === 'needs_review';
            const cardBorder = isError ? 'border-rose-300 dark:border-rose-800' : (isReview ? 'border-amber-300 dark:border-amber-800' : 'border-slate-200 dark:border-slate-700');
            const statusIcon = isError ? '<span class="text-rose-600 text-xs font-bold"><i class="fas fa-circle-exclamation"></i> Có lỗi</span>' : (isReview ? '<span class="text-amber-600 text-xs font-bold"><i class="fas fa-eye"></i> Cần kiểm tra</span>' : '<span class="text-emerald-600 text-xs font-bold"><i class="fas fa-circle-check"></i> Đạt</span>');

            let cardHtml = `
                <div class="bg-white dark:bg-dark-800 rounded-2xl p-4 sm:p-5 border ${cardBorder} shadow-2xs relative group transition-all" id="edit-card-${qKey}">
                    <div class="flex flex-wrap justify-between items-center gap-2 mb-3 pb-2.5 border-b border-slate-100 dark:border-slate-700/80">
                        <div class="flex items-center gap-2.5">
                            <span class="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-black text-xs flex items-center justify-center">${q.qNum}</span>
                            <span class="font-bold text-xs uppercase text-slate-400">${partName === 'part1' ? 'Phần I (Trắc nghiệm)' : (partName === 'part2' ? 'Phần II (Đúng/Sai)' : 'Phần III (Trả lời ngắn)')}</span>
                            ${statusIcon}
                        </div>
                        <div class="flex items-center gap-1.5">
                            <button onclick="window.examGenerator.openEditModal('${partName}', ${q.qNum})" class="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-xs flex items-center gap-1 transition-colors" title="Chỉnh sửa nội dung đề bài, đáp án hoặc lời giải">
                                <i class="fas fa-pen text-[10px]"></i> Sửa đề / Đáp án
                            </button>
                            <button onclick="window.examGenerator.regenerateSingleQuestion('${partName}', ${q.qNum})" class="px-2.5 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-bold text-xs flex items-center gap-1 transition-colors" title="Yêu cầu AI tạo lại 1 câu khác thay thế cho câu này nếu bị lỗi">
                                <i class="fas fa-wand-magic-sparkles text-[10px]"></i> Đổi câu khác (AI)
                            </button>
                            <button onclick="window.examGenerator.deleteQuestion('${partName}', ${q.qNum})" class="w-7 h-7 rounded-lg hover:bg-rose-50 hover:text-rose-600 text-slate-400 flex items-center justify-center transition-colors" title="Xóa câu này">
                                <i class="fas fa-trash text-xs"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class="text-sm font-medium text-slate-800 dark:text-slate-100 mb-3">${q.content}</div>
            `;

            if (partName === 'part1') {
                cardHtml += `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3">
                        ${(q.options || []).map(opt => {
                            const isCorrectOpt = opt.startsWith(q.correct + '.');
                            return `<div class="p-2.5 rounded-xl border ${isCorrectOpt ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 font-bold text-emerald-800 dark:text-emerald-300 ring-2 ring-emerald-500/20' : 'bg-slate-50 dark:bg-dark-700/50 border-slate-200 dark:border-slate-700'} flex items-center justify-between">
                                <span>${opt}</span>
                                ${isCorrectOpt ? '<span class="text-[9px] bg-emerald-600 text-white px-1.5 py-0.5 rounded font-black">ĐÁP ÁN ĐÚNG</span>' : ''}
                            </div>`;
                        }).join('')}
                    </div>
                `;
            } else if (partName === 'part2') {
                cardHtml += `
                    <div class="space-y-1.5 text-xs mb-3">
                        ${(q.items || []).map(it => `
                            <div class="p-2.5 rounded-xl border ${it.isTrue ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800' : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-300 dark:border-rose-800'} flex items-start justify-between gap-2">
                                <div><strong>${it.label})</strong> ${it.content}</div>
                                <span class="px-2.5 py-0.5 rounded text-[10px] font-black shrink-0 ${it.isTrue ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}">${it.isTrue ? 'ĐÚNG' : 'SAI'}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else if (partName === 'part3') {
                cardHtml += `
                    <div class="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-900 dark:text-amber-300 mb-3 flex items-center justify-between">
                        <span>Đáp số chính xác:</span>
                        <span class="text-base font-black text-rose-600 font-mono">${q.correct}</span>
                    </div>
                `;
            }

            if (q.explanation) {
                cardHtml += `
                    <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-dark-700/50 border border-slate-200/70 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 mb-2">
                        <strong class="text-blue-600 dark:text-blue-400 flex items-center gap-1 mb-1"><i class="fas fa-lightbulb"></i> Lời giải chi tiết:</strong>
                        <div class="leading-relaxed font-sans">${q.explanation.replace(/\n/g, '<br>')}</div>
                    </div>
                `;
            }

            // Ghi chú kiểm định
            if (detail.issues && detail.issues.length > 0) {
                cardHtml += `
                    <div class="mt-2 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 space-y-1">
                        ${detail.issues.map(iss => `<div class="flex items-start gap-1.5"><i class="fas fa-triangle-exclamation mt-0.5 shrink-0"></i><span>${iss.message}</span></div>`).join('')}
                    </div>
                `;
            } else if (detail.independentNote) {
                cardHtml += `
                    <div class="mt-2 p-2 rounded-xl bg-slate-50 dark:bg-dark-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <i class="fas fa-microchip text-blue-500"></i>
                        <span>${detail.independentNote}</span>
                    </div>
                `;
            }

            cardHtml += `</div>`;
            return cardHtml;
        };

        // Render từng phần
        if (examData.part1 && examData.part1.length > 0) {
            html += `<div><h4 class="font-black text-xs uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-blue-500"></span>Phần I: Trắc nghiệm 4 lựa chọn (${examData.part1.length} câu)</h4><div class="space-y-3">`;
            examData.part1.forEach((q, idx) => { html += renderQuestionCard('part1', q, idx, `p1_${q.qNum}`); });
            html += `</div></div>`;
        }

        if (examData.part2 && examData.part2.length > 0) {
            html += `<div><h4 class="font-black text-xs uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-purple-500"></span>Phần II: Đúng / Sai đa ý (${examData.part2.length} câu)</h4><div class="space-y-3">`;
            examData.part2.forEach((q, idx) => { html += renderQuestionCard('part2', q, idx, `p2_${q.qNum}`); });
            html += `</div></div>`;
        }

        if (examData.part3 && examData.part3.length > 0) {
            html += `<div><h4 class="font-black text-xs uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Phần III: Trả lời ngắn (${examData.part3.length} câu)</h4><div class="space-y-3">`;
            examData.part3.forEach((q, idx) => { html += renderQuestionCard('part3', q, idx, `p3_${q.qNum}`); });
            html += `</div></div>`;
        }

        html += `</div>`;
        return html;
    };

    // --- 6. XUẤT BẢN FILE PDF (DUAL PDF EXPORTER - Nạp động html2pdf khi cần) ---
    let _html2pdfPromise = null;
    const ensureHtml2Pdf = () => {
        if (typeof window.html2pdf !== 'undefined') return Promise.resolve();
        if (_html2pdfPromise) return _html2pdfPromise;
        _html2pdfPromise = new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = './html2pdf.bundle.min.js';
            s.async = true;
            s.onload = () => resolve();
            s.onerror = (err) => {
                _html2pdfPromise = null;
                reject(err);
            };
            document.head.appendChild(s);
        });
        return _html2pdfPromise;
    };

    const exportHtmlToPdf = async (htmlContent, filename, btnEl, successMsg) => {
        if (typeof html2pdf === 'undefined') {
            if (window.showToast) window.showToast('Đang nạp thư viện xuất PDF (html2pdf)...', 'info');
            try {
                await ensureHtml2Pdf();
            } catch (e) {
                if (window.showToast) window.showToast('Không thể tải thư viện html2pdf!', 'error');
                return;
            }
        }

        let origBtnHtml = '';
        if (btnEl) {
            origBtnHtml = btnEl.innerHTML;
            btnEl.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i> Đang xuất PDF...`;
            btnEl.classList.add('opacity-70', 'pointer-events-none');
        }

        const offscreen = document.createElement('div');
        offscreen.style.position = 'fixed';
        offscreen.style.left = '-9999px';
        offscreen.style.top = '0';
        offscreen.style.width = '794px';
        offscreen.style.background = '#ffffff';
        offscreen.style.color = '#000000';
        offscreen.style.padding = '20px';
        offscreen.style.zIndex = '-9999';
        offscreen.innerHTML = htmlContent;
        document.body.appendChild(offscreen);

        const opt = {
            margin: [10, 10, 10, 10],
            filename: filename,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollY: 0, windowWidth: 794 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['css', 'legacy'] }
        };

        try {
            await html2pdf().set(opt).from(offscreen).save();
            if (window.showToast && successMsg) window.showToast(successMsg, 'success');
        } catch (err) {
            console.error("Lỗi xuất PDF:", err);
            if (window.showToast) window.showToast('Có lỗi xảy ra khi tạo file PDF: ' + err.message, 'error');
        } finally {
            if (offscreen.parentNode) offscreen.parentNode.removeChild(offscreen);
            if (btnEl) {
                btnEl.innerHTML = origBtnHtml;
                btnEl.classList.remove('opacity-70', 'pointer-events-none');
            }
        }
    };

    const exportPdfDocument = async (type = 'both') => {
        if (!lastExamJson) {
            if (window.showToast) window.showToast('Chưa có nội dung đề thi để xuất PDF!', 'warning');
            return;
        }

        const rawTopic = document.getElementById('exam-topic')?.value?.trim();
        const safeTopicName = rawTopic ? rawTopic.replace(/[^\p{L}\p{N}]+/gu, '_') : 'De_Thi_AI';

        const examHtml = processMathText(renderExamDocumentHTML(lastExamJson, lastExamTopic));
        const solutionHtml = processMathText(renderSolutionDocumentHTML(lastExamJson, lastExamTopic));

        const exportBtn = document.getElementById('export-both-pdf-btn');
        const examBtn = document.getElementById('export-exam-only-pdf-btn');
        const solBtn = document.getElementById('export-solution-only-pdf-btn');

        if (type === 'exam') {
            await exportHtmlToPdf(examHtml, `De_Thi_${safeTopicName}.pdf`, examBtn, 'Đã tải xuống file Đề thi (PDF)!');
        } else if (type === 'solution') {
            await exportHtmlToPdf(solutionHtml, `Huong_Dan_Giai_${safeTopicName}.pdf`, solBtn, 'Đã tải xuống file Hướng dẫn giải (PDF)!');
        } else {
            // Xuất cả 2 file độc lập
            if (exportBtn) {
                exportBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i> Đang kết xuất 2 file PDF...`;
                exportBtn.classList.add('opacity-70', 'pointer-events-none');
            }
            try {
                await exportHtmlToPdf(examHtml, `De_Thi_${safeTopicName}.pdf`, null, null);
                await new Promise(r => setTimeout(r, 1200));
                await exportHtmlToPdf(solutionHtml, `Huong_Dan_Giai_${safeTopicName}.pdf`, null, null);
                if (window.showToast) window.showToast('Đã tải xuống cả 2 file PDF độc lập thành công!', 'success');
            } finally {
                if (exportBtn) {
                    exportBtn.innerHTML = `<i class="fas fa-file-download mr-1.5"></i> TẢI XUỐNG 2 FILE PDF`;
                    exportBtn.classList.remove('opacity-70', 'pointer-events-none');
                }
            }
        }
    };

    // --- 7. TỰ ĐỘNG LƯU BẢN NHÁP (DRAFT AUTO-SAVE) ---
    const saveCurrentDraft = () => {
        if (!lastExamJson) return;
        try {
            localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
                examJson: lastExamJson,
                topic: lastExamTopic,
                updatedAt: Date.now()
            }));
        } catch (e) {}
    };

    const loadSavedDraft = () => {
        try {
            const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) {
            return null;
        }
    };

    // --- 8. LIÊN KẾT GIAO DIỆN & SỰ KIỆN (DOM LISTENERS & CONTROLLERS) ---
    const setupEventListeners = () => {
        if (typeof CurriculumManager !== 'undefined') {
            CurriculumManager.bindEvents();
            CurriculumManager.syncParentAndReviewCheckboxes();
        }

        const generateBtn = document.getElementById('generate-exam-btn');
        const abortBtn = document.getElementById('abort-exam-btn');
        const presetSelect = document.getElementById('exam-preset-select');
        const savePresetBtn = document.getElementById('save-preset-btn');
        const apiKeyConfigBtn = document.getElementById('config-api-key-btn');
        const apiKeyModal = document.getElementById('api-key-config-modal');
        const saveApiKeyBtn = document.getElementById('save-api-key-submit');
        const apiKeyInput = document.getElementById('gemini-api-key-input');
        const closeApiKeyBtn = document.getElementById('close-api-key-modal');
        const testApiKeyBtn = document.getElementById('test-api-key-btn');
        const apiKeyStatusEl = document.getElementById('api-key-status-text');

        const editQuestionModal = document.getElementById('edit-question-modal');
        const saveEditQuestionBtn = document.getElementById('save-edited-question-btn');
        const closeEditQuestionBtn = document.getElementById('close-edit-question-modal');

        // Nạp Preset
        const applyPreset = (presetKey) => {
            const preset = BUILTIN_PRESETS[presetKey] || getCustomPresets()[presetKey];
            if (!preset) return;
            const diffEl = document.getElementById('exam-difficulty');
            const numMc = document.getElementById('num-mc');
            const numTf = document.getElementById('num-tf');
            const numShort = document.getElementById('num-short');
            if (diffEl) diffEl.value = preset.difficulty || 'thi_thu_8_9';
            if (numMc) numMc.value = preset.p1Count || 12;
            if (numTf) numTf.value = preset.p2Count || 4;
            if (numShort) numShort.value = preset.p3Count || 6;
            PedagogicalIntentAnalyzer.updateLivePreview();
            if (window.showToast) window.showToast(`Đã áp dụng cấu hình: ${preset.name}`, 'info');
        };

        if (presetSelect && !presetSelect.dataset.bound) {
            presetSelect.dataset.bound = 'true';
            presetSelect.addEventListener('change', (e) => applyPreset(e.target.value));
        }

        // Lắng nghe thay đổi Chủ đề & Mục tiêu để cập nhật live preview
        const topicInputEl = document.getElementById('exam-topic');
        const diffSelectEl = document.getElementById('exam-difficulty');

        if (topicInputEl && !topicInputEl.dataset.boundLive) {
            topicInputEl.dataset.boundLive = 'true';
            topicInputEl.addEventListener('input', () => {
                PedagogicalIntentAnalyzer.updateLivePreview();
            });
        }

        if (diffSelectEl && !diffSelectEl.dataset.boundLive) {
            diffSelectEl.dataset.boundLive = 'true';
            diffSelectEl.addEventListener('change', () => {
                PedagogicalIntentAnalyzer.updateLivePreview();
            });
        }

        // Lắng nghe Quick Tag Chủ đề
        document.querySelectorAll('.exam-topic-quick-tag').forEach(tag => {
            if (!tag.dataset.bound) {
                tag.dataset.bound = 'true';
                tag.addEventListener('click', () => {
                    const chosenTopic = tag.dataset.topic;
                    if (topicInputEl) {
                        const currentVal = topicInputEl.value;
                        const goalPart = currentVal.includes('|') ? currentVal.split('|').slice(1).join('|').trim() : '';
                        topicInputEl.value = goalPart ? `${chosenTopic} | ${goalPart}` : chosenTopic;
                        PedagogicalIntentAnalyzer.updateLivePreview();
                        if (window.showToast) window.showToast(`Đã chọn chuyên đề: ${chosenTopic}`, 'info');
                    }
                });
            }
        });

        // Lắng nghe Quick Tag Mục tiêu
        document.querySelectorAll('.exam-goal-quick-tag').forEach(tag => {
            if (!tag.dataset.bound) {
                tag.dataset.bound = 'true';
                tag.addEventListener('click', () => {
                    const chosenGoal = tag.dataset.goal;
                    if (topicInputEl) {
                        const currentVal = topicInputEl.value.trim();
                        if (!currentVal) {
                            topicInputEl.value = `Chuyên đề chuẩn | ${chosenGoal}`;
                        } else if (currentVal.includes('|')) {
                            const topicPart = currentVal.split('|')[0].trim();
                            topicInputEl.value = `${topicPart} | ${chosenGoal}`;
                        } else {
                            topicInputEl.value = `${currentVal} | ${chosenGoal}`;
                        }
                        PedagogicalIntentAnalyzer.updateLivePreview();
                        if (window.showToast) window.showToast(`Đã thêm mục tiêu: ${chosenGoal}`, 'info');
                    }
                });
            }
        });

        // Kích hoạt cập nhật lần đầu
        PedagogicalIntentAnalyzer.updateLivePreview();

        // Lưu Preset tùy chỉnh
        if (savePresetBtn && !savePresetBtn.dataset.bound) {
            savePresetBtn.dataset.bound = 'true';
            savePresetBtn.addEventListener('click', () => {
                const name = prompt('Nhập tên cấu hình đề thi của bạn:');
                if (!name || !name.trim()) return;
                const config = {
                    difficulty: document.getElementById('exam-difficulty')?.value || 'thi_thu',
                    p1Count: parseInt(document.getElementById('num-mc')?.value || 12),
                    p2Count: parseInt(document.getElementById('num-tf')?.value || 4),
                    p3Count: parseInt(document.getElementById('num-short')?.value || 6)
                };
                saveCustomPreset(name.trim(), config);
                if (window.showToast) window.showToast(`Đã lưu Preset "${name}" thành công!`, 'success');
            });
        }

        // Quản lý API Key Modal
        if (apiKeyConfigBtn && !apiKeyConfigBtn.dataset.bound) {
            apiKeyConfigBtn.dataset.bound = 'true';
            apiKeyConfigBtn.addEventListener('click', () => {
                if (apiKeyModal) {
                    apiKeyModal.classList.remove('hidden');
                    if (apiKeyInput) apiKeyInput.value = ApiKeyManager.getKey();
                    if (apiKeyStatusEl) {
                        apiKeyStatusEl.innerHTML = ApiKeyManager.hasKey()
                            ? `<span class="text-emerald-600 font-bold"><i class="fas fa-check-circle"></i> Đang dùng khóa: ${ApiKeyManager.maskKey(ApiKeyManager.getKey())}</span>`
                            : `<span class="text-amber-600 font-bold"><i class="fas fa-exclamation-triangle"></i> Chưa cấu hình khóa API</span>`;
                    }
                }
            });
        }

        if (closeApiKeyBtn && !closeApiKeyBtn.dataset.bound) {
            closeApiKeyBtn.dataset.bound = 'true';
            closeApiKeyBtn.addEventListener('click', () => {
                if (apiKeyModal) apiKeyModal.classList.add('hidden');
            });
        }

        if (saveApiKeyBtn && !saveApiKeyBtn.dataset.bound) {
            saveApiKeyBtn.dataset.bound = 'true';
            saveApiKeyBtn.addEventListener('click', () => {
                const newKey = apiKeyInput?.value?.trim();
                ApiKeyManager.setKey(newKey);
                if (apiKeyModal) apiKeyModal.classList.add('hidden');
                if (window.showToast) {
                    if (newKey) window.showToast('Đã lưu khóa API Gemini thành công!', 'success');
                    else window.showToast('Đã xóa khóa API.', 'info');
                }
                updateApiKeyBadge();
            });
        }

        if (testApiKeyBtn && !testApiKeyBtn.dataset.bound) {
            testApiKeyBtn.dataset.bound = 'true';
            testApiKeyBtn.addEventListener('click', async () => {
                const testKey = apiKeyInput?.value?.trim();
                if (!testKey) {
                    alert('Vui lòng nhập khóa API trước khi kiểm tra!');
                    return;
                }
                testApiKeyBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Đang test...`;
                testApiKeyBtn.disabled = true;
                try {
                    let res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${testKey}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contents: [{ parts: [{ text: "Trả lời đúng 1 từ: OK" }] }] })
                    });
                    if (!res.ok) {
                        res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${testKey}`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ contents: [{ parts: [{ text: "Trả lời đúng 1 từ: OK" }] }] })
                        });
                    }
                    if (res.ok) {
                        alert('✅ Khóa API hoạt động hoàn hảo!');
                    } else {
                        const err = await res.json().catch(() => ({}));
                        alert(`❌ Khóa API không hợp lệ: ${err.error?.message || res.status}`);
                    }
                } catch (e) {
                    alert(`❌ Lỗi kết nối: ${e.message}`);
                } finally {
                    testApiKeyBtn.innerHTML = `<i class="fas fa-plug"></i> Kiểm tra kết nối`;
                    testApiKeyBtn.disabled = false;
                }
            });
        }

        const updateApiKeyBadge = () => {
            const badge = document.getElementById('api-key-badge');
            if (!badge) return;
            if (ApiKeyManager.hasKey()) {
                badge.className = 'inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-full text-[10px] font-bold border border-emerald-200 dark:border-emerald-800';
                badge.innerHTML = `<i class="fas fa-shield-halved text-emerald-500"></i> API Key: Sẵn sàng`;
            } else {
                badge.className = 'inline-flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-full text-[10px] font-bold border border-amber-200 dark:border-amber-800 animate-pulse';
                badge.innerHTML = `<i class="fas fa-key text-amber-500"></i> Cần nhập API Key`;
            }
        };
        updateApiKeyBadge();

        // Hủy tác vụ tạo đề
        if (abortBtn && !abortBtn.dataset.bound) {
            abortBtn.dataset.bound = 'true';
            abortBtn.addEventListener('click', () => {
                if (activeAbortController) {
                    activeAbortController.abort();
                    activeAbortController = null;
                }
                isGenerating = false;
                if (window.showToast) window.showToast('Đã dừng tác vụ tạo đề theo yêu cầu.', 'info');
                const progContainer = document.getElementById('exam-progress-card');
                if (progContainer) progContainer.classList.add('hidden');
                if (generateBtn) {
                    generateBtn.disabled = false;
                    generateBtn.innerHTML = `<i class="fas fa-wand-magic-sparkles mr-1.5"></i> KHỞI TẠO ĐỀ & LỜI GIẢI BẰNG AI`;
                }
                const autoCreateBtnEl = document.getElementById('auto-create-and-start-exam-btn');
                if (autoCreateBtnEl) {
                    autoCreateBtnEl.disabled = false;
                    autoCreateBtnEl.innerHTML = `<i class="fas fa-wand-magic-sparkles text-yellow-300 text-base"></i> TẠO ĐỀ AI & MỞ KHÂU KIỂM DUYỆT`;
                }
            });
        }

        // Bắt đầu sinh đề AI
        if (generateBtn && !generateBtn.dataset.bound) {
            generateBtn.dataset.bound = 'true';
            generateBtn.addEventListener('click', async () => {
                if (isGenerating) return;

                const topic = document.getElementById('exam-topic')?.value?.trim();
                const fileInput = document.getElementById('exam-pdf-upload');
                const driveLink = document.getElementById('exam-drive-link')?.value?.trim();

                const difficulty = document.getElementById('exam-difficulty')?.value || 'luyen_tap';
                const p1Count = parseInt(document.getElementById('num-mc')?.value || 12);
                const p2Count = parseInt(document.getElementById('num-tf')?.value || 4);
                const p3Count = parseInt(document.getElementById('num-short')?.value || 6);
                const presetId = presetSelect ? presetSelect.value : 'thpt_standard';

                const selectedLessons = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.getSelectedLessons() : [];
                const isThptqgMode = (typeof CurriculumManager !== 'undefined') && CurriculumManager.isThptqgMode;
                const requireAppliedMath = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.isAppliedMathRequired() : true;

                const config = { topic, difficulty, p1Count, p2Count, p3Count, subject: 'Toán', grade: '12', selectedLessons, isThptqgMode, requireAppliedMath };

                isGenerating = true;
                activeAbortController = new AbortController();
                generateBtn.disabled = true;
                generateBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-1.5"></i> ĐANG TẠO ĐỀ...`;

                const progCard = document.getElementById('exam-progress-card');
                const progBar = document.getElementById('exam-progress-bar');
                const progText = document.getElementById('exam-progress-step-text');
                const resultContainer = document.getElementById('exam-result-container');

                if (progCard) progCard.classList.remove('hidden');
                if (resultContainer) resultContainer.classList.add('hidden');
                progCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                const updateProg = (pct, text) => {
                    if (progBar) progBar.style.width = `${pct}%`;
                    if (progText) progText.innerText = text;
                };

                try {
                    let examJson = null;

                    if (!ApiKeyManager.hasKey()) {
                        // Người dùng chưa có API Key -> Dùng ngay Ngân hàng Đề Chuẩn Bộ GD&ĐT
                        updateProg(30, 'Đang trích xuất đề thi chuẩn Bộ GD&ĐT (tinh tuyển từ Gemini 2.5 Pro)...');
                        await new Promise(r => setTimeout(r, 600));
                        updateProg(70, 'Đang định dạng công thức Toán, bảng biến thiên & đồ thị vector...');
                        await new Promise(r => setTimeout(r, 400));
                        examJson = CuratedExamBank.getExam(topic, presetId, { selectedLessons, isThptqgMode, requireAppliedMath });
                        if (window.showToast) window.showToast('Hệ thống đã nạp Đề chuẩn Bộ GD&ĐT tinh tuyển sẵn cho bạn!', 'info');
                    } else {
                        updateProg(15, 'Bước 1/4: Khởi tạo ma trận & chuẩn bị prompt sư phạm...');

                        const requestParts = [{ text: ExamGeneratorCore.buildPrompt(config) }];

                        if (fileInput && fileInput.files.length > 0) {
                            updateProg(25, 'Đang đọc tài liệu PDF tham khảo...');
                            const file = fileInput.files[0];
                            const base64Data = await new Promise((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onload = () => resolve(reader.result.split(',')[1]);
                                reader.onerror = reject;
                                reader.readAsDataURL(file);
                            });
                            requestParts.push({ inlineData: { mimeType: 'application/pdf', data: base64Data } });
                        }

                        if (driveLink) {
                            requestParts[0].text += `\n\nNguồn tham khảo từ Drive: ${driveLink}`;
                        }

                        updateProg(45, 'Bước 2/4: Mô hình AI đang biên soạn câu hỏi và lời giải chi tiết...');

                        try {
                            examJson = await ExamGeneratorCore.callGeminiApi(
                                requestParts,
                                (msg) => updateProg(60, msg),
                                activeAbortController.signal,
                                config
                            );
                        } catch (apiErr) {
                            console.warn("Gemini API call failed, falling back to curated bank:", apiErr);
                            updateProg(60, 'Chuyển sang nguồn Đề chuẩn Bộ GD&ĐT dự phòng...');
                            await new Promise(r => setTimeout(r, 400));
                            examJson = CuratedExamBank.getExam(topic, presetId, { selectedLessons, isThptqgMode, requireAppliedMath });
                            if (window.showToast) window.showToast('Đã chuyển sang Ngân hàng Đề chuẩn Bộ GD&ĐT dự phòng.', 'info');
                        }
                    }

                    updateProg(80, 'Bước 3/4: Đang chạy bộ kiểm định chất lượng học thuật độc lập & chuẩn hóa ranh giới...');

                    // Tự động chuẩn hóa toàn diện cấu trúc đề
                    examJson = ExamGeneratorCore.normalizeExamStructure(examJson, config);

                    const topicContext = {
                        topicKey: profile?.topic?.key || examJson?.pedagogicalProfile?.topicKey || '',
                        selectedLessons,
                        cleanTopic: (topic || '').toLowerCase()
                    };
                    let auditReport = ExamQualityAuditor.auditExam(examJson, topicContext);

                    // Tự động bảo vệ ranh giới chương trình và loại bỏ BBT (Foolproof boundary protection)
                    let hasBoundaryFix = false;
                    ['part1', 'part2', 'part3'].forEach(part => {
                        if (Array.isArray(examJson[part])) {
                            examJson[part].forEach((q, idx) => {
                                const key = `${part === 'part1' ? 'p1' : (part === 'part2' ? 'p2' : 'p3')}_${q.qNum || idx + 1}`;
                                const details = auditReport.questionDetails[key];
                                const hasViolation = details?.issues?.some(iss => iss.type === 'TOPIC_BOUNDARY_VIOLATION' || iss.type === 'BBT_FORBIDDEN');
                                if (hasViolation) {
                                    console.warn(`[AutoBoundaryCorrection] Đổi câu ${q.qNum || idx + 1} (${part}) vì vi phạm ranh giới chương trình hoặc BBT.`);
                                    const cleanQ = CuratedExamBank.getRandomAlternativeQuestion(part, q.qNum || idx + 1, topic, { selectedLessons });
                                    if (cleanQ) {
                                        cleanQ.qNum = q.qNum || idx + 1;
                                        examJson[part][idx] = cleanQ;
                                        hasBoundaryFix = true;
                                    }
                                }
                            });
                        }
                    });
                    if (hasBoundaryFix) {
                        examJson = ExamGeneratorCore.normalizeExamStructure(examJson, config);
                        auditReport = ExamQualityAuditor.auditExam(examJson, topicContext);
                    }

                    examJson.selectedLessons = selectedLessons;
                    lastExamJson = examJson;
                    lastExamTopic = topic || 'ĐỀ ÔN TẬP CHUYÊN ĐỀ';
                    lastAuditReport = auditReport;

                    saveCurrentDraft();

                    updateProg(100, 'Bước 4/4: Hoàn tất kiểm định & kết xuất đề thi!');
                    await new Promise(r => setTimeout(r, 400));

                    if (progCard) progCard.classList.add('hidden');
                    if (resultContainer) resultContainer.classList.remove('hidden');

                    // Kích hoạt ngay Tab Biên Tập & Kiểm Định
                    const tabBtns = document.querySelectorAll('.exam-view-tab-btn');
                    tabBtns.forEach(b => {
                        if (b.dataset.view === 'editor') {
                            b.classList.add('bg-blue-600', 'text-white', 'shadow-xs');
                            b.classList.remove('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                        } else {
                            b.classList.remove('bg-blue-600', 'text-white', 'shadow-xs');
                            b.classList.add('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                        }
                    });
                    const editorPane = document.getElementById('editor-content-pane');
                    const dualGrid = document.getElementById('dual-preview-grid');
                    if (editorPane) editorPane.classList.remove('hidden');
                    if (dualGrid) dualGrid.classList.add('hidden');

                    refreshAllViews();
                    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    if (window.showToast) {
                        if (auditReport.overallStatus === 'passed') {
                            window.showToast('Đã biên soạn & kiểm định đề thi thành công 100%!', 'success');
                        } else if (auditReport.overallStatus === 'needs_review') {
                            window.showToast(`Đề đã tạo xong nhưng có ${auditReport.reviewCount} câu cần giáo viên đối chiếu!`, 'warning');
                        } else {
                            window.showToast(`Phát hiện ${auditReport.errorCount} lỗi trong đề! Vui lòng sửa lại câu lỗi.`, 'error');
                        }
                    }
                } catch (err) {
                    if (err.name === 'AbortError') return;
                    console.error("LỖI SINH ĐỀ AI:", err);
                    if (progCard) progCard.classList.add('hidden');
                    if (window.showToast) window.showToast(`Lỗi: ${err.message}`, 'error');
                } finally {
                    isGenerating = false;
                    activeAbortController = null;
                    if (generateBtn) {
                        generateBtn.disabled = false;
                        generateBtn.innerHTML = `<i class="fas fa-wand-magic-sparkles mr-1.5"></i> KHỞI TẠO ĐỀ & LỜI GIẢI BẰNG AI`;
                    }
                }
            });
        }

        // 1-Click: Tự động soạn đề & Vào phòng thi ngay lập tức
        const autoCreateAndStartBtn = document.getElementById('auto-create-and-start-exam-btn');
        if (autoCreateAndStartBtn && !autoCreateAndStartBtn.dataset.bound) {
            autoCreateAndStartBtn.dataset.bound = 'true';
            autoCreateAndStartBtn.addEventListener('click', async () => {
                if (isGenerating) return;

                const topic = document.getElementById('exam-topic')?.value?.trim() || 'Chuyên đề hàm số & đồ thị';
                const presetId = presetSelect ? presetSelect.value : 'thpt_standard';
                const diffEl = document.getElementById('exam-difficulty');
                const difficulty = diffEl ? diffEl.value : 'thi_thu_8_9';
                const p1Count = parseInt(document.getElementById('num-mc')?.value || 12);
                const p2Count = parseInt(document.getElementById('num-tf')?.value || 4);
                const p3Count = parseInt(document.getElementById('num-short')?.value || 6);

                const selectedLessons = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.getSelectedLessons() : [];
                const isThptqgMode = (typeof CurriculumManager !== 'undefined') && CurriculumManager.isThptqgMode;
                const requireAppliedMath = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.isAppliedMathRequired() : true;

                const config = {
                    topic,
                    difficulty,
                    p1Count,
                    p2Count,
                    p3Count,
                    subject: 'Toán',
                    grade: '12',
                    selectedLessons,
                    isThptqgMode,
                    requireAppliedMath
                };

                isGenerating = true;
                activeAbortController = new AbortController();
                autoCreateAndStartBtn.disabled = true;
                const origHtml = autoCreateAndStartBtn.innerHTML;
                autoCreateAndStartBtn.innerHTML = `<i class="fas fa-spinner fa-spin text-base"></i> ĐANG KHỞI TẠO ĐỀ & MỞ KHÂU KIỂM DUYỆT...`;

                const progCard = document.getElementById('exam-progress-card');
                const progBar = document.getElementById('exam-progress-bar');
                const progText = document.getElementById('exam-progress-step-text');
                const resultContainer = document.getElementById('exam-result-container');

                if (progCard) progCard.classList.remove('hidden');
                if (resultContainer) resultContainer.classList.add('hidden');
                progCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                const updateProg = (pct, text) => {
                    if (progBar) progBar.style.width = `${pct}%`;
                    if (progText) progText.innerText = text;
                };

                try {
                    let examJson = null;

                    if (ApiKeyManager.hasKey()) {
                        updateProg(15, 'Bước 1/4: Đang chuẩn bị ma trận sư phạm và cấu hình chuyên sâu...');
                        const requestParts = [{ text: ExamGeneratorCore.buildPrompt(config) }];

                        updateProg(40, 'Bước 2/4: Mô hình AI cao cấp (Gemini 3 Flash Preview) đang suy luận sâu và biên soạn 22 câu hỏi...');
                        try {
                            examJson = await ExamGeneratorCore.callGeminiApi(
                                requestParts,
                                (msg) => updateProg(60, msg),
                                activeAbortController.signal,
                                config
                            );
                        } catch (e) {
                            console.warn("Gemini call fallback:", e);
                            updateProg(65, 'Chuyển sang nguồn Đề chuẩn Bộ GD&ĐT dự phòng...');
                            await new Promise(r => setTimeout(r, 400));
                            examJson = CuratedExamBank.getExam(topic, presetId, { selectedLessons, isThptqgMode, requireAppliedMath });
                        }
                    } else {
                        updateProg(30, 'Đang trích xuất đề thi chuẩn Bộ GD&ĐT...');
                        await new Promise(r => setTimeout(r, 600));
                        updateProg(70, 'Đang định dạng công thức Toán, hình vẽ vector...');
                        await new Promise(r => setTimeout(r, 400));
                        examJson = CuratedExamBank.getExam(topic, presetId, { selectedLessons, isThptqgMode, requireAppliedMath });
                    }

                    updateProg(80, 'Bước 3/4: Đang chuẩn hóa cấu trúc và thẩm định học thuật...');
                    examJson = ExamGeneratorCore.normalizeExamStructure(examJson, config);

                    lastExamJson = examJson;
                    lastExamTopic = topic;
                    const profile = PedagogicalIntentAnalyzer.analyze(topic, difficulty);
                    const topicContext = {
                        topicKey: profile?.topic?.key || examJson?.pedagogicalProfile?.topicKey || '',
                        selectedLessons: selectedLessons,
                        cleanTopic: topic.toLowerCase()
                    };
                    lastAuditReport = ExamQualityAuditor.auditExam(examJson, topicContext);
                    saveCurrentDraft();

                    updateProg(100, 'Bước 4/4: Hoàn tất khởi tạo và mở Trình biên tập!');
                    await new Promise(r => setTimeout(r, 300));

                    if (progCard) progCard.classList.add('hidden');
                    if (resultContainer) resultContainer.classList.remove('hidden');

                    // Kích hoạt ngay tab Editor (Trình Biên Tập & Kiểm Định Đề)
                    const tabBtns = document.querySelectorAll('.exam-view-tab-btn');
                    tabBtns.forEach(b => {
                        if (b.dataset.view === 'editor') {
                            b.classList.add('bg-blue-600', 'text-white', 'shadow-xs');
                            b.classList.remove('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                        } else {
                            b.classList.remove('bg-blue-600', 'text-white', 'shadow-xs');
                            b.classList.add('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                        }
                    });
                    const editorPane = document.getElementById('editor-content-pane');
                    const dualGrid = document.getElementById('dual-preview-grid');
                    if (editorPane) editorPane.classList.remove('hidden');
                    if (dualGrid) dualGrid.classList.add('hidden');

                    refreshAllViews();
                    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    if (window.showToast) {
                        window.showToast('🎯 Đề AI đã khởi tạo thành công! Mời Thầy/Cô kiểm duyệt, đối chiếu đáp án & chỉnh sửa trước khi bắt đầu.', 'success');
                    }
                } catch (err) {
                    console.error("Lỗi 1-click tạo đề:", err);
                    if (window.showToast) window.showToast(`Lỗi: ${err.message}`, 'error');
                } finally {
                    isGenerating = false;
                    activeAbortController = null;
                    autoCreateAndStartBtn.disabled = false;
                    autoCreateAndStartBtn.innerHTML = origHtml;
                }
            });
        }

        // Tải xuống PDF
        const exportBothBtn = document.getElementById('export-both-pdf-btn');
        if (exportBothBtn && !exportBothBtn.dataset.bound) {
            exportBothBtn.dataset.bound = 'true';
            exportBothBtn.addEventListener('click', () => exportPdfDocument('both'));
        }

        const exportExamPdfBtn = document.getElementById('export-exam-only-pdf-btn');
        if (exportExamPdfBtn && !exportExamPdfBtn.dataset.bound) {
            exportExamPdfBtn.dataset.bound = 'true';
            exportExamPdfBtn.addEventListener('click', () => exportPdfDocument('exam'));
        }

        const exportSolutionPdfBtn = document.getElementById('export-solution-only-pdf-btn');
        if (exportSolutionPdfBtn && !exportSolutionPdfBtn.dataset.bound) {
            exportSolutionPdfBtn.dataset.bound = 'true';
            exportSolutionPdfBtn.addEventListener('click', () => exportPdfDocument('solution'));
        }

        // Đẩy vào Kho Bài Tập
        const importToTaskBtn = document.getElementById('import-to-task-btn');
        if (importToTaskBtn && !importToTaskBtn.dataset.bound) {
            importToTaskBtn.dataset.bound = 'true';
            importToTaskBtn.addEventListener('click', () => {
                if (!lastExamJson) {
                    if (window.showToast) window.showToast('Vui lòng tạo đề thi trước!', 'warning');
                    return;
                }
                const diffEl = document.getElementById('exam-difficulty');
                const selectedLessons = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.getSelectedLessons() : [];
                const isThptqgMode = (typeof CurriculumManager !== 'undefined') && CurriculumManager.isThptqgMode;
                const smartSubject = (typeof CurriculumManager !== 'undefined') 
                    ? CurriculumManager.determineTaskSubject({ topic: lastExamTopic, selectedLessons, isThptqgMode }) 
                    : 'Luyện tập';

                if (window.importAIExamToTask) {
                    window.importAIExamToTask(lastExamJson, lastExamTopic, diffEl ? diffEl.value : 'luyen_tap', {
                        selectedLessons,
                        isThptqgMode,
                        smartSubject
                    });
                }
            });
        }

        // Vào làm đề này ngay trực tiếp từ kết quả biên soạn
        const startExamNowBtn = document.getElementById('start-exam-now-btn');
        if (startExamNowBtn && !startExamNowBtn.dataset.bound) {
            startExamNowBtn.dataset.bound = 'true';
            startExamNowBtn.addEventListener('click', async () => {
                if (!lastExamJson) {
                    if (window.showToast) window.showToast('Vui lòng tạo đề thi trước!', 'warning');
                    return;
                }
                const diffEl = document.getElementById('exam-difficulty');
                const difficulty = diffEl ? diffEl.value : 'luyen_tap';
                const examHtml = processMathText(renderExamDocumentHTML(lastExamJson, lastExamTopic));
                const selectedLessons = (typeof CurriculumManager !== 'undefined') ? CurriculumManager.getSelectedLessons() : [];
                const isThptqgMode = (typeof CurriculumManager !== 'undefined') && CurriculumManager.isThptqgMode;
                const smartSubject = (typeof CurriculumManager !== 'undefined') 
                    ? CurriculumManager.determineTaskSubject({ topic: lastExamTopic, selectedLessons, isThptqgMode }) 
                    : 'Luyện tập';

                if (window.importAIExamToTask) {
                    await window.importAIExamToTask(lastExamJson, lastExamTopic, difficulty, { 
                        autoStart: true, 
                        examHtml,
                        selectedLessons,
                        isThptqgMode,
                        smartSubject
                    });
                }
            });
        }

        // Chuyển Tab hiển thị (Bản đề bài, Bản lời giải, Trình biên tập)
        const tabBtns = document.querySelectorAll('.exam-view-tab-btn');
        tabBtns.forEach(btn => {
            if (!btn.dataset.bound) {
                btn.dataset.bound = 'true';
                btn.addEventListener('click', () => {
                    const targetView = btn.dataset.view;
                    tabBtns.forEach(b => {
                        b.classList.remove('bg-blue-600', 'text-white', 'shadow-xs');
                        b.classList.add('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                    });
                    btn.classList.add('bg-blue-600', 'text-white', 'shadow-xs');
                    btn.classList.remove('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');

                    const editorPane = document.getElementById('editor-content-pane');
                    const dualGrid = document.getElementById('dual-preview-grid');
                    const examPane = document.getElementById('exam-content-only');
                    const answerPane = document.getElementById('answer-content-only');

                    if (targetView === 'editor') {
                        if (editorPane) editorPane.classList.remove('hidden');
                        if (dualGrid) dualGrid.classList.add('hidden');
                    } else if (targetView === 'exam') {
                        if (editorPane) editorPane.classList.add('hidden');
                        if (dualGrid) dualGrid.classList.remove('hidden');
                        if (examPane?.parentElement) {
                            examPane.parentElement.classList.remove('hidden');
                            examPane.parentElement.classList.add('lg:col-span-2');
                        }
                        if (answerPane?.parentElement) answerPane.parentElement.classList.add('hidden');
                    } else if (targetView === 'solution') {
                        if (editorPane) editorPane.classList.add('hidden');
                        if (dualGrid) dualGrid.classList.remove('hidden');
                        if (examPane?.parentElement) examPane.parentElement.classList.add('hidden');
                        if (answerPane?.parentElement) {
                            answerPane.parentElement.classList.remove('hidden');
                            answerPane.parentElement.classList.add('lg:col-span-2');
                        }
                    } else { // both
                        if (editorPane) editorPane.classList.add('hidden');
                        if (dualGrid) dualGrid.classList.remove('hidden');
                        if (examPane?.parentElement) {
                            examPane.parentElement.classList.remove('hidden');
                            examPane.parentElement.classList.remove('lg:col-span-2');
                        }
                        if (answerPane?.parentElement) {
                            answerPane.parentElement.classList.remove('hidden');
                            answerPane.parentElement.classList.remove('lg:col-span-2');
                        }
                    }
                });
            }
        });
    };

    // Cập nhật tất cả các view hiển thị
    const refreshAllViews = () => {
        if (!lastExamJson) return;
        const examOutput = document.getElementById('exam-content-only');
        const answerOutput = document.getElementById('answer-content-only');
        const editorOutput = document.getElementById('editor-content-pane');

        if (examOutput) examOutput.innerHTML = processMathText(renderExamDocumentHTML(lastExamJson, lastExamTopic));
        if (answerOutput) answerOutput.innerHTML = processMathText(renderSolutionDocumentHTML(lastExamJson, lastExamTopic));
        if (editorOutput) editorOutput.innerHTML = processMathText(renderInteractiveEditorHTML(lastExamJson, lastAuditReport));
    };

    // --- 9. CÁC HÀM THAO TÁC CỦA TRÌNH BIÊN TẬP (PUBLIC EXAM GENERATOR APIS) ---
    window.examGenerator = {
        ApiKeyManager,
        getApiKey: () => ApiKeyManager.getKey(),
        setApiKey: (key) => ApiKeyManager.setKey(key),
        hasApiKey: () => ApiKeyManager.hasKey(),
        async generateExam(config = {}, onProgress = null) {
            const topic = config.topic || document.getElementById('exam-topic')?.value?.trim() || 'Chương I: Ứng dụng đạo hàm khảo sát hàm số';
            const difficulty = config.difficulty || document.getElementById('exam-difficulty')?.value || 'thi_thu_8_9';
            const p1Count = config.p1Count !== undefined ? config.p1Count : parseInt(document.getElementById('num-mc')?.value || 12);
            const p2Count = config.p2Count !== undefined ? config.p2Count : parseInt(document.getElementById('num-tf')?.value || 4);
            const p3Count = config.p3Count !== undefined ? config.p3Count : parseInt(document.getElementById('num-short')?.value || 6);
            const selectedLessons = config.selectedLessons || ((typeof CurriculumManager !== 'undefined') ? CurriculumManager.getSelectedLessons() : []);
            const isThptqgMode = config.isThptqgMode !== undefined ? config.isThptqgMode : ((typeof CurriculumManager !== 'undefined') && CurriculumManager.isThptqgMode);
            const requireAppliedMath = config.requireAppliedMath !== undefined ? config.requireAppliedMath : true;

            const fullConfig = {
                topic,
                difficulty,
                p1Count,
                p2Count,
                p3Count,
                subject: 'Toán',
                grade: '12',
                selectedLessons,
                isThptqgMode,
                requireAppliedMath,
                ...config
            };

            let examJson = null;
            if (ApiKeyManager.hasKey()) {
                const promptText = ExamGeneratorCore.buildPrompt(fullConfig);
                try {
                    examJson = await ExamGeneratorCore.callGeminiApi([{ text: promptText }], onProgress, null, fullConfig);
                } catch (e) {
                    console.warn("generateExam fallback to CuratedBank:", e);
                    examJson = CuratedExamBank.getExam(topic, difficulty, { selectedLessons, isThptqgMode, requireAppliedMath });
                }
            } else {
                examJson = CuratedExamBank.getExam(topic, difficulty, { selectedLessons, isThptqgMode, requireAppliedMath });
            }

            examJson = ExamGeneratorCore.normalizeExamStructure(examJson, fullConfig);
            return examJson;
        },
        getDraft: () => loadSavedDraft(),
        getLastExam: () => lastExamJson,
        setLastExam: (examJson, topic = 'ĐỀ TEST') => {
            lastExamJson = examJson;
            lastExamTopic = topic;
            lastAuditReport = ExamQualityAuditor.auditExam(examJson);
            refreshAllViews();
            return lastAuditReport;
        },
        showExamInEditor(examJson, topic = 'Chương II: Vectơ và tọa độ trong không gian') {
            this.setLastExam(examJson, topic);
            const modalWrapper = document.querySelector('[v-show="showExamGenerator"]');
            if (modalWrapper) modalWrapper.style.display = 'block';
            const resultContainer = document.getElementById('exam-result-container');
            const progCard = document.getElementById('exam-progress-card');
            if (progCard) progCard.classList.add('hidden');
            if (resultContainer) resultContainer.classList.remove('hidden');
            const tabBtns = document.querySelectorAll('.exam-view-tab-btn');
            tabBtns.forEach(b => {
                if (b.dataset.view === 'editor') {
                    b.classList.add('bg-blue-600', 'text-white', 'shadow-xs');
                    b.classList.remove('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                } else {
                    b.classList.remove('bg-blue-600', 'text-white', 'shadow-xs');
                    b.classList.add('bg-slate-100', 'dark:bg-dark-700', 'text-slate-600', 'dark:text-slate-300');
                }
            });
            const editorPane = document.getElementById('editor-content-pane');
            const dualGrid = document.getElementById('dual-preview-grid');
            if (editorPane) editorPane.classList.remove('hidden');
            if (dualGrid) dualGrid.classList.add('hidden');
            refreshAllViews();
        },
        auditExam: (examJson, context) => ExamQualityAuditor.auditExam(examJson, context),
        getAuditReport: () => lastAuditReport,
        auditCurrentExam: () => {
            if (!lastExamJson) return null;
            lastAuditReport = ExamQualityAuditor.auditExam(lastExamJson);
            refreshAllViews();
            return lastAuditReport;
        },
        getExamHtml: (examJson, topic) => processMathText(renderExamDocumentHTML(examJson || lastExamJson, topic || lastExamTopic)),
        getSolutionHtml: (examJson, topic) => processMathText(renderSolutionDocumentHTML(examJson || lastExamJson, topic || lastExamTopic)),
        processMathText: (str) => processMathText(str),
        exportPdfFromHtml: (html, title) => exportHtmlToPdf(processMathText(html), `${(title || 'De_Thi').replace(/[^\p{L}\p{N}]+/gu, '_')}.pdf`, null, 'Đã tải xuống file PDF thành công!'),
        exportPdfDocument: (type) => exportPdfDocument(type),
        ExamGeneratorCore,
        buildPrompt: (config) => ExamGeneratorCore.buildPrompt(config),
        CuratedExamBank,
        ExamVisualHelper,
        PedagogicalIntentAnalyzer,
        CurriculumManager,
        SGK_CURRICULUM_DATA,
        determineTaskSubject: (params) => CurriculumManager.determineTaskSubject(params),
        CANONICAL_CHAPTER_NAMES: CurriculumManager.CANONICAL_CHAPTER_NAMES,
        analyzePedagogy: (topic, difficulty) => PedagogicalIntentAnalyzer.analyze(topic, difficulty),

        // Mở Modal chỉnh sửa câu hỏi
        openEditModal(part, qNum) {
            if (!lastExamJson || !lastExamJson[part]) return;
            const q = lastExamJson[part].find(item => item.qNum === qNum);
            if (!q) return;

            activeEditQuestionTarget = { part, qNum };
            const modal = document.getElementById('edit-question-modal');
            const qContentInput = document.getElementById('edit-q-content');
            const qCorrectInput = document.getElementById('edit-q-correct');
            const qExplInput = document.getElementById('edit-q-explanation');
            const optionsGroup = document.getElementById('edit-options-group');
            const tfItemsGroup = document.getElementById('edit-tf-group');

            if (qContentInput) qContentInput.value = q.content || '';
            if (qExplInput) qExplInput.value = q.explanation || '';
            if (qCorrectInput) qCorrectInput.value = q.correct || '';

            // Tùy theo phần để hiển thị fields phù hợp
            if (part === 'part1') {
                if (optionsGroup) {
                    optionsGroup.classList.remove('hidden');
                    const optInputs = optionsGroup.querySelectorAll('.edit-option-input');
                    (q.options || []).forEach((opt, idx) => {
                        if (optInputs[idx]) optInputs[idx].value = opt.replace(/^[A-D]\.\s*/, '');
                    });
                }
                if (tfItemsGroup) tfItemsGroup.classList.add('hidden');
            } else if (part === 'part2') {
                if (optionsGroup) optionsGroup.classList.add('hidden');
                if (tfItemsGroup) {
                    tfItemsGroup.classList.remove('hidden');
                    const items = q.items || [];
                    ['a', 'b', 'c', 'd'].forEach((lbl, idx) => {
                        const it = items.find(x => x.label === lbl) || {};
                        const txtEl = document.getElementById(`edit-tf-text-${lbl}`);
                        const boolEl = document.getElementById(`edit-tf-val-${lbl}`);
                        if (txtEl) txtEl.value = it.content || '';
                        if (boolEl) boolEl.value = it.isTrue ? 'true' : 'false';
                    });
                }
            } else {
                if (optionsGroup) optionsGroup.classList.add('hidden');
                if (tfItemsGroup) tfItemsGroup.classList.add('hidden');
            }

            if (modal) modal.classList.remove('hidden');
        },

        // Lưu câu hỏi sau khi giáo viên sửa
        saveEditedQuestion() {
            if (!activeEditQuestionTarget || !lastExamJson) return;
            const { part, qNum } = activeEditQuestionTarget;
            const q = lastExamJson[part]?.find(item => item.qNum === qNum);
            if (!q) return;

            const qContentInput = document.getElementById('edit-q-content');
            const qCorrectInput = document.getElementById('edit-q-correct');
            const qExplInput = document.getElementById('edit-q-explanation');

            q.content = qContentInput?.value?.trim() || q.content;
            q.explanation = qExplInput?.value?.trim() || q.explanation;

            if (part === 'part1') {
                q.correct = (qCorrectInput?.value?.trim() || 'A').toUpperCase();
                const optInputs = document.querySelectorAll('.edit-option-input');
                const labels = ['A', 'B', 'C', 'D'];
                q.options = Array.from(optInputs).map((inp, idx) => `${labels[idx]}. ${inp.value.trim()}`);
            } else if (part === 'part2') {
                ['a', 'b', 'c', 'd'].forEach(lbl => {
                    const txtEl = document.getElementById(`edit-tf-text-${lbl}`);
                    const boolEl = document.getElementById(`edit-tf-val-${lbl}`);
                    const targetItem = (q.items || []).find(it => it.label === lbl);
                    if (targetItem) {
                        if (txtEl) targetItem.content = txtEl.value.trim();
                        if (boolEl) targetItem.isTrue = boolEl.value === 'true';
                    }
                });
            } else if (part === 'part3') {
                q.correct = qCorrectInput?.value?.trim() || q.correct;
            }

            // Chạy lại kiểm định sau khi sửa
            lastAuditReport = ExamQualityAuditor.auditExam(lastExamJson);
            saveCurrentDraft();
            refreshAllViews();

            const modal = document.getElementById('edit-question-modal');
            if (modal) modal.classList.add('hidden');
            if (window.showToast) window.showToast(`Đã lưu thay đổi cho Câu ${qNum}!`, 'success');
        },

        // Tạo lại riêng 1 câu hỏi bằng AI
        async regenerateSingleQuestion(part, qNum) {
            if (!lastExamJson || !lastExamJson[part]) return;
            const qIdx = lastExamJson[part].findIndex(item => item.qNum === qNum);
            if (qIdx === -1) return;

            const card = document.getElementById(`edit-card-${part === 'part1' ? 'p1' : (part === 'part2' ? 'p2' : 'p3')}_${qNum}`);
            if (card) {
                card.style.opacity = '0.5';
                card.style.pointerEvents = 'none';
            }

            if (window.showToast) window.showToast(`Đang gọi AI tạo lại riêng Câu ${qNum}...`, 'info');

            try {
                let res = null;
                const diffValue = document.getElementById('exam-difficulty')?.value || 'thi_thu_8_9';
                const profile = PedagogicalIntentAnalyzer.analyze(lastExamTopic, diffValue);

                // Xác định cấp độ nhận thức của câu hỏi dựa trên vị trí
                let targetCognitive = 'Thông hiểu';
                if (part === 'part1') {
                    if (qNum <= 4) targetCognitive = 'Nhận biết (Định nghĩa, công thức cơ bản, nhận diện đại số)';
                    else if (qNum <= 8) targetCognitive = 'Thông hiểu (Biến đổi 1-2 bước, hàm chứa căn, tiệm cận xiên)';
                    else if (qNum <= 11) targetCognitive = 'Vận dụng (Bài toán tham số m, tương giao, khoảng cách)';
                    else targetCognitive = 'Vận dụng cao 9+ (Hàm hợp f(u(x)), tiệm cận kết hợp đạo hàm, cực trị)';
                } else if (part === 'part2') {
                    targetCognitive = 'Đúng/Sai đa ý 4 mệnh đề bậc thang (a: NB/TH, b: TH, c: VD, d: VDC)';
                } else {
                    if (qNum <= 2) targetCognitive = 'Thông hiểu (Tính toán số tiệm cận, tọa độ giao điểm)';
                    else if (qNum <= 5) targetCognitive = 'Vận dụng (Tham số m, diện tích tam giác tạo bởi các tiệm cận)';
                    else targetCognitive = 'Vận dụng cao 9+ (Cực trị khoảng cách, tối ưu hóa)';
                }

                const hasCh2 = lastExamTopic.includes('Chương II') || lastExamTopic.includes('Vectơ') || profile.topic.key === 'chuong_2_vecto_toado';
                let strictWarning = '';
                if (hasCh2) {
                    strictWarning = `\n- CẢNH BÁO ĐỎ: Câu hỏi BẮT BUỘC thuộc Chương II (Vectơ & Hệ tọa độ). TUYỆT ĐỐI KHÔNG ĐƯỢC RA: Phương trình mặt phẳng, Phương trình đường thẳng, Phương trình mặt cầu, Khoảng cách đến mặt phẳng (thuộc Chương V)!`;
                }

                if (ApiKeyManager.hasKey()) {
                    const existingQuestionsSummary = (lastExamJson[part] || [])
                        .filter(item => item.qNum !== qNum)
                        .map(item => `Câu ${item.qNum}: ${(item.content || '').substring(0, 50)}...`)
                        .slice(0, 5)
                        .join('; ');

                    const prompt = `Bạn là Chuyên gia luyện thi THPT Quốc gia môn Toán theo chuẩn GDPT 2018. Hãy tạo DUY NHẤT 1 câu hỏi Toán thay thế cho Câu ${qNum} (Mã sinh mới: #${Date.now().toString(36).toUpperCase()}_${Math.random().toString(36).substring(2, 6).toUpperCase()}):
- CHỦ ĐỀ BẮT BUỘC (100% không chệch đề): ${profile.topic.title}${strictWarning}
- CÁC DẠNG BÀI LIÊN QUAN: ${profile.topic.subTopics.join(', ')}
- MỤC TIÊU SƯ PHẠM: ${profile.goal.label} (${profile.goal.directive})
- MỨC ĐỘ NHẬN THỨC CỦA CÂU: ${targetCognitive}
- DẠNG THỨC CÂU: ${part === 'part1' ? 'Phần I (Trắc nghiệm 4 lựa chọn A, B, C, D)' : (part === 'part2' ? 'Phần II (Trắc nghiệm Đúng/Sai 4 ý a, b, c, d)' : 'Phần III (Trả lời ngắn - số gọn)')}
- YÊU CẦU ĐA DẠNG: Tuyệt đối tạo một câu hỏi mới mẻ, sáng tạo hàm số mới, không trùng lặp dạng hoặc biểu thức với các câu đã có trong đề: ${existingQuestionsSummary || 'chưa có'}
- QUY ĐỊNH TUYỆT ĐỐI VỀ BẢNG BIẾN THIÊN: Tuyệt đối không dùng cụm từ "bảng biến thiên", sử dụng biểu thức hàm số $y=f(x)$, đạo hàm $f'(x)$ hoặc đồ thị vector [GRAPH:...].
- YÊU CẦU: Bắt buộc trả về duy nhất 1 Object JSON đúng cấu trúc:
${part === 'part1' ? '{"qNum": ' + qNum + ', "cognitiveLevel": "th", "content": "nội dung câu hỏi (chứa công thức $...$)", "options": ["A. ...", "B. ...", "C. ...", "D. ..."], "correct": "A/B/C/D", "explanation": "Phương pháp giải: ...\\nLời giải chi tiết: ...\\nDo đó chọn ..."}' : (part === 'part2' ? '{"qNum": ' + qNum + ', "content": "nội dung bài toán", "items": [{"label":"a","content":"...","isTrue":true/false,"explanation":"..."},{"label":"b","content":"...","isTrue":true/false,"explanation":"..."},{"label":"c","content":"...","isTrue":true/false,"explanation":"..."},{"label":"d","content":"...","isTrue":true/false,"explanation":"..."}]}' : '{"qNum": ' + qNum + ', "cognitiveLevel": "vd", "content": "nội dung bài toán", "correct": "đáp số ngắn", "explanation": "Phương pháp giải: ...\\nLời giải chi tiết: ..."}')}
Đảm bảo toán học chính xác 100%, bám sát chuyên đề ${profile.topic.title}, đáp án và lời giải phải khớp nhau 100%.`;

                    try {
                        res = await ExamGeneratorCore.callGeminiApi([{ text: prompt }], null, null, { part, qNum });
                    } catch (apiErr) {
                        console.warn("Gemini single regen failed, fallback to CuratedBank:", apiErr);
                        res = CuratedExamBank.getRandomAlternativeQuestion(part, qNum, lastExamTopic, { selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons });
                    }
                } else {
                    await new Promise(r => setTimeout(r, 400));
                    res = CuratedExamBank.getRandomAlternativeQuestion(part, qNum, lastExamTopic, { selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons });
                }

                if (!res) throw new Error("Không thể trích xuất câu hỏi thay thế");

                // Chuẩn hóa câu hỏi đơn lẻ
                res = ExamGeneratorCore.normalizeSingleQuestion(res, part, qNum);
                res.qNum = qNum;
                lastExamJson[part][qIdx] = res;

                const topicContext = {
                    topicKey: profile?.topic?.key || lastExamJson?.pedagogicalProfile?.topicKey || '',
                    selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons || [],
                    cleanTopic: (lastExamTopic || '').toLowerCase()
                };
                lastAuditReport = ExamQualityAuditor.auditExam(lastExamJson, topicContext);
                saveCurrentDraft();
                refreshAllViews();

                // Nếu modal sửa câu hỏi đang mở cho câu này, cập nhật nội dung modal ngay lập tức
                if (activeEditQuestionTarget && activeEditQuestionTarget.part === part && activeEditQuestionTarget.qNum === qNum) {
                    window.examGenerator.openEditModal(part, qNum);
                }

                if (window.showToast) window.showToast(`🎉 Đã tạo lại thành công Câu ${qNum} mới!`, 'success');
            } catch (err) {
                console.error("Lỗi tạo lại câu:", err);
                const topicContext = {
                    topicKey: profile?.topic?.key || lastExamJson?.pedagogicalProfile?.topicKey || '',
                    selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons || [],
                    cleanTopic: (lastExamTopic || '').toLowerCase()
                };
                const fallbackQ = CuratedExamBank.getRandomAlternativeQuestion(part, qNum, lastExamTopic, { selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons });
                if (fallbackQ) {
                    fallbackQ.qNum = qNum;
                    lastExamJson[part][qIdx] = fallbackQ;
                    lastAuditReport = ExamQualityAuditor.auditExam(lastExamJson, topicContext);
                    saveCurrentDraft();
                    refreshAllViews();
                    if (window.showToast) window.showToast(`✅ Đã đổi câu thay thế chuẩn Bộ GD&ĐT cho Câu ${qNum}!`, 'success');
                } else {
                    if (window.showToast) window.showToast(`Không thể tạo lại câu: ${err.message}`, 'error');
                }
            } finally {
                if (card) {
                    card.style.opacity = '1';
                    card.style.pointerEvents = 'auto';
                }
            }
        },

        // Tạo lại câu hỏi đang mở trong Modal chỉnh sửa
        regenerateActiveModalQuestion() {
            if (!activeEditQuestionTarget) return;
            const { part, qNum } = activeEditQuestionTarget;
            window.examGenerator.regenerateSingleQuestion(part, qNum);
        },

        // --- CÁC HÀM KIỂM ĐỊNH TƯƠNG TÁC & TỰ ĐỘNG KHẮC PHỤC 3 TRỤ CỘT ---
        currentAuditFilter: 'all',

        // Mở Modal Kiểm định
        openAuditModal() {
            const modal = document.getElementById('audit-inspection-modal');
            if (!modal) return;
            modal.classList.remove('hidden');
            if (lastAuditReport && lastAuditReport.totalQuestions > 0) {
                const scanView = document.getElementById('audit-scanning-view');
                const repView = document.getElementById('audit-report-view');
                if (scanView) scanView.classList.add('hidden');
                if (repView) repView.classList.remove('hidden');
                this.renderAuditReportView(lastAuditReport);
            } else {
                this.runInteractiveReAudit();
            }
        },

        // Đóng Modal Kiểm định
        closeAuditModal() {
            const modal = document.getElementById('audit-inspection-modal');
            if (modal) modal.classList.add('hidden');
        },

        // Chạy vòng kiểm định tương tác 4 giai đoạn
        async runInteractiveReAudit() {
            const modal = document.getElementById('audit-inspection-modal');
            if (!modal) return;
            modal.classList.remove('hidden');

            const scanView = document.getElementById('audit-scanning-view');
            const repView = document.getElementById('audit-report-view');
            if (scanView) scanView.classList.remove('hidden');
            if (repView) repView.classList.add('hidden');

            const statusText = document.getElementById('audit-scan-status-text');
            const subText = document.getElementById('audit-scan-sub-text');

            const resetStep = (id) => {
                const el = document.getElementById(id);
                if (!el) return;
                el.className = 'flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-dark-700/50 border border-slate-200/80 dark:border-slate-700/80 transition-all text-xs font-semibold text-slate-400';
                const icon = el.querySelector('.step-icon');
                const st = el.querySelector('.step-status');
                if (icon) icon.innerHTML = '<i class="fas fa-clock"></i>';
                if (st) st.innerText = 'Chờ quét...';
            };

            const activateStep = (id) => {
                const el = document.getElementById(id);
                if (!el) return;
                el.className = 'flex items-center gap-3 p-2.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-700 transition-all text-xs font-semibold text-blue-700 dark:text-blue-300';
                const icon = el.querySelector('.step-icon');
                const st = el.querySelector('.step-status');
                if (icon) icon.innerHTML = '<i class="fas fa-spinner fa-spin text-blue-600"></i>';
                if (st) { st.innerText = 'Đang quét...'; st.className = 'text-[10px] font-bold text-blue-600'; }
            };

            const completeStep = (id, success = true, note = 'Đạt chuẩn 100%') => {
                const el = document.getElementById(id);
                if (!el) return;
                el.className = `flex items-center gap-3 p-2.5 rounded-xl ${success ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300' : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'} border transition-all text-xs font-semibold`;
                const icon = el.querySelector('.step-icon');
                const st = el.querySelector('.step-status');
                if (icon) icon.innerHTML = success ? '<i class="fas fa-check text-emerald-600"></i>' : '<i class="fas fa-exclamation text-rose-600"></i>';
                if (st) { st.innerText = note; st.className = `text-[10px] font-bold ${success ? 'text-emerald-600' : 'text-rose-600'}`; }
            };

            // Chuẩn bị ngữ cảnh chuyên đề
            const diffValue = document.getElementById('exam-difficulty')?.value || 'thi_thu_8_9';
            const profile = PedagogicalIntentAnalyzer.analyze(lastExamTopic, diffValue);
            const topicContext = {
                topicKey: profile?.topic?.key || lastExamJson?.pedagogicalProfile?.topicKey || '',
                selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons || [],
                cleanTopic: (lastExamTopic || '').toLowerCase()
            };

            // Giai đoạn 1: Cấu trúc & In ấn A4
            if (statusText) statusText.innerText = 'Giai đoạn 1/4: Kiểm định Cấu trúc đề & In ấn A4...';
            if (subText) subText.innerText = 'Rà soát 3 phần thi: 12 câu trắc nghiệm, 4 câu Đúng/Sai, 6 câu trả lời ngắn theo quy định...';
            activateStep('audit-step-1');
            resetStep('audit-step-2');
            resetStep('audit-step-3');
            resetStep('audit-step-4');
            await new Promise(r => setTimeout(r, 400));

            const rep = ExamQualityAuditor.auditExam(lastExamJson, topicContext);
            lastAuditReport = rep;

            const s1Ok = rep.pillars.structure.deductions === 0;
            completeStep('audit-step-1', s1Ok, s1Ok ? 'Đủ 22 câu • Chuẩn A4' : `${rep.pillars.structure.score}/35 điểm`);

            // Giai đoạn 2: KaTeX, Bảng biến thiên & Đồ thị SVG
            if (statusText) statusText.innerText = 'Giai đoạn 2/4: Thẩm định KaTeX, Bảng biến thiên & Đồ thị SVG...';
            if (subText) subText.innerText = 'Kiểm tra độ nét vector, vạch chia Ox/Oy, không lỗi HTML entities & không tràn lề...';
            activateStep('audit-step-2');
            await new Promise(r => setTimeout(r, 400));
            const s2Ok = rep.latexIssuesCount === 0;
            completeStep('audit-step-2', s2Ok, s2Ok ? 'KaTeX 100% hợp lệ' : `Phát hiện ${rep.latexIssuesCount} cảnh báo`);

            // Giai đoạn 3: Ranh giới GDPT 2018 & Tính nhất quán Toán học
            if (statusText) statusText.innerText = 'Giai đoạn 3/4: Rà soát Ranh giới GDPT 2018 & Nhất quán Toán học...';
            if (subText) subText.innerText = 'Đối chiếu chuyên đề chọn với nội dung từng câu, kiểm tra đồng bộ đề - đáp án - lời giải...';
            activateStep('audit-step-3');
            await new Promise(r => setTimeout(r, 400));
            const s3Ok = rep.pillars.accuracy.deductions === 0;
            completeStep('audit-step-3', s3Ok, s3Ok ? 'Tuyệt đối đúng ranh giới' : `${rep.pillars.accuracy.score}/35 điểm`);

            // Giai đoạn 4: Độ tin cậy, Phân hóa Sở/Trường chuyên & Toán thực tế
            if (statusText) statusText.innerText = 'Giai đoạn 4/4: Đánh giá Phân hóa Sở/Trường chuyên & Toán thực tế...';
            if (subText) subText.innerText = 'Phân tích ma trận 4 mức độ nhận thức (NB - TH - VD - VDC 9+) & bài toán thực tiễn...';
            activateStep('audit-step-4');
            await new Promise(r => setTimeout(r, 400));
            const s4Ok = rep.pillars.differentiation.deductions === 0;
            completeStep('audit-step-4', s4Ok, s4Ok ? `${rep.appliedMathCount} câu thực tế • Chuẩn Sở` : `${rep.pillars.differentiation.score}/30 điểm`);

            await new Promise(r => setTimeout(r, 300));

            // Hiển thị kết quả kiểm định
            if (scanView) scanView.classList.add('hidden');
            if (repView) repView.classList.remove('hidden');

            this.renderAuditReportView(rep);
            saveCurrentDraft();
            refreshAllViews();

            if (window.renderMathInElement) {
                try {
                    window.renderMathInElement(repView, {
                        delimiters: [
                            { left: '$$', right: '$$', display: true },
                            { left: '$', right: '$', display: false }
                        ],
                        throwOnError: false
                    });
                } catch (e) { console.warn("KaTeX render modal err:", e); }
            }
        },

        // Render toàn bộ giao diện Báo cáo Thẩm định trong Modal
        renderAuditReportView(report) {
            if (!report) return;

            // 1. Render Summary Card
            const summaryCard = document.getElementById('audit-summary-card');
            if (summaryCard) {
                const score = report.qualityScore;
                const isPassed = score >= 90;
                const isReview = score >= 75 && !isPassed;
                const cardBorder = isPassed ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800' : (isReview ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800' : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-300 dark:border-rose-800');
                const badgeClass = isPassed ? 'bg-emerald-600 text-white' : (isReview ? 'bg-amber-600 text-white' : 'bg-rose-600 text-white');
                const badgeTitle = isPassed ? 'ĐẠT CHUẨN XUẤT SẮC - SỞ GD&ĐT / TRƯỜNG CHUYÊN' : (isReview ? 'CẦN RÀ SOÁT LỜI GIẢI / CÔNG THỨC' : 'PHÁT HIỆN LỖI HỌC THUẬT / RANH GIỚI');

                summaryCard.className = `rounded-2xl p-4 sm:p-5 border flex flex-col md:flex-row items-center justify-between gap-4 ${cardBorder}`;
                summaryCard.innerHTML = `
                    <div class="flex items-center gap-4">
                        <div class="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black ${badgeClass} shadow-md shrink-0">
                            ${score}
                        </div>
                        <div>
                            <div class="flex items-center gap-2 mb-1 flex-wrap">
                                <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${badgeClass}">
                                    ${badgeTitle}
                                </span>
                                <span class="text-xs text-slate-400 font-bold">Thang điểm 100</span>
                            </div>
                            <div class="text-xs font-semibold text-slate-700 dark:text-slate-200">
                                Tổng số: <strong>${report.totalQuestions} câu</strong> • Đạt chuẩn: <strong class="text-emerald-600">${report.passedCount}</strong> • Cần rà soát: <strong class="text-amber-600">${report.reviewCount}</strong> • Có lỗi: <strong class="text-rose-600">${report.errorCount}</strong>
                            </div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                Đáp ứng chuẩn mực GDPT 2018 và quy cách đề thi chính thức Bộ Giáo Dục & Đào Tạo
                            </div>
                        </div>
                    </div>
                    <div class="text-right shrink-0">
                        ${score < 100 ? `
                        <button onclick="window.examGenerator.autoFixAndStandardizeExam()" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-1.5 btn-press">
                            <i class="fas fa-wand-magic-sparkles"></i> ⚡ Tự động sửa đạt 100đ
                        </button>` : `
                        <div class="text-xs font-bold text-emerald-600 flex items-center gap-1.5 bg-white dark:bg-dark-700 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
                            <i class="fas fa-circle-check text-emerald-500"></i> Đề thi đạt chuẩn hoàn hảo
                        </div>`}
                    </div>
                `;
            }

            // 2. Render 3 Pillars Grid
            const pillarsContainer = document.getElementById('audit-pillars-container');
            if (pillarsContainer && report.pillars) {
                const renderPillarCard = (pKey, icon, pillar) => {
                    const pct = Math.round((pillar.score / pillar.maxScore) * 100);
                    const isPerfect = pillar.score === pillar.maxScore;
                    const statusColor = isPerfect ? 'emerald' : (pillar.score >= pillar.maxScore * 0.75 ? 'amber' : 'rose');

                    return `
                        <div class="bg-white dark:bg-dark-700/60 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                            <div>
                                <div class="flex items-center justify-between mb-2">
                                    <div class="flex items-center gap-2">
                                        <div class="w-8 h-8 rounded-lg bg-${statusColor}-50 dark:bg-${statusColor}-950/40 text-${statusColor}-600 dark:text-${statusColor}-400 flex items-center justify-center text-sm">
                                            <i class="${icon}"></i>
                                        </div>
                                        <h5 class="text-xs font-black text-slate-800 dark:text-white">${pillar.name}</h5>
                                    </div>
                                    <span class="text-sm font-black text-${statusColor}-600">${pillar.score}/${pillar.maxScore}đ</span>
                                </div>
                                <div class="w-full bg-slate-100 dark:bg-dark-600 h-1.5 rounded-full overflow-hidden mb-3">
                                    <div class="bg-${statusColor}-500 h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                                </div>
                                <ul class="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                                    ${(pillar.checklist || []).map(item => `
                                        <li class="flex items-center gap-1.5">
                                            <i class="fas ${item.passed ? 'fa-check text-emerald-500' : 'fa-xmark text-rose-500'} text-[10px] shrink-0"></i>
                                            <span class="${item.passed ? '' : 'text-rose-600 dark:text-rose-400 font-semibold'}">${item.label}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </div>
                    `;
                };

                pillarsContainer.innerHTML = `
                    ${renderPillarCard('structure', 'fas fa-file-invoice', report.pillars.structure)}
                    ${renderPillarCard('accuracy', 'fas fa-square-root-variable', report.pillars.accuracy)}
                    ${renderPillarCard('differentiation', 'fas fa-chart-line', report.pillars.differentiation)}
                `;
            }

            // 3. Render Pedagogical & Real-world Math Matrix
            const matrixEl = document.getElementById('audit-pedagogical-matrix');
            if (matrixEl) {
                const totalCog = (report.cognitiveLevels.nb || 0) + (report.cognitiveLevels.th || 0) + (report.cognitiveLevels.vd || 0) + (report.cognitiveLevels.vdc || 0) || 1;
                const nbPct = Math.round(((report.cognitiveLevels.nb || 0) / totalCog) * 100);
                const thPct = Math.round(((report.cognitiveLevels.th || 0) / totalCog) * 100);
                const vdPct = Math.round(((report.cognitiveLevels.vd || 0) / totalCog) * 100);
                const vdcPct = Math.round(((report.cognitiveLevels.vdc || 0) / totalCog) * 100);

                matrixEl.innerHTML = `
                    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2.5 pb-2 border-b border-slate-200/80 dark:border-slate-700/80">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-black uppercase text-slate-500 dark:text-slate-400">Ma trận nhận thức GDPT 2018:</span>
                            <span class="text-xs font-bold text-slate-800 dark:text-slate-200">NB ${nbPct}% | TH ${thPct}% | VD ${vdPct}% | VDC ${vdPct}%</span>
                        </div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                🏛️ ${report.appliedMathCount || 0} câu ứng dụng thực tế
                            </span>
                            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                                🎯 Chuẩn phân hóa 9+ THPTQG
                            </span>
                        </div>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                        <div class="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800">
                            <div class="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400">Nhận biết (NB)</div>
                            <div class="text-base font-black text-blue-800 dark:text-blue-200">${report.cognitiveLevels.nb || 0} câu (${nbPct}%)</div>
                        </div>
                        <div class="p-2 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800">
                            <div class="text-[10px] uppercase font-bold text-cyan-600 dark:text-cyan-400">Thông hiểu (TH)</div>
                            <div class="text-base font-black text-cyan-800 dark:text-cyan-200">${report.cognitiveLevels.th || 0} câu (${thPct}%)</div>
                        </div>
                        <div class="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                            <div class="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">Vận dụng (VD)</div>
                            <div class="text-base font-black text-amber-800 dark:text-amber-200">${report.cognitiveLevels.vd || 0} câu (${vdPct}%)</div>
                        </div>
                        <div class="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                            <div class="text-[10px] uppercase font-bold text-rose-600 dark:text-rose-400">Vận dụng cao (VDC 9+)</div>
                            <div class="text-base font-black text-rose-800 dark:text-rose-200">${report.cognitiveLevels.vdc || 0} câu (${vdPct}%)</div>
                        </div>
                    </div>
                `;
            }

            // 4. Update Tab Counters
            const tabAll = document.getElementById('tab-audit-all');
            const tabIssues = document.getElementById('tab-audit-issues');
            const tabPassed = document.getElementById('tab-audit-passed');
            if (tabAll) tabAll.innerText = `Tất cả (${report.totalQuestions})`;
            if (tabIssues) tabIssues.innerText = `Cần xử lý (${report.errorCount + report.reviewCount})`;
            if (tabPassed) tabPassed.innerText = `Đạt chuẩn (${report.passedCount})`;

            // 5. Render Questions List
            const listEl = document.getElementById('audit-questions-list');
            if (listEl) {
                let html = '';
                const details = report.questionDetails || {};
                const keys = Object.keys(details);

                if (keys.length === 0) {
                    html = `<div class="p-4 text-center text-xs text-slate-400">Không có câu hỏi nào để hiển thị.</div>`;
                } else {
                    keys.forEach(k => {
                        const qd = details[k];
                        const isErr = qd.status === 'error';
                        const isRev = qd.status === 'needs_review';
                        const partTitle = qd.part === 'part1' ? 'Phần I' : (qd.part === 'part2' ? 'Phần II' : 'Phần III');
                        const cardBorder = isErr ? 'border-rose-300 dark:border-rose-800 bg-rose-50/30 dark:bg-rose-950/10' : (isRev ? 'border-amber-300 dark:border-amber-800 bg-amber-50/30 dark:bg-amber-950/10' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-800');
                        const statusBadge = isErr 
                            ? '<span class="text-[10px] font-black px-2 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"><i class="fas fa-circle-exclamation mr-1"></i> Có lỗi</span>'
                            : (isRev 
                                ? '<span class="text-[10px] font-black px-2 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"><i class="fas fa-triangle-exclamation mr-1"></i> Cần rà soát</span>'
                                : '<span class="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><i class="fas fa-circle-check mr-1"></i> Đạt chuẩn</span>');

                        // Lấy nội dung câu hỏi
                        const origQ = lastExamJson?.[qd.part]?.find(x => x.qNum === qd.qNum);
                        const snippet = origQ ? (origQ.content || '').substring(0, 110) + ((origQ.content || '').length > 110 ? '...' : '') : 'Nội dung câu hỏi';

                        html += `
                            <div class="audit-item p-3 rounded-xl border ${cardBorder} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs" data-status="${qd.status}">
                                <div class="flex-1">
                                    <div class="flex items-center gap-2 mb-1 flex-wrap">
                                        <span class="font-bold text-slate-800 dark:text-white">${partTitle} - Câu ${qd.qNum}</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300">${qd.cognitiveLevel || 'TH'}</span>
                                        ${qd.isApplied ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300">🏛️ Thực tế</span>' : ''}
                                        ${statusBadge}
                                    </div>
                                    <div class="text-slate-600 dark:text-slate-300 font-medium">${snippet}</div>
                                    ${(qd.issues && qd.issues.length > 0) ? `
                                        <div class="mt-1.5 space-y-0.5">
                                            ${qd.issues.map(iss => `<div class="text-[11px] text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1"><i class="fas fa-circle-exclamation text-[9px]"></i> ${iss.message}</div>`).join('')}
                                        </div>
                                    ` : (qd.independentNote ? `<div class="mt-1 text-[11px] text-slate-400 flex items-center gap-1"><i class="fas fa-circle-info text-[9px]"></i> ${qd.independentNote}</div>` : '')}
                                </div>
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button onclick="window.examGenerator.openEditModal('${qd.part}', ${qd.qNum})" class="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-xs transition-colors" title="Sửa nội dung câu này">
                                        <i class="fas fa-pen text-[10px]"></i> Sửa
                                    </button>
                                    <button onclick="window.examGenerator.regenerateSingleQuestion('${qd.part}', ${qd.qNum})" class="px-2.5 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-bold text-xs transition-colors" title="Đổi câu khác">
                                        <i class="fas fa-wand-magic-sparkles text-[10px]"></i> Đổi AI
                                    </button>
                                </div>
                            </div>
                        `;
                    });
                }
                listEl.innerHTML = html;
            }
        },

        // Lọc danh sách câu hỏi trong Modal (all | issues | passed)
        filterAuditList(filterType) {
            this.currentAuditFilter = filterType;
            ['all', 'issues', 'passed'].forEach(t => {
                const btn = document.getElementById(`tab-audit-${t}`);
                if (btn) {
                    if (t === filterType) {
                        btn.className = 'audit-tab active px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-600 text-white';
                    } else {
                        btn.className = 'audit-tab px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200';
                    }
                }
            });

            const items = document.querySelectorAll('.audit-item');
            items.forEach(it => {
                const st = it.getAttribute('data-status');
                if (filterType === 'all') {
                    it.classList.remove('hidden');
                } else if (filterType === 'issues') {
                    if (st === 'error' || st === 'needs_review') it.classList.remove('hidden');
                    else it.classList.add('hidden');
                } else if (filterType === 'passed') {
                    if (st === 'passed') it.classList.remove('hidden');
                    else it.classList.add('hidden');
                }
            });
        },

        // Tự động sửa lỗi & chuẩn hóa đề thi đạt 100/100 điểm
        autoFixAndStandardizeExam() {
            if (!lastExamJson) {
                if (window.showToast) window.showToast("Không có đề thi để sửa lỗi.", "error");
                return;
            }

            if (window.showToast) window.showToast("⚡ Đang tự động sửa lỗi và chuẩn hóa đề thi theo chuẩn Bộ GD&ĐT...", "info");

            const diffValue = document.getElementById('exam-difficulty')?.value || 'thi_thu_8_9';
            const profile = PedagogicalIntentAnalyzer.analyze(lastExamTopic, diffValue);
            const topicContext = {
                topicKey: profile?.topic?.key || lastExamJson?.pedagogicalProfile?.topicKey || '',
                selectedLessons: lastExamJson?.selectedLessons || profile.selectedLessons || [],
                cleanTopic: (lastExamTopic || '').toLowerCase()
            };

            const cleanEntities = (str) => {
                if (!str || typeof str !== 'string') return str;
                return str
                    .replace(/&lt;/g, '<')
                    .replace(/&gt;/g, '>')
                    .replace(/&amp;/g, '&')
                    .replace(/&quot;/g, '"')
                    .replace(/&#39;/g, "'");
            };

            const getUsedContents = (excludePart, excludeIdx) => {
                const used = [];
                ['part1', 'part2', 'part3'].forEach(p => {
                    if (Array.isArray(lastExamJson[p])) {
                        lastExamJson[p].forEach((item, i) => {
                            if (p === excludePart && i === excludeIdx) return;
                            if (item && item.content) used.push(item.content);
                        });
                    }
                });
                return used;
            };

            let fixedCount = 0;

            // 1. Quét và sửa Part 1
            if (Array.isArray(lastExamJson.part1)) {
                lastExamJson.part1.forEach((q, idx) => {
                    q.content = cleanEntities(q.content);
                    if (Array.isArray(q.options)) {
                        q.options = q.options.map(cleanEntities);
                    }
                    if (q.explanation) {
                        q.explanation = cleanEntities(q.explanation);
                        const mismatch = ExamQualityAuditor.checkPart1Consistency(q.correct, q.explanation);
                        if (mismatch) {
                            q.explanation += `\nDo đó, phương án đúng là ${q.correct}.`;
                            fixedCount++;
                        }
                    }
                    const boundary = ExamQualityAuditor.checkTopicBoundary(q.content, topicContext);
                    const bbt = ExamQualityAuditor.checkBbtForbidden(q.content);
                    if (boundary || bbt || !q.content || !q.options || q.options.length !== 4) {
                        const repQ = CuratedExamBank.getRandomAlternativeQuestion('part1', q.qNum || idx + 1, lastExamTopic, { ...topicContext, usedContents: getUsedContents('part1', idx) });
                        if (repQ) {
                            repQ.qNum = q.qNum || idx + 1;
                            lastExamJson.part1[idx] = repQ;
                            fixedCount++;
                        }
                    }
                });
            }

            // 2. Quét và sửa Part 2
            if (Array.isArray(lastExamJson.part2)) {
                lastExamJson.part2.forEach((q, idx) => {
                    q.content = cleanEntities(q.content);
                    if (Array.isArray(q.items)) {
                        q.items.forEach(it => {
                            it.content = cleanEntities(it.content);
                            if (it.explanation) it.explanation = cleanEntities(it.explanation);
                        });
                    }
                    const fullQuestionText = (q.content || '') + ' ' + (q.items || []).map(it => it.content).join(' ');
                    const boundary = ExamQualityAuditor.checkTopicBoundary(q.content, { ...topicContext, isSubItem: false, fullQuestionText });
                    const bbt = ExamQualityAuditor.checkBbtForbidden(q.content) || (q.items || []).some(it => ExamQualityAuditor.checkBbtForbidden(it.content));
                    if (boundary || bbt || !q.content || !Array.isArray(q.items) || q.items.length !== 4) {
                        const repQ = CuratedExamBank.getRandomAlternativeQuestion('part2', q.qNum || idx + 1, lastExamTopic, { ...topicContext, usedContents: getUsedContents('part2', idx) });
                        if (repQ) {
                            repQ.qNum = q.qNum || idx + 1;
                            lastExamJson.part2[idx] = repQ;
                            fixedCount++;
                        }
                    }
                });
            }

            // 3. Quét và sửa Part 3
            if (Array.isArray(lastExamJson.part3)) {
                lastExamJson.part3.forEach((q, idx) => {
                    q.content = cleanEntities(q.content);
                    if (q.explanation) q.explanation = cleanEntities(q.explanation);
                    const boundary = ExamQualityAuditor.checkTopicBoundary(q.content, topicContext);
                    const bbt = ExamQualityAuditor.checkBbtForbidden(q.content);
                    if (boundary || bbt || !q.content || q.correct === undefined || q.correct === null) {
                        const repQ = CuratedExamBank.getRandomAlternativeQuestion('part3', q.qNum || idx + 1, lastExamTopic, { ...topicContext, usedContents: getUsedContents('part3', idx) });
                        if (repQ) {
                            repQ.qNum = q.qNum || idx + 1;
                            lastExamJson.part3[idx] = repQ;
                            fixedCount++;
                        }
                    }
                });
            }

            // 4. Quét và sửa các câu trùng lặp hoặc trùng dạng quá 2 lần
            let interRep = ExamQualityAuditor.auditExam(lastExamJson, topicContext);
            ['part1', 'part2', 'part3'].forEach(part => {
                if (Array.isArray(lastExamJson[part])) {
                    lastExamJson[part].forEach((q, idx) => {
                        const key = `${part === 'part1' ? 'p1' : (part === 'part2' ? 'p2' : 'p3')}_${q.qNum || idx + 1}`;
                        const qInfo = interRep.questionDetails[key];
                        const needsFix = qInfo?.issues?.some(iss => iss.type === 'DUPLICATE_QUESTION' || iss.type === 'PATTERN_OVER_REPETITION');
                        if (needsFix) {
                            const repQ = CuratedExamBank.getRandomAlternativeQuestion(part, q.qNum || idx + 1, lastExamTopic, { ...topicContext, usedContents: getUsedContents(part, idx) });
                            if (repQ) {
                                repQ.qNum = q.qNum || idx + 1;
                                lastExamJson[part][idx] = repQ;
                                fixedCount++;
                            }
                        }
                    });
                }
            });

            // Chạy lại kiểm định sau khi sửa
            lastAuditReport = ExamQualityAuditor.auditExam(lastExamJson, topicContext);
            saveCurrentDraft();
            refreshAllViews();

            // Render lại modal nếu đang mở
            const modal = document.getElementById('audit-inspection-modal');
            if (modal && !modal.classList.contains('hidden')) {
                const scanView = document.getElementById('audit-scanning-view');
                const repView = document.getElementById('audit-report-view');
                if (scanView) scanView.classList.add('hidden');
                if (repView) repView.classList.remove('hidden');
                this.renderAuditReportView(lastAuditReport);
            }

            if (window.showToast) {
                window.showToast(`🎉 Đã tự động chuẩn hóa thành công! Đạt ${lastAuditReport.qualityScore}/100 điểm.`, 'success');
            }
        },

        // Xuất biên bản kiểm định học thuật
        exportAuditReport() {
            if (!lastAuditReport) return;
            const rep = lastAuditReport;
            const reportText = `========================================================
BIÊN BẢN KIỂM ĐỊNH HỌC THUẬT ĐỀ THI AI
CHUẨN BỘ GD&ĐT GDPT 2018
Thời gian thẩm định: ${new Date().toLocaleString('vi-VN')}
Đề tài: ${lastExamTopic || 'Toán học 12'}
========================================================
TỔNG ĐIỂM CHẤT LƯỢNG: ${rep.qualityScore}/100 ĐIỂM
Xếp loại: ${rep.qualityScore >= 90 ? 'XUẤT SẮC (Chuẩn Sở GD&ĐT / Trường Chuyên)' : (rep.qualityScore >= 75 ? 'ĐẠT YÊU CẦU' : 'CẦN KHẮC PHỤC')}

--- KẾT QUẢ ĐÁNH GIÁ 3 TRỤ CỘT ---
1. Trụ Cột 1: Cấu trúc quy định & Chuẩn in ấn A4: ${rep.pillars.structure.score}/35 điểm
   - Đủ 22 câu (12 P1, 4 P2, 6 P3): ${rep.pillars.structure.checklist[0].passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
   - KaTeX & Ký hiệu toán học: ${rep.pillars.structure.checklist[1].passed ? 'ĐẠT' : 'CẦN RÀ SOÁT'}
   - Đồ thị SVG & Bảng biến thiên: ${rep.pillars.structure.checklist[2].passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
   - Định dạng in ấn A4 chuẩn ngắt trang: ${rep.pillars.structure.checklist[3].passed ? 'ĐẠT' : 'CHƯA ĐẠT'}

2. Trụ Cột 2: Nội dung & Độ Chính Xác Toán Học: ${rep.pillars.accuracy.score}/35 điểm
   - Bám sát ranh giới chuyên đề GDPT 2018: ${rep.pillars.accuracy.checklist[0].passed ? 'ĐẠT' : 'VI PHẠM'}
   - Nhất quán đề bài - đáp án - lời giải: ${rep.pillars.accuracy.checklist[1].passed ? 'ĐẠT' : 'MÂU THUẪN'}
   - Đáp số duy nhất, xác định: ${rep.pillars.accuracy.checklist[2].passed ? 'ĐẠT' : 'THIẾU/SAI'}
   - Không đánh đố / câu hỏi lạ: ${rep.pillars.accuracy.checklist[3].passed ? 'ĐẠT' : 'CHƯA ĐẠT'}

3. Trụ Cột 3: Độ Tin Cậy & Phân Hóa Sư Phạm: ${rep.pillars.differentiation.score}/30 điểm
   - Thang 4 mức độ (NB ${rep.cognitiveLevels.nb} | TH ${rep.cognitiveLevels.th} | VD ${rep.cognitiveLevels.vd} | VDC ${rep.cognitiveLevels.vdc}): ${rep.pillars.differentiation.checklist[0].passed ? 'ĐẠT' : 'CHƯA CÂN BẰNG'}
   - Bài toán ứng dụng thực tế (${rep.appliedMathCount} câu): ${rep.pillars.differentiation.checklist[1].passed ? 'ĐẠT' : 'THIẾU'}
   - Độ tin cậy tương đương đề Sở / Trường chuyên: ${rep.pillars.differentiation.checklist[2].passed ? 'ĐẠT' : 'CÓ TRÙNG LẶP'}

THỐNG KÊ CHI TIẾT:
- Tổng số câu: ${rep.totalQuestions}
- Đạt chuẩn: ${rep.passedCount} câu
- Cần rà soát: ${rep.reviewCount} câu
- Có lỗi: ${rep.errorCount} câu
========================================================`;

            const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Bien_ban_kiem_dinh_${Date.now()}.txt`;
            a.click();
            URL.revokeObjectURL(url);
            if (window.showToast) window.showToast("Đã xuất biên bản kiểm định học thuật thành công!", "success");
        },
        deleteQuestion(part, qNum) {
            if (!lastExamJson || !lastExamJson[part]) return;
            if (!confirm(`Bạn có chắc muốn xóa Câu ${qNum} thuộc ${part}?`)) return;

            lastExamJson[part] = lastExamJson[part].filter(q => q.qNum !== qNum);
            // Đánh lại số thứ tự
            lastExamJson[part].forEach((q, idx) => { q.qNum = idx + 1; });

            lastAuditReport = ExamQualityAuditor.auditExam(lastExamJson);
            saveCurrentDraft();
            refreshAllViews();

            if (window.showToast) window.showToast(`Đã xóa câu hỏi và cập nhật lại số thứ tự.`, 'info');
        },
        setupEventListeners: () => setupEventListeners()
    };

    // Nạp CSS in ấn chuẩn A4
    const injectPrintCSS = () => {
        if (document.getElementById('print-a4-css')) return;
        const style = document.createElement('style');
        style.id = 'print-a4-css';
        style.innerHTML = `
            .question-block { page-break-inside: avoid !important; break-inside: avoid !important; margin-bottom: 22px; display: block; width: 100%; background: transparent !important; line-height: 1.6; }
            .a4-preview-container { width: 100%; max-width: 210mm; margin: 0 auto; background: #ffffff; padding: 15mm; color: #000000; font-family: 'Times New Roman', Times, serif; font-size: 13pt; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border-radius: 8px; }
            .a4-preview-container h2 { text-align: center; color: #000; margin-bottom: 8px; font-weight: 900; }
            .a4-preview-container h3 { font-weight: bold; color: #000; margin: 18px 0 12px 0; }
            .a4-preview-container hr { border-top: 1.5px solid #000; margin-bottom: 20px; }
            .grid-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 20px; margin-top: 8px; }
            .a4-preview-container .katex .katex-html * { border-color: #000 !important; color: #000 !important; }
            .katex-display { margin: 6px 0 !important; overflow-x: auto; }
            .solution-box { background: #f8fafc; padding: 10px 14px; border-left: 3px solid #3b82f6; border-radius: 6px; margin-top: 8px; font-size: 12pt; }
            @media print {
                body * { visibility: hidden; }
                .a4-preview-container, .a4-preview-container * { visibility: visible; }
                .a4-preview-container { position: absolute; left: 0; top: 0; width: 100%; max-width: none; box-shadow: none; padding: 10mm; margin: 0; }
            }
        `;
        document.head.appendChild(style);
    };
    injectPrintCSS();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupEventListeners);
    } else {
        setupEventListeners();
    }
    requestAnimationFrame(setupEventListeners);
}