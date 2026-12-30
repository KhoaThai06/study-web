// ==========================================
// FILE: crawl-diem.js
// TÍNH NĂNG: MASTER CRAWLER V8 - TUYENSINH247 (LỌC TP.HCM & CHỐNG CHẶN)
// ==========================================

const puppeteer = require('puppeteer');
const cheerio = require('cheerio');
const fs = require('fs');

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function runTuyensinh247HCM() {
    console.log("🕷️ BƯỚC 1: KÍCH HOẠT NHỆN V8 (Mục tiêu: TP.HCM trên Tuyensinh247)...");
    
    const browser = await puppeteer.launch({ headless: false, defaultViewport: null }); 
    const page = await browser.newPage();
    
    try {
        await page.setRequestInterception(true);
        page.on('request', (req) => {
            const blockedResources = ['image', 'stylesheet', 'font', 'media']; // Vẫn chặn ảnh, CSS cho lẹ
            if (blockedResources.includes(req.resourceType())) {
                req.abort();
            } else {
                req.continue();
            }
        });

        console.log("⏳ Đang truy cập trang tổng hợp điểm Tuyensinh247...");
        // Vào trang lọc điểm chuẩn, set ID tỉnh là 21 (Mã của TP.HCM trên hệ thống TS247)
        await page.goto('https://diemthi.tuyensinh247.com/diem-chuan.html?province_id=21', { 
            waitUntil: 'domcontentloaded', 
            timeout: 60000 
        });
        
        console.log("⏳ Đã vào trang lọc TP.HCM! Đang quét danh sách các trường...");
        await sleep(3000); 

        // 1. GOM LINK CÁC TRƯỜNG TP.HCM
        const universityLinks = await page.evaluate(() => {
            const links = document.querySelectorAll('a');
            let results = [];
            
            links.forEach(a => {
                const url = a.href;
                if (url && url.includes('diem-chuan') && url.endsWith('.html') && !url.includes('tinh-thanh')) {
                    if (!results.some(r => r.url === url)) {
                        results.push({ url: url });
                    }
                }
            });
            return results;
        });
        
        if (universityLinks.length === 0) {
            console.log("❌ Không tìm thấy link trường ĐH nào. Kiểm tra lại mạng nhé.");
            await browser.close();
            return;
        }

        console.log(`✅ CHIẾN THẮNG! Tóm gọn được ${universityLinks.length} trường ĐH tại TP.HCM.`);

        // ==========================================
        // BƯỚC 2: CÀO ĐIỂM BẰNG PUPPETEER (Thay cho axios để chống lỗi)
        // ==========================================
        console.log("\n🕷️ BƯỚC 2: Đang bóc tách dữ liệu điểm thi (Tốc độ chậm lại để tránh bị chặn)...");
        let masterDatabase = [];
        let totalMajors = 0;

        for (let i = 0; i < universityLinks.length; i++) {
            const targetUrl = universityLinks[i].url;
            console.log(`[${i + 1}/${universityLinks.length}] Xử lý: ${targetUrl}`);

            try {
                // Sử dụng chính page của Puppeteer để vào từng trang, an toàn hơn axios nhiều
                await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
                const htmlData = await page.content();
                const $ = cheerio.load(htmlData);
                
                const titleText = $('h1').text().trim() || "Trường Đại học Không tên";
                const uniCodeMatch = titleText.match(/\(([A-Z0-9]+)\)/) || titleText.match(/- ([A-Z0-9]+)$/);
                const uniCode = uniCodeMatch ? uniCodeMatch[1] : "UNKNOWN";
                
                let uniMajorsCount = 0;

                $('table tr').each((index, element) => {
                    const tds = $(element).find('td');
                    if (tds.length >= 4) {
                        const cellTexts = [];
                        tds.each((_, el) => cellTexts.push($(el).text().trim()));
                        
                        // Lọc bỏ cột STT nếu có
                        if (cellTexts[0].match(/^\d+$/) && cellTexts[0].length <= 3) {
                            cellTexts.shift();
                        }

                        // Tìm cột điểm chuẩn: số thực từ 10 đến 40
                        let score = 0;
                        let scoreIdx = -1;
                        for (let c = cellTexts.length - 1; c >= 0; c--) {
                            const val = parseFloat(cellTexts[c].replace(',', '.'));
                            if (!isNaN(val) && val >= 10 && val <= 40) {
                                score = val;
                                scoreIdx = c;
                                break;
                            }
                        }

                        // Tìm cột tổ hợp môn: chứa ký tự như A00, A01, B00, C00, D01...
                        let combinations = "";
                        let combIdx = -1;
                        for (let c = 0; c < cellTexts.length; c++) {
                            if (c === scoreIdx) continue;
                            if (/[A-D]\d{2}/i.test(cellTexts[c])) {
                                combinations = cellTexts[c];
                                combIdx = c;
                                break;
                            }
                        }

                        // Các cột còn lại là Tên ngành và Mã ngành
                        const remaining = cellTexts.filter((_, idx) => idx !== scoreIdx && idx !== combIdx);
                        let majorName = "";
                        let majorCode = "";
                        if (remaining.length >= 2) {
                            if (/\d{4,}/.test(remaining[0])) {
                                majorCode = remaining[0];
                                majorName = remaining[1];
                            } else {
                                majorName = remaining[0];
                                majorCode = remaining[1];
                            }
                        } else if (remaining.length === 1) {
                            majorName = remaining[0];
                        }

                        if (score > 0 && majorName) {
                            masterDatabase.push({
                                uniCode: uniCode.substring(0, 10).trim(),
                                uniName: titleText.split('-')[0].split('(')[0].trim(),
                                majorCode: majorCode,
                                majorName: majorName,
                                scoreTHPT: score,
                                combinations: combinations,
                                scoreDGNL: null
                            });
                            uniMajorsCount++;
                        }
                    }
                });
                
                totalMajors += uniMajorsCount;
                
                // NGHỈ NGƠI 1.5 GIÂY CHO ĐỠ BỊ SERVER ĐÁ
                await sleep(1500); 

            } catch (error) {
                console.log(`   -> ❌ Bỏ qua link này do web load chậm (Timeout).`);
            }
        }

        if (masterDatabase.length > 0) {
            console.log(`\n⏳ Đang đóng gói dữ liệu...`);
            const fileContent = `// CƠ SỞ DỮ LIỆU ĐIỂM CHUẨN - TP.HCM TỪ TS247\nexport const admissionDatabase = ${JSON.stringify(masterDatabase, null, 4)};`;
            fs.writeFileSync('admission-data.js', fileContent, 'utf8');
            console.log(`🎉 XUẤT SẮC! ${totalMajors} ngành học của TP.HCM đã thu thập thành công!`);
        }

    } catch (error) {
        console.error("❌ Lỗi hệ thống:", error.message);
    } finally {
        if(browser) await browser.close();
    }
}

runTuyensinh247HCM();