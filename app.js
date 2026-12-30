import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, setDoc, getDoc, query, where, onSnapshot } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getStorage, ref as storageRef, uploadBytesResumable, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging.js";
import { Mascot2DEngine } from "./mascot-2d-engine.js";

const DEFAULT_STUDENT_UID = 'demo_student_uid';
let _seedDataPromise = null;
const getSeedData = () => _seedDataPromise || (_seedDataPromise = import('./study-data-seed.js'));

const _scriptLoadCache = new Map();
const loadExternalScript = (src, checkGlobal) => {
    if (checkGlobal && checkGlobal()) return Promise.resolve();
    if (_scriptLoadCache.has(src)) return _scriptLoadCache.get(src);
    const p = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = (err) => {
            _scriptLoadCache.delete(src);
            reject(err);
        };
        document.head.appendChild(s);
    });
    _scriptLoadCache.set(src, p);
    return p;
};

const ensurePdfJs = () => loadExternalScript(
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
    () => !!(window['pdfjs-dist/build/pdf'] || window.pdfjsLib)
);

const ensureSplitJs = () => loadExternalScript(
    'https://cdnjs.cloudflare.com/ajax/libs/split.js/1.6.5/split.min.js',
    () => typeof window.Split === 'function'
);
if (typeof window !== 'undefined') {
    window.Mascot2DEngine = Mascot2DEngine;
    window.Mascot3DEngine = Mascot2DEngine;
}

const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_FIREBASE_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const messaging = getMessaging(app);
const googleProvider = new GoogleAuthProvider();

const TEACHER_EMAILS = ['teacher@example.com'];
const { createApp, ref, reactive, onMounted, onUnmounted, watch, computed, nextTick } = window.Vue;

const vueRoot = createApp({
    setup() {
        const role = ref('student');
        const currentView = ref('landing');
        const currentUser = ref(null);
        const authLoading = ref(false);
        const isTeacherEmail = computed(() => !!currentUser.value && TEACHER_EMAILS.includes((currentUser.value.email || '').toLowerCase().trim()));
        
        // ==========================================
        // SHADOW STUDENT INSPECTOR (DÀNH RIÊNG CHO teacher@example.com)
        // Cho phép tài khoản giáo viên quan sát góc học sinh thực tế của bất kỳ học sinh nào
        // ==========================================
        const isSpecialInspectorEmail = computed(() => {
            const email = (currentUser.value?.email || window.__forceInspectorEmail || '').toLowerCase().trim();
            return email === 'teacher@example.com';
        });
        const isInspectorAllowed = computed(() => isSpecialInspectorEmail.value);
        const inspectedStudentId = ref(localStorage.getItem('studyweb_inspected_student_id') || 'demo_student_uid');
        const isInspectingOtherStudent = computed(() => isInspectorAllowed.value && role.value === 'student' && !!inspectedStudentId.value);
        const isStudentMode = computed(() => !!currentUser.value && role.value === 'student' && (!isTeacherEmail.value || isInspectingOtherStudent.value));

        const activeStudentId = computed(() => {
            if (isInspectingOtherStudent.value && inspectedStudentId.value) {
                return inspectedStudentId.value;
            }
            return currentUser.value?.uid || DEFAULT_STUDENT_UID;
        });

        const activeStudentName = computed(() => {
            if (isInspectingOtherStudent.value) {
                if (typeof availableStudentsForInspection !== 'undefined' && availableStudentsForInspection.value) {
                    const target = availableStudentsForInspection.value.find(s => s.userId === inspectedStudentId.value);
                    if (target) return target.userName;
                }
                const fromHistory = (history.value || []).find(h => h.userId === inspectedStudentId.value);
                if (fromHistory?.userName) return fromHistory.userName;
                return 'Demo Student';
            }
            return currentUser.value?.displayName || (role.value === 'teacher' ? 'Thầy Cô' : 'Học sinh');
        });

        const studentHistoryList = computed(() => {
            const sUid = activeStudentId.value;
            const defaultId = DEFAULT_STUDENT_UID;
            return (history.value || []).filter(h => {
                if (!sUid) return true;
                if (h.userId === sUid) return true;
                if ((!h.userId || h.userId === 'guest') && sUid === defaultId) return true;
                return false;
            });
        });

        const displayedHistoryList = computed(() => {
            return role.value === 'student' ? studentHistoryList.value : (history.value || []);
        });

        const toasts = ref([]);
        const showToast = (message, type = 'info') => {
            const id = Date.now() + Math.random();
            toasts.value.push({ id, message, type });
            setTimeout(() => {
                toasts.value = toasts.value.filter(t => t.id !== id);
            }, 3500);
        };
        window.showToast = showToast;

        // ==========================================
        // QUẢN LÝ ENGINE 3D MASCOT LUCKY CHO CÁC POPUP / MODAL
        // ==========================================
        const activeModalMascots = {};
        const mountMascotIn = (containerId, mood = 'idle', options = {}) => {
            if (typeof window === 'undefined') return null;
            const MascotClass = window.Mascot2DEngine || window.Mascot3DEngine;
            if (!MascotClass) return null;
            const el = document.getElementById(containerId);
            if (!el) return null;
            if (activeModalMascots[containerId]) {
                try { activeModalMascots[containerId].destroy(); } catch(e){}
                delete activeModalMascots[containerId];
            }
            el.innerHTML = '';
            const engine = new MascotClass(el, {
                size: options.size || 140,
                mood: mood,
                interactive: options.interactive !== undefined ? options.interactive : true,
                fullBody: true,
                showShadow: options.showShadow !== undefined ? options.showShadow : true,
                ...options
            });
            activeModalMascots[containerId] = engine;
            return engine;
        };
        const destroyMascotIn = (containerId) => {
            if (activeModalMascots[containerId]) {
                try { activeModalMascots[containerId].destroy(); } catch(e){}
                delete activeModalMascots[containerId];
            }
        };

        const confirmModal = ref({ show: false, title: '', message: '', onConfirm: null });
        const askConfirm = (title, message, onConfirm) => {
            confirmModal.value = { show: true, title, message, onConfirm };
            nextTick(() => {
                mountMascotIn('mimi-confirm-canvas', 'thinking', { size: 110 });
            });
        };
        const executeConfirm = () => {
            if (typeof confirmModal.value.onConfirm === 'function') confirmModal.value.onConfirm();
            confirmModal.value.show = false;
            destroyMascotIn('mimi-confirm-canvas');
        };

        const mentorConfig = ref({
            targetScore: 9.0,
            examDate: '2027-06-25',
            weeklyFocus: 'Nắm vững cực trị hàm hợp, tiệm cận đồ thị & phương trình mặt phẳng Oxyz.',
            updatedAt: '',
            pinnedTaskId: null,
            pinnedTaskNote: ''
        });
        const isEditingMentorConfig = ref(false);
        const saveMentorConfig = async () => {
            try {
                mentorConfig.value.updatedAt = new Date().toLocaleDateString('vi-VN');
                try {
                    localStorage.setItem('studyweb_mentor_config', JSON.stringify(mentorConfig.value));
                } catch(err){}
                await setDoc(doc(db, "settings", "mentor1v1"), mentorConfig.value, { merge: true });
                isEditingMentorConfig.value = false;
                showToast('Đã cập nhật mục tiêu & dặn dò 1v1!', 'success');
            } catch (e) {
                isEditingMentorConfig.value = false;
                showToast('Đã lưu mục tiêu & dặn dò cục bộ!', 'info');
            }
        };

        const daysUntilNationalExam = computed(() => {
            const target = new Date(mentorConfig.value.examDate || '2027-06-25');
            const now = new Date();
            const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
            return diff > 0 ? diff : 0;
        });

        // TRẠM TẬP TRUNG POMODORO & WEB AUDIO AMBIENT SYNTHESIZER
        const showFocusPopup = ref(false);
        const pomoMode = ref('focus');
        const pomoSeconds = ref(25 * 60);
        const pomoRunning = ref(false);
        const ambientSound = ref('off');
        let pomoTimer = null;
        let audioCtx = null;
        let ambientNodes = [];

        const stopAmbientAudio = () => {
            ambientNodes.forEach(n => {
                try { if (n.stop) n.stop(); if (n.disconnect) n.disconnect(); } catch(e){}
            });
            ambientNodes = [];
            if (audioCtx && audioCtx.state === 'running') {
                audioCtx.suspend().catch(()=>{});
            }
        };

        const startAmbientAudio = (mode) => {
            stopAmbientAudio();
            if (mode === 'off') return;
            try {
                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (audioCtx.state === 'suspended') audioCtx.resume();

                if (mode === 'rain' || mode === 'brown') {
                    const bufferSize = 2 * audioCtx.sampleRate;
                    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
                    const output = noiseBuffer.getChannelData(0);
                    let lastOut = 0.0;
                    for (let i = 0; i < bufferSize; i++) {
                        const white = Math.random() * 2 - 1;
                        if (mode === 'brown') {
                            output[i] = (lastOut + (0.02 * white)) / 1.02;
                            lastOut = output[i];
                            output[i] *= 2.5;
                        } else {
                            output[i] = (lastOut + (0.08 * white)) / 1.08;
                            lastOut = output[i];
                            output[i] *= 1.5;
                        }
                    }
                    const whiteNoise = audioCtx.createBufferSource();
                    whiteNoise.buffer = noiseBuffer;
                    whiteNoise.loop = true;
                    const filter = audioCtx.createBiquadFilter();
                    filter.type = 'lowpass';
                    filter.frequency.value = mode === 'rain' ? 950 : 420;
                    const gainNode = audioCtx.createGain();
                    gainNode.gain.value = mode === 'rain' ? 0.12 : 0.18;
                    whiteNoise.connect(filter);
                    filter.connect(gainNode);
                    gainNode.connect(audioCtx.destination);
                    whiteNoise.start(0);
                    ambientNodes.push(whiteNoise, filter, gainNode);
                } else if (mode === 'lofi') {
                    const freqs = [261.63, 329.63, 392.00, 493.88];
                    const masterGain = audioCtx.createGain();
                    masterGain.gain.value = 0.035;
                    const filter = audioCtx.createBiquadFilter();
                    filter.type = 'lowpass';
                    filter.frequency.value = 600;
                    filter.connect(masterGain);
                    masterGain.connect(audioCtx.destination);
                    freqs.forEach((f, idx) => {
                        const osc = audioCtx.createOscillator();
                        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
                        osc.frequency.value = f;
                        osc.detune.value = (idx - 1.5) * 6;
                        osc.connect(filter);
                        osc.start();
                        ambientNodes.push(osc);
                    });
                    ambientNodes.push(filter, masterGain);
                }
            } catch (e) {
                console.log('Audio init error:', e);
            }
        };

        const setAmbientSound = (mode) => {
            ambientSound.value = mode;
            startAmbientAudio(mode);
            if (mode !== 'off') showToast('Đã bật âm thanh tập trung!', 'info');
        };

        const togglePomodoro = () => {
            pomoRunning.value = !pomoRunning.value;
            if (pomoRunning.value) {
                pomoTimer = setInterval(() => {
                    if (pomoSeconds.value > 0) {
                        pomoSeconds.value--;
                    } else {
                        clearInterval(pomoTimer);
                        pomoRunning.value = false;
                        if (window.confetti) confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } });
                        if (pomoMode.value === 'focus') {
                            showToast('🎉 Hoàn thành 25 phút tập trung sâu! Nghỉ giải lao 5 phút nhé.', 'success');
                            pomoMode.value = 'break';
                            pomoSeconds.value = 5 * 60;
                        } else {
                            showToast('⚡ Đã hết giờ nghỉ! Quay lại guồng học tập nào.', 'info');
                            pomoMode.value = 'focus';
                            pomoSeconds.value = 25 * 60;
                        }
                    }
                }, 1000);
            } else {
                clearInterval(pomoTimer);
            }
        };

        const resetPomodoro = (mode = 'focus') => {
            clearInterval(pomoTimer);
            pomoRunning.value = false;
            pomoMode.value = mode;
            pomoSeconds.value = mode === 'focus' ? 25 * 60 : 5 * 60;
        };

        // ========================================================
        // KHAY FLASHCARD LẬT 3D CÔNG THỨC TOÁN 12 (SPACED REPETITION SM-2)
        // Thuật toán ôn lặp lại ngắt quãng khoa học, phân loại cấp độ nhớ
        // ========================================================

        const defaultFlashcards = [
            {
                id: 'fc1',
                topic: 'Hàm số & Đạo hàm',
                type: 'formula',
                front: 'Điều kiện để hàm số bậc ba $y = ax^3 + bx^2 + cx + d \\ (a \\neq 0)$ có 2 điểm cực trị?',
                back: 'Phương trình $y\' = 3ax^2 + 2bx + c = 0$ có 2 nghiệm phân biệt $\\Leftrightarrow \\Delta\'_{y\'} = b^2 - 3ac > 0$.<br>Khi đó toạ độ 2 điểm cực trị thoả mãn định lý Viète: $x_1 + x_2 = -\\frac{2b}{3a}, \\ x_1 x_2 = \\frac{c}{3a}$.',
                repetition: 0,
                interval: 0,
                easinessFactor: 2.5,
                nextReviewDate: null,
                lastReviewedDate: null,
                reviewHistory: []
            },
            {
                id: 'fc2',
                topic: 'Tiệm cận đồ thị',
                type: 'definition',
                front: 'Cách xác định nhanh Tiệm cận đứng (TCĐ) và Tiệm cận ngang (TCN) của hàm phân thức hữu tỉ $y = \\frac{ax+b}{cx+d}$?',
                back: '• <strong>Tiệm cận đứng:</strong> Nghiệm của mẫu số $x = -\\frac{d}{c}$ (với $ad - bc \\neq 0$).<br>• <strong>Tiệm cận ngang:</strong> Tỉ số hệ số bậc cao nhất $y = \\frac{a}{c}$.',
                repetition: 1,
                interval: 1,
                easinessFactor: 2.5,
                nextReviewDate: new Date().toISOString(),
                lastReviewedDate: null,
                reviewHistory: []
            },
            {
                id: 'fc3',
                topic: 'Nguyên hàm & Tích phân',
                type: 'formula',
                front: 'Công thức tính Diện tích hình phẳng giới hạn bởi đồ thị $y = f(x)$, $y = g(x)$ và hai đường thẳng $x = a$, $x = b$?',
                back: 'Diện tích hình phẳng $S$ được tính bởi tích phân chứa trị tuyệt đối:<br>$$S = \\int_{a}^{b} |f(x) - g(x)| \\, dx$$<br><em>Lưu ý:</em> Phá dấu trị tuyệt đối bằng cách tìm nghiệm của $f(x) - g(x) = 0$ trên đoạn $[a; b]$.',
                repetition: 2,
                interval: 3,
                easinessFactor: 2.6,
                nextReviewDate: new Date(Date.now() + 2 * 24 * 3600 * 1000).toISOString(),
                lastReviewedDate: new Date().toISOString(),
                reviewHistory: []
            },
            {
                id: 'fc4',
                topic: 'Hình học Oxyz',
                type: 'formula',
                front: 'Khoảng cách từ điểm $M(x_0; y_0; z_0)$ đến mặt phẳng $(P): Ax + By + Cz + D = 0$ tính như thế nào?',
                back: 'Khoảng cách từ $M$ đến mặt phẳng $(P)$ có VTPT $\\vec{n}=(A; B; C)$:<br>$$d(M, (P)) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$$',
                repetition: 0,
                interval: 0,
                easinessFactor: 2.5,
                nextReviewDate: null,
                lastReviewedDate: null,
                reviewHistory: []
            },
            {
                id: 'fc5',
                topic: 'Xác suất có điều kiện',
                type: 'formula',
                front: 'Công thức tính Xác suất có điều kiện $P(A|B)$ và Công thức nhân xác suất (Chương trình mới GDPT 2018)?',
                back: 'Với biến cố $B$ có $P(B) > 0$:<br>• $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$<br>• <strong>Công thức nhân:</strong> $P(A \\cap B) = P(B) \\cdot P(A|B) = P(A) \\cdot P(B|A)$.<br>• Nếu $A, B$ độc lập: $P(A \\cap B) = P(A) \\cdot P(B)$.',
                repetition: 0,
                interval: 0,
                easinessFactor: 2.5,
                nextReviewDate: null,
                lastReviewedDate: null,
                reviewHistory: []
            }
        ];

        const flashcards = ref([...defaultFlashcards]);
        const activeCardIdx = ref(0);
        const isCardFlipped = ref(false);
        const showAddFlashcardModal = ref(false);
        const newFlashcard = ref({
            topic: '',
            front: '',
            back: '',
            type: 'formula',
            source: null
        });

        const flashcardFilter = ref('all'); // 'all' | 'due' | 'learning' | 'mastered'
        const flashcardTopicFilter = ref('all');

        const loadFlashcardsFromStorage = () => {
            try {
                const uid = currentUser.value?.uid || 'guest';
                const local = localStorage.getItem(`studyweb_flashcards_${uid}`);
                if (local) {
                    const parsed = JSON.parse(local);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        flashcards.value = parsed;
                        return;
                    }
                }
            } catch(e){}
        };

        const saveFlashcardsToStorage = async () => {
            try {
                const uid = currentUser.value?.uid || 'guest';
                localStorage.setItem(`studyweb_flashcards_${uid}`, JSON.stringify(flashcards.value));
            } catch(e){}
            try {
                await setDoc(doc(db, "settings", "flashcards1v1"), { items: flashcards.value }, { merge: true });
            } catch(e){}
        };

        const renderMathInline = (str) => {
            if (!str) return '';
            if (!window.katex) return str;
            let res = str.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (m, math) => {
                try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: true, throwOnError: false }); } catch(e) { return m; }
            });
            res = res.replace(/\$([\s\S]*?)\$/g, (m, math) => {
                try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false, throwOnError: false }); } catch(e) { return m; }
            });
            return res;
        };

        const newFlashcardFrontPreview = computed(() => renderMathInline(newFlashcard.value.front));
        const newFlashcardBackPreview = computed(() => renderMathInline(newFlashcard.value.back));

        const flashcardTopicsList = computed(() => {
            const set = new Set();
            flashcards.value.forEach(c => {
                if (c.topic) set.add(c.topic);
            });
            return Array.from(set);
        });

        const filteredFlashcards = computed(() => {
            let list = [...flashcards.value];
            const now = new Date();

            if (flashcardFilter.value === 'due') {
                list = list.filter(c => !c.nextReviewDate || new Date(c.nextReviewDate) <= now);
            } else if (flashcardFilter.value === 'mastered') {
                list = list.filter(c => (c.repetition || 0) >= 2 && (c.easinessFactor || 2.5) >= 2.0);
            } else if (flashcardFilter.value === 'learning') {
                list = list.filter(c => !((c.repetition || 0) >= 2 && (c.easinessFactor || 2.5) >= 2.0));
            }

            if (flashcardTopicFilter.value !== 'all') {
                list = list.filter(c => c.topic === flashcardTopicFilter.value);
            }

            return list;
        });

        const currentFlashcard = computed(() => {
            const list = filteredFlashcards.value;
            if (list.length === 0) {
                return {
                    id: 'empty',
                    topic: 'Hoàn thành',
                    front: 'Tuyệt vời! Không còn thẻ nào cần ôn trong danh mục này.',
                    back: 'Hãy chọn bộ lọc khác hoặc tạo thêm thẻ mới để tiếp tục rèn luyện.',
                    frontHtml: 'Tuyệt vời! Không còn thẻ nào cần ôn trong danh mục này.',
                    backHtml: 'Hãy chọn bộ lọc khác hoặc tạo thêm thẻ mới để tiếp tục rèn luyện.',
                    isEmpty: true
                };
            }
            const idx = Math.min(activeCardIdx.value, list.length - 1);
            const card = list[idx] || list[0];
            return {
                ...card,
                frontHtml: renderMathInline(card.front),
                backHtml: renderMathInline(card.back),
                isEmpty: false
            };
        });

        const nextFlashcard = () => {
            const list = filteredFlashcards.value;
            if (list.length <= 1) return;
            isCardFlipped.value = false;
            setTimeout(() => {
                activeCardIdx.value = (activeCardIdx.value + 1) % list.length;
            }, 120);
        };

        const prevFlashcard = () => {
            const list = filteredFlashcards.value;
            if (list.length <= 1) return;
            isCardFlipped.value = false;
            setTimeout(() => {
                activeCardIdx.value = (activeCardIdx.value - 1 + list.length) % list.length;
            }, 120);
        };

        const flipCard = () => {
            isCardFlipped.value = !isCardFlipped.value;
        };

        // Thuật toán tính lịch ôn lặp lại ngắt quãng SuperMemo SM-2 (Deterministic & Testable)
        const calculateNextSpacedReview = (card, grade) => {
            // grade: 1 (Quên), 2 (Khó), 3 (Tốt), 4 (Dễ)
            let q = 3;
            if (grade === 1) q = 1;
            else if (grade === 2) q = 2;
            else if (grade === 3) q = 4;
            else if (grade === 4) q = 5;

            let repetition = card.repetition || 0;
            let interval = card.interval || 0;
            let ef = card.easinessFactor !== undefined ? card.easinessFactor : 2.5;

            if (q >= 3) {
                if (repetition === 0) {
                    interval = 1;
                } else if (repetition === 1) {
                    interval = grade === 4 ? 4 : (grade === 3 ? 3 : 2);
                } else {
                    interval = Math.round(interval * ef);
                    if (grade === 4) interval = Math.round(interval * 1.3);
                }
                repetition += 1;
            } else {
                repetition = 0;
                interval = 1;
            }

            ef = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
            if (ef < 1.3) ef = 1.3;
            ef = Math.round(ef * 100) / 100;

            const now = new Date();
            const nextDate = new Date(now.getTime() + interval * 24 * 3600 * 1000);

            return {
                repetition,
                interval,
                easinessFactor: ef,
                lastReviewedDate: now.toISOString(),
                nextReviewDate: nextDate.toISOString(),
                grade
            };
        };

        const rateFlashcardReview = (card, grade) => {
            if (!card || card.isEmpty) return;
            const res = calculateNextSpacedReview(card, grade);
            card.repetition = res.repetition;
            card.interval = res.interval;
            card.easinessFactor = res.easinessFactor;
            card.lastReviewedDate = res.lastReviewedDate;
            card.nextReviewDate = res.nextReviewDate;
            if (!card.reviewHistory) card.reviewHistory = [];
            card.reviewHistory.push({
                date: res.lastReviewedDate,
                grade: res.grade,
                interval: res.interval,
                easinessFactor: res.easinessFactor
            });

            saveFlashcardsToStorage();

            const gradeLabels = {
                1: 'Quên (Ôn lại ngày mai)',
                2: 'Khó (Ôn lại sau 1 ngày)',
                3: `Tốt (Ôn lại sau ${res.interval} ngày)`,
                4: `Dễ (Ôn lại sau ${res.interval} ngày)`
            };
            const msg = gradeLabels[grade] || 'Đã ghi nhận mức nhớ';
            showToast(`🧠 ${msg}`, grade >= 3 ? 'success' : 'info');

            if (grade === 4 && window.confetti) {
                confetti({ particleCount: 35, spread: 45, origin: { y: 0.8 } });
            }

            setTimeout(() => {
                isCardFlipped.value = false;
                setTimeout(() => {
                    nextFlashcard();
                }, 150);
            }, 350);
        };

        const flashcardReviewStats = computed(() => {
            const list = flashcards.value;
            const total = list.length;
            const now = new Date();
            const todayStr = now.toISOString().slice(0, 10);

            let dueCount = 0;
            let masteredCount = 0;
            let learningCount = 0;
            let todayReviewedCount = 0;

            list.forEach(card => {
                const isDue = !card.nextReviewDate || new Date(card.nextReviewDate) <= now;
                const isMastered = (card.repetition || 0) >= 2 && (card.easinessFactor || 2.5) >= 2.0;

                if (isDue) dueCount++;
                if (isMastered) masteredCount++;
                else learningCount++;

                if (card.reviewHistory && card.reviewHistory.length > 0) {
                    const reviewedToday = card.reviewHistory.some(h => (h.date || '').slice(0, 10) === todayStr);
                    if (reviewedToday) todayReviewedCount++;
                }
            });

            const masteryPct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

            return {
                totalCards: total,
                total,
                dueCount,
                dueToday: dueCount,
                masteredCount,
                mastered: masteredCount,
                learningCount,
                learning: learningCount,
                todayReviewedCount,
                reviewedToday: todayReviewedCount,
                masteryPct,
                masteryPercent: masteryPct
            };
        });

        const saveNewFlashcard = async () => {
            if (!newFlashcard.value.front.trim() || !newFlashcard.value.back.trim()) {
                showToast('Vui lòng nhập mặt trước và mặt sau của thẻ!', 'warning');
                return;
            }
            const card = {
                id: 'fc_' + Date.now(),
                topic: newFlashcard.value.topic.trim() || 'Công thức trọng tâm',
                type: newFlashcard.value.type || 'formula',
                front: newFlashcard.value.front.trim(),
                back: newFlashcard.value.back.trim(),
                source: newFlashcard.value.source || { type: 'custom' },
                repetition: 0,
                interval: 0,
                easinessFactor: 2.5,
                nextReviewDate: null,
                lastReviewedDate: null,
                reviewHistory: []
            };
            flashcards.value.unshift(card);
            saveFlashcardsToStorage();
            showToast('Đã thêm Flashcard công thức mới!', 'success');
            newFlashcard.value = { topic: '', front: '', back: '', type: 'formula', source: null };
            showAddFlashcardModal.value = false;
            activeCardIdx.value = 0;
            isCardFlipped.value = false;
        };

        const deleteCurrentFlashcard = async () => {
            if (flashcards.value.length <= 1) {
                showToast('Cần giữ lại ít nhất 1 thẻ công thức!', 'warning');
                return;
            }
            flashcards.value.splice(activeCardIdx.value, 1);
            activeCardIdx.value = 0;
            isCardFlipped.value = false;
            saveFlashcardsToStorage();
            showToast('Đã xóa thẻ Flashcard', 'info');
        };

        const createFlashcardFromMistake = (item) => {
            if (!item) return;
            const promptText = `[${item.questionLabel}] Trong đề "${item.taskTitle}":\nHãy nhắc lại kiến thức/công thức cốt lõi để giải đúng câu hỏi này?`;
            let answerText = `• <strong>Đáp án đúng:</strong> ${item.correctAns}<br>`;
            if (item.explanation) {
                answerText += `• <strong>Lời giải chi tiết:</strong> ${item.explanation}<br>`;
            }
            if (item.customNote) {
                answerText += `• <strong>Bài học rút ra:</strong> <em>${item.customNote}</em>`;
            }

            newFlashcard.value = {
                topic: item.subject || 'Lỗ hổng kiến thức',
                type: 'pitfall',
                front: promptText,
                back: answerText,
                source: {
                    type: 'mistake',
                    errKey: item.errKey,
                    taskTitle: item.taskTitle
                }
            };
            showAddFlashcardModal.value = true;
            showToast('Đã chuyển câu sai thành bản nháp Flashcard!', 'info');
        };

        const createFlashcardFromDoc = (doc) => {
            if (!doc) return;
            newFlashcard.value = {
                topic: doc.subject || 'Tài liệu trọng tâm',
                type: 'definition',
                front: `[Tài liệu: ${doc.title}]\nNêu các định lý và công thức trọng tâm của chuyên đề?`,
                back: `Tham khảo tài liệu "${doc.title}" để rèn luyện phương pháp giải chi tiết.`,
                source: {
                    type: 'doc',
                    docId: doc.id || doc.fbId,
                    docTitle: doc.title
                }
            };
            showAddFlashcardModal.value = true;
            showToast('Đã chuyển tài liệu thành bản nháp Flashcard!', 'info');
        };

        const askAITutorAboutMistake = (item) => {
            if (!item) return;
            const prompt = `Lucky ơi, giải thích giúp mình câu này với:\nĐề thi: ${item.taskTitle} - ${item.questionLabel}\nChuyên đề: ${item.subject || 'Toán học'}\nNội dung câu hỏi: ${item.content || item.questionContent || 'Xem trong đề gốc'}\nĐáp án của mình: ${item.studentAns !== undefined ? item.studentAns : 'Chưa làm'}\nĐáp án chuẩn: ${typeof item.correctAns === 'object' ? JSON.stringify(item.correctAns) : item.correctAns}\n${item.explanation ? 'Lời giải tham khảo: ' + item.explanation : ''}`;
            const context = {
                type: 'mistake',
                label: `${item.taskTitle} - ${item.questionLabel}`,
                subject: item.subject || 'Toán học',
                originalContent: item.content || item.questionContent || '',
                studentAnswer: item.studentAns !== undefined ? String(item.studentAns) : 'Chưa làm',
                correctAnswer: typeof item.correctAns === 'object' ? JSON.stringify(item.correctAns) : String(item.correctAns || ''),
                explanation: item.explanation || '',
                verified: true
            };
            if (window.triggerAIChatQuestion) {
                window.triggerAIChatQuestion(prompt, context);
            } else {
                showToast('Đang kết nối trợ giảng Lucky AI...', 'info');
            }
        };

        const askAITutorAboutQuestion = (q, taskTitle = 'Bài tập') => {
            if (!q) return;
            const prompt = `Lucky ơi, gợi ý giúp mình hướng giải câu này nhé:\nĐề: ${taskTitle}\nCâu: ${q.label || q.id || ''}\nNội dung: ${q.content || ''}`;
            const context = {
                type: 'question',
                label: `${taskTitle} - ${q.label || q.id || 'Câu hỏi'}`,
                subject: q.subject || 'Toán học',
                originalContent: q.content || '',
                studentAnswer: '',
                correctAnswer: q.answer || '',
                explanation: q.explanation || '',
                verified: Boolean(q.answer)
            };
            if (window.triggerAIChatQuestion) {
                window.triggerAIChatQuestion(prompt, context);
            } else {
                showToast('Đang kết nối trợ giảng Lucky AI...', 'info');
            }
        };

        const showChatbotWindow = ref(false);
        const toggleChatbot = () => {
            if (window.openMascotAI) {
                window.openMascotAI();
            } else if (window.openMascotReceptionist) {
                window.openMascotReceptionist();
            }
        };
        const isDarkMode = ref(localStorage.getItem('darkMode') === 'true');

        const requestNotificationPermission = async () => {
            try {
                const permission = await Notification.requestPermission();
                if (permission === 'granted') {
                    const currentToken = await getToken(messaging, { 
                        vapidKey: 'YOUR_FCM_VAPID_KEY' 
                    });
                    if (currentToken && currentUser.value) {
                        await setDoc(doc(db, "studentData", currentUser.value.uid), { fcmToken: currentToken }, { merge: true });
                    }
                }
            } catch (error) {
                console.log('Người dùng chặn thông báo hoặc có lỗi xảy ra:', error);
            }
        };

        onMessage(messaging, (payload) => {
            showToast(`🔔 ${payload.notification.title}: ${payload.notification.body}`, 'info');
        });

        const toggleDarkMode = () => { 
            isDarkMode.value = !isDarkMode.value; 
            localStorage.setItem('darkMode', isDarkMode.value); 
            if(isDarkMode.value) document.documentElement.classList.add('dark'); 
            else document.documentElement.classList.remove('dark'); 
        };

        const smartSort = (strA, strB) => {
            const romanToInt = (roman) => {
                const romanMap = { 'I':1, 'II':2, 'III':3, 'IV':4, 'V':5, 'VI':6, 'VII':7, 'VIII':8, 'IX':9, 'X':10, 'XI':11, 'XII':12 };
                return romanMap[roman.toUpperCase()] || null;
            };
            const getPrefixValue = (str) => {
                const s = (str || '').trim();
                const match = s.match(/^(CHƯƠNG|BÀI|PHẦN|ĐỀ)\s+([IVX]+|\d+)/i);
                if (match) {
                    const val = match[2];
                    return romanToInt(val) !== null ? romanToInt(val) : parseInt(val);
                }
                if (/Ôn tập HK1/i.test(s)) return 100;
                if (/Ôn tập HK2/i.test(s)) return 101;
                if (/Ôn thi THPT|THPTQG/i.test(s)) return 102;
                if (/Luyện tập/i.test(s)) return 103;
                return 9999;
            };
            const valA = getPrefixValue(strA);
            const valB = getPrefixValue(strB);
            if (valA !== valB) return valA - valB;
            return (strA || '').localeCompare(strB || '', 'vi', { numeric: true, sensitivity: 'base' });
        };

        const defaultFolders = [{ id: '1', name: 'Tất cả tài liệu', parentId: null }];
        const folders = ref([...defaultFolders]);
        const activeFolderId = ref('1');
        const showFolderModal = ref(false);
        const editingFolder = ref(null);
        const folderForm = ref({ name: '', parentId: null });
        const docSearchQuery = ref('');

        const docsData = ref([]); 
        const showAddDocModal = ref(false);
        const editingDoc = ref(null);
        const newDoc = ref({ title: '', type: 'pdf', link: '', folderId: '1', uploadType: 'file', fileData: null, fileName: '' });

        const tasks = ref([]);
        const taskSearchQuery = ref('');
        const taskFilterStatus = ref('all');
        const showCreateTaskModal = ref(false);
        const editingTask = ref(null);
        const showTitleError = ref(false);
        const isUploading = ref(false);
        const uploadProgress = ref(0);
        const newTask = ref({ title: '', tags: [], subject: '', deadline: '', type: 'exam', time: 90, passingScore: 5.0, driveLink: '', fileUrl: '', fileName: '', p1Count: 5, p2Count: 2, p3Count: 2, hasEssay: false, rawExplanations: '' });
        const newAnswerKey = ref({ p1: {}, p2: {}, p3: {} });

        const showExplanationModal = ref(false);
        const currentExplainingPart = ref('p1');
        const currentExplainingQuestion = ref('');
        const currentExplanationText = ref('');

        const parseExplanations = (rawText) => {
            const parsed = { p1: {}, p2: {}, p3: {} };
            if (!rawText || typeof rawText !== 'string') return parsed;
            const parts = rawText.split(/PHẦN\s*([123I]+)[\s:]*/i);
            let currentPart = 'p1';
            for (let i = 0; i < parts.length; i++) {
                const text = parts[i];
                if (text.match(/^[123I]+$/i)) {
                    if (text.includes('1') || text.toUpperCase() === 'I') currentPart = 'p1';
                    if (text.includes('2') || text.toUpperCase() === 'II') currentPart = 'p2';
                    if (text.includes('3') || text.toUpperCase() === 'III') currentPart = 'p3';
                    continue;
                }
                const qRegex = /(?:\*?\*?Câu\s+|\|\s*)(\d+)(?:\s*[:.\*]*\s*|\s*\|)/gi;
                let qMatch;
                let lastIndex = 0;
                let currentQ = null;
                while ((qMatch = qRegex.exec(text)) !== null) {
                    if (currentQ !== null) {
                        let content = text.substring(lastIndex, qMatch.index).trim();
                        content = content.replace(/^\||\|$/g, '').replace(/<br>/g, '\n').trim();
                        parsed[currentPart][currentQ] = content;
                    }
                    currentQ = parseInt(qMatch[1]);
                    lastIndex = qMatch.index + qMatch[0].length;
                }
                if (currentQ !== null) {
                    let content = text.substring(lastIndex).trim();
                    content = content.replace(/^\||\|$/g, '').replace(/<br>/g, '\n').trim();
                    parsed[currentPart][currentQ] = content;
                }
            }
            return parsed;
        };

        const openExplanation = (part, qIndex) => {
            currentExplainingPart.value = part;
            currentExplainingQuestion.value = qIndex;
            currentExplanationText.value = currentExamTask.value.parsedExplanations[part][qIndex];
            showExplanationModal.value = true;
        };

        const hasExplanation = (part, qIndex) => {
            return currentExamTask.value?.parsedExplanations && 
                   currentExamTask.value.parsedExplanations[part] && 
                   currentExamTask.value.parsedExplanations[part][qIndex];
        };

        const askAIForQuestion = (part, qIndex) => {
            const partLabel = part === 'p1' ? 'Phần I' : (part === 'p2' ? 'Phần II' : 'Phần III');
            const expText = currentExamTask.value?.parsedExplanations?.[part]?.[qIndex] || '';
            let studentAns = '';
            let correctAns = '';
            if (part === 'p1') {
                studentAns = answers.value.p1[qIndex] || 'Chưa chọn';
                correctAns = reviewParsedKey.value.p1?.[qIndex] || '';
            } else if (part === 'p2') {
                studentAns = JSON.stringify(answers.value.p2[qIndex] || {});
                correctAns = JSON.stringify(reviewParsedKey.value.p2?.[qIndex] || {});
            } else {
                studentAns = answers.value.p3[qIndex] || 'Trống';
                correctAns = reviewParsedKey.value.p3?.[qIndex] || '';
            }
            showExplanationModal.value = false;
            const prompt = `Giải thích sâu hơn giúp mình ${partLabel} - Câu ${qIndex} trong đề "${currentExamTask.value?.title}". Đáp án của mình: ${studentAns}. Đáp án đúng: ${correctAns}. ${expText ? 'Nội dung đề/lời giải tóm tắt: ' + expText : ''}`;
            if (window.triggerAIChatQuestion) {
                window.triggerAIChatQuestion(prompt, `Hỏi về ${partLabel} - Câu ${qIndex}`);
            } else if (window.openMascotAI) {
                window.openMascotAI();
            }
        };

        const showGamingHub = ref(false);
        const gamingHubMounted = ref(false);
        const openGamingHub = () => {
            gamingHubMounted.value = true;
            showGamingHub.value = true;
            document.body.style.overflow = 'hidden';
            nextTick(() => { if (typeof window.ensureGamingHub === 'function') window.ensureGamingHub(); });
        };
        const closeGamingHub = () => { showGamingHub.value = false; document.body.style.overflow = ''; };

        const showExamGenerator = ref(false);
        const examGeneratorMounted = ref(false);
        const openExamGenerator = () => {
            examGeneratorMounted.value = true;
            showExamGenerator.value = true;
            document.body.style.overflow = 'hidden';
            nextTick(() => { if (typeof window.ensureExamGenerator === 'function') window.ensureExamGenerator(); });
        };
        const closeExamGenerator = () => { showExamGenerator.value = false; document.body.style.overflow = ''; };

        const CANONICAL_CHAPTER_NAMES = {
            chuong_1: 'CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ',
            chuong_2: 'CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN',
            chuong_3: 'CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO MỨC ĐỘ PHÂN TÁN CHO MẪU SỐ LIỆU GHÉP NHÓM',
            chuong_4: 'CHƯƠNG IV - NGUYÊN HÀM VÀ TÍCH PHÂN',
            chuong_5: 'CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN',
            chuong_6: 'CHƯƠNG VI. XÁC SUẤT CÓ ĐIỀU KIỆN'
        };

        const getDefaultDeadlineStr = (daysAhead = 7) => {
            const d = new Date();
            d.setDate(d.getDate() + daysAhead);
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            return `${yyyy}-${mm}-${dd}T23:59`;
        };

        const ensureDeadlineTime = () => {
            if (!newTask.value || !newTask.value.deadline) return;
            const raw = String(newTask.value.deadline).trim();
            if (!raw) return;
            if (raw.includes('T')) {
                const parts = raw.split('T');
                if (parts[0] && parts[1] !== '23:59') {
                    newTask.value.deadline = `${parts[0]}T23:59`;
                }
            } else if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
                newTask.value.deadline = `${raw}T23:59`;
            }
        };

        const normalizeTaskSubject = (rawSubject) => {
            if (!rawSubject || typeof rawSubject !== 'string') return 'Luyện tập';
            const s = rawSubject.trim();
            if (!s || s === 'Chuyên đề chung') return 'Luyện tập';

            // Chuẩn hóa nếu đề bài cũ lưu tên bài học trực tiếp thay vì tên chương
            if (/^Bài\s*(?:[1-5]|1\s*-\s*5)\b/i.test(s) || /tiệm cận|cực trị|đơn điệu|khảo sát hàm số/i.test(s)) {
                if (!s.toUpperCase().startsWith('CHƯƠNG')) return CANONICAL_CHAPTER_NAMES.chuong_1;
            }
            if (/^Bài\s*(?:[6-8]|6\s*-\s*8)\b/i.test(s) || /vectơ|toạ độ không gian/i.test(s)) {
                if (!s.toUpperCase().startsWith('CHƯƠNG')) return CANONICAL_CHAPTER_NAMES.chuong_2;
            }
            if (/^Bài\s*(?:9|10)\b/i.test(s) || /mức độ phân tán|phương sai|độ lệch chuẩn/i.test(s)) {
                if (!s.toUpperCase().startsWith('CHƯƠNG')) return CANONICAL_CHAPTER_NAMES.chuong_3;
            }
            if (/^Bài\s*(?:1[1-3])\b/i.test(s) || /nguyên hàm|tích phân/i.test(s)) {
                if (!s.toUpperCase().startsWith('CHƯƠNG')) return CANONICAL_CHAPTER_NAMES.chuong_4;
            }
            if (/^Bài\s*(?:1[4-7])\b/i.test(s) || /mặt phẳng|mặt cầu/i.test(s)) {
                if (!s.toUpperCase().startsWith('CHƯƠNG')) return CANONICAL_CHAPTER_NAMES.chuong_5;
            }
            if (/^Bài\s*(?:1[8-9])\b/i.test(s) || /xác suất có điều kiện|bayes/i.test(s)) {
                if (!s.toUpperCase().startsWith('CHƯƠNG')) return CANONICAL_CHAPTER_NAMES.chuong_6;
            }

            // Đồng bộ định dạng Chương IV
            if (/CHƯƠNG\s*IV[\s.-]+NGUYÊN\s*HÀM/i.test(s)) {
                return CANONICAL_CHAPTER_NAMES.chuong_4;
            }

            return s;
        };

        window.importAIExamToTask = async (examJson, topic, difficulty, options = {}) => {
            closeExamGenerator();
            editingTask.value = null;
            const p1Len = examJson.part1?.length || 0;
            const p2Len = examJson.part2?.length || 0;
            const p3Len = examJson.part3?.length || 0;

            const keyObj = { p1: {}, p2: {}, p3: {} };
            if (examJson.part1) {
                examJson.part1.forEach(q => { keyObj.p1[q.qNum] = (q.correct || 'A').trim().toUpperCase(); });
            }
            if (examJson.part2) {
                examJson.part2.forEach(q => {
                    keyObj.p2[q.qNum] = {};
                    (q.items || []).forEach(it => { keyObj.p2[q.qNum][it.label] = !!it.isTrue; });
                });
            }
            if (examJson.part3) {
                examJson.part3.forEach(q => { keyObj.p3[q.qNum] = String(q.correct ?? '').trim(); });
            }

            let rawExp = "";
            if (examJson.part1?.length) {
                rawExp += "PHẦN 1:\n";
                examJson.part1.forEach(q => { rawExp += `**Câu ${q.qNum}:**\n**[ĐỀ BÀI]:** ${q.content}\n\n**[LỜI GIẢI]:**\n${q.explanation}\n\n`; });
            }
            if (examJson.part2?.length) {
                rawExp += "PHẦN 2:\n";
                examJson.part2.forEach(q => {
                    rawExp += `**Câu ${q.qNum}:**\n**[ĐỀ BÀI]:** ${q.content}\n\n**[ĐÁP ÁN & GIẢI THÍCH]:**\n`;
                    (q.items || []).forEach(item => { rawExp += `Ý ${item.label}) ${item.isTrue ? 'Đúng' : 'Sai'} - ${item.explanation}\n`; });
                    rawExp += "\n";
                });
            }
            if (examJson.part3?.length) {
                rawExp += "PHẦN 3:\n";
                examJson.part3.forEach(q => { rawExp += `**Câu ${q.qNum}:**\n**[ĐỀ BÀI]:** ${q.content}\n\n**[LỜI GIẢI]:**\n${q.explanation}\n\n`; });
            }

            const examHtml = options.examHtml || (window.examGenerator && window.examGenerator.getExamHtml ? window.examGenerator.getExamHtml(examJson, topic) : '');
            const parsedExps = parseExplanations(rawExp);
            const finalAnswerKeyStr = JSON.stringify(keyObj);

            // Tự động phân loại chuyên đề thông minh
            let smartSubject = options.smartSubject;
            if (!smartSubject) {
                if (window.examGenerator && window.examGenerator.determineTaskSubject) {
                    smartSubject = window.examGenerator.determineTaskSubject({
                        topic,
                        selectedLessons: options.selectedLessons,
                        isThptqgMode: options.isThptqgMode
                    });
                } else {
                    smartSubject = normalizeTaskSubject(topic);
                }
            }
            smartSubject = normalizeTaskSubject(smartSubject);

            // Thời gian deadline luôn luôn được đặt mặc định là 23h59p
            const defaultDeadline = getDefaultDeadlineStr(7);

            // Tự động hoá 1-click vào thẳng phòng thi
            if (options.autoStart) {
                const taskType = difficulty === 'thi_thu' ? 'exam' : 'practice';
                const taskTime = (p1Len > 10) ? 90 : 45;
                const taskObj = {
                    id: Date.now(),
                    title: topic ? `Đề AI: ${topic}` : 'Đề kiểm tra AI Chuẩn Bộ GD&ĐT',
                    tags: ['AI_Generated', smartSubject],
                    subject: smartSubject,
                    deadline: defaultDeadline,
                    type: taskType,
                    time: taskTime,
                    passingScore: 5.0,
                    driveLink: '',
                    fileUrl: '',
                    fileName: '',
                    p1Count: p1Len,
                    p2Count: p2Len,
                    p3Count: p3Len,
                    hasEssay: false,
                    rawExplanations: rawExp,
                    parsedExplanations: parsedExps,
                    answerKeyStr: finalAnswerKeyStr,
                    examHtml: examHtml,
                    createdAt: Date.now()
                };

                try {
                    const docRef = await addDoc(collection(db, "tasks"), taskObj);
                    taskObj.fbId = docRef.id;
                } catch(e) {
                    console.log("Offline mode or fallback local task:", e);
                }

                tasks.value.unshift(taskObj);
                executeStartExam(taskObj, taskType);
                showToast(`🎯 Đề đã được nạp vào ${smartSubject}! Bắt đầu tính giờ làm bài.`, 'success');
                return taskObj;
            }

            newTask.value = {
                title: topic ? `Đề AI: ${topic}` : 'Đề kiểm tra AI',
                tags: ['AI_Generated', 'ToánHọc'],
                subject: smartSubject,
                deadline: defaultDeadline,
                type: difficulty === 'thi_thu' ? 'exam' : 'practice',
                time: (p1Len > 10) ? 90 : 45,
                passingScore: 5.0,
                driveLink: '',
                fileUrl: '',
                fileName: '',
                p1Count: p1Len,
                p2Count: p2Len,
                p3Count: p3Len,
                hasEssay: false,
                rawExplanations: rawExp,
                examHtml: examHtml
            };
            newAnswerKey.value = keyObj;
            autoTag();
            showCreateTaskModal.value = true;
            showToast(`🎯 Đã phân loại tự động vào "${smartSubject}" (Hạn chót: 23:59). Mời bạn lưu vào Kho Bài Tập!`, 'success');
        };

        const downloadCurrentExamPdf = () => {
            if (!currentExamTask.value) {
                showToast('Chưa có đề thi nào đang mở!', 'warning');
                return;
            }
            const title = currentExamTask.value.title || 'De_Thi';
            if (currentExamTask.value.examHtml && window.examGenerator && window.examGenerator.exportPdfFromHtml) {
                window.examGenerator.exportPdfFromHtml(currentExamTask.value.examHtml, title);
            } else if (currentExamTask.value.fileUrl) {
                window.open(currentExamTask.value.fileUrl, '_blank');
            } else {
                showToast('Không tìm thấy nội dung PDF của đề thi này!', 'warning');
            }
        };

        const renderedExplanationText = computed(() => {
            let text = currentExplanationText.value || 'Không có lời giải chi tiết cho câu này.';
            text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            text = text.replace(/\*([^\*]+)\*/g, '<em>$1</em>');
            if (window.katex) {
                text = text.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (m, math) => {
                    try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: true, throwOnError: false }); } catch(e) { return m; }
                });
                text = text.replace(/\$([\s\S]*?)\$/g, (m, math) => {
                    try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false, throwOnError: false }); } catch(e) { return m; }
                });
            }
            return text.replace(/\n/g, '<br>');
        });

        const history = ref([]);
        const studentData = ref({ streak: 1, maxStreak: 1, lastActiveDate: null, lastStreakReason: null, recentStreakDates: [], totalXP: 0 });

        // ========================================================
        // --- HỆ THỐNG GIỮ CHUỖI HỌC TẬP THÔNG MINH & TÍCH HỢP LUCKY (STREAK 3.0) ---
        // Tiêu chuẩn giữ chuỗi: Hoạt động học tập trên web >= 10 phút (600s) HOẶC Hoàn thành 1 đề
        // Mốc đặc biệt: 5 ngày, 10 ngày, 30 ngày và mỗi chu kỳ 30 ngày sau đó (+30d)
        // Cơ chế bảo vệ: Đang làm bài thi thì tuyệt đối KHÔNG ngắt quãng, hoãn ăn mừng đến khi nộp bài xong!
        // ========================================================
        const REQUIRED_PRESENCE_SECONDS = 600; // 10 phút = 600 giây
        const webPresenceSeconds = ref(0);
        const pendingExamStreakAward = ref(null); // Cờ lưu thông báo chuỗi nếu đạt được trong lúc thi

        const getLocalDateString = (d = new Date()) => {
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        };

        const getDaysDifference = (dateStr1, dateStr2) => {
            if (!dateStr1 || !dateStr2) return 999;
            const d1 = new Date(dateStr1 + 'T00:00:00');
            const d2 = new Date(dateStr2 + 'T00:00:00');
            const diffTime = d2.getTime() - d1.getTime();
            return Math.round(diffTime / (1000 * 60 * 60 * 24));
        };

        const todayDateStr = computed(() => getLocalDateString(new Date()));

        const isTodayStreakEarned = computed(() => {
            return Boolean(studentData.value && studentData.value.lastActiveDate === todayDateStr.value);
        });

        const streakStatus = computed(() => {
            if (!studentData.value || !studentData.value.lastActiveDate) return 'broken';
            const diff = getDaysDifference(studentData.value.lastActiveDate, todayDateStr.value);
            if (diff === 0) return 'earned';
            if (diff === 1) return 'pending';
            return 'broken';
        });

        // Widget 7 ngày trong tuần cho Lịch chuỗi
        const weekStreakDays = computed(() => {
            const today = new Date();
            const currentDayOfWeek = today.getDay(); // 0: CN, 1: T2...
            const mondayOffset = (currentDayOfWeek + 6) % 7;
            const monday = new Date(today);
            monday.setDate(today.getDate() - mondayOffset);

            const days = [];
            const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
            const recent = Array.isArray(studentData.value?.recentStreakDates) ? studentData.value.recentStreakDates : [];
            if (studentData.value?.lastActiveDate && !recent.includes(studentData.value.lastActiveDate)) {
                recent.push(studentData.value.lastActiveDate);
            }
            const todayStr = todayDateStr.value;

            for (let i = 0; i < 7; i++) {
                const d = new Date(monday);
                d.setDate(monday.getDate() + i);
                const dStr = getLocalDateString(d);
                days.push({
                    label: labels[i],
                    dateStr: dStr,
                    dayNum: d.getDate(),
                    isToday: dStr === todayStr,
                    isPast: dStr < todayStr,
                    isFuture: dStr > todayStr,
                    isEarned: recent.includes(dStr)
                });
            }
            return days;
        });

        // Tiến độ tích lũy thời gian học tập trên web hôm nay
        const webPresenceProgress = computed(() => {
            return Math.min(100, Math.round((webPresenceSeconds.value / REQUIRED_PRESENCE_SECONDS) * 100));
        });

        const formatWebPresenceTime = (sec) => {
            const safeSec = Math.max(0, parseInt(sec, 10) || 0);
            const m = Math.floor(safeSec / 60);
            const s = safeSec % 60;
            return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        };

        // Xác định thông tin cột mốc thành tựu của Lucky
        const getStreakMilestoneInfo = (streak) => {
            const s = parseInt(streak, 10) || 0;
            if (s === 5) {
                return {
                    isMilestone: true,
                    type: '5d',
                    mood: 'milestone_5d',
                    badge: '🌟 Khởi Đầu Rực Rỡ',
                    title: 'CỘT MỐC 5 NGÀY LIÊN TIẾP!',
                    mimiDialogue: 'Oa! Bạn đã kiên trì 5 ngày liên tục rồi đó! Lucky nhảy múa chúc mừng bạn nè! Hãy giữ vững ngọn lửa này nhé!',
                    celebrationTag: 'HUY CHƯƠNG 5 NGÀY'
                };
            }
            if (s === 10) {
                return {
                    isMilestone: true,
                    type: '10d',
                    mood: 'milestone_10d',
                    badge: '⚡ Chiến Binh Kiên Trì',
                    title: 'CỘT MỐC 10 NGÀY SIÊU ĐẲNG!',
                    mimiDialogue: 'Lucky bái phục bạn luôn! 10 ngày không hề gián đoạn, thói quen học tập đỉnh cao đã hình thành vững chắc!',
                    celebrationTag: 'HUY CHƯƠNG 10 NGÀY'
                };
            }
            if (s === 30) {
                return {
                    isMilestone: true,
                    type: '30d',
                    mood: 'milestone_30d',
                    badge: '👑 Huyền Thoại 30 Ngày',
                    title: 'HUYỀN THOẠI 30 NGÀY BẤT BẠI!',
                    mimiDialogue: 'ĐỈNH CAO! Bạn vừa mở khóa Vương Miện Vàng 30 ngày! Lucky trịnh trọng trao tặng vương miện này cho bạn!',
                    celebrationTag: 'VƯƠNG MIỆN 30 NGÀY'
                };
            }
            if (s > 30 && s % 30 === 0) {
                return {
                    isMilestone: true,
                    type: '30d_plus',
                    mood: 'milestone_30d',
                    badge: `🔥 Đại Kiện Tướng ${s} Ngày`,
                    title: `ĐẠI KIỆN TƯỚNG ${s} NGÀY CHUỖI!`,
                    mimiDialogue: `Không thể tin được! ${s} ngày kiên định không ngừng nghỉ! Lucky tự hào về tấm gương sáng nhất lớp của bạn!`,
                    celebrationTag: `HUY CHƯƠNG ${s} NGÀY`
                };
            }
            return {
                isMilestone: false,
                type: 'regular',
                mood: 'celebrate_jump',
                badge: '🔥 Thắp Sáng Ngọn Lửa',
                title: '+1 NGÀY CHUỖI THÀNH CÔNG!',
                mimiDialogue: 'Hôm nay bạn lại thắp thêm 1 ngày lửa cho chuỗi học tập rồi! Cố gắng cùng Lucky giữ vững phong độ nhé!',
                celebrationTag: 'GIỮ CHUỖI HẰNG NGÀY'
            };
        };

        const showStreakModal = ref(false);
        const openStreakModal = () => { showStreakModal.value = true; };
        const closeStreakModal = () => { showStreakModal.value = false; };

        const showStreakRewardModal = ref({
            show: false,
            streak: 0,
            reason: '',
            milestone: null
        });
        const closeStreakRewardModal = () => {
            showStreakRewardModal.value.show = false;
            destroyMascotIn('mimi-streak-canvas');
        };

        // Kích hoạt màn chúc mừng của Lucky
        const triggerStreakCelebration = (streak, reason = 'presence_10m', milestoneInfo = null) => {
            const info = milestoneInfo || getStreakMilestoneInfo(streak);
            showStreakRewardModal.value = {
                show: true,
                streak: streak,
                reason: reason,
                milestone: info
            };

            if (window.confetti) {
                confetti({
                    particleCount: info.isMilestone ? 250 : 120,
                    spread: info.isMilestone ? 120 : 80,
                    origin: { y: 0.55 }
                });
            }
            if (window.SoundFX && window.SoundFX.playFanfare) {
                window.SoundFX.playFanfare();
            }

            showToast(`🔥 CHÚC MỪNG! ${info.title} (${streak} ngày liên tiếp)!`, 'success');

            nextTick(() => {
                mountMascotIn('mimi-streak-canvas', info.mood, { size: 160 });
            });
        };

        // Ghi nhận chuỗi học tập khi đủ điều kiện (Chỉ ghi nhận ở chế độ Học Sinh)
        const awardDailyStreak = async (reason = 'presence_10m', meta = {}, silent = false) => {
            if (!currentUser.value || !isStudentMode.value) return false;
            if (isInspectingOtherStudent.value) {
                // Bảo vệ chuỗi thực tế của học sinh không bị can thiệp khi giáo viên quan sát
                return false;
            }

            const todayStr = getLocalDateString(new Date());
            if (studentData.value.lastActiveDate === todayStr) {
                return false;
            }

            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = getLocalDateString(yesterday);

            let newStreak = 1;
            if (studentData.value.lastActiveDate === yesterdayStr) {
                newStreak = (parseInt(studentData.value.streak, 10) || 0) + 1;
            } else {
                newStreak = 1;
            }

            const currentMax = parseInt(studentData.value.maxStreak, 10) || 0;
            const newMaxStreak = Math.max(currentMax, newStreak);

            const recentDates = Array.isArray(studentData.value.recentStreakDates) ? [...studentData.value.recentStreakDates] : [];
            if (!recentDates.includes(todayStr)) {
                recentDates.push(todayStr);
                if (recentDates.length > 30) recentDates.shift();
            }

            studentData.value.streak = newStreak;
            studentData.value.maxStreak = newMaxStreak;
            studentData.value.lastActiveDate = todayStr;
            studentData.value.lastStreakReason = reason;
            studentData.value.lastStreakMeta = meta;
            studentData.value.recentStreakDates = recentDates;

            try {
                await setDoc(doc(db, "studentData", currentUser.value.uid), {
                    streak: newStreak,
                    maxStreak: newMaxStreak,
                    lastActiveDate: todayStr,
                    lastStreakReason: reason,
                    lastStreakMeta: meta,
                    recentStreakDates: recentDates
                }, { merge: true });
            } catch(e) {
                console.error("Lỗi cập nhật streak Firebase:", e);
            }

            const milestoneInfo = getStreakMilestoneInfo(newStreak);

            if (silent) {
                // Đang làm bài thi -> lưu cờ hoãn ăn mừng
                pendingExamStreakAward.value = {
                    streak: newStreak,
                    reason: reason,
                    milestoneInfo: milestoneInfo
                };
                return true;
            }

            triggerStreakCelebration(newStreak, reason, milestoneInfo);
            return true;
        };

        // Xác thực tính liên tục của chuỗi (reset về 0 nếu bỏ lỡ bất kỳ 1 ngày nào)
        const validateStreakContinuity = async () => {
            if (!currentUser.value || !isStudentMode.value || !studentData.value) return;
            if (isInspectingOtherStudent.value) return;
            const todayStr = getLocalDateString(new Date());
            const lastDate = studentData.value.lastActiveDate;
            if (!lastDate) {
                studentData.value.streak = 0;
                return;
            }
            const diff = getDaysDifference(lastDate, todayStr);
            if (diff >= 2 && studentData.value.streak > 0) {
                studentData.value.streak = 0;
                try {
                    await setDoc(doc(db, "studentData", currentUser.value.uid), {
                        streak: 0
                    }, { merge: true });
                } catch(e){}
            }
        };

        // Xóa chuỗi, tính lại từ đầu
        const resetStreakData = async () => {
            if (!currentUser.value) return;
            if (isInspectingOtherStudent.value) {
                showToast('Không thể xóa chuỗi của học sinh khác trong chế độ quan sát!', 'warning');
                return;
            }
            try {
                studentData.value = {
                    streak: 0,
                    maxStreak: 0,
                    lastActiveDate: null,
                    lastStreakReason: null,
                    recentStreakDates: []
                };
                webPresenceSeconds.value = 0;
                const todayStr = getLocalDateString(new Date());
                const storageKey = `study_web_presence_${currentUser.value.uid}_${todayStr}`;
                try {
                    localStorage.removeItem(storageKey);
                } catch(e) {}

                await setDoc(doc(db, "studentData", currentUser.value.uid), {
                    streak: 0,
                    maxStreak: 0,
                    lastActiveDate: null,
                    lastStreakReason: null,
                    recentStreakDates: []
                }, { merge: true });

                showToast('Đã xóa chuỗi học tập và đặt lại từ ngày đầu tiên!', 'success');
            } catch(e) {
                console.error("Lỗi khi reset streak:", e);
                showToast('Không thể xóa chuỗi: ' + e.message, 'error');
            }
        };

        // Khởi động bộ đếm thời gian hoạt động học tập trên web (10 phút - Chỉ cho chế độ Học Sinh)
        let _presenceLastTick = Date.now();
        const initWebPresenceTracker = () => {
            if (!currentUser.value || !isStudentMode.value || isInspectingOtherStudent.value) return;
            const todayStr = getLocalDateString(new Date());
            const storageKey = `study_web_presence_${currentUser.value.uid}_${todayStr}`;
            try {
                const saved = localStorage.getItem(storageKey);
                webPresenceSeconds.value = saved ? parseInt(saved, 10) : 0;
            } catch(e) {
                webPresenceSeconds.value = 0;
            }

            if (window._presenceInterval) clearInterval(window._presenceInterval);
            _presenceLastTick = Date.now();

            window._presenceInterval = setInterval(() => {
                if (!currentUser.value || !isStudentMode.value || isInspectingOtherStudent.value) return;
                const now = Date.now();
                const delta = Math.min(5, Math.max(1, Math.round((now - _presenceLastTick) / 1000)));
                _presenceLastTick = now;

                webPresenceSeconds.value += delta;
                if (webPresenceSeconds.value % 5 === 0) {
                    try {
                        localStorage.setItem(storageKey, String(webPresenceSeconds.value));
                    } catch(e){}
                }

                // Đạt mốc 10 phút (600s) và hôm nay chưa nhận chuỗi
                if (webPresenceSeconds.value >= REQUIRED_PRESENCE_SECONDS && !isTodayStreakEarned.value) {
                    const isExamInProgress = (currentView.value === 'exam') || (typeof isExamStarted !== 'undefined' && isExamStarted.value);
                    if (isExamInProgress) {
                        // Đang thi: Không ngắt quãng, lưu cờ hoãn chúc mừng
                        if (!pendingExamStreakAward.value) {
                            awardDailyStreak('presence_10m', { title: 'Học tập 10 phút trên hệ thống' }, true /* silent */);
                        }
                    } else {
                        // Đang ở phòng học hoặc đọc tài liệu: Chúc mừng Lucky ngay lập tức!
                        awardDailyStreak('presence_10m', { title: 'Học tập 10 phút trên hệ thống' }, false);
                    }
                }
            }, 1000);
        };

        // Tương thích ngược cho các thành phần cũ (nếu có)
        const activeDocSession = ref({
            active: false,
            docId: null,
            docTitle: '',
            elapsedSeconds: 0,
            isCompleted: false,
            isMinimized: false
        });
        const docReadProgress = computed(() => webPresenceProgress.value);
        const formatDocTime = (sec) => formatWebPresenceTime(sec);
        const startDocReadingSession = (docObj) => {};
        const pauseOrStopDocSession = () => {};
        const resumeDocSession = () => {};
        const closeDocSession = () => {};
        const reopenCurrentDoc = () => {};

        const feedbacks = ref([]);
        const newFeedback = ref({ name: '', content: '' });
        const notifications = ref([]);
        const showNotifDropdown = ref(false);
        const unreadNotifsCount = computed(() => notifications.value.filter(n => !n.read).length);
        const markAllNotifsRead = () => {
            notifications.value.forEach(n => n.read = true);
            if (currentUser.value) {
                localStorage.setItem(`last_read_notifs_${currentUser.value.uid}`, Date.now());
            }
            showToast('Đã đánh dấu đọc tất cả thông báo', 'success');
        };
        const handleNotifClick = (notif) => { notif.read = true; goTo('dashboard'); showNotifDropdown.value = false; };

        const countFlagged = (flagObj) => {
            if (!flagObj) return 0;
            let count = 0;
            ['p1', 'p2', 'p3'].forEach(part => {
                if (flagObj[part]) {
                    Object.values(flagObj[part]).forEach(v => { if (v) count++; });
                }
            });
            return count;
        };

        // HỒ SƠ NĂNG LỰC RPG (LEVEL, XP, DANH HIỆU & TỦ HUY HIỆU TỰ ĐỘNG)
        const rpgProfile = computed(() => {
            const totalAttempts = history.value.length;
            const passedAttempts = history.value.filter(h => h.isPassed).length;
            const highScores = history.value.filter(h => h.score >= 8.5).length;
            const streakDays = studentData.value.streak || 0;
            const totalXP = (totalAttempts * 100) + (passedAttempts * 50) + (highScores * 80) + (streakDays * 40);
            const level = Math.floor(totalXP / 300) + 1;
            const currentLevelXP = totalXP % 300;
            const progressPercent = Math.min(100, Math.round((currentLevelXP / 300) * 100));

            let title = 'Tân Binh Toán Học 🌱';
            if (level >= 12) title = 'Chiến Thần 9+ THPTQG 👑';
            else if (level >= 8) title = 'Bậc Thầy Hàm Số 💎';
            else if (level >= 5) title = 'Cao Thủ Giải Tích 🔥';
            else if (level >= 3) title = 'Thợ Săn Điểm Số ⚔️';

            const maxScoreEver = totalAttempts > 0 ? Math.max(...history.value.map(h => h.score)) : 0;
            const hasFlaggedAny = history.value.some(h => countFlagged(h.flagged) > 0);

            const badges = [
                { id: 'b1', name: 'Khởi Đầu Vững Chắc', desc: 'Hoàn thành đề luyện tập đầu tiên', icon: 'fa-rocket', color: 'from-blue-500 to-cyan-400', unlocked: totalAttempts >= 1 },
                { id: 'b2', name: 'Chiến Binh Bền Bỉ', desc: 'Duy trì chuỗi học từ 3 ngày trở lên', icon: 'fa-fire', color: 'from-orange-500 to-amber-400', unlocked: streakDays >= 3 },
                { id: 'b3', name: 'Vượt Vũ Môn 8+', desc: 'Đạt điểm số từ 8.0 trở lên', icon: 'fa-bolt', color: 'from-emerald-500 to-teal-400', unlocked: maxScoreEver >= 8.0 },
                { id: 'b4', name: 'Đỉnh Cao 9+ THPTQG', desc: 'Chinh phục cột mốc 9.0+ điểm', icon: 'fa-crown', color: 'from-amber-400 to-yellow-500', unlocked: maxScoreEver >= 9.0 },
                { id: 'b5', name: 'Chủ Động Hỏi Bài', desc: 'Đánh dấu cờ 🚩 câu khó để chữa 1v1', icon: 'fa-flag', color: 'from-purple-500 to-pink-500', unlocked: hasFlaggedAny },
                { id: 'b6', name: 'Cỗ Máy Luyện Đề', desc: 'Hoàn thành từ 5 đề kiểm tra trở lên', icon: 'fa-medal', color: 'from-indigo-500 to-blue-600', unlocked: totalAttempts >= 5 }
            ];

            return { totalXP, level, currentLevelXP, progressPercent, title, badges, maxScoreEver };
        });

        // BẢN ĐỒ NĂNG LỰC CHUYÊN ĐỀ (CHAPTER MASTERY MAP)
        const subjectMastery = computed(() => {
            const map = {};
            tasks.value.forEach(t => {
                const subj = (t.subject && t.subject.trim() !== '') ? t.subject.trim() : 'Chuyên đề chung';
                if (!map[subj]) map[subj] = { name: subj, totalTasks: 0, completedTasks: 0, sumBestScores: 0 };
                map[subj].totalTasks++;
                const attempts = history.value.filter(h => h.taskId === t.id);
                if (attempts.length > 0) {
                    map[subj].completedTasks++;
                    map[subj].sumBestScores += Math.max(...attempts.map(a => a.score));
                }
            });
            return Object.values(map).sort((a, b) => smartSort(a.name, b.name)).map(item => {
                const avgBest = item.completedTasks > 0 ? (item.sumBestScores / item.completedTasks) : 0;
                const completionRatio = item.totalTasks > 0 ? (item.completedTasks / item.totalTasks) : 0;
                const masteryPercent = Math.round(((avgBest / 10) * 0.7 + completionRatio * 0.3) * 100);
                return {
                    ...item,
                    avgBest: avgBest.toFixed(1),
                    masteryPercent: Math.min(100, masteryPercent)
                };
            });
        });

        const calendarEvents = ref([]);
        const showCalendarModal = ref(false);
        const newCalendarEvent = ref({ title: '', date: '', time: '', link: '' });
        const editingEvent = ref(null);

        const nextSession = computed(() => {
            const now = new Date();
            now.setHours(0, 0, 0, 0);
            const upcoming = calendarEvents.value.filter(ev => {
                if (!ev.date) return false;
                return new Date(ev.date) >= now;
            });
            return upcoming.length > 0 ? upcoming[0] : null;
        });

        const openCalendarModal = () => { editingEvent.value = null; newCalendarEvent.value = { title: '', date: '', time: '', link: '' }; showCalendarModal.value = true; };
        const editEvent = (ev) => { editingEvent.value = ev; newCalendarEvent.value = { ...ev }; showCalendarModal.value = true; };
        const saveCalendarEvent = async () => {
            if(!newCalendarEvent.value.title) { showToast('Vui lòng nhập nội dung buổi học!', 'warning'); return; }
            if (editingEvent.value) {
                await updateDoc(doc(db, "calendar", editingEvent.value.fbId), newCalendarEvent.value);
                const idx = calendarEvents.value.findIndex(e => e.id === editingEvent.value.id);
                if (idx > -1) { calendarEvents.value[idx] = { ...calendarEvents.value[idx], ...newCalendarEvent.value }; calendarEvents.value.sort((a,b) => new Date(a.date) - new Date(b.date)); }
                showToast('Đã cập nhật lịch học 1v1!', 'success');
            } else {
                const ev = { ...newCalendarEvent.value, id: Date.now().toString() };
                const docRef = await addDoc(collection(db, "calendar"), ev);
                calendarEvents.value.push({ fbId: docRef.id, ...ev });
                calendarEvents.value.sort((a,b) => new Date(a.date) - new Date(b.date));
                showToast('Đã lên lịch buổi học mới!', 'success');
            }
            showCalendarModal.value = false;
        };
        const deleteEvent = (id) => {
            askConfirm('Xóa lịch học', 'Xác nhận xóa buổi học này khỏi lịch?', async () => {
                const idx = calendarEvents.value.findIndex(e => e.id === id);
                if(idx > -1) {
                    try { await deleteDoc(doc(db, "calendar", calendarEvents.value[idx].fbId)); calendarEvents.value.splice(idx, 1); showToast('Đã xóa lịch học', 'info'); } catch(e){}
                }
            });
        };
        const formatToDDMMYY = (dateString) => {
            if (!dateString) return ''; const date = new Date(dateString); if (isNaN(date.getTime())) return dateString; 
            const day = String(date.getDate()).padStart(2, '0'); const month = String(date.getMonth() + 1).padStart(2, '0'); const year = String(date.getFullYear()).slice(-2); 
            return `${day}-${month}-${year}`;
        };

        const todayObj = new Date();
        const currentYear = ref(todayObj.getFullYear());
        const currentMonth = ref(todayObj.getMonth());
        const currentDay = ref(todayObj.getDate());
        const daysInMonth = computed(() => new Date(currentYear.value, currentMonth.value + 1, 0).getDate());
        const firstDayOfWeek = computed(() => new Date(currentYear.value, currentMonth.value, 1).getDay());
        const selectedDays = ref(JSON.parse(localStorage.getItem('classAttendanceDays')) || []);
        const toggleAttendance = (day) => {
            const index = selectedDays.value.indexOf(day);
            if (index > -1) selectedDays.value.splice(index, 1);
            else selectedDays.value.push(day);
            localStorage.setItem('classAttendanceDays', JSON.stringify(selectedDays.value));
        };

        const deadlineMap = computed(() => {
            const map = {};
            tasks.value.forEach(task => {
                if (task.deadline) {
                    const date = new Date(task.deadline);
                    if (date.getFullYear() === currentYear.value && date.getMonth() === currentMonth.value) {
                        const day = date.getDate();
                        const time = date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
                        if (!map[day]) map[day] = [];
                        map[day].push(`- ${task.title} (${time})`);
                    }
                }
            });
            return map;
        });

        const withTimeout = (promise, ms = 4500) => Promise.race([
            promise,
            new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore timeout')), ms))
        ]);

        let unSubNotifications = null;
        const loadData = async () => {
            try {
                const hCol = (currentUser.value && !isTeacherEmail.value)
                    ? query(collection(db, "history"), where("userId", "==", currentUser.value.uid))
                    : collection(db, "history");

                const studentDocRef = (currentUser.value && !isSpecialInspectorEmail.value) 
                    ? doc(db, "studentData", currentUser.value.uid)
                    : doc(db, "studentData", (inspectedStudentId.value || DEFAULT_STUDENT_UID));

                const [
                    fRes, dRes, tRes, fbRes, cRes, hRes, sRes, mRes, fcRes
                ] = await Promise.allSettled([
                    withTimeout(getDocs(collection(db, "folders"))),
                    withTimeout(getDocs(collection(db, "docsData"))),
                    withTimeout(getDocs(collection(db, "tasks"))),
                    withTimeout(getDocs(collection(db, "feedbacks"))),
                    withTimeout(getDocs(collection(db, "calendar"))),
                    withTimeout(getDocs(hCol)),
                    withTimeout(getDoc(studentDocRef)),
                    withTimeout(getDoc(doc(db, "settings", "mentor1v1"))),
                    withTimeout(getDoc(doc(db, "settings", "flashcards1v1")))
                ]);

                const hasValidDocs = (res) => res.status === 'fulfilled' && res.value.docs && res.value.docs.length > 0;
                const needSeed = !hasValidDocs(fRes) || !hasValidDocs(dRes) || !hasValidDocs(tRes) ||
                                 !hasValidDocs(fbRes) || !hasValidDocs(cRes) || !hasValidDocs(hRes);
                const seed = needSeed ? await getSeedData().catch(() => ({})) : {};

                if (hasValidDocs(fRes)) {
                    folders.value = fRes.value.docs.map(d => ({ fbId: d.id, ...d.data() }));
                } else if (folders.value.length <= 1) {
                    folders.value = (Array.isArray(seed.SEED_FOLDERS) && seed.SEED_FOLDERS.length) ? [...seed.SEED_FOLDERS] : defaultFolders;
                }

                if (hasValidDocs(dRes)) {
                    docsData.value = dRes.value.docs.map(d => ({ fbId: d.id, ...d.data() }));
                } else if (!docsData.value.length) {
                    docsData.value = Array.isArray(seed.SEED_DOCS) ? [...seed.SEED_DOCS] : [];
                }

                if (hasValidDocs(tRes)) {
                    tasks.value = tRes.value.docs.map(d => ({ fbId: d.id, ...d.data() }));
                } else if (!tasks.value.length) {
                    tasks.value = Array.isArray(seed.SEED_TASKS) ? [...seed.SEED_TASKS] : [];
                }

                if (hasValidDocs(fbRes)) {
                    feedbacks.value = fbRes.value.docs.map(d => ({ fbId: d.id, ...d.data() })).sort((a,b) => b.id - a.id);
                } else if (!feedbacks.value.length) {
                    feedbacks.value = Array.isArray(seed.SEED_FEEDBACKS) ? [...seed.SEED_FEEDBACKS] : [];
                }

                if (hasValidDocs(cRes)) {
                    calendarEvents.value = cRes.value.docs.map(d => ({ fbId: d.id, ...d.data() })).sort((a,b) => new Date(a.date) - new Date(b.date));
                } else if (!calendarEvents.value.length) {
                    calendarEvents.value = Array.isArray(seed.SEED_CALENDAR) ? [...seed.SEED_CALENDAR] : [];
                }

                if (hasValidDocs(hRes)) {
                    history.value = hRes.value.docs.map(d => ({ fbId: d.id, ...d.data() })).sort((a, b) => a.id - b.id);
                } else if (!history.value.length) {
                    history.value = Array.isArray(seed.SEED_HISTORY) ? [...seed.SEED_HISTORY] : [];
                }
                syncMistakeMetaFromHistory();

                if (sRes.status === 'fulfilled' && sRes.value.exists()) {
                    studentData.value = sRes.value.data();
                } else if (isSpecialInspectorEmail.value || isInspectingOtherStudent.value) {
                    await loadStudentDataForUid(inspectedStudentId.value);
                }

                if (mRes.status === 'fulfilled' && mRes.value.exists()) {
                    mentorConfig.value = { ...mentorConfig.value, ...mRes.value.data() };
                } else {
                    try {
                        const localMentor = localStorage.getItem('studyweb_mentor_config');
                        if (localMentor) {
                            mentorConfig.value = { ...mentorConfig.value, ...JSON.parse(localMentor) };
                        }
                    } catch(err){}
                }

                if (fcRes.status === 'fulfilled' && fcRes.value.exists() && fcRes.value.data().items?.length) {
                    flashcards.value = fcRes.value.data().items;
                }

                if (isStudentMode.value) {
                    await validateStreakContinuity();
                    initWebPresenceTracker();
                }

                if (unSubNotifications) { unSubNotifications(); unSubNotifications = null; }
                try {
                    unSubNotifications = onSnapshot(collection(db, "notifications"), (snap) => {
                        const lastReadTime = localStorage.getItem(`last_read_notifs_${currentUser.value?.uid || 'guest'}`) || 0;
                        notifications.value = snap.docs.map(d => {
                            const data = d.data();
                            const notifTime = data.createdAt || 0;
                            return { 
                                fbId: d.id, 
                                read: notifTime <= parseInt(lastReadTime), 
                                ...data 
                            };
                        }).sort((a,b) => b.createdAt - a.createdAt);
                    });
                } catch(snapErr) {
                    console.warn("Notifications onSnapshot error:", snapErr);
                }
            } catch(e) { console.error("Lỗi Firebase loadData: ", e); }
        };

        const loginWithGoogle = async () => { 
            try { await signInWithPopup(auth, googleProvider); showToast('Chào mừng bạn quay lại lớp học 1v1!', 'success'); } 
            catch (error) { if (error.code !== 'auth/popup-closed-by-user') showToast("Đăng nhập thất bại: " + error.message, 'error'); } 
        };
        const logout = () => { 
            askConfirm('Đăng xuất tài khoản', 'Bạn có chắc chắn muốn đăng xuất khỏi phòng học?', async () => {
                stopAmbientAudio();
                if (unSubNotifications) { unSubNotifications(); unSubNotifications = null; }
                await signOut(auth); currentView.value = 'landing'; showToast('Đã đăng xuất', 'info');
            });
        };
        const goTo = (view) => { 
            if (!currentUser.value && view !== 'landing') loginWithGoogle(); 
            else { 
                currentView.value = view; 
                if (view === 'landing') {
                    nextTick(() => { if (window.ExamCountdown) window.ExamCountdown.render(); });
                }
                if (window.SoundFX) window.SoundFX.playWhoosh(); 
            } 
        };

        const expandedFolders = ref(['1']);
        const currentFolderName = computed(() => { const f = folders.value.find(f => f.id === activeFolderId.value); return f ? f.name : 'Unknown'; });
        const currentFolderDocs = computed(() => { 
            let docs = [];
            if (activeFolderId.value === '1') docs = docsData.value; 
            else docs = docsData.value.filter(d => d.folderId === activeFolderId.value); 
            if (docSearchQuery.value.trim()) {
                const q = docSearchQuery.value.trim().toLowerCase();
                docs = docs.filter(d => (d.title || '').toLowerCase().includes(q));
            }
            return [...docs].sort((a, b) => smartSort(a.title, b.title));
        });
        
        const currentSubFolders = computed(() => {
            let subs = [];
            if (activeFolderId.value === '1') {
                subs = folders.value.filter(f => (f.parentId === null || f.parentId === '1') && f.id !== '1');
            } else {
                subs = folders.value.filter(f => f.parentId === activeFolderId.value);
            }
            if (docSearchQuery.value.trim()) {
                const q = docSearchQuery.value.trim().toLowerCase();
                subs = subs.filter(f => (f.name || '').toLowerCase().includes(q));
            }
            return [...subs].sort((a, b) => smartSort(a.name, b.name));
        });

        const isDescendantOf = (folderId, ancestorId) => {
            let current = folders.value.find(f => f.id === folderId);
            while (current && current.parentId) { if (current.parentId === ancestorId) return true; current = folders.value.find(f => f.id === current.parentId); } return false;
        };
        const selectableParentFolders = computed(() => { return folders.value.filter(f => { if (!editingFolder.value) return true; if (f.id === editingFolder.value.id || isDescendantOf(f.id, editingFolder.value.id)) return false; return true; }); });
        
        const flatFolderList = computed(() => {
            const buildTree = (parentId) => folders.value
                .filter(f => (f.parentId || null) === parentId)
                .sort((a, b) => {
                    if (a.id === '1') return -1;
                    if (b.id === '1') return 1;
                    return smartSort(a.name, b.name);
                })
                .map(f => ({ ...f }));
                
            const flatten = (parentId, depth) => {
                let out = [];
                for (const f of buildTree(parentId)) {
                    const hasChildren = folders.value.some(child => child.parentId === f.id);
                    const isExpanded = expandedFolders.value.includes(f.id);
                    out.push({ ...f, depth, hasChildren, isExpanded });
                    if (isExpanded) {
                        out = out.concat(flatten(f.id, depth + 1));
                    }
                }
                return out;
            };
            return flatten(null, 0);
        });

        const selectFolder = (id) => {
            activeFolderId.value = id;
            if (!expandedFolders.value.includes(id)) expandedFolders.value.push(id);
        };
        const toggleFolder = (id, event) => {
            if (event) event.stopPropagation();
            const idx = expandedFolders.value.indexOf(id);
            if (idx > -1) expandedFolders.value.splice(idx, 1);
            else expandedFolders.value.push(id);
        };
        const openAddFolder = (parentId = null) => { editingFolder.value = null; folderForm.value = { name: '', parentId: parentId || null }; showFolderModal.value = true; };
        const editFolder = (f) => { editingFolder.value = f; folderForm.value = { name: f.name, parentId: f.parentId || null }; showFolderModal.value = true; };
        const saveFolder = async () => {
            if(!folderForm.value.name.trim()) return; const parentId = folderForm.value.parentId || null;
            if(editingFolder.value) { await updateDoc(doc(db, "folders", editingFolder.value.fbId), { name: folderForm.value.name, parentId }); editingFolder.value.name = folderForm.value.name; editingFolder.value.parentId = parentId; showToast('Đã cập nhật thư mục!', 'success'); } 
            else { const newF = { id: Date.now().toString(), name: folderForm.value.name, parentId }; const docRef = await addDoc(collection(db, "folders"), newF); folders.value.push({ fbId: docRef.id, ...newF }); showToast('Đã tạo thư mục mới!', 'success'); }
            showFolderModal.value = false;
        };
        const deleteFolder = (localId) => {
            askConfirm('Xóa thư mục', 'Xác nhận xóa thư mục này và toàn bộ tài liệu bên trong?', async () => {
                const collectIds = (id) => { let ids = [id]; const children = folders.value.filter(f => f.parentId === id); for (const c of children) ids = ids.concat(collectIds(c.id)); return ids; };
                const idsToDelete = collectIds(localId);
                for (const fid of idsToDelete) {
                    const target = folders.value.find(f => f.id === fid);
                    if (target && target.fbId) { try { await deleteDoc(doc(db, "folders", target.fbId)); } catch(e){} }
                    const docsToDelete = docsData.value.filter(d => d.folderId === fid);
                    for (const d of docsToDelete) { if (d.fbId) { try { await deleteDoc(doc(db, "docsData", d.fbId)); } catch(e){} } }
                    docsData.value = docsData.value.filter(d => d.folderId !== fid);
                }
                folders.value = folders.value.filter(f => !idsToDelete.includes(f.id));
                if(idsToDelete.includes(activeFolderId.value)) activeFolderId.value = '1';
                showToast('Đã xóa thư mục', 'info');
            });
        };

        const handleDocFileUpload = (event) => {
            const file = event.target.files[0];
            if(!file) return;
            if (file.type !== 'application/pdf') { showToast("Chỉ hỗ trợ định dạng PDF.", 'error'); event.target.value = null; return; }
            if (file.size > 800 * 1024) { showToast("File vượt quá 800KB. Vui lòng dùng Link Google Drive!", 'warning'); event.target.value = null; return; }
            const reader = new FileReader(); reader.onload = (e) => { newDoc.value.fileData = e.target.result; newDoc.value.fileName = file.name; }; reader.readAsDataURL(file);
        };

        const addDocMethod = async () => {
            if (!newDoc.value.title.trim()) { showToast("Vui lòng nhập tên tài liệu!", 'warning'); return; }
            if (newDoc.value.uploadType === 'link' && !newDoc.value.link.trim()) { showToast("Vui lòng dán Link tài liệu!", 'warning'); return; }
            if (newDoc.value.uploadType === 'file' && !newDoc.value.fileData && !editingDoc.value) { showToast("Vui lòng chọn File PDF!", 'warning'); return; }

            if (editingDoc.value) {
                const updatedData = { title: newDoc.value.title.trim(), type: newDoc.value.type || 'pdf', link: newDoc.value.uploadType === 'link' ? newDoc.value.link.trim() : '', uploadType: newDoc.value.uploadType, fileData: newDoc.value.uploadType === 'file' ? newDoc.value.fileData : null, fileName: newDoc.value.uploadType === 'file' ? newDoc.value.fileName : '' };
                if (editingDoc.value.fbId) await updateDoc(doc(db, "docsData", editingDoc.value.fbId), updatedData);
                const idx = docsData.value.findIndex(d => d.id === editingDoc.value.id);
                if (idx !== -1) docsData.value[idx] = { ...docsData.value[idx], ...updatedData };
                showToast('Đã lưu chỉnh sửa tài liệu!', 'success');
            } else {
                const docToSave = { id: Date.now(), title: newDoc.value.title.trim(), date: new Date().toLocaleDateString('vi-VN'), type: newDoc.value.type || 'pdf', isNew: true, link: newDoc.value.uploadType === 'link' ? newDoc.value.link.trim() : '', folderId: activeFolderId.value || '1', uploadType: newDoc.value.uploadType, fileData: newDoc.value.uploadType === 'file' ? newDoc.value.fileData : null, fileName: newDoc.value.uploadType === 'file' ? newDoc.value.fileName : '' };
                const docRef = await addDoc(collection(db, "docsData"), docToSave);
                docsData.value.unshift({ fbId: docRef.id, ...docToSave });
                showToast('Đã tải tài liệu mới lên!', 'success');
            }
            closeDocModal();
        };

        const editDoc = (docObj) => { editingDoc.value = docObj; newDoc.value = { title: docObj.title, type: docObj.type || 'pdf', link: docObj.link || '', folderId: docObj.folderId, uploadType: docObj.uploadType || 'file', fileData: docObj.fileData || null, fileName: docObj.fileName || '' }; showAddDocModal.value = true; };
        const closeDocModal = () => { showAddDocModal.value = false; editingDoc.value = null; newDoc.value = { title: '', type: 'pdf', link: '', folderId: '1', uploadType: 'file', fileData: null, fileName: '' }; };
        const deleteDocMethod = (id) => {
            askConfirm('Xóa tài liệu', 'Bạn có chắc chắn muốn xóa tài liệu này?', async () => {
                const idx = docsData.value.findIndex(d => d.id === id);
                if(idx > -1) {
                    if(docsData.value[idx].fbId) await deleteDoc(doc(db, "docsData", docsData.value[idx].fbId));
                    docsData.value.splice(idx, 1);
                    showToast('Đã xóa tài liệu', 'info');
                }
            });
        };

        const openDocumentOriginal = (docObj) => {
            if (!docObj) return;
            if (docObj.uploadType === 'file' && docObj.fileData) {
                try {
                    const arr = docObj.fileData.split(',');
                    const mime = arr[0].match(/:(.*?);/)[1];
                    const bstr = atob(arr[1]);
                    let n = bstr.length;
                    const u8arr = new Uint8Array(n);
                    while(n--){ u8arr[n] = bstr.charCodeAt(n); }
                    window.open(URL.createObjectURL(new Blob([u8arr], {type: mime})), '_blank');
                } catch(e) {
                    showToast("Không thể mở file.", 'error');
                }
            } else if (docObj.link) {
                window.open(docObj.link, '_blank');
            }
        };

        const handleDocClick = (docObj) => {
            openDocumentOriginal(docObj);
            showToast(`📚 Đang mở "${docObj.title}". Thời gian học tập trên web đang được tích lũy vào chuỗi ngày! 🔥`, 'info');
        };

        const autoTag = () => {
            const title = newTask.value.title.toLowerCase(); let tags = new Set();
            if(title.includes('toán') || title.includes('hàm số') || title.includes('đạo hàm') || title.includes('tích phân') || title.includes('mặt phẳng')) tags.add('ToánHọc');
            if(title.includes('lý') || title.includes('vật')) tags.add('VậtLý');
            if(title.includes('giữa kì') || title.includes('gk')) tags.add('ThiGiữaKì');
            if(tags.size === 0) tags.add('BàiTập');
            newTask.value.tags = Array.from(tags);
        };

        const handleExamFileUpload = (e) => {
            const file = e.target.files[0];
            if(!file || file.type !== 'application/pdf') { showToast("Chỉ hỗ trợ file PDF!", 'error'); e.target.value=null; return; }
            isUploading.value = true; uploadProgress.value = 0;
            const metadata = { contentType: 'application/pdf' };
            const storageReference = storageRef(storage, `exams/${Date.now()}_${file.name}`);
            const uploadTask = uploadBytesResumable(storageReference, file, metadata);
            uploadTask.on('state_changed', 
                (snap) => { uploadProgress.value = (snap.bytesTransferred / snap.totalBytes) * 100; },
                (err) => { console.error(err); isUploading.value = false; showToast("Lỗi tải file lên Cloud!", 'error'); },
                async () => {
                    newTask.value.fileUrl = await getDownloadURL(uploadTask.snapshot.ref);
                    newTask.value.fileName = file.name;
                    isUploading.value = false;
                    showToast("Đã tải file PDF lên thành công!", 'success');
                }
            );
        };

        const openCreateTask = () => { 
            editingTask.value = null; 
            newTask.value = { 
                title: '', 
                tags: [], 
                subject: '', 
                deadline: getDefaultDeadlineStr(7), 
                type: 'exam', 
                time: 90, 
                passingScore: 5.0, 
                driveLink: '', 
                fileUrl: '', 
                fileName: '', 
                p1Count: 5, 
                p2Count: 2, 
                p3Count: 2, 
                hasEssay: false, 
                rawExplanations: '' 
            }; 
            newAnswerKey.value = { p1: {}, p2: {}, p3: {} }; 
            showCreateTaskModal.value = true; 
        };
        const closeTaskModal = () => { showCreateTaskModal.value = false; };
        const setKeyTrueFalse = (qId, item, val) => { if(!newAnswerKey.value.p2[qId]) newAnswerKey.value.p2[qId] = {}; newAnswerKey.value.p2[qId][item] = val; };

        const sendPushNotification = async (title, body) => {
            try {
                const studentDocs = await getDocs(collection(db, "studentData"));
                let tokens = [];
                studentDocs.forEach(doc => { if (doc.data().fcmToken) tokens.push(doc.data().fcmToken); });
                if (tokens.length > 0) {
                    const webhookUrl = "https://your-notification-webhook.example.com";
                    await fetch(webhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ title, body, tokens })
                    });
                }
            } catch (error) { console.log("Lỗi gửi tín hiệu thông báo:", error); }
        };

        const addTask = async () => {
            if(!newTask.value.title) { showTitleError.value = true; showToast("Vui lòng nhập tên đề thi!", 'warning'); return; }
            showTitleError.value = false;
            ensureDeadlineTime();
            let finalDeadline = (newTask.value.deadline || '').trim();
            if (finalDeadline) {
                if (finalDeadline.includes('T')) {
                    const parts = finalDeadline.split('T');
                    finalDeadline = `${parts[0]}T23:59`;
                } else if (/^\d{4}-\d{2}-\d{2}$/.test(finalDeadline)) {
                    finalDeadline = `${finalDeadline}T23:59`;
                }
            } else {
                finalDeadline = getDefaultDeadlineStr(7);
            }
            newTask.value.deadline = finalDeadline;

            const normalizedSubj = normalizeTaskSubject(newTask.value.subject);
            newTask.value.subject = normalizedSubj;

            const finalAnswerKeyStr = JSON.stringify(newAnswerKey.value);
            const parsedExps = parseExplanations(newTask.value.rawExplanations);
            const taskData = { 
                ...newTask.value, 
                subject: normalizedSubj,
                deadline: finalDeadline,
                answerKeyStr: finalAnswerKeyStr, 
                parsedExplanations: parsedExps,
                createdAt: editingTask.value ? (editingTask.value.createdAt || Date.now()) : Date.now() 
            };
            if(editingTask.value) {
                try {
                    await updateDoc(doc(db, "tasks", editingTask.value.fbId), taskData);
                } catch(e) {
                    console.log("Offline/Permission fallback for updateTask:", e);
                }
                const idx = tasks.value.findIndex(t => t.id === editingTask.value.id);
                if(idx>-1) tasks.value[idx] = { ...tasks.value[idx], ...taskData };
                showToast("Đã cập nhật đề bài tập!", 'success');
            } else {
                taskData.id = Date.now();
                try {
                    const docRef = await addDoc(collection(db, "tasks"), taskData);
                    taskData.fbId = docRef.id;
                    await addDoc(collection(db, "notifications"), { title: "Bài tập mới", message: `Anh vừa giao bài: ${taskData.title}`, icon: 'fas fa-book', createdAt: Date.now(), timeStr: new Date().toLocaleTimeString('vi-VN') });
                    sendPushNotification(`Bài tập mới: ${taskData.title}`, "Anh vừa giao bài tập trên hệ thống. Em vào làm nhé!");
                } catch(e) {
                    console.log("Offline/Permission fallback for addTask:", e);
                }
                tasks.value.unshift({ ...taskData });
                showToast("Đã giao đề mới cho học sinh!", 'success');
            }
            showCreateTaskModal.value = false;
        };

        const editTask = (task) => {
            editingTask.value = task; 
            let dl = task.deadline || '';
            if (dl) {
                if (dl.includes('T')) {
                    const parts = dl.split('T');
                    if (parts[0]) dl = `${parts[0]}T23:59`;
                } else if (/^\d{4}-\d{2}-\d{2}$/.test(dl)) {
                    dl = `${dl}T23:59`;
                }
            } else {
                dl = getDefaultDeadlineStr(7);
            }
            newTask.value = { ...task, deadline: dl, rawExplanations: task.rawExplanations || '' };
            try { newAnswerKey.value = JSON.parse(task.answerKeyStr || '{}'); } catch(e) { newAnswerKey.value = { p1: {}, p2: {}, p3: {} }; }
            showCreateTaskModal.value = true;
        };
        const deleteTaskById = (taskId) => {
            askConfirm('Xóa đề bài tập', 'Bạn có chắc chắn muốn xóa đề này khỏi hệ thống?', async () => {
                const idx = tasks.value.findIndex(t => t.id === taskId);
                if (idx > -1) {
                    const target = tasks.value[idx];
                    if(target && target.fbId) await deleteDoc(doc(db, "tasks", target.fbId));
                    tasks.value.splice(idx, 1);
                    showToast('Đã xóa đề bài tập', 'info');
                }
            });
        };
        const deleteTask = (idx) => {
            const target = tasks.value[idx];
            if (target) deleteTaskById(target.id);
        };

        const addFeedback = async () => {
            if (!newFeedback.value.content.trim()) { showToast('Vui lòng nhập nội dung ghi chú/câu hỏi!', 'warning'); return; }
            const defaultAuthor = isTeacherEmail.value ? '👨‍🏫 Gia sư' : (currentUser.value?.displayName || '🎓 Học sinh');
            const fbData = { 
                id: Date.now(), 
                name: newFeedback.value.name.trim() || defaultAuthor, 
                role: role.value,
                content: newFeedback.value.content.trim(), 
                date: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
            };
            const docRef = await addDoc(collection(db, "feedbacks"), fbData);
            feedbacks.value.unshift({ fbId: docRef.id, ...fbData });
            newFeedback.value = { name: '', content: '' };
            showToast("Đã gửi ghi chú vào sổ tay 1v1!", 'success');
        };
        const deleteFeedback = (id) => {
            askConfirm('Xóa ghi chú', 'Xác nhận xóa tin nhắn này khỏi sổ tay?', async () => {
                const idx = feedbacks.value.findIndex(f => f.id === id);
                if (idx > -1) { await deleteDoc(doc(db, "feedbacks", feedbacks.value[idx].fbId)); feedbacks.value.splice(idx, 1); showToast('Đã xóa ghi chú', 'info'); }
            });
        };

        const normalizeP3 = (val) => {
            if (val === undefined || val === null) return '';
            let s = String(val).trim().replace(/\s+/g, '').replace(/,/g, '.');
            if (s === '') return '';
            if (s.includes('/')) {
                const parts = s.split('/');
                if (parts.length === 2 && !isNaN(Number(parts[0])) && !isNaN(Number(parts[1])) && Number(parts[1]) !== 0) {
                    return String(parseFloat((Number(parts[0]) / Number(parts[1])).toFixed(4)));
                }
            }
            if (!isNaN(Number(s))) return String(parseFloat(Number(s).toFixed(4)));
            return s.toLowerCase();
        };
        const isP3Match = (ans, key) => {
            const normAns = normalizeP3(ans);
            const normKey = normalizeP3(key);
            if (!normAns || !normKey) return false;
            return normAns === normKey;
        };

        const showChooseModeModal = ref(false); const showExamRulesModal = ref(false); const pendingTask = ref(null); const pendingExamType = ref('');
        const currentExamTask = ref(null); const answers = ref({ p1: {}, p2: {}, p3: {} }); const flagged = ref({ p1: {}, p2: {}, p3: {} });
        const focusedQuestion = ref({ type: 'p1', index: 1 }); const showPalette = ref(false); const timeLeft = ref(0); let timerInt = null;
        const warnings = ref(0); const showWarningModal = ref(false); const forceSubmitCountdown = ref(0); let countdownInt = null;
        const isExamStarted = ref(false); const isZenMode = computed(() => isExamStarted.value && document.fullscreenElement);
        const pdfZoom = ref(100);
        const isNewPersonalBest = ref(false);
        const mobileExamView = ref('pdf');

        const currentHistoryRecordId = ref(null);
        const currentTeacherComment = ref('');
        const saveTeacherComment = async () => {
            if (!currentHistoryRecordId.value) return;
            const target = history.value.find(h => h.id === currentHistoryRecordId.value);
            if (target && target.fbId) {
                try {
                    await updateDoc(doc(db, "history", target.fbId), { teacherComment: currentTeacherComment.value.trim() });
                    target.teacherComment = currentTeacherComment.value.trim();
                    showToast('Đã lưu lời phê cho bài làm của học sinh!', 'success');
                } catch (e) {
                    showToast('Lỗi lưu lời phê', 'error');
                }
            }
        };

        watch(isExamStarted, (val) => { window.__isExamActive = val; });
        watch(currentView, (val) => {
            if (val === 'exam') {
                document.body.classList.add('in-exam-view');
            } else {
                document.body.classList.remove('in-exam-view');
            }
        });

        const currentFlaggedList = computed(() => {
            const list = [];
            if (!flagged.value) return list;
            const partNames = { p1: 'Phần I', p2: 'Phần II', p3: 'Phần III' };
            ['p1', 'p2', 'p3'].forEach(part => {
                const obj = flagged.value[part] || {};
                Object.keys(obj).sort((a,b) => {
                    const numA = parseInt(a);
                    const numB = parseInt(b);
                    if (numA !== numB) return numA - numB;
                    return a.localeCompare(b);
                }).forEach(q => {
                    if (obj[q]) {
                        if (part === 'p2' && String(q).includes('_')) {
                            const [qNum, subItem] = String(q).split('_');
                            list.push({ type: part, index: Number(qNum), subItem, label: `Phần II - Câu ${qNum} (Ý ${subItem.toUpperCase()})` });
                        } else {
                            list.push({ type: part, index: Number(q), label: `${partNames[part]} - Câu ${q}` });
                        }
                    }
                });
            });
            return list;
        });

        const saveStatus = ref('saved'); // 'saved' | 'saving' | 'error'
        const lastSavedTime = ref('');
        const isSubmitting = ref(false);
        const paletteFilter = ref('all'); // 'all' | 'blank' | 'answered' | 'flagged'

        const getDraftKey = (taskId) => `exam_draft_${currentUser.value?.uid || 'guest'}_${taskId}`;
        const saveExamDraft = () => {
            if (!isExamStarted.value || !currentExamTask.value) return;
            saveStatus.value = 'saving';
            try {
                const draftData = JSON.stringify({
                    answers: answers.value,
                    flagged: flagged.value,
                    timeLeft: timeLeft.value,
                    updatedAt: Date.now()
                });
                localStorage.setItem(getDraftKey(currentExamTask.value.id), draftData);
                saveStatus.value = 'saved';
                const now = new Date();
                lastSavedTime.value = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            } catch(e) {
                console.warn('Lỗi lưu bản nháp bài thi:', e);
                saveStatus.value = 'error';
            }
        };
        watch([answers, flagged], saveExamDraft, { deep: true });

        const retrySaveDraft = () => {
            saveExamDraft();
            if (saveStatus.value === 'saved') {
                showToast('Đã lưu bài làm vào bộ nhớ thành công!', 'success');
            } else {
                showToast('Bộ nhớ trình duyệt đầy hoặc bị hạn chế. Không thể lưu bản nháp!', 'error');
            }
        };

        const confirmExitExam = () => {
            if (!isExamStarted.value) return;
            const msg = currentExamTask.value?.activeType === 'exam' 
                ? 'Bạn đang trong ca thi thử tính giờ! Nếu thoát ra, tiến độ làm bài và thời gian còn lại sẽ được lưu tạm nhưng bạn cần hoàn thành bài sớm. Bạn có chắc muốn tạm dừng?'
                : 'Bạn có chắc chắn muốn tạm dừng buổi luyện tập và quay lại bảng điều khiển không? Tiến độ làm bài của bạn đã được tự động lưu.';
            askConfirm('Tạm dừng và thoát', msg, () => {
                saveExamDraft();
                clearInterval(timerInt);
                clearInterval(countdownInt);
                if (window.examSplitInstance) {
                    try { window.examSplitInstance.destroy(); } catch(e){}
                    window.examSplitInstance = null;
                }
                isExamStarted.value = false;
                currentView.value = 'dashboard';
                showToast('Đã lưu tiến độ làm bài. Bạn có thể tiếp tục bất cứ lúc nào!', 'info');
            }, 'Tạm dừng & Thoát');
        };

        const totalQuestionsCount = computed(() => {
            if (!currentExamTask.value) return 0;
            return Number(currentExamTask.value.p1Count || 0) + Number(currentExamTask.value.p2Count || 0) + Number(currentExamTask.value.p3Count || 0);
        });

        const showPreSubmitModal = ref(false); 
        const unansweredCount = ref(0);
        const unansweredCountDisplay = computed(() => {
            if(!currentExamTask.value) return 0;
            let total = Number(currentExamTask.value.p1Count || 0) + (Number(currentExamTask.value.p2Count || 0) * 4) + Number(currentExamTask.value.p3Count || 0);
            let ansCount = Object.keys(answers.value.p1).length + Object.keys(answers.value.p3).filter(k => String(answers.value.p3[k] || '').trim() !== '').length;
            for(let q in answers.value.p2) { ansCount += Object.keys(answers.value.p2[q] || {}).length; }
            return Math.max(0, total - ansCount);
        });

        const unansweredQuestionsList = computed(() => {
            if (!currentExamTask.value) return [];
            const list = [];
            const t = currentExamTask.value;
            // Phần 1
            for (let i = 1; i <= Number(t.p1Count || 0); i++) {
                if (!answers.value.p1?.[i]) {
                    list.push({ type: 'p1', index: i, label: `Phần I - Câu ${i}` });
                }
            }
            // Phần 2
            for (let i = 1; i <= Number(t.p2Count || 0); i++) {
                const subAns = answers.value.p2?.[i] || {};
                const missingSubs = ['a', 'b', 'c', 'd'].filter(sub => subAns[sub] === undefined);
                if (missingSubs.length > 0) {
                    list.push({ 
                        type: 'p2', 
                        index: i, 
                        label: `Phần II - Câu ${i} (Thiếu ý ${missingSubs.join(', ').toUpperCase()})` 
                    });
                }
            }
            // Phần 3
            for (let i = 1; i <= Number(t.p3Count || 0); i++) {
                const ans = answers.value.p3?.[i];
                if (!ans || String(ans).trim() === '') {
                    list.push({ type: 'p3', index: i, label: `Phần III - Câu ${i}` });
                }
            }
            return list;
        });

        const isQuestionAnswered = (type, q) => {
            if (type === 'p1') return Boolean(answers.value.p1?.[q]);
            if (type === 'p2') return Object.keys(answers.value.p2?.[q] || {}).length > 0;
            if (type === 'p3') return Boolean(answers.value.p3?.[q] && String(answers.value.p3[q]).trim() !== '');
            return false;
        };

        const isQuestionFlagged = (type, q) => {
            if (type === 'p2') return hasP2Flag(q);
            return Boolean(flagged.value?.[type]?.[q]);
        };

        const shouldShowInPalette = (type, q) => {
            if (paletteFilter.value === 'all') return true;
            if (paletteFilter.value === 'blank') return !isQuestionAnswered(type, q);
            if (paletteFilter.value === 'answered') return isQuestionAnswered(type, q);
            if (paletteFilter.value === 'flagged') return isQuestionFlagged(type, q);
            return true;
        };

        const confirmStartExam = (chosenType) => { 
            showChooseModeModal.value = false; 
            if (chosenType === 'exam') { 
                pendingExamType.value = 'exam'; 
                showExamRulesModal.value = true; 
                nextTick(() => { mountMascotIn('mimi-rules-canvas', 'strict_police', { size: 130 }); });
            } else {
                executeStartExam(pendingTask.value, 'practice'); 
            }
        };
        const confirmExamRules = () => { 
            showExamRulesModal.value = false; 
            destroyMascotIn('mimi-rules-canvas');
            executeStartExam(pendingTask.value, pendingExamType.value); 
        };
        const cancelExamRules = () => { 
            showExamRulesModal.value = false; 
            destroyMascotIn('mimi-rules-canvas');
            pendingTask.value = null; 
        };
        const startExam = (task) => { 
            pendingTask.value = task; 
            if (task.type === 'optional') {
                showChooseModeModal.value = true; 
            } else if (task.type === 'exam') { 
                pendingExamType.value = 'exam'; 
                showExamRulesModal.value = true; 
                nextTick(() => { mountMascotIn('mimi-rules-canvas', 'strict_police', { size: 130 }); });
            } else {
                executeStartExam(task, 'practice'); 
            }
        };

        const isPdfLoading = ref(false);
        const pdfError = ref('');

        const getDriveId = (url) => { if (!url) return null; const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/); return match ? match[1] : null; };
        const embedDriveLink = computed(() => { 
            const link = currentExamTask.value?.driveLink; if (!link) return '';
            const id = getDriveId(link); return id ? `https://drive.google.com/file/d/${id}/preview` : link; 
        });

        const changePdfZoom = (delta) => {
            pdfZoom.value = Math.min(180, Math.max(60, pdfZoom.value + delta));
            const container = document.getElementById('pdf-canvas-container');
            if (container) {
                container.querySelectorAll('canvas').forEach(cv => {
                    cv.style.maxWidth = `${pdfZoom.value}%`;
                });
            }
        };

        const renderPDF = async (pdfData) => {
            isPdfLoading.value = true; pdfError.value = ''; pdfZoom.value = 100; await nextTick(); 
            const canvasContainer = document.getElementById('pdf-canvas-container'); if (canvasContainer) canvasContainer.innerHTML = ''; 
            
            return new Promise(async (resolve, reject) => {
                try {
                    await ensurePdfJs();
                    const pdfjsLib = window['pdfjs-dist/build/pdf'] || window.pdfjsLib;
                    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                    let docInitParams = {};
                    if(typeof pdfData === 'string' && pdfData.startsWith('data:application/pdf;base64,')) { 
                        const b64 = pdfData.split(',')[1]; const bin = atob(b64); const u8 = new Uint8Array(bin.length); 
                        for(let i=0; i<bin.length; i++) u8[i] = bin.charCodeAt(i); docInitParams = { data: u8 }; 
                    } else {
                        docInitParams = { url: pdfData };
                    }
                    const pdf = await pdfjsLib.getDocument(docInitParams).promise;
                    for(let i=1; i<=pdf.numPages; i++) {
                        const page = await pdf.getPage(i); const viewport = page.getViewport({scale: 1.6});
                        const canvas = document.createElement('canvas'); canvas.height = viewport.height; canvas.width = viewport.width; canvas.className = 'w-full shadow-xl mb-6 bg-white rounded-lg shrink-0 transition-all duration-150';
                        canvas.style.maxWidth = '100%';
                        if(canvasContainer) canvasContainer.appendChild(canvas); await page.render({canvasContext: canvas.getContext('2d'), viewport}).promise;
                    }
                    isPdfLoading.value = false; resolve(true);
                } catch(e) { 
                    isPdfLoading.value = false; 
                    pdfError.value = "Trình duyệt chặn xử lý file do bảo mật CORS. Hãy làm mới trang."; 
                    reject(e); 
                }
            });
        };

        const executeStartExam = (task, activeType) => {
            currentExamTask.value = { ...task, activeType };
            currentView.value = 'exam';
            isExamStarted.value = true;
            answers.value = { p1: {}, p2: {}, p3: {} };
            flagged.value = { p1: {}, p2: {}, p3: {} };
            warnings.value = 0; isReviewMode.value = false;
            
            if(activeType === 'exam') { 
                timeLeft.value = task.time * 60; 
                if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>{}); 
            } else {
                timeLeft.value = 0;
            }

            try {
                const rawDraft = localStorage.getItem(getDraftKey(task.id));
                if (rawDraft) {
                    const draft = JSON.parse(rawDraft);
                    if (draft && draft.answers) {
                        answers.value = draft.answers;
                        flagged.value = draft.flagged || { p1: {}, p2: {}, p3: {} };
                        if (activeType === 'exam' && draft.timeLeft > 10) timeLeft.value = draft.timeLeft;
                        showToast('Đã khôi phục tiến độ làm bài trước đó của em!', 'info');
                    }
                }
            } catch(e){}

            nextTick(async () => {
                if (window.innerWidth >= 768) {
                    try { 
                        await ensureSplitJs();
                        if (window.examSplitInstance) {
                            window.examSplitInstance.destroy();
                            window.examSplitInstance = null;
                        }
                        window.examSplitInstance = Split(['#pdf-pane', '#answer-pane'], { sizes: [55, 45], minSize: 300, gutterSize: 8 }); 
                    } catch(e){}
                } else {
                    const pdfP = document.getElementById('pdf-pane');
                    const ansP = document.getElementById('answer-pane');
                    if (pdfP) pdfP.style.width = '';
                    if (ansP) ansP.style.width = '';
                }
                if(!task.driveLink && !task.examHtml && (task.fileUrl || task.fileData)) { renderPDF(task.fileUrl || task.fileData); } 
            });

            clearInterval(timerInt);
            timerInt = setInterval(() => {
                if(activeType === 'exam') {
                    timeLeft.value--;
                    if(timeLeft.value % 5 === 0) saveExamDraft();
                    if(timeLeft.value <= 300 && timeLeft.value > 0 && timeLeft.value % 2 === 0) { try { const ctx = new (window.AudioContext || window.webkitAudioContext)(); const osc = ctx.createOscillator(); osc.frequency.value = 800; osc.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.05); } catch(e){} }
                    if(timeLeft.value <= 0) forceSubmit();
                } else {
                    timeLeft.value++;
                    if(timeLeft.value % 10 === 0) saveExamDraft();
                }
            }, 1000);
        };

        const getFlatQuestions = () => {
            let list = []; if(!currentExamTask.value) return list;
            for(let i=1; i<=currentExamTask.value.p1Count; i++) list.push({type: 'p1', index: i});
            for(let i=1; i<=currentExamTask.value.p2Count; i++) list.push({type: 'p2', index: i});
            for(let i=1; i<=currentExamTask.value.p3Count; i++) list.push({type: 'p3', index: i}); return list;
        };

        const handleKeydown = (e) => {
            if (currentView.value === 'dashboard' && !showAddFlashcardModal.value && !showRecFeedbackModal.value) {
                if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
                if (e.code === 'Space') {
                    e.preventDefault();
                    isCardFlipped.value = !isCardFlipped.value;
                    return;
                }
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    nextFlashcard();
                    return;
                }
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    prevFlashcard();
                    return;
                }
                if (isCardFlipped.value && ['1', '2', '3', '4'].includes(e.key)) {
                    e.preventDefault();
                    rateFlashcardReview(currentFlashcard.value, parseInt(e.key, 10));
                    return;
                }
            }

            if(!isExamStarted.value || currentView.value !== 'exam' || isReviewMode.value || showPreSubmitModal.value || showWarningModal.value || showExplanationModal.value) return;
            if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
            const qList = getFlatQuestions(); if(qList.length === 0) return;
            let currIdx = qList.findIndex(q => q.type === focusedQuestion.value.type && q.index === focusedQuestion.value.index); if(currIdx === -1) currIdx = 0;

            if(e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'j' || e.key === 'J') { 
                e.preventDefault(); 
                currIdx = Math.min(currIdx+1, qList.length-1); 
                focusQuestion(qList[currIdx].type, qList[currIdx].index, true); 
            }
            else if(e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'k' || e.key === 'K') { 
                e.preventDefault(); 
                currIdx = Math.max(currIdx-1, 0); 
                focusQuestion(qList[currIdx].type, qList[currIdx].index, true); 
            }
            else if(e.code === 'Space' || e.key === 'f' || e.key === 'F') { 
                e.preventDefault(); 
                toggleFlag(qList[currIdx].type, qList[currIdx].index); 
            }
            if(qList[currIdx].type === 'p1') { 
                const key = e.key.toUpperCase(); 
                if(['A','B','C','D'].includes(key)) selectP1(qList[currIdx].index, key); 
                else if(key === '1') selectP1(qList[currIdx].index, 'A');
                else if(key === '2') selectP1(qList[currIdx].index, 'B');
                else if(key === '3') selectP1(qList[currIdx].index, 'C');
                else if(key === '4') selectP1(qList[currIdx].index, 'D');
            }
        };

        const focusQuestion = (type, index, shouldScroll = false) => { 
            focusedQuestion.value = { type, index }; 
            if (shouldScroll) {
                document.getElementById(`q-${type}-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); 
            }
        };
        const scrollToAndHighlightQuestion = (type, index, openExp = false) => {
            focusQuestion(type, index, true);
            const targetEl = document.getElementById(`q-${type}-${index}`);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                targetEl.classList.add('ring-4', 'ring-blue-500', 'ring-offset-2', 'bg-blue-50/70', 'dark:bg-blue-950/40', 'transition-all');
                setTimeout(() => {
                    targetEl.classList.remove('ring-4', 'ring-blue-500', 'ring-offset-2', 'bg-blue-50/70', 'dark:bg-blue-950/40');
                }, 3500);
            }
            if (openExp && hasExplanation(type, index)) {
                setTimeout(() => {
                    openExplanation(type, index);
                }, 400);
            }
        };
        const scrollToQuestion = (type, index) => { scrollToAndHighlightQuestion(type, index); showPalette.value = false; };
        const selectP1 = (q, opt) => { 
            if (isReviewMode.value) return;
            if (answers.value.p1[q] === opt) {
                delete answers.value.p1[q]; // Bấm lần nữa để bỏ chọn
            } else {
                answers.value.p1[q] = opt; 
            }
            focusQuestion('p1', q, false); 
            if (window.SoundFX) window.SoundFX.playPop(); 
        };
        const selectP2 = (q, item, val) => { 
            if (isReviewMode.value) return;
            if(!answers.value.p2[q]) answers.value.p2[q]={}; 
            if (answers.value.p2[q][item] === val) {
                delete answers.value.p2[q][item]; // Bấm lần nữa để bỏ chọn Đ hoặc S
            } else {
                answers.value.p2[q][item] = val; 
            }
            focusQuestion('p2', q, false); 
            if (window.SoundFX) window.SoundFX.playPop(); 
        };
        const hasP2Flag = (q) => {
            if (!flagged.value?.p2) return false;
            if (flagged.value.p2[q]) return true;
            return ['a','b','c','d'].some(item => Boolean(flagged.value.p2[`${q}_${item}`]));
        };

        const getP2FlaggedCount = (q) => {
            if (!flagged.value?.p2) return 0;
            const items = ['a','b','c','d'].filter(item => Boolean(flagged.value.p2[`${q}_${item}`]));
            if (items.length > 0) return items.length;
            return flagged.value.p2[q] ? 1 : 0;
        };

        const isP2ItemFlagged = (q, item) => {
            if (!flagged.value?.p2) return false;
            if (flagged.value.p2[`${q}_${item}`] !== undefined) {
                return Boolean(flagged.value.p2[`${q}_${item}`]);
            }
            return Boolean(flagged.value.p2[q]);
        };

        const toggleFlag = (type, q, subItem = null) => { 
            if (isReviewMode.value) return;
            if (!flagged.value[type]) flagged.value[type] = {};
            if (type === 'p2' && subItem) {
                const key = `${q}_${subItem}`;
                if (flagged.value.p2[q]) {
                    delete flagged.value.p2[q];
                }
                flagged.value.p2[key] = !flagged.value.p2[key];
                if (flagged.value.p2[key]) {
                    if (window.SoundFX) window.SoundFX.playDing();
                    showToast(`Đã đánh dấu Câu ${q} (Ý ${subItem.toUpperCase()}) cần Anh giảng kỹ ở buổi học tới!`, 'warning');
                }
            } else {
                flagged.value[type][q] = !flagged.value[type][q];
                if (flagged.value[type][q]) {
                    if (window.SoundFX) window.SoundFX.playDing();
                    showToast(`Đã đánh dấu Câu ${q} cần Anh giảng kỹ ở buổi học tới!`, 'warning');
                }
            }
        };
        const setTrueFalse = (q, item, val) => { selectP2(q, item, val); };

        const getPaletteClass = (type, q) => {
            const isCurrent = focusedQuestion.value?.type === type && focusedQuestion.value?.index === q;
            const currentRing = isCurrent ? ' ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-dark-800 scale-105 z-10' : '';

            if (isReviewMode.value) {
                if (type === 'p1') {
                    const st = getP1Status(q);
                    if (st === 'correct') return 'bg-emerald-600 text-white border-emerald-600 font-bold' + currentRing;
                    if (st === 'wrong') return 'bg-rose-600 text-white border-rose-600 font-bold' + currentRing;
                    return 'bg-slate-200 dark:bg-dark-600 text-slate-500 border-slate-300 dark:border-slate-500 font-bold' + currentRing;
                }
                if (type === 'p2') {
                    const stAns = answers.value.p2?.[q] || {};
                    const crAns = reviewParsedKey.value.p2?.[q] || {};
                    let c = 0, b = 0;
                    ['a','b','c','d'].forEach(item => {
                        if (stAns[item] === undefined) b++;
                        else if (stAns[item] === crAns[item]) c++;
                    });
                    if (c === 4) return 'bg-emerald-600 text-white border-emerald-600 font-bold' + currentRing;
                    if (c > 0) return 'bg-amber-500 text-white border-amber-500 font-bold' + currentRing;
                    if (b === 4) return 'bg-slate-200 dark:bg-dark-600 text-slate-500 border-slate-300 dark:border-slate-500 font-bold' + currentRing;
                    return 'bg-rose-600 text-white border-rose-600 font-bold' + currentRing;
                }
                if (type === 'p3') {
                    const st = getP3Status(q);
                    if (st === 'correct') return 'bg-emerald-600 text-white border-emerald-600 font-bold' + currentRing;
                    if (st === 'wrong') return 'bg-rose-600 text-white border-rose-600 font-bold' + currentRing;
                    return 'bg-slate-200 dark:bg-dark-600 text-slate-500 border-slate-300 dark:border-slate-500 font-bold' + currentRing;
                }
            }

            let isFlagged = false;
            if (type === 'p2') isFlagged = hasP2Flag(q);
            else isFlagged = Boolean(flagged.value[type]?.[q]);

            const hasAns = isQuestionAnswered(type, q);

            if (isFlagged && hasAns) {
                return 'bg-blue-600 text-white border-2 border-amber-400 font-black relative shadow-sm' + currentRing;
            }
            if (isFlagged && !hasAns) {
                return 'bg-amber-100 text-amber-900 border-2 border-amber-500 font-black dark:bg-amber-950/60 dark:text-amber-300 shadow-sm' + currentRing;
            }
            if (type === 'p1' && answers.value.p1?.[q]) {
                return 'bg-blue-600 text-white border-blue-600 dark:bg-blue-600 dark:text-white dark:border-blue-500 font-bold shadow-xs' + currentRing;
            }
            if (type === 'p3' && answers.value.p3?.[q] && String(answers.value.p3[q]).trim() !== '') {
                return 'bg-blue-600 text-white border-blue-600 dark:bg-blue-600 dark:text-white dark:border-blue-500 font-bold shadow-xs' + currentRing;
            }
            if (type === 'p2') { 
                const c = Object.keys(answers.value.p2?.[q] || {}).length; 
                if (c === 4) return 'bg-blue-600 text-white border-blue-600 dark:bg-blue-600 dark:text-white dark:border-blue-500 font-bold shadow-xs' + currentRing; 
                if (c > 0) return 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-900/60 dark:text-blue-200 dark:border-blue-700 font-bold shadow-xs' + currentRing; 
            }
            return 'bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:border-blue-400 shadow-2xs' + currentRing;
        };

        let cheatTimer = null;
        const triggerCheat = () => {
            if(!isExamStarted.value || currentExamTask.value?.activeType !== 'exam' || showWarningModal.value || isReviewMode.value) return;
            clearTimeout(cheatTimer);
            cheatTimer = setTimeout(() => {
                warnings.value++; 
                showWarningModal.value = true;
                nextTick(() => { mountMascotIn('mimi-warning-canvas', 'strict_police', { size: 120 }); });
                if(warnings.value >= 3) { forceSubmitCountdown.value = 5; countdownInt = setInterval(() => { forceSubmitCountdown.value--; if(forceSubmitCountdown.value <= 0) forceSubmit(); }, 1000); }
            }, 500);
        };
        const resumeExam = () => { 
            showWarningModal.value = false; 
            destroyMascotIn('mimi-warning-canvas');
            if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>{}); 
        };
        const handlePreSubmit = () => { 
            unansweredCount.value = unansweredCountDisplay.value; 
            if(unansweredCount.value > 0) {
                showPreSubmitModal.value = true; 
                nextTick(() => { mountMascotIn('mimi-presubmit-canvas', 'encourage', { size: 110 }); });
            } else {
                askConfirm(
                    'Xác nhận nộp bài thi',
                    'Em đã hoàn thành đầy đủ tất cả các câu hỏi! Em có chắc chắn muốn nộp bài và kết thúc ca thi này ngay bây giờ?',
                    () => forceSubmit(),
                    'Nộp bài ngay'
                );
            }
        };

        const examStats = ref({ score: 0, timeTaken: 0, correct: 0, wrong: 0, blank: 0 });
        const showResultModal = ref(false); const isPassed = ref(false); const finalScore = ref(0);
        const isViewingHistory = ref(false); const isReviewMode = ref(false); const reviewParsedKey = ref({p1:{}, p2:{}, p3:{}});
        const reviewingStudentName = ref('');

        const forceSubmit = async () => {
            if (isSubmitting.value) return;
            isSubmitting.value = true;
            try {
                clearInterval(timerInt); clearInterval(countdownInt);
                isExamStarted.value = false; showPreSubmitModal.value = false; showWarningModal.value = false;
                destroyMascotIn('mimi-warning-canvas');
                destroyMascotIn('mimi-presubmit-canvas');
                if(document.exitFullscreen && document.fullscreenElement) document.exitFullscreen().catch(()=>{});

                let score = 0, correct = 0, wrong = 0, blank = 0;
                let keys = { p1: {}, p2: {}, p3: {} };
                try { keys = JSON.parse(currentExamTask.value.answerKeyStr || '{}'); } catch(e){}
                const isPrac = currentExamTask.value.activeType === 'practice';

                const t = currentExamTask.value;
                for(let i=1; i<=t.p1Count; i++) { const ans = answers.value.p1[i]; if(!ans) blank++; else if(ans === keys.p1?.[i]) { score += 0.25; correct++; } else wrong++; }
                for(let i=1; i<=t.p2Count; i++) {
                    let c = 0, b = 0; const stAns = answers.value.p2[i] || {}; const crAns = keys.p2?.[i] || {};
                    ['a','b','c','d'].forEach(item => { if(stAns[item] === undefined) b++; else if(stAns[item] === crAns[item]) c++; });
                    correct += c; blank += b; wrong += (4 - c - b);
                    if(isPrac) score += c * 0.25; else { if(c===1) score+=0.1; else if(c===2) score+=0.25; else if(c===3) score+=0.5; else if(c===4) score+=1.0; }
                }
                for(let i=1; i<=t.p3Count; i++) { 
                    const ans = answers.value.p3[i]; 
                    if(!ans || String(ans).trim() === '') blank++; 
                    else if(isP3Match(ans, keys.p3?.[i])) { score += 0.5; correct++; } 
                    else wrong++; 
                }

                try { localStorage.removeItem(getDraftKey(t.id)); } catch(e){}

                const prevAttempts = history.value.filter(h => h.taskId === t.id);
                const prevBest = prevAttempts.length > 0 ? Math.max(...prevAttempts.map(a => a.score)) : -1;
                isNewPersonalBest.value = score > prevBest && score >= 5.0;

                finalScore.value = score;
                examStats.value = { score, correct, wrong, blank, activeType: currentExamTask.value.activeType, timeTaken: currentExamTask.value.activeType === 'exam' ? (currentExamTask.value.time*60 - timeLeft.value) : timeLeft.value };
                isPassed.value = finalScore.value >= (currentExamTask.value.passingScore || 5.0);
                if((isPassed.value || isNewPersonalBest.value) && window.confetti) {
                    confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } });
                }
                if (window.SoundFX) {
                    if (isPassed.value || isNewPersonalBest.value) window.SoundFX.playFanfare();
                    else window.SoundFX.playDing();
                }

                // Cập nhật chuỗi thông minh (Điều kiện 2: Hoàn thành 1 đề)
                if (isStudentMode.value) {
                    await awardDailyStreak('exam', {
                        title: currentExamTask.value.title,
                        id: currentExamTask.value.id,
                        score: parseFloat(finalScore.value.toFixed(2))
                    }, true /* silent: hoãn ăn mừng cho đến khi quay về dashboard */);
                }

                const hData = {
                    id: Date.now(), taskId: currentExamTask.value.id, taskTitle: currentExamTask.value.title, activeType: currentExamTask.value.activeType, date: new Date().toLocaleDateString('vi-VN'),
                    score: parseFloat(finalScore.value.toFixed(2)), isPassed: isPassed.value, timeTaken: examStats.value.timeTaken, correct, wrong, blank, cheats: warnings.value,
                    userId: currentUser.value?.uid || 'guest', userName: currentUser.value?.displayName || currentUser.value?.email || 'Học sinh',
                    answers: JSON.parse(JSON.stringify(answers.value)),
                    flagged: JSON.parse(JSON.stringify(flagged.value)),
                    teacherComment: '',
                    taskSnapshot: JSON.parse(JSON.stringify(currentExamTask.value))
                };
                if(hData.taskSnapshot.fileUrl) delete hData.taskSnapshot.fileUrl; 
                
                try {
                    const dRef = await addDoc(collection(db, "history"), hData);
                    history.value.push({ fbId: dRef.id, ...hData });
                } catch (netErr) {
                    console.warn("Lỗi lưu trực tuyến vào Firebase. Sử dụng bản sao lưu offline:", netErr);
                    try {
                        const offlineHistory = JSON.parse(localStorage.getItem('offline_exam_history') || '[]');
                        offlineHistory.push(hData);
                        localStorage.setItem('offline_exam_history', JSON.stringify(offlineHistory));
                        showToast('Đã lưu kết quả bài thi vào bộ nhớ máy do kết nối mạng gián đoạn!', 'warning');
                    } catch(e){}
                    history.value.push({ fbId: 'local_' + hData.id, ...hData });
                }
                
                isViewingHistory.value = false; 
                showResultModal.value = true;
                nextTick(() => {
                    mountMascotIn('mimi-result-canvas', isPassed.value ? 'celebrate_jump' : 'sad_cry', { size: 140 });
                });
            } finally {
                isSubmitting.value = false;
            }
        };

        const closeResultModal = () => { 
            showResultModal.value = false; 
            isViewingHistory.value = false; 
            destroyMascotIn('mimi-result-canvas');
            if (window.examSplitInstance) {
                try { window.examSplitInstance.destroy(); } catch(e){}
                window.examSplitInstance = null;
            }
            currentView.value = 'dashboard'; 

            // Kiểm tra xem có phần thưởng chuỗi đang hoãn không (được trao sau khi nộp bài và quay về dashboard 1v1)
            if (pendingExamStreakAward.value) {
                const pending = pendingExamStreakAward.value;
                pendingExamStreakAward.value = null;
                setTimeout(() => {
                    triggerStreakCelebration(pending.streak, pending.reason, pending.milestoneInfo);
                }, 400);
            }
        };

        const viewPastExam = (item, focusPart = null, focusIdx = null, options = {}) => {
            showAnalyticsModal.value = false;
            if(!item.taskSnapshot) { 
                finalScore.value = item.score; 
                examStats.value = { correct: item.correct, wrong: item.wrong, blank: item.blank, activeType: item.activeType, timeTaken: item.timeTaken, score: item.score }; 
                isPassed.value = item.isPassed; 
                isViewingHistory.value = true; 
                showResultModal.value = true; 
                nextTick(() => {
                    mountMascotIn('mimi-result-canvas', isPassed.value ? 'celebrate_jump' : 'sad_cry', { size: 140 });
                });
                return; 
            }
            
            currentHistoryRecordId.value = item.id;
            currentTeacherComment.value = item.teacherComment || '';
            currentExamTask.value = JSON.parse(JSON.stringify(item.taskSnapshot));
            const originT = tasks.value.find(t=>t.id === item.taskId);
            if(originT) {
                if(originT.fileUrl) currentExamTask.value.fileUrl = originT.fileUrl;
                if(originT.examHtml) currentExamTask.value.examHtml = originT.examHtml;
                if(originT.parsedExplanations) currentExamTask.value.parsedExplanations = originT.parsedExplanations;
            }
            
            const rawAns = item.answers || {p1:{}, p2:{}, p3:{}};
            answers.value = {
                p1: Object.fromEntries(Object.entries(rawAns.p1 || {}).map(([k, v]) => [String(k), v])),
                p2: rawAns.p2 || {},
                p3: Object.fromEntries(Object.entries(rawAns.p3 || {}).map(([k, v]) => [String(k), v]))
            };

            const rawFlag = item.flagged || {p1:{}, p2:{}, p3:{}};
            flagged.value = {
                p1: Object.fromEntries(Object.entries(rawFlag.p1 || {}).map(([k, v]) => [String(k), v])),
                p2: Object.fromEntries(Object.entries(rawFlag.p2 || {}).map(([k, v]) => [String(k), v])),
                p3: Object.fromEntries(Object.entries(rawFlag.p3 || {}).map(([k, v]) => [String(k), v]))
            };

            reviewingStudentName.value = item.userName || 'Học sinh';

            try { reviewParsedKey.value = JSON.parse(item.taskSnapshot.answerKeyStr || '{}'); } 
            catch(e){ reviewParsedKey.value = {p1:{}, p2:{}, p3:{}}; }
            
            finalScore.value = item.score; 
            examStats.value.score = item.score;
            isReviewMode.value = true; 
            currentView.value = 'exam';

            nextTick(async () => { 
                if (window.innerWidth >= 768) {
                    try { 
                        await ensureSplitJs();
                        if (window.examSplitInstance) {
                            window.examSplitInstance.destroy();
                            window.examSplitInstance = null;
                        }
                        window.examSplitInstance = Split(['#pdf-pane', '#answer-pane'], { sizes: [55, 45], minSize: 300, gutterSize: 8 }); 
                    } catch(e){} 
                } else {
                    const pdfP = document.getElementById('pdf-pane');
                    const ansP = document.getElementById('answer-pane');
                    if (pdfP) pdfP.style.width = '';
                    if (ansP) ansP.style.width = '';
                }
                if (!currentExamTask.value.driveLink && !currentExamTask.value.examHtml && (currentExamTask.value.fileUrl || currentExamTask.value.fileData)) { 
                    renderPDF(currentExamTask.value.fileUrl || currentExamTask.value.fileData); 
                }
                if (focusPart && focusIdx) {
                    setTimeout(() => {
                        scrollToAndHighlightQuestion(focusPart, focusIdx, options.openExplanation);
                    }, 450);
                }
            });
        };
        
        const reviewReturnView = ref('dashboard');
        const exitReviewMode = () => { 
            if (window.examSplitInstance) {
                try { window.examSplitInstance.destroy(); } catch(e){}
                window.examSplitInstance = null;
            }
            isReviewMode.value = false; 
            currentView.value = reviewReturnView.value || 'dashboard'; 
        };
        const deleteHistoryRecord = (id) => {
            askConfirm('Xóa lịch sử bài làm', 'Xác nhận xóa bản ghi bài làm này?', async () => {
                const idx = history.value.findIndex(h => h.id === id);
                if (idx > -1) {
                    await deleteDoc(doc(db, "history", history.value[idx].fbId));
                    history.value.splice(idx, 1);
                    showToast('Đã xóa bản ghi lịch sử', 'info');
                }
            });
        };
        const submitExam = () => { handlePreSubmit(); };

        const getP1BoxClass = (q) => isReviewMode.value ? (answers.value.p1[q] === reviewParsedKey.value.p1?.[q] ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700' : 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-300 dark:border-rose-700') : 'bg-slate-50/70 dark:bg-dark-700/40';
        const getP1Status = (q) => {
            const ans = answers.value.p1[q];
            const key = reviewParsedKey.value.p1?.[q];
            if (!ans) return 'blank';
            return ans === key ? 'correct' : 'wrong';
        };
        const getP1Class = () => ''; 
        const getP2Status = (q, i) => {
            const ans = answers.value.p2[q]?.[i];
            const key = reviewParsedKey.value.p2?.[q]?.[i];
            if (ans === undefined) return 'blank';
            return ans === key ? 'correct' : 'wrong';
        };
        const getP2ItemClass = () => ''; 
        const getP2Class = () => '';
        const getP3BoxClass = (q) => isReviewMode.value ? (isP3Match(answers.value.p3[q], reviewParsedKey.value.p3?.[q]) ? '!border-emerald-500 dark:!border-emerald-500 ring-1 ring-emerald-500/30' : '!border-rose-500 dark:!border-rose-500 ring-1 ring-rose-500/30') : '';
        const getP3Status = (q) => {
            const ans = answers.value.p3[q];
            const key = reviewParsedKey.value.p3?.[q];
            if (!ans || String(ans).trim() === '') return 'blank';
            return isP3Match(ans, key) ? 'correct' : 'wrong';
        };
        const getCorrectP3 = (q) => reviewParsedKey.value.p3?.[q] || '(Chưa cấu hình)';

        const reviewQueue1v1 = computed(() => {
            const items = [];
            const recentSubs = [...history.value].slice(-5).reverse();
            recentSubs.forEach(sub => {
                if (!sub.taskSnapshot) return;
                const pNames = { p1: 'Phần I', p2: 'Phần II', p3: 'Phần III' };
                ['p1', 'p2', 'p3'].forEach(part => {
                    const fObj = sub.flagged?.[part] || {};
                    Object.keys(fObj).sort((a,b) => {
                        const numA = parseInt(a);
                        const numB = parseInt(b);
                        if (numA !== numB) return numA - numB;
                        return a.localeCompare(b);
                    }).forEach(q => {
                        if (fObj[q]) {
                            if (part === 'p2' && String(q).includes('_')) {
                                const [qNum, subItem] = String(q).split('_');
                                items.push({
                                    sub,
                                    taskTitle: sub.taskTitle,
                                    date: sub.date,
                                    part,
                                    qNum: Number(qNum),
                                    subItem,
                                    label: `Phần II - Câu ${qNum} (Ý ${subItem.toUpperCase()})`,
                                    reason: 'flagged'
                                });
                            } else {
                                items.push({
                                    sub,
                                    taskTitle: sub.taskTitle,
                                    date: sub.date,
                                    part,
                                    qNum: Number(q),
                                    label: `${pNames[part]} - Câu ${q}`,
                                    reason: 'flagged'
                                });
                            }
                        }
                    });
                });
            });
            return items.slice(0, 12);
        });

        const showAnalyticsModal = ref(false);
        const analyticsTask = ref(null);
        const openTaskAnalytics = (task) => {
            analyticsTask.value = task;
            showAnalyticsModal.value = true;
        };
        const taskAnalyticsData = computed(() => {
            if (!analyticsTask.value) return { submissions: [], avgScore: 0, passRate: 0, maxScore: 0, problemQuestions: [] };
            const t = analyticsTask.value;
            const subs = history.value.filter(h => h.taskId === t.id).sort((a,b) => b.id - a.id);
            if (subs.length === 0) return { submissions: [], avgScore: 0, passRate: 0, maxScore: 0, problemQuestions: [] };

            const avgScore = subs.reduce((s, x) => s + x.score, 0) / subs.length;
            const passedCount = subs.filter(x => x.isPassed).length;
            const passRate = Math.round((passedCount / subs.length) * 100);
            const maxScore = Math.max(...subs.map(x => x.score));

            let keys = { p1: {}, p2: {}, p3: {} };
            try { keys = JSON.parse(t.answerKeyStr || '{}'); } catch(e){}

            const qStats = [];
            for (let i = 1; i <= (t.p1Count || 0); i++) {
                let wrongCount = 0, flagCount = 0;
                subs.forEach(s => {
                    if (s.answers?.p1?.[i] !== keys.p1?.[i]) wrongCount++;
                    if (s.flagged?.p1?.[i]) flagCount++;
                });
                if (wrongCount > 0 || flagCount > 0) qStats.push({ label: `Phần I - Câu ${i}`, wrongCount, flagCount, total: subs.length });
            }
            for (let i = 1; i <= (t.p2Count || 0); i++) {
                let wrongCount = 0, flagCount = 0;
                subs.forEach(s => {
                    const stAns = s.answers?.p2?.[i] || {};
                    const crAns = keys.p2?.[i] || {};
                    const hasWrong = ['a','b','c','d'].some(item => stAns[item] !== crAns[item]);
                    if (hasWrong) wrongCount++;
                    const isFlagged = Boolean(s.flagged?.p2?.[i]) || ['a','b','c','d'].some(item => Boolean(s.flagged?.p2?.[`${i}_${item}`]));
                    if (isFlagged) flagCount++;
                });
                if (wrongCount > 0 || flagCount > 0) qStats.push({ label: `Phần II - Câu ${i}`, wrongCount, flagCount, total: subs.length });
            }
            for (let i = 1; i <= (t.p3Count || 0); i++) {
                let wrongCount = 0, flagCount = 0;
                subs.forEach(s => {
                    if (!isP3Match(s.answers?.p3?.[i], keys.p3?.[i])) wrongCount++;
                    if (s.flagged?.p3?.[i]) flagCount++;
                });
                if (wrongCount > 0 || flagCount > 0) qStats.push({ label: `Phần III - Câu ${i}`, wrongCount, flagCount, total: subs.length });
            }

            qStats.sort((a, b) => (b.flagCount * 2 + b.wrongCount) - (a.flagCount * 2 + a.wrongCount));
            return { submissions: subs, avgScore, passRate, maxScore, problemQuestions: qStats.slice(0, 8) };
        });

        const getTaskStatus = (taskId) => {
            const subs = role.value === 'student' ? studentHistoryList.value : (history.value || []);
            const attempts = subs.filter(h => h.taskId === taskId);
            if (attempts.length === 0) return { status: 'todo', bestScore: null, count: 0 };
            const bestScore = Math.max(...attempts.map(a => a.score));
            const passed = attempts.some(a => a.isPassed);
            return { status: passed ? 'passed' : 'failed', bestScore, count: attempts.length };
        };

        // ==========================================
        // MODULE: TEACHER CLASSROOM & STUDENT ANALYTICS HUB
        // ==========================================
        const teacherWorkspaceTab = ref('dashboard'); // 'dashboard' | 'roster' | 'reports'
        const selectedStudentId = ref('');
        const reportSubjectFilter = ref('all');
        const reportTimeFilter = ref('all');
        const reportStatusFilter = ref('all');

        const showQuickCommentModal = ref(false);
        const quickCommentTarget = ref(null);
        const quickCommentText = ref('');

        const openQuickComment = (sub) => {
            quickCommentTarget.value = sub;
            quickCommentText.value = sub.teacherComment || '';
            showQuickCommentModal.value = true;
        };

        const saveQuickComment = async () => {
            if (!quickCommentTarget.value) return;
            const target = quickCommentTarget.value;
            const comment = quickCommentText.value.trim();
            
            // Optimistic update so UI responds instantly
            target.teacherComment = comment;
            const found = history.value.find(h => h.id === target.id);
            if (found) found.teacherComment = comment;
            showQuickCommentModal.value = false;

            try {
                if (target.fbId && !target.fbId.startsWith('local_')) {
                    await updateDoc(doc(db, "history", target.fbId), { teacherComment: comment });
                }
                showToast('Đã lưu nhận xét của giáo viên thành công!', 'success');
            } catch (err) {
                console.warn("Lỗi đồng bộ nhận xét Firestore (đã lưu bộ nhớ tạm):", err);
                showToast('Đã ghi nhận xét thành công!', 'info');
            }
        };

        // Danh sách học sinh tổng hợp thực tế từ lịch sử bài làm
        const teacherStudentsList = computed(() => {
            const map = new Map();
            const totalTasks = tasks.value.length;
            const now = new Date();

            history.value.forEach(h => {
                const uid = h.userId || 'guest';
                if (!map.has(uid)) {
                    map.set(uid, {
                        userId: uid,
                        userName: h.userName || (uid === 'guest' ? 'Học sinh vãng lai' : 'Học sinh'),
                        submissions: [],
                        completedTaskIds: new Set(),
                        totalScore: 0,
                        passedCount: 0,
                        flaggedCount: 0,
                        pendingCommentsCount: 0,
                        lastActiveDate: h.date || ''
                    });
                }
                const st = map.get(uid);
                st.submissions.push(h);
                if (h.taskId) st.completedTaskIds.add(h.taskId);
                st.totalScore += (Number(h.score) || 0);
                if (h.isPassed) st.passedCount++;
                if (!h.teacherComment || !h.teacherComment.trim()) st.pendingCommentsCount++;

                let flags = 0;
                ['p1', 'p2', 'p3'].forEach(p => {
                    flags += Object.keys(h.flagged?.[p] || {}).length;
                });
                st.flaggedCount += flags;
            });

            return Array.from(map.values()).map(st => {
                const completedCount = st.completedTaskIds.size;
                const completionRate = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
                const avgScore = st.submissions.length > 0 ? parseFloat((st.totalScore / st.submissions.length).toFixed(2)) : 0;
                const highestScore = st.submissions.length > 0 ? Math.max(...st.submissions.map(x => Number(x.score) || 0)) : 0;

                let overdueCount = 0;
                tasks.value.forEach(t => {
                    if (t.deadline && new Date(t.deadline) < now && !st.completedTaskIds.has(t.id)) {
                        overdueCount++;
                    }
                });

                let status = 'normal';
                if (overdueCount > 0) status = 'overdue';
                else if (st.flaggedCount > 3 || avgScore < 5.0) status = 'needs_help';
                else if (completionRate >= 70 && avgScore >= 7.0) status = 'good';

                return {
                    userId: st.userId,
                    userName: st.userName,
                    submissionsCount: st.submissions.length,
                    completedTasksCount: completedCount,
                    totalAssignedTasks: totalTasks,
                    completionRate,
                    avgScore,
                    highestScore,
                    passedCount: st.passedCount,
                    flaggedCount: st.flaggedCount,
                    pendingCommentsCount: st.pendingCommentsCount,
                    overdueCount,
                    status,
                    lastActiveDate: st.lastActiveDate,
                    submissions: st.submissions.sort((a,b) => b.id - a.id)
                };
            }).sort((a, b) => b.submissionsCount - a.submissionsCount);
        });

        // Danh sách học sinh phục vụ chế độ quan sát dành riêng cho teacher@example.com
        const availableStudentsForInspection = computed(() => {
            const list = [...teacherStudentsList.value];
            const defaultStudentId = DEFAULT_STUDENT_UID;
            if (!list.some(s => s.userId === defaultStudentId)) {
                list.unshift({
                    userId: defaultStudentId,
                    userName: 'Demo Student',
                    submissionsCount: (history.value || []).filter(h => h.userId === defaultStudentId).length || 20,
                    avgScore: 8.5
                });
            }
            return list;
        });

        // Hàm nạp dữ liệu học sinh (chuỗi, XP, thời gian) của học sinh được chọn quan sát
        const loadStudentDataForUid = async (uid) => {
            if (!uid) return;
            try {
                const sDoc = await getDoc(doc(db, "studentData", uid));
                if (sDoc.exists()) {
                    studentData.value = sDoc.data();
                    return;
                }
            } catch (e) {
                console.warn("Could not fetch remote studentData for", uid, e);
            }
            const defaultStudentId = DEFAULT_STUDENT_UID;
            if (uid === defaultStudentId) {
                try {
                    const seed = await getSeedData();
                    if (seed.SEED_STUDENT_DATA) {
                        studentData.value = { ...seed.SEED_STUDENT_DATA };
                        return;
                    }
                } catch (e) {}
            }
            {
                const stSubs = (history.value || []).filter(h => h.userId === uid);
                const subDates = Array.from(new Set(stSubs.map(h => h.date).filter(Boolean)));
                studentData.value = {
                    streak: Math.min(subDates.length, 7) || 1,
                    maxStreak: Math.min(subDates.length, 14) || 1,
                    lastActiveDate: subDates[subDates.length - 1] || getLocalDateString(new Date()),
                    recentStreakDates: subDates.slice(-7),
                    totalXP: stSubs.length * 150
                };
            }
        };

        const onInspectedStudentChange = async () => {
            if (!inspectedStudentId.value) return;
            try {
                localStorage.setItem('studyweb_inspected_student_id', inspectedStudentId.value);
            } catch(e){}
            await loadStudentDataForUid(inspectedStudentId.value);
            syncMistakeMetaFromHistory();
            showToast(`Đã chuyển sang góc học sinh của: ${activeStudentName.value}`, 'info');
        };

        const openStudentInspectionView = async (studentUid) => {
            inspectedStudentId.value = studentUid;
            try {
                localStorage.setItem('studyweb_inspected_student_id', studentUid);
            } catch(e){}
            role.value = 'student';
            await loadStudentDataForUid(studentUid);
            syncMistakeMetaFromHistory();
            showToast(`Đang quan sát góc học sinh của: ${activeStudentName.value}`, 'success');
        };

        // Đồng bộ khi đổi vai trò sang học sinh ở tài khoản teacher@example.com
        watch(role, async (newRole) => {
            if (newRole === 'student' && isInspectorAllowed.value) {
                await loadStudentDataForUid(inspectedStudentId.value);
                syncMistakeMetaFromHistory();
            }
        });

        // Tự động chọn học sinh đầu tiên cho báo cáo nếu chưa chọn
        watch(teacherStudentsList, (list) => {
            if (list.length > 0 && (!selectedStudentId.value || !list.some(s => s.userId === selectedStudentId.value))) {
                selectedStudentId.value = list[0].userId;
            }
        }, { immediate: true });

        // Dữ liệu điều hành & việc cần xử lý cho giáo viên
        const teacherTriageData = computed(() => {
            const allSubs = [...history.value].sort((a,b) => b.id - a.id);
            const pendingReview = allSubs.filter(s => {
                const hasFlags = ['p1', 'p2', 'p3'].some(p => Object.keys(s.flagged?.[p] || {}).length > 0);
                const missingComment = !s.teacherComment || !s.teacherComment.trim();
                return hasFlags || missingComment;
            });

            const now = new Date();
            const overdueTasks = tasks.value.filter(t => t.deadline && new Date(t.deadline) < now).map(t => {
                const doneUserIds = new Set(history.value.filter(h => h.taskId === t.id).map(h => h.userId));
                const missingStudents = teacherStudentsList.value.filter(st => !doneUserIds.has(st.userId));
                return {
                    task: t,
                    missingCount: missingStudents.length,
                    missingStudents
                };
            }).filter(item => item.missingCount > 0);

            const upcomingSession = calendarEvents.value.find(ev => new Date(ev.date) >= new Date(now.getFullYear(), now.getMonth(), now.getDate()));

            return {
                pendingReviewSubmissions: pendingReview.slice(0, 10),
                pendingReviewCount: pendingReview.length,
                overdueTasks,
                overdueTasksCount: overdueTasks.length,
                upcomingSession: upcomingSession || null,
                totalStudentsCount: teacherStudentsList.value.length,
                totalSubmissionsCount: history.value.length
            };
        });

        // Báo cáo chi tiết từng học sinh
        const selectedStudentReport = computed(() => {
            const student = teacherStudentsList.value.find(s => s.userId === selectedStudentId.value);
            if (!student) {
                return {
                    hasData: false,
                    student: null,
                    timeline: [],
                    topicMastery: [],
                    questionTypeMastery: { p1: { total: 0, correct: 0, pct: 0 }, p2: { total: 0, correct: 0, pct: 0 }, p3: { total: 0, correct: 0, pct: 0 } },
                    flaggedQuestions: [],
                    taskMatrix: []
                };
            }

            let subs = [...student.submissions];

            // Bộ lọc chuyên đề
            if (reportSubjectFilter.value !== 'all') {
                subs = subs.filter(s => {
                    const subj = s.taskSnapshot?.subject || '';
                    const tags = s.taskSnapshot?.tags || [];
                    return subj.includes(reportSubjectFilter.value) || tags.includes(reportSubjectFilter.value);
                });
            }

            // Bộ lọc thời gian
            const now = Date.now();
            if (reportTimeFilter.value === '7days') {
                subs = subs.filter(s => (now - s.id) <= 7 * 24 * 60 * 60 * 1000);
            } else if (reportTimeFilter.value === '30days') {
                subs = subs.filter(s => (now - s.id) <= 30 * 24 * 60 * 60 * 1000);
            }

            // Bộ lọc trạng thái
            if (reportStatusFilter.value === 'passed') {
                subs = subs.filter(s => s.isPassed);
            } else if (reportStatusFilter.value === 'failed') {
                subs = subs.filter(s => !s.isPassed);
            } else if (reportStatusFilter.value === 'flagged') {
                subs = subs.filter(s => ['p1','p2','p3'].some(p => Object.keys(s.flagged?.[p] || {}).length > 0));
            }

            // 1. Phân tích theo Chuyên đề (Topic Mastery)
            const topicMap = new Map();
            subs.forEach(s => {
                const topicName = s.taskSnapshot?.subject || s.taskTitle || 'Chuyên đề chung';
                if (!topicMap.has(topicName)) {
                    topicMap.set(topicName, { name: topicName, count: 0, totalScore: 0, maxScore: 0 });
                }
                const tm = topicMap.get(topicName);
                tm.count++;
                tm.totalScore += (Number(s.score) || 0);
                if (s.score > tm.maxScore) tm.maxScore = s.score;
            });

            const topicMastery = Array.from(topicMap.values()).map(tm => {
                const avg = parseFloat((tm.totalScore / tm.count).toFixed(2));
                let level = 'need_practice';
                if (avg >= 8.0) level = 'mastered';
                else if (avg >= 6.5) level = 'proficient';
                return {
                    name: tm.name,
                    count: tm.count,
                    avgScore: avg,
                    maxScore: tm.maxScore,
                    level
                };
            }).sort((a,b) => b.avgScore - a.avgScore);

            // 2. Phân tích theo Dạng câu hỏi (Question Type Mastery)
            let p1Total = 0, p1Correct = 0;
            let p2Total = 0, p2Correct = 0;
            let p3Total = 0, p3Correct = 0;

            subs.forEach(s => {
                const snap = s.taskSnapshot || {};
                const keys = snap.answerKeyStr ? JSON.parse(snap.answerKeyStr) : null;
                if (!keys) return;

                // Phần I
                for (let i = 1; i <= (snap.p1Count || 0); i++) {
                    p1Total++;
                    if (s.answers?.p1?.[i] === keys.p1?.[i]) p1Correct++;
                }

                // Phần II (mỗi câu 4 ý)
                for (let i = 1; i <= (snap.p2Count || 0); i++) {
                    const stAns = s.answers?.p2?.[i] || {};
                    const crAns = keys.p2?.[i] || {};
                    ['a', 'b', 'c', 'd'].forEach(it => {
                        p2Total++;
                        if (stAns[it] !== undefined && stAns[it] === crAns[it]) p2Correct++;
                    });
                }

                // Phần III
                for (let i = 1; i <= (snap.p3Count || 0); i++) {
                    p3Total++;
                    if (isP3Match(s.answers?.p3?.[i], keys.p3?.[i])) p3Correct++;
                }
            });

            const questionTypeMastery = {
                p1: { total: p1Total, correct: p1Correct, pct: p1Total > 0 ? Math.round((p1Correct / p1Total) * 100) : null },
                p2: { total: p2Total, correct: p2Correct, pct: p2Total > 0 ? Math.round((p2Correct / p2Total) * 100) : null },
                p3: { total: p3Total, correct: p3Correct, pct: p3Total > 0 ? Math.round((p3Correct / p3Total) * 100) : null }
            };

            // 3. Danh sách câu hỏi gắn cờ cần hỗ trợ của học sinh này
            const flaggedList = [];
            subs.forEach(s => {
                ['p1', 'p2', 'p3'].forEach(part => {
                    const fObj = s.flagged?.[part] || {};
                    Object.keys(fObj).forEach(q => {
                        if (fObj[q]) {
                            const pNames = { p1: 'Phần I', p2: 'Phần II', p3: 'Phần III' };
                            flaggedList.push({
                                sub: s,
                                taskId: s.taskId,
                                taskTitle: s.taskTitle,
                                date: s.date,
                                part,
                                qNum: Number(String(q).split('_')[0]),
                                label: `${pNames[part]} - Câu ${q}`
                            });
                        }
                    });
                });
            });

            // 4. Ma trận bài tập (Task Matrix)
            const nowDate = new Date();
            const taskMatrix = tasks.value.map(t => {
                const userSub = student.submissions.find(s => s.taskId === t.id);
                const isOverdue = t.deadline && new Date(t.deadline) < nowDate && !userSub;
                return {
                    task: t,
                    isDone: !!userSub,
                    score: userSub ? userSub.score : null,
                    isPassed: userSub ? userSub.isPassed : null,
                    date: userSub ? userSub.date : null,
                    submission: userSub || null,
                    isOverdue
                };
            });

            return {
                hasData: true,
                student,
                submissions: subs,
                timeline: [...subs].sort((a,b) => a.id - b.id),
                topicMastery,
                questionTypeMastery,
                flaggedQuestions: flaggedList.slice(0, 10),
                taskMatrix
            };
        });

        const selectStudentForReport = (uid) => {
            selectedStudentId.value = uid;
            teacherWorkspaceTab.value = 'reports';
        };

        const exportStudentReport = (student) => {
            if (!student) return;
            window.print();
        };

        const averageScore = computed(() => { const h = history.value.filter(x => x.activeType==='exam'); return h.length ? (h.reduce((a,b)=>a+b.score,0)/h.length) : 0; });
        const recentHistory = computed(() => history.value.filter(x => x.activeType==='exam').slice(-5));
        const formatTime = (s) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

        onMounted(() => {
            if(isDarkMode.value) document.documentElement.classList.add('dark');
            syncMistakeMetaFromHistory();
            loadRecInteractions();
            loadFlashcardsFromStorage();

            // Khởi động giao diện ngay lập tức, KHÔNG khóa màn hình chờ Firebase Auth / Firestore
            authLoading.value = false;
            window.__isAppReady = true;
            window.dispatchEvent(new CustomEvent('study-web:app-ready', {
                detail: { user: currentUser.value, isTeacher: isTeacherEmail.value }
            }));

            let authResolved = false;
            const authFallbackTimer = setTimeout(async () => {
                if (!authResolved) {
                    try { await loadData(); } catch (e) {}
                    window.dispatchEvent(new CustomEvent('study-web:data-synced', {
                        detail: { user: currentUser.value, isTeacher: isTeacherEmail.value }
                    }));
                }
            }, 3500);
            onAuthStateChanged(auth, async (user) => {
                authResolved = true;
                clearTimeout(authFallbackTimer);
                if(user) { 
                    currentUser.value = user; 
                    role.value = isTeacherEmail.value ? 'teacher' : 'student'; 
                    await loadData(); 
                    loadRecInteractions();
                    loadFlashcardsFromStorage();
                    requestNotificationPermission();
                }
                else { 
                    currentUser.value = null; 
                    role.value = 'student'; 
                    await loadData(); 
                    loadRecInteractions();
                    loadFlashcardsFromStorage();
                }
                window.dispatchEvent(new CustomEvent('study-web:data-synced', { 
                    detail: { user, isTeacher: isTeacherEmail.value } 
                }));
            });
            window.addEventListener('keydown', handleKeydown);
            window.addEventListener('beforeunload', (e) => {
                if (isExamStarted.value && !isReviewMode.value) {
                    saveExamDraft();
                    e.preventDefault();
                    e.returnValue = 'Bạn đang trong ca thi trực tuyến. Tiến độ đã được lưu tạm, nhưng bài thi chưa được nộp. Bạn có chắc muốn rời đi?';
                    return e.returnValue;
                }
            });
            document.addEventListener('visibilitychange', () => { if(document.hidden) triggerCheat(); });
            window.addEventListener('blur', triggerCheat);
            document.addEventListener('fullscreenchange', () => { if(!document.fullscreenElement) triggerCheat(); });
            window.addEventListener('focus', () => {
                if (!currentUser.value || !isStudentMode.value) return;
                const now = Date.now();
                const delta = Math.min(60, Math.max(1, Math.round((now - _presenceLastTick) / 1000)));
                _presenceLastTick = now;
                webPresenceSeconds.value += delta;
                if (webPresenceSeconds.value >= REQUIRED_PRESENCE_SECONDS && !isTodayStreakEarned.value) {
                    const isExamInProgress = (currentView.value === 'exam') || (typeof isExamStarted !== 'undefined' && isExamStarted.value);
                    if (isExamInProgress) {
                        if (!pendingExamStreakAward.value) {
                            awardDailyStreak('presence_10m', { title: 'Học tập 10 phút trên hệ thống' }, true /* silent */);
                        }
                    } else {
                        awardDailyStreak('presence_10m', { title: 'Học tập 10 phút trên hệ thống' }, false);
                    }
                }
            });
        });
        
        const formatDeadline = (datetimeStr) => {
            if (!datetimeStr) return '';
            const d = new Date(datetimeStr);
            if (isNaN(d.getTime())) return datetimeStr;
            const dd = String(d.getDate()).padStart(2, '0');
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const yy = String(d.getFullYear()).slice(-2);
            const HH = String(d.getHours()).padStart(2, '0');
            const mins = String(d.getMinutes()).padStart(2, '0');
            return `${dd}-${mm}-${yy} ${HH}:${mins}`; 
        };

        const groupedTasks = computed(() => {
            const groups = {};
            const q = taskSearchQuery.value.trim().toLowerCase();
            const sortedTasks = [...tasks.value].sort((a, b) => (b.createdAt || b.id) - (a.createdAt || a.id));

            sortedTasks.forEach(task => {
                if (q && !(task.title || '').toLowerCase().includes(q) && !(task.subject || '').toLowerCase().includes(q)) return;
                if (taskFilterStatus.value !== 'all') {
                    const st = getTaskStatus(task.id).status;
                    if (st !== taskFilterStatus.value) return;
                }
                const rawSubj = (task.subject && task.subject.trim() !== '') ? task.subject.trim() : 'Chuyên đề chung';
                const subject = normalizeTaskSubject(rawSubj);
                if (!groups[subject]) groups[subject] = [];
                groups[subject].push(task);
            });

            const sortedKeys = Object.keys(groups).sort((a, b) => {
                if (a === 'Chuyên đề chung') return 1;
                if (b === 'Chuyên đề chung') return -1;
                return smartSort(a, b);
            });

            const sortedGroups = {};
            sortedKeys.forEach(key => { sortedGroups[key] = groups[key]; });
            return sortedGroups;
        });

        const selectedChapter = ref('all');
        const taskViewMode = ref(localStorage.getItem('study_task_view_mode') || 'grid');
        const collapsedChapters = reactive({});
        const activeRightTab = ref('history');

        const toggleChapterCollapse = (name) => {
            collapsedChapters[name] = !collapsedChapters[name];
        };

        const toggleAllChapters = (collapseVal) => {
            Object.keys(groupedTasks.value).forEach(k => {
                collapsedChapters[k] = collapseVal;
            });
        };

        const setTaskViewMode = (mode) => {
            taskViewMode.value = mode;
            localStorage.setItem('study_task_view_mode', mode);
        };

        const chapterSummaryList = computed(() => {
            const map = {};
            tasks.value.forEach(t => {
                const rawSubj = (t.subject && t.subject.trim() !== '') ? t.subject.trim() : 'Chuyên đề chung';
                const subj = normalizeTaskSubject(rawSubj);
                if (!map[subj]) map[subj] = { name: subj, total: 0, passed: 0 };
                map[subj].total++;
                if (getTaskStatus(t.id).status === 'passed') {
                    map[subj].passed++;
                }
            });
            const sortedKeys = Object.keys(map).sort((a, b) => {
                if (a === 'Chuyên đề chung') return 1;
                if (b === 'Chuyên đề chung') return -1;
                return smartSort(a, b);
            });
            return sortedKeys.map(k => ({
                name: k,
                total: map[k].total,
                passed: map[k].passed,
                pct: map[k].total > 0 ? Math.round((map[k].passed / map[k].total) * 100) : 0
            }));
        });

        const displayedGroupedTasks = computed(() => {
            const all = groupedTasks.value;
            if (selectedChapter.value === 'all') return all;
            if (all[selectedChapter.value]) {
                return { [selectedChapter.value]: all[selectedChapter.value] };
            }
            return {};
        });

        const upcomingTasks = computed(() => {
            const now = new Date();
            const subs = role.value === 'student' ? studentHistoryList.value : (history.value || []);
            let filteredTasks = tasks.value.filter(t => {
                if (!t.deadline) return false;
                const hasPassed = subs.some(h => h.taskId === t.id && h.isPassed === true);
                return !hasPassed;
            });
            const twentyFourHours = 24 * 60 * 60 * 1000;
            filteredTasks = filteredTasks.map(task => {
                const timeDiff = new Date(task.deadline) - now;
                return {
                    ...task,
                    timeDiff,
                    isOverdue: timeDiff < 0,
                    isUrgent: timeDiff >= 0 && timeDiff <= twentyFourHours
                };
            });
            filteredTasks.sort((a, b) => a.timeDiff - b.timeDiff);
            return filteredTasks; 
        });

        // ========================================================================
        // SỔ LỖI SAI CÁ NHÂN (PERSONAL MISTAKE NOTEBOOK & MASTERY HUB)
        // ========================================================================
        const MISTAKE_REASONS = [
            { value: 'calc_error', label: 'Tính toán nhầm', icon: 'fa-calculator', color: 'text-amber-500' },
            { value: 'theory_gap', label: 'Chưa vững lý thuyết', icon: 'fa-book-open', color: 'text-red-500' },
            { value: 'read_error', label: 'Đọc nhầm đề / Bẫy đề', icon: 'fa-eye-slash', color: 'text-purple-500' },
            { value: 'forgot_formula', label: 'Quên công thức', icon: 'fa-square-root-variable', color: 'text-blue-500' },
            { value: 'time_pressure', label: 'Không kịp thời gian', icon: 'fa-stopwatch', color: 'text-rose-500' },
            { value: 'guessed', label: 'Đoán mò / May rủi', icon: 'fa-dice', color: 'text-slate-500' },
            { value: 'other', label: 'Nguyên nhân khác', icon: 'fa-pen', color: 'text-teal-500' }
        ];

        const REVISION_STATUSES = [
            { value: 'todo', label: 'Chưa ôn', badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800', icon: 'fa-circle-dot' },
            { value: 'in_progress', label: 'Đang ôn', badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800', icon: 'fa-spinner' },
            { value: 'mastered', label: 'Đã hiểu', badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800', icon: 'fa-circle-check' },
            { value: 'review_again', label: 'Cần xem lại', badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800', icon: 'fa-rotate-left' }
        ];

        const mistakeSubjectFilter = ref('all');
        const mistakeTypeFilter = ref('all');
        const mistakeStatusFilter = ref('all');
        const mistakeSearchQuery = ref('');
        const mistakeSort = ref('newest');
        const userMistakeMetaMap = ref({});

        const getMistakeStorageKey = () => 'studyweb_mistake_meta_' + (currentUser.value?.uid || 'guest');

        const loadLocalMistakeMeta = () => {
            try {
                const stored = localStorage.getItem(getMistakeStorageKey());
                if (stored) {
                    const parsed = JSON.parse(stored);
                    userMistakeMetaMap.value = { ...userMistakeMetaMap.value, ...parsed };
                }
            } catch (e) {
                if (!userMistakeMetaMap.value) userMistakeMetaMap.value = {};
            }
        };

        const syncMistakeMetaFromHistory = () => {
            loadLocalMistakeMeta();
            const map = { ...userMistakeMetaMap.value };
            (history.value || []).forEach(sub => {
                if (sub.mistakeNotes && typeof sub.mistakeNotes === 'object') {
                    Object.entries(sub.mistakeNotes).forEach(([key, val]) => {
                        map[key] = {
                            ...(map[key] || {}),
                            ...val,
                            teacherGuidance: val.teacherGuidance || map[key]?.teacherGuidance || ''
                        };
                    });
                }
            });
            userMistakeMetaMap.value = map;
            try {
                localStorage.setItem(getMistakeStorageKey(), JSON.stringify(map));
            } catch (e) {}
        };

        watch(currentUser, () => {
            syncMistakeMetaFromHistory();
        });

        const saveMistakeMeta = async (errKey, patch, subFbId = null) => {
            const current = userMistakeMetaMap.value[errKey] || {};
            const updated = { ...current, ...patch, updatedAt: new Date().toLocaleDateString('vi-VN') };
            userMistakeMetaMap.value = { ...userMistakeMetaMap.value, [errKey]: updated };

            try {
                localStorage.setItem(getMistakeStorageKey(), JSON.stringify(userMistakeMetaMap.value));
            } catch (e) {}

            if (subFbId) {
                const hSub = history.value.find(h => h.fbId === subFbId);
                if (hSub) {
                    if (!hSub.mistakeNotes) hSub.mistakeNotes = {};
                    hSub.mistakeNotes[errKey] = updated;
                }
                if (!subFbId.startsWith('local_')) {
                    try {
                        await updateDoc(doc(db, "history", subFbId), {
                            [`mistakeNotes.${errKey}`]: updated
                        });
                    } catch (err) {
                        console.warn("Lưu ghi chú lỗi sai lên Firestore gặp sự cố, đã lưu bộ nhớ máy:", err);
                    }
                }
            }
        };

        const renderMarkdownMath = (text) => {
            if (!text) return '';
            let out = String(text)
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*([^\*]+)\*/g, '<em>$1</em>');
            if (window.katex) {
                out = out.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (m, math) => {
                    try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: true, throwOnError: false }); } catch(e) { return m; }
                });
                out = out.replace(/\$([\s\S]*?)\$/g, (m, math) => {
                    try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false, throwOnError: false }); } catch(e) { return m; }
                });
            }
            return out.replace(/\n/g, '<br>');
        };

        const extractMistakesFromSubmissions = (subs) => {
            if (!subs || subs.length === 0) return [];
            loadLocalMistakeMeta();
            const grouped = {};

            subs.forEach(sub => {
                if (!sub.taskSnapshot) return;
                const snap = sub.taskSnapshot;
                let keys = { p1: {}, p2: {}, p3: {} };
                try {
                    keys = JSON.parse(snap.answerKeyStr || '{}');
                } catch (e) {}

                const taskId = sub.taskId || snap.id || 'task_' + sub.id;
                const taskTitle = sub.taskTitle || snap.title || 'Đề không tên';
                const subject = snap.subject || (tasks.value.find(t => t.id === taskId)?.subject) || 'Chuyên đề chung';
                const originTask = tasks.value.find(t => t.id === taskId);
                const hasTaskOrigin = !!originTask;

                // --- PART 1 ---
                const p1Count = snap.p1Count || 0;
                for (let i = 1; i <= p1Count; i++) {
                    const ans = sub.answers?.p1?.[i];
                    const k = keys.p1?.[i];
                    const isFlagged = !!(sub.flagged?.p1?.[i]);
                    const isBlank = !ans;
                    const isWrong = !!ans && ans !== k;

                    if (isWrong || isBlank || isFlagged) {
                        const errKey = `${taskId}_p1_${i}`;
                        if (!grouped[errKey]) {
                            grouped[errKey] = {
                                id: errKey,
                                errKey,
                                part: 'p1',
                                partLabel: 'Phần I',
                                qNum: i,
                                questionLabel: `Phần I - Câu ${i}`,
                                taskId,
                                taskTitle,
                                subject,
                                hasTaskOrigin,
                                originTask,
                                explanation: snap.parsedExplanations?.p1?.[i] || originTask?.parsedExplanations?.p1?.[i] || '',
                                repeatCount: 0,
                                attempts: []
                            };
                        }
                        grouped[errKey].repeatCount++;
                        grouped[errKey].attempts.push({
                            date: sub.date,
                            ans: ans || 'Chưa chọn',
                            isWrong,
                            isBlank,
                            isFlagged
                        });
                        grouped[errKey].latestSub = sub;
                        grouped[errKey].studentAns = ans || 'Chưa chọn';
                        grouped[errKey].correctAns = k || '(Chưa có)';
                        grouped[errKey].isWrong = isWrong;
                        grouped[errKey].isBlank = isBlank;
                        grouped[errKey].isFlagged = isFlagged;
                        grouped[errKey].submittedAt = sub.date;
                        grouped[errKey].subFbId = sub.fbId;
                    }
                }

                // --- PART 2 ---
                const p2Count = snap.p2Count || 0;
                for (let i = 1; i <= p2Count; i++) {
                    const stAns = sub.answers?.p2?.[i] || {};
                    const crAns = keys.p2?.[i] || {};
                    const isFlagged = !!(sub.flagged?.p2?.[i]) || ['a','b','c','d'].some(it => !!sub.flagged?.p2?.[`${i}_${it}`]);
                    
                    let c = 0, b = 0, w = 0;
                    const subItems = {};
                    ['a','b','c','d'].forEach(it => {
                        const s = stAns[it];
                        const k = crAns[it];
                        const isItemBlank = (s === undefined);
                        const isItemWrong = (!isItemBlank && s !== k);
                        const isItemCorrect = (!isItemBlank && s === k);
                        if (isItemCorrect) c++;
                        if (isItemBlank) b++;
                        if (isItemWrong) w++;
                        subItems[it] = { student: s, correct: k, isBlank: isItemBlank, isWrong: isItemWrong, isCorrect: isItemCorrect };
                    });

                    const isWrong = w > 0;
                    const isBlank = (b === 4);
                    const isPartial = (b > 0 && b < 4);

                    if (isWrong || isBlank || isPartial || isFlagged) {
                        const errKey = `${taskId}_p2_${i}`;
                        if (!grouped[errKey]) {
                            grouped[errKey] = {
                                id: errKey,
                                errKey,
                                part: 'p2',
                                partLabel: 'Phần II',
                                qNum: i,
                                questionLabel: `Phần II - Câu ${i} (Đúng/Sai)`,
                                taskId,
                                taskTitle,
                                subject,
                                hasTaskOrigin,
                                originTask,
                                explanation: snap.parsedExplanations?.p2?.[i] || originTask?.parsedExplanations?.p2?.[i] || '',
                                repeatCount: 0,
                                attempts: []
                            };
                        }
                        grouped[errKey].repeatCount++;
                        grouped[errKey].attempts.push({
                            date: sub.date,
                            ans: stAns,
                            isWrong,
                            isBlank,
                            isFlagged
                        });
                        grouped[errKey].latestSub = sub;
                        grouped[errKey].studentAns = stAns;
                        grouped[errKey].correctAns = crAns;
                        grouped[errKey].subItems = subItems;
                        grouped[errKey].correctCount = c;
                        grouped[errKey].isWrong = isWrong;
                        grouped[errKey].isBlank = isBlank;
                        grouped[errKey].isPartial = isPartial;
                        grouped[errKey].isFlagged = isFlagged;
                        grouped[errKey].submittedAt = sub.date;
                        grouped[errKey].subFbId = sub.fbId;
                    }
                }

                // --- PART 3 ---
                const p3Count = snap.p3Count || 0;
                for (let i = 1; i <= p3Count; i++) {
                    const ans = sub.answers?.p3?.[i];
                    const k = keys.p3?.[i];
                    const isFlagged = !!(sub.flagged?.p3?.[i]);
                    const isBlank = (!ans || String(ans).trim() === '');
                    const isWrong = (!isBlank && !isP3Match(ans, k));

                    if (isWrong || isBlank || isFlagged) {
                        const errKey = `${taskId}_p3_${i}`;
                        if (!grouped[errKey]) {
                            grouped[errKey] = {
                                id: errKey,
                                errKey,
                                part: 'p3',
                                partLabel: 'Phần III',
                                qNum: i,
                                questionLabel: `Phần III - Câu ${i} (Trả lời ngắn)`,
                                taskId,
                                taskTitle,
                                subject,
                                hasTaskOrigin,
                                originTask,
                                explanation: snap.parsedExplanations?.p3?.[i] || originTask?.parsedExplanations?.p3?.[i] || '',
                                repeatCount: 0,
                                attempts: []
                            };
                        }
                        grouped[errKey].repeatCount++;
                        grouped[errKey].attempts.push({
                            date: sub.date,
                            ans: ans || 'Trống',
                            isWrong,
                            isBlank,
                            isFlagged
                        });
                        grouped[errKey].latestSub = sub;
                        grouped[errKey].studentAns = ans || 'Trống';
                        grouped[errKey].correctAns = k || '(Chưa có)';
                        grouped[errKey].isWrong = isWrong;
                        grouped[errKey].isBlank = isBlank;
                        grouped[errKey].isFlagged = isFlagged;
                        grouped[errKey].submittedAt = sub.date;
                        grouped[errKey].subFbId = sub.fbId;
                    }
                }
            });

            const list = Object.values(grouped).map(item => {
                const meta = userMistakeMetaMap.value[item.errKey] || {};
                return {
                    ...item,
                    sub: item.latestSub,
                    revisionStatus: meta.status || 'todo',
                    reason: meta.reason || '',
                    customNote: meta.customNote || '',
                    retried: !!meta.retried,
                    retryAnswer: meta.retryAnswer !== undefined ? meta.retryAnswer : (item.part === 'p2' ? {} : ''),
                    isRetryCorrect: !!meta.isRetryCorrect,
                    teacherGuidance: meta.teacherGuidance || '',
                    updatedAt: meta.updatedAt || '',
                    showExplanation: false,
                    showRetry: false,
                    activeRetryInput: item.part === 'p2' ? {} : '',
                    retryResult: null,
                    retryP2Matches: 0
                };
            });

            return list;
        };

        const userMistakesList = computed(() => {
            const subs = studentHistoryList.value;
            return extractMistakesFromSubmissions(subs);
        });

        const mistakeSubjectsList = computed(() => {
            const set = new Set();
            userMistakesList.value.forEach(m => {
                if (m.subject) set.add(m.subject);
            });
            return Array.from(set);
        });

        const filteredMistakesList = computed(() => {
            let list = [...userMistakesList.value];

            if (mistakeSubjectFilter.value !== 'all') {
                list = list.filter(m => m.subject === mistakeSubjectFilter.value);
            }

            if (mistakeTypeFilter.value === 'wrong') {
                list = list.filter(m => m.isWrong);
            } else if (mistakeTypeFilter.value === 'blank') {
                list = list.filter(m => m.isBlank);
            } else if (mistakeTypeFilter.value === 'flagged') {
                list = list.filter(m => m.isFlagged);
            }

            if (mistakeStatusFilter.value !== 'all') {
                list = list.filter(m => m.revisionStatus === mistakeStatusFilter.value);
            }

            if (mistakeSearchQuery.value.trim()) {
                const q = mistakeSearchQuery.value.toLowerCase().trim();
                list = list.filter(m => {
                    return (m.taskTitle || '').toLowerCase().includes(q) ||
                           (m.subject || '').toLowerCase().includes(q) ||
                           (m.questionLabel || '').toLowerCase().includes(q) ||
                           (m.customNote || '').toLowerCase().includes(q) ||
                           (m.teacherGuidance || '').toLowerCase().includes(q);
                });
            }

            if (mistakeSort.value === 'newest') {
                list.sort((a, b) => (b.sub?.id || 0) - (a.sub?.id || 0));
            } else if (mistakeSort.value === 'oldest') {
                list.sort((a, b) => (a.sub?.id || 0) - (b.sub?.id || 0));
            } else if (mistakeSort.value === 'repeat_desc') {
                list.sort((a, b) => b.repeatCount - a.repeatCount);
            } else if (mistakeSort.value === 'todo_first') {
                const rank = { todo: 1, review_again: 2, in_progress: 3, mastered: 4 };
                list.sort((a, b) => (rank[a.revisionStatus] || 9) - (rank[b.revisionStatus] || 9));
            }

            return list;
        });

        const mistakeAnalyticsSummary = computed(() => {
            const list = userMistakesList.value;
            const total = list.length;
            const mastered = list.filter(m => m.revisionStatus === 'mastered').length;
            const todo = list.filter(m => m.revisionStatus === 'todo').length;
            const inProgress = list.filter(m => m.revisionStatus === 'in_progress').length;
            const reviewAgain = list.filter(m => m.revisionStatus === 'review_again').length;

            const wrong = list.filter(m => m.isWrong).length;
            const blank = list.filter(m => m.isBlank).length;
            const flagged = list.filter(m => m.isFlagged).length;
            const repeatErrors = list.filter(m => m.repeatCount > 1).length;

            const masteryPct = total > 0 ? Math.round((mastered / total) * 100) : 0;

            const reasonCounts = {};
            MISTAKE_REASONS.forEach(r => { reasonCounts[r.value] = 0; });
            let totalTaggedReasons = 0;
            list.forEach(m => {
                if (m.reason) {
                    reasonCounts[m.reason] = (reasonCounts[m.reason] || 0) + 1;
                    totalTaggedReasons++;
                }
            });

            const topReasons = MISTAKE_REASONS.map(r => ({
                ...r,
                count: reasonCounts[r.value] || 0,
                pct: totalTaggedReasons > 0 ? Math.round(((reasonCounts[r.value] || 0) / totalTaggedReasons) * 100) : 0
            })).sort((a, b) => b.count - a.count);

            const subjectMap = {};
            list.forEach(m => {
                const s = m.subject || 'Chuyên đề chung';
                if (!subjectMap[s]) subjectMap[s] = { total: 0, mastered: 0 };
                subjectMap[s].total++;
                if (m.revisionStatus === 'mastered') subjectMap[s].mastered++;
            });

            const subjectBreakdown = Object.entries(subjectMap).map(([subject, stat]) => ({
                subject,
                total: stat.total,
                mastered: stat.mastered,
                pct: Math.round((stat.mastered / stat.total) * 100)
            })).sort((a, b) => b.total - a.total);

            const weakestSubject = subjectBreakdown.length > 0 ? subjectBreakdown[0] : null;

            const partMap = {
                p1: { count: list.filter(m => m.part === 'p1').length, label: 'Phần I (Trắc nghiệm 4 lựa chọn)' },
                p2: { count: list.filter(m => m.part === 'p2').length, label: 'Phần II (Đúng / Sai 4 ý)' },
                p3: { count: list.filter(m => m.part === 'p3').length, label: 'Phần III (Trả lời ngắn)' }
            };

            return {
                totalMistakes: total,
                masteredCount: mastered,
                todoCount: todo,
                inProgressCount: inProgress,
                reviewAgainCount: reviewAgain,
                masteryPercent: masteryPct,
                wrongCount: wrong,
                blankCount: blank,
                flaggedCount: flagged,
                repeatErrorsCount: repeatErrors,
                topReasons,
                subjectBreakdown,
                weakestSubject,
                partMap
            };
        });

        const updateMistakeStatus = async (item, status) => {
            item.revisionStatus = status;
            await saveMistakeMeta(item.errKey, { status }, item.subFbId);
            const statusLabel = REVISION_STATUSES.find(s => s.value === status)?.label || status;
            showToast(`Đã chuyển trạng thái sang "${statusLabel}"`, 'success');
        };

        const updateMistakeReason = async (item, reason) => {
            item.reason = reason;
            await saveMistakeMeta(item.errKey, { reason }, item.subFbId);
            showToast('Đã lưu nguyên nhân sai!', 'info');
        };

        const saveMistakeCustomNote = async (item) => {
            await saveMistakeMeta(item.errKey, { customNote: item.customNote }, item.subFbId);
            showToast('Đã lưu bài học rút ra!', 'success');
        };

        const checkRetryAnswer = async (item) => {
            let isCorrect = false;
            if (item.part === 'p1') {
                const picked = item.activeRetryInput;
                if (!picked) {
                    showToast('Vui lòng chọn 1 đáp án A, B, C hoặc D!', 'warning');
                    return;
                }
                isCorrect = (String(picked).trim().toUpperCase() === String(item.correctAns).trim().toUpperCase());
            } else if (item.part === 'p2') {
                const input = item.activeRetryInput || {};
                const key = item.correctAns || {};
                let matches = 0;
                ['a', 'b', 'c', 'd'].forEach(it => {
                    if (input[it] !== undefined && input[it] === key[it]) matches++;
                });
                isCorrect = (matches === 4);
                item.retryP2Matches = matches;
            } else if (item.part === 'p3') {
                const input = item.activeRetryInput;
                if (!input || String(input).trim() === '') {
                    showToast('Vui lòng nhập đáp án số!', 'warning');
                    return;
                }
                isCorrect = isP3Match(input, item.correctAns);
            }

            item.retried = true;
            item.isRetryCorrect = isCorrect;
            item.retryResult = isCorrect ? 'correct' : 'wrong';

            if (isCorrect) {
                item.revisionStatus = 'mastered';
                await saveMistakeMeta(item.errKey, {
                    retried: true,
                    retryAnswer: item.activeRetryInput,
                    isRetryCorrect: true,
                    status: 'mastered'
                }, item.subFbId);

                if (window.confetti) confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
                if (window.SoundFX) window.SoundFX.playFanfare();
                showToast('Chính xác 100%! Bạn đã làm đúng câu này và nâng trạng thái lên "Đã hiểu".', 'success');
            } else {
                await saveMistakeMeta(item.errKey, {
                    retried: true,
                    retryAnswer: item.activeRetryInput,
                    isRetryCorrect: false
                }, item.subFbId);
                if (window.SoundFX) window.SoundFX.playDing();
                showToast('Chưa chính xác! Hãy đối chiếu kỹ với lời giải chi tiết và thử lại nhé.', 'error');
            }
        };

        const openMistakeInExam = (item, options = {}) => {
            let sub = item.sub || item.latestSub;
            if (!sub && item.taskId) {
                sub = history.value.find(h => h.taskId === item.taskId || h.taskSnapshot?.id === item.taskId);
            }
            if (sub) {
                reviewReturnView.value = 'mistakes';
                viewPastExam(sub, item.part, item.qNum, options);
            } else {
                const t = tasks.value.find(x => x.id === item.taskId);
                if (t) {
                    reviewReturnView.value = 'mistakes';
                    startExam(t);
                    setTimeout(() => {
                        scrollToAndHighlightQuestion(item.part, item.qNum, options.openExplanation);
                    }, 600);
                } else {
                    showToast('Không tìm thấy dữ liệu đề thi gốc của câu hỏi này', 'error');
                }
            }
        };

        const retryMistakeInExam = (item) => {
            openMistakeInExam(item, { openExplanation: true, highlight: true });
            if (window.showToast) window.showToast(`Đã chuyển thẳng đến ${item.questionLabel} trong đề thi!`, 'info');
        };

        const allExplanationsExpanded = ref(false);
        const toggleAllMistakeExplanations = () => {
            allExplanationsExpanded.value = !allExplanationsExpanded.value;
            filteredMistakesList.value.forEach(m => {
                m.showExplanation = allExplanationsExpanded.value;
            });
        };

        const formatMistakeMethod = (item) => {
            const exp = item.explanation || '';
            if (exp.includes('Phương pháp') || exp.includes('phương pháp')) {
                const parts = exp.split(/(?:Lời giải chi tiết|Hướng dẫn giải|Giải:)/i);
                if (parts.length > 1) {
                    return renderMarkdownMath(parts[0].replace(/Phương pháp giải:?/i, '').trim());
                }
            }
            const subj = (item.subject || item.taskTitle || '').toLowerCase();
            if (subj.includes('tiệm cận')) {
                return `• <strong>Tiệm cận đứng ($x = x_0$):</strong> Nghiệm của mẫu không triệt tiêu tử số: $\\lim_{x \\to x_0^\\pm} y = \\pm\\infty$.<br>• <strong>Tiệm cận ngang ($y = y_0$):</strong> Giới hạn tại vô cực: $\\lim_{x \\to \\pm\\infty} y = y_0$.<br>• <strong>Hàm phân thức bậc nhất</strong> $y = \\frac{ax+b}{cx+d}$ luôn có TCĐ: $x = -\\frac{d}{c}$, TCN: $y = \\frac{a}{c}$.`;
            }
            if (subj.includes('cực trị')) {
                return `• Tính đạo hàm $y' = f'(x)$ và giải phương trình $y' = 0$.<br>• Lập bảng xét dấu đạo hàm. Điểm làm $y'$ đổi dấu khi đi qua là cực trị (từ $+$ sang $-$ là cực đại, từ $-$ sang $+$ là cực tiểu).`;
            }
            if (subj.includes('mũ') || subj.includes('logarit')) {
                return `• Điều kiện xác định: Biểu thức dưới logarit dương $u(x) > 0$, cơ số $0 < a \\neq 1$.<br>• Đưa về cùng cơ số: $\\log_a u = \\log_a v \\Leftrightarrow u = v > 0$. Chú ý đổi chiều bất phương trình khi cơ số $0 < a < 1$.`;
            }
            if (subj.includes('tích phân') || subj.includes('nguyên hàm')) {
                return `• Nhận diện bảng nguyên hàm cơ bản.<br>• Đổi biến số $t = u(x)$ khi biểu thức có dạng $f(u(x)) u'(x) dx$.<br>• Tích phân từng phần $\\int u dv = uv - \\int v du$ theo quy tắc đặt $u$: "Nhất log, nhì đa, tam lượng, tứ mũ".`;
            }
            return `• Đọc kỹ giả thiết bài toán, áp dụng đúng định lý SGK GDPT 2018.<br>• Kiểm tra điều kiện nghiệm và thử lại phương án để tránh nhầm lẫn.`;
        };

        const teacherSelectedStudentMistakes = computed(() => {
            if (!selectedStudentId.value) return [];
            const subs = history.value.filter(h => (h.userId === selectedStudentId.value) || (h.userName === selectedStudentId.value));
            return extractMistakesFromSubmissions(subs);
        });

        const saveTeacherMistakeGuidance = async (item, guidanceText) => {
            item.teacherGuidance = guidanceText;
            const targetStudentUid = item.sub?.userId || selectedStudentId.value;
            if (targetStudentUid) {
                try {
                    const studentKey = 'studyweb_mistake_meta_' + targetStudentUid;
                    const studentMap = JSON.parse(localStorage.getItem(studentKey) || '{}');
                    studentMap[item.errKey] = {
                        ...(studentMap[item.errKey] || {}),
                        teacherGuidance: guidanceText,
                        updatedAt: new Date().toISOString()
                    };
                    localStorage.setItem(studentKey, JSON.stringify(studentMap));
                } catch(e){}
            }
            if (item.sub) {
                if (!item.sub.mistakeNotes) item.sub.mistakeNotes = {};
                item.sub.mistakeNotes[item.errKey] = {
                    ...(item.sub.mistakeNotes[item.errKey] || {}),
                    teacherGuidance: guidanceText,
                    updatedAt: new Date().toISOString()
                };
            }
            await saveMistakeMeta(item.errKey, { teacherGuidance: guidanceText }, item.subFbId);
            showToast('Đã lưu dặn dò / lời khuyên của giáo viên!', 'success');
        };

        const formatMistakeReason = (val) => {
            const r = MISTAKE_REASONS.find(item => item.value === val);
            return r ? r.label : (val || 'Chưa gắn nhãn');
        };

        // ==========================================
        // MODULE: GỢI Ý NỘI DUNG HỌC TẬP TIẾP THEO (NEXT BEST ACTION ENGINE)
        // Hệ thống suy luận dựa trên quy tắc tất định & minh bạch dữ liệu
        // ==========================================

        const REC_FEEDBACK_OPTIONS = [
            { id: 'mastered', label: 'Em đã nắm vững phần này rồi / Không cần luyện thêm' },
            { id: 'too_hard', label: 'Nội dung quá khó / Chưa được học tới' },
            { id: 'too_easy', label: 'Nội dung quá dễ / Cần đề thử thách hơn' },
            { id: 'prioritize_other', label: 'Đang ưu tiên ôn chuyên đề hoặc môn thi khác' },
            { id: 'other', label: 'Lý do khác (ghi chú tự do)' }
        ];

        const recInteractions = ref({
            dismissed: {},
            completed: {},
            feedback: {}
        });

        const loadRecInteractions = () => {
            try {
                const uid = currentUser.value?.uid || 'guest';
                const raw = localStorage.getItem(`studyweb_rec_interactions_${uid}`);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    recInteractions.value = {
                        dismissed: parsed.dismissed || {},
                        completed: parsed.completed || {},
                        feedback: parsed.feedback || {}
                    };
                }
            } catch(e) {}
        };

        const saveRecInteractions = () => {
            try {
                const uid = currentUser.value?.uid || 'guest';
                localStorage.setItem(`studyweb_rec_interactions_${uid}`, JSON.stringify(recInteractions.value));
            } catch(e) {}
        };

        const isRecActive = (recId) => {
            if (!recId) return true;
            const now = Date.now();
            const d = recInteractions.value.dismissed ? recInteractions.value.dismissed[recId] : null;
            if (d && d > now) return false;
            if (recInteractions.value.completed && recInteractions.value.completed[recId]) return false;
            if (recInteractions.value.feedback && recInteractions.value.feedback[recId]) return false;
            return true;
        };

        const nextLearningRecommendations = computed(() => {
            const subs = studentHistoryList.value.filter(h => h.activeType === 'exam');
            const totalSubmissions = subs.length;

            let totalObservedQuestions = 0;
            let totalCorrectQuestions = 0;
            const subjectStats = {};

            subs.forEach(s => {
                const matchedTask = tasks.value.find(t => t.id === s.taskId || t.title === s.taskTitle);
                const subj = matchedTask?.subject || s.subject || 'Toán THPT';
                if (!subjectStats[subj]) {
                    subjectStats[subj] = { totalQ: 0, correctQ: 0, submissionsCount: 0, subject: subj };
                }
                subjectStats[subj].submissionsCount++;

                const p1Count = s.answers?.p1 ? Object.keys(s.answers.p1).length : (s.p1Count || 0);
                const p2Count = s.answers?.p2 ? Object.keys(s.answers.p2).length : (s.p2Count || 0);
                const p3Count = s.answers?.p3 ? Object.keys(s.answers.p3).length : (s.p3Count || 0);
                const subTotalQ = p1Count + p2Count + p3Count;

                const qCount = subTotalQ > 0 ? subTotalQ : 10;
                totalObservedQuestions += qCount;
                subjectStats[subj].totalQ += qCount;

                const score = parseFloat(s.score) || 0;
                const correctEstimate = Math.round((score / 10) * qCount);
                totalCorrectQuestions += correctEstimate;
                subjectStats[subj].correctQ += correctEstimate;
            });

            const overallAccuracy = totalObservedQuestions > 0 
                ? Math.round((totalCorrectQuestions / totalObservedQuestions) * 100) 
                : 0;

            // Kiểm định độ tin cậy dữ liệu:
            // Phân biệt chính xác giữa dữ liệu thiếu (< 2 đề hoặc < 8 câu) với năng lực yếu!
            const isDataInsufficient = (totalSubmissions < 2 && totalObservedQuestions < 8);

            const candidates = [];

            // LEVEL 1: CHỈ ĐỊNH CỦA GIÁO VIÊN (Priority 100)
            if (mentorConfig.value?.pinnedTaskId) {
                const pinnedTask = tasks.value.find(t => String(t.id) === String(mentorConfig.value.pinnedTaskId));
                if (pinnedTask) {
                    const status = getTaskStatus(pinnedTask);
                    if (!status.isCompleted) {
                        candidates.push({
                            id: `teacher_pinned_${pinnedTask.id}`,
                            rawId: pinnedTask.id,
                            type: 'teacher_pinned',
                            priority: 100,
                            badgeLabel: 'Chỉ Định Trọng Tâm',
                            badgeIcon: 'fas fa-chalkboard-teacher',
                            badgeColor: 'purple',
                            badgeClass: 'bg-purple-500/25 border-purple-400/40 text-purple-200',
                            cardGradient: 'from-purple-900/60 via-indigo-900/50 to-blue-900/60',
                            title: pinnedTask.title,
                            reason: mentorConfig.value.pinnedTaskNote 
                                ? `Thầy/Cô giao trọng tâm tuần này: "${mentorConfig.value.pinnedTaskNote}"`
                                : `Bài tập trọng tâm do Thầy/Cô chỉ định ưu tiên hoàn thành trước.`,
                            actionLabel: 'Làm bài chỉ định ngay',
                            actionIcon: 'fas fa-play',
                            actionType: 'start_exam',
                            targetTask: pinnedTask,
                            evidenceConfidence: 'high',
                            evidenceMetrics: {
                                ruleSource: 'Giáo viên chỉ định trực tiếp',
                                confidenceLevel: 'high',
                                confidenceLabel: 'Ưu tiên tối cao từ giáo viên',
                                deadline: pinnedTask.deadline ? formatDeadline(pinnedTask.deadline) : 'Không giới hạn',
                                teacherNote: mentorConfig.value.pinnedTaskNote || 'Nhiệm vụ trọng tâm tuần'
                            }
                        });
                    }
                }
            }

            // LEVEL 2: BÀI TẬP SẮP ĐẾN HẠN (< 48h) (Priority 90)
            const now = new Date();
            const uncompletedWithDeadline = upcomingTasks.value.filter(t => t.deadline);
            const urgentTasks = uncompletedWithDeadline.map(t => {
                const d = new Date(t.deadline);
                const diffHours = (d - now) / (1000 * 60 * 60);
                return { task: t, diffHours };
            }).filter(item => item.diffHours > 0 && item.diffHours <= 48)
              .sort((a, b) => a.diffHours - b.diffHours);

            if (urgentTasks.length > 0) {
                const urgent = urgentTasks[0];
                const hoursLeft = Math.max(1, Math.round(urgent.diffHours));
                candidates.push({
                    id: `urgent_${urgent.task.id}`,
                    rawId: urgent.task.id,
                    type: 'urgent_deadline',
                    priority: 90,
                    badgeLabel: `Hạn Chót Còn ${hoursLeft}h`,
                    badgeIcon: 'fas fa-fire-flame-curved',
                    badgeColor: 'rose',
                    badgeClass: 'bg-rose-500/25 border-rose-400/40 text-rose-200',
                    cardGradient: 'from-rose-900/60 via-pink-900/50 to-amber-900/60',
                    title: urgent.task.title,
                    reason: `Hạn nộp chỉ còn ${hoursLeft} giờ (${formatDeadline(urgent.task.deadline)}). Làm ngay để tránh nộp muộn và bảo toàn điểm thưởng 100 XP!`,
                    actionLabel: 'Làm bài trước hạn (+100 XP)',
                    actionIcon: 'fas fa-clock',
                    actionType: 'start_exam',
                    targetTask: urgent.task,
                    evidenceConfidence: 'high',
                    evidenceMetrics: {
                        ruleSource: 'Thời hạn bài tập sắp đến',
                        confidenceLevel: 'high',
                        confidenceLabel: 'Dữ liệu thời gian thực',
                        hoursLeft: hoursLeft,
                        deadline: formatDeadline(urgent.task.deadline),
                        bonusXP: 100
                    }
                });
            }

            // LEVEL 3: ÔN LỖI SAI TRONG SỔ LỖI SAI CÁ NHÂN (Priority 80)
            const unresolvedMistakes = userMistakesList.value.filter(m => m.revisionStatus === 'todo' || m.revisionStatus === 'review_again');
            if (unresolvedMistakes.length >= 3) {
                const subjMistakes = {};
                unresolvedMistakes.forEach(m => {
                    const s = m.subject || 'Chuyên đề chung';
                    if (!subjMistakes[s]) subjMistakes[s] = [];
                    subjMistakes[s].push(m);
                });
                const sortedSubj = Object.entries(subjMistakes).sort((a, b) => b[1].length - a[1].length);
                const topSubject = sortedSubj[0][0];
                const topList = sortedSubj[0][1];
                const repeatInTop = topList.filter(m => m.repeatCount > 1).length;

                candidates.push({
                    id: `mistakes_${topSubject.replace(/[^a-zA-Z0-9]/g, '_')}`,
                    rawId: topSubject,
                    type: 'review_mistakes',
                    priority: 80,
                    badgeLabel: `Sổ Lỗi Sai: ${topList.length} câu`,
                    badgeIcon: 'fas fa-book-medical',
                    badgeColor: 'amber',
                    badgeClass: 'bg-amber-500/25 border-amber-400/40 text-amber-200',
                    cardGradient: 'from-amber-900/60 via-orange-900/50 to-rose-900/60',
                    title: `Khắc phục ${topList.length} lỗi sai trọng tâm: ${topSubject}`,
                    reason: `Bạn có ${topList.length} câu làm sai hoặc gắn cờ chưa sửa trong chuyên đề "${topSubject}" (gồm ${repeatInTop} câu lặp lại). Ôn lại câu sai giúp tăng điểm thi thực chiến nhanh gấp 3 lần làm đề mới.`,
                    actionLabel: 'Mở Sổ Lỗi Sai ôn ngay',
                    actionIcon: 'fas fa-book-open',
                    actionType: 'open_mistakes',
                    targetSubject: topSubject,
                    evidenceConfidence: 'high',
                    evidenceMetrics: {
                        ruleSource: 'Sổ lỗi sai cá nhân',
                        confidenceLevel: 'high',
                        confidenceLabel: 'Dữ liệu câu sai thực tế',
                        unresolvedCount: topList.length,
                        repeatCount: repeatInTop,
                        subject: topSubject
                    }
                });
            }

            // LEVEL 4: LUYỆN TẬP CHUYÊN ĐỀ YẾU HOẶC ĐỌC LÝ THUYẾT (Priority 75 / 70)
            if (!isDataInsufficient) {
                const weakSubjects = Object.values(subjectStats).map(s => {
                    const acc = s.totalQ > 0 ? Math.round((s.correctQ / s.totalQ) * 100) : 100;
                    return { ...s, accuracyPct: acc };
                }).filter(s => s.totalQ >= 4 && s.accuracyPct < 65)
                  .sort((a, b) => a.accuracyPct - b.accuracyPct);

                if (weakSubjects.length > 0) {
                    const weakest = weakSubjects[0];

                    const matchingDoc = docsData.value.find(d => {
                        const titleMatch = (d.title || '').toLowerCase().includes(weakest.subject.toLowerCase());
                        const subjMatch = (d.subject || '').toLowerCase().includes(weakest.subject.toLowerCase());
                        return titleMatch || subjMatch;
                    });

                    if (matchingDoc) {
                        candidates.push({
                            id: `theory_${matchingDoc.id || matchingDoc.fbId}`,
                            rawId: matchingDoc.id || matchingDoc.fbId,
                            type: 'read_theory',
                            priority: 75,
                            badgeLabel: 'Củng Cố Lý Thuyết',
                            badgeIcon: 'fas fa-book-reader',
                            badgeColor: 'cyan',
                            badgeClass: 'bg-cyan-500/25 border-cyan-400/40 text-cyan-200',
                            cardGradient: 'from-cyan-900/60 via-blue-900/50 to-indigo-900/60',
                            title: `Xem tóm tắt lý thuyết: ${matchingDoc.title}`,
                            reason: `Độ chính xác chuyên đề "${weakest.subject}" hiện đạt ${weakest.accuracyPct}% (${weakest.correctQ}/${weakest.totalQ} câu). Nắm vững lại lý thuyết và công thức cốt lõi trước khi tiếp tục luyện đề.`,
                            actionLabel: 'Đọc tài liệu lý thuyết',
                            actionIcon: 'fas fa-book-reader',
                            actionType: 'read_doc',
                            targetDoc: matchingDoc,
                            evidenceConfidence: 'high',
                            evidenceMetrics: {
                                ruleSource: 'Đánh giá năng lực chuyên đề',
                                confidenceLevel: 'high',
                                confidenceLabel: `Dữ liệu tin cậy (${weakest.totalQ} câu)`,
                                accuracyPct: weakest.accuracyPct,
                                totalQ: weakest.totalQ,
                                subject: weakest.subject
                            }
                        });
                    }

                    const matchingTask = tasks.value.find(t => {
                        const status = getTaskStatus(t);
                        if (status.isCompleted) return false;
                        const titleMatch = (t.title || '').toLowerCase().includes(weakest.subject.toLowerCase());
                        const subjMatch = (t.subject || '').toLowerCase().includes(weakest.subject.toLowerCase());
                        return titleMatch || subjMatch;
                    });

                    if (matchingTask) {
                        candidates.push({
                            id: `weak_practice_${matchingTask.id}`,
                            rawId: matchingTask.id,
                            type: 'practice_weak_topic',
                            priority: 70,
                            badgeLabel: 'Luyện Bù Lỗ Hổng',
                            badgeIcon: 'fas fa-dumbbell',
                            badgeColor: 'orange',
                            badgeClass: 'bg-orange-500/25 border-orange-400/40 text-orange-200',
                            cardGradient: 'from-orange-900/60 via-amber-900/50 to-red-900/60',
                            title: `Luyện tập chuyên đề ${weakest.subject}: ${matchingTask.title}`,
                            reason: `Tỉ lệ đúng chuyên đề "${weakest.subject}" đang ở mức ${weakest.accuracyPct}%. Luyện đề này để củng cố kỹ năng và đẩy điểm số lên mốc an toàn (≥ 7.0).`,
                            actionLabel: 'Làm bài luyện tập',
                            actionIcon: 'fas fa-play',
                            actionType: 'start_exam',
                            targetTask: matchingTask,
                            evidenceConfidence: 'high',
                            evidenceMetrics: {
                                ruleSource: 'Chuyên đề cần cải thiện',
                                confidenceLevel: 'high',
                                confidenceLabel: `Dữ liệu tin cậy (${weakest.totalQ} câu)`,
                                accuracyPct: weakest.accuracyPct,
                                totalQ: weakest.totalQ,
                                subject: weakest.subject
                            }
                        });
                    }
                }
            }

            // LEVEL 5: KHẢO SÁT NĂNG LỰC KHỞI ĐỘNG (Dữ liệu chưa đủ - Tuyệt đối không quy kết yếu) (Priority 60)
            if (isDataInsufficient) {
                const firstAvailableTask = upcomingTasks.value[0] || tasks.value.find(t => !getTaskStatus(t).isCompleted) || tasks.value[0];
                if (firstAvailableTask) {
                    candidates.push({
                        id: `diagnostic_${firstAvailableTask.id}`,
                        rawId: firstAvailableTask.id,
                        type: 'diagnostic',
                        priority: 60,
                        badgeLabel: 'Khảo Sát Năng Lực',
                        badgeIcon: 'fas fa-stethoscope',
                        badgeColor: 'sky',
                        badgeClass: 'bg-sky-500/25 border-sky-400/40 text-sky-200',
                        cardGradient: 'from-sky-900/60 via-blue-900/50 to-indigo-900/60',
                        title: `Bài khảo sát đánh giá năng lực: ${firstAvailableTask.title}`,
                        reason: `Hệ thống mới ghi nhận ${totalObservedQuestions} câu đã làm (chưa đủ tối thiểu 8 câu để đánh giá chính xác năng lực). Hoàn thành bài này để Lucky phân tích điểm mạnh & điểm yếu cụ thể cho bạn!`,
                        actionLabel: 'Làm bài khảo sát ngay',
                        actionIcon: 'fas fa-play',
                        actionType: 'start_exam',
                        targetTask: firstAvailableTask,
                        evidenceConfidence: 'insufficient',
                        evidenceMetrics: {
                            ruleSource: 'Giai đoạn khảo sát năng lực ban đầu',
                            confidenceLevel: 'insufficient',
                            confidenceLabel: 'Cần thêm dữ liệu (chưa đủ 8 câu)',
                            thresholdNotice: 'Chưa đủ dữ liệu để kết luận năng lực học tập',
                            observedQuestions: totalObservedQuestions,
                            submissionsCount: totalSubmissions
                        }
                    });
                }
            }

            // LEVEL 6: NHIỆM VỤ TIẾP THEO TRONG TUẦN (Priority 50)
            if (upcomingTasks.value.length > 0) {
                const nextT = upcomingTasks.value[0];
                candidates.push({
                    id: `upcoming_${nextT.id}`,
                    rawId: nextT.id,
                    type: 'regular_task',
                    priority: 50,
                    badgeLabel: 'Nhiệm Vụ Trong Lộ Trình',
                    badgeIcon: 'fas fa-calendar-check',
                    badgeColor: 'blue',
                    badgeClass: 'bg-blue-500/25 border-blue-400/40 text-blue-200',
                    cardGradient: 'from-blue-900/60 via-indigo-900/50 to-slate-900/60',
                    title: nextT.title,
                    reason: `Nhiệm vụ trong tuần được giao. Hạn chót: ${formatDeadline(nextT.deadline)} • Thời lượng: ${nextT.time ? nextT.time + ' phút' : 'Không giới hạn'}. Hoàn thành sớm để nhận 100 XP!`,
                    actionLabel: 'Bắt đầu làm bài (+100 XP)',
                    actionIcon: 'fas fa-play',
                    actionType: 'start_exam',
                    targetTask: nextT,
                    evidenceConfidence: 'moderate',
                    evidenceMetrics: {
                        ruleSource: 'Kế hoạch học tập tuần',
                        confidenceLevel: 'moderate',
                        confidenceLabel: 'Bài tập được giao trong lớp',
                        deadline: formatDeadline(nextT.deadline),
                        bonusXP: 100
                    }
                });
            }

            // LEVEL 7: THỬ THÁCH BỨT PHÁ 9+ VẬN DỤNG CAO (Priority 40)
            if (!isDataInsufficient && overallAccuracy >= 75 && averageScore.value >= 7.5 && upcomingTasks.value.length === 0) {
                candidates.push({
                    id: 'challenge_9plus',
                    rawId: 'challenge_9plus',
                    type: 'challenge_9plus',
                    priority: 40,
                    badgeLabel: 'Chinh Phục Điểm 9+',
                    badgeIcon: 'fas fa-trophy',
                    badgeColor: 'emerald',
                    badgeClass: 'bg-emerald-500/25 border-emerald-400/40 text-emerald-200',
                    cardGradient: 'from-emerald-900/60 via-teal-900/50 to-indigo-900/60',
                    title: 'Bứt phá điểm số với các chuyên đề phân loại Vận dụng cao (VDC)',
                    reason: `Xuất sắc! Phong độ của bạn đang rất cao (GPA ${averageScore.value.toFixed(2)}/10, chính xác ${overallAccuracy}%). Đã đến lúc chinh phục các dạng bài phân loại 9+ để bứt phá top đầu.`,
                    actionLabel: 'Khám phá chuyên đề 9+',
                    actionIcon: 'fas fa-medal',
                    actionType: 'explore_9plus',
                    evidenceConfidence: 'high',
                    evidenceMetrics: {
                        ruleSource: 'Đạt chuẩn năng lực xuất sắc',
                        confidenceLevel: 'high',
                        confidenceLabel: `Năng lực vững vàng (${overallAccuracy}%)`,
                        gpa: averageScore.value.toFixed(2),
                        accuracyPct: overallAccuracy,
                        observedQuestions: totalObservedQuestions
                    }
                });
            }

            // LEVEL 8: DUY TRÌ CHUỖI & PHẢN XẠ CÔNG THỨC (Priority 30)
            candidates.push({
                id: 'streak_flashcards',
                rawId: 'streak_flashcards',
                type: 'maintain_streak',
                priority: 30,
                badgeLabel: 'Duy Trì Chuỗi & Công Thức',
                badgeIcon: 'fas fa-bolt',
                badgeColor: 'amber',
                badgeClass: 'bg-amber-500/25 border-amber-400/40 text-amber-200',
                cardGradient: 'from-slate-900/80 via-indigo-950/80 to-blue-900/80',
                title: 'Luyện phản xạ công thức trọng tâm qua Flashcard 3D',
                reason: 'Dành 5 phút lật thẻ Flashcard công thức để ghi nhớ phản xạ giải nhanh và giữ vững chuỗi chăm chỉ ngày hôm nay.',
                actionLabel: 'Luyện Flashcard ngay',
                actionIcon: 'fas fa-clone',
                actionType: 'review_flashcards',
                evidenceConfidence: 'high',
                evidenceMetrics: {
                    ruleSource: 'Thói quen học tập hằng ngày',
                    confidenceLevel: 'high',
                    confidenceLabel: 'Củng cố trí nhớ dài hạn',
                    currentStreak: studentData.value?.streak || 0
                }
            });

            candidates.sort((a, b) => b.priority - a.priority);
            return candidates;
        });

        const activeRecommendations = computed(() => {
            const list = nextLearningRecommendations.value;
            const filtered = list.filter(r => isRecActive(r.id));
            return filtered.length > 0 ? filtered : list;
        });

        const primaryRecommendation = computed(() => {
            return activeRecommendations.value[0] || null;
        });

        const secondaryRecommendations = computed(() => {
            return activeRecommendations.value.slice(1, 4);
        });

        const executeRecommendationAction = (rec) => {
            if (!rec) return;
            if (rec.actionType === 'start_exam' && rec.targetTask) {
                startExam(rec.targetTask);
            } else if (rec.actionType === 'open_mistakes') {
                if (rec.targetSubject) {
                    mistakeSubjectFilter.value = rec.targetSubject;
                }
                goTo('mistakes');
            } else if (rec.actionType === 'read_doc') {
                goTo('documents');
                if (rec.targetDoc) {
                    nextTick(() => {
                        handleDocClick(rec.targetDoc);
                    });
                }
            } else if (rec.actionType === 'explore_9plus') {
                selectedChapter.value = 'all';
                const el = document.getElementById('exam-catalog');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            } else if (rec.actionType === 'review_flashcards') {
                const el = document.getElementById('flashcard-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else showToast('Hãy lật thẻ flashcard công thức ở góc trang!', 'info');
            } else {
                showToast('Đang mở nội dung học tập...', 'info');
            }
        };

        const dismissRecommendation = (rec) => {
            if (!rec) return;
            const now = Date.now();
            if (!recInteractions.value.dismissed) recInteractions.value.dismissed = {};
            recInteractions.value.dismissed[rec.id] = now + 24 * 3600 * 1000;
            saveRecInteractions();
            showToast('Đã tạm ẩn gợi ý trong 24 giờ. Hiển thị nhiệm vụ tiếp theo!', 'info');
        };

        const markRecommendationDone = (rec) => {
            if (!rec) return;
            const now = Date.now();
            if (!recInteractions.value.completed) recInteractions.value.completed = {};
            recInteractions.value.completed[rec.id] = now;
            saveRecInteractions();
            if (window.confetti) confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
            if (window.SoundFX) window.SoundFX.playFanfare();
            showToast('Tuyệt vời! Đã ghi nhận bạn hoàn thành nội dung này.', 'success');
        };

        const showRecFeedbackModal = ref(false);
        const activeFeedbackRec = ref(null);
        const recFeedbackReason = ref('mastered');
        const recFeedbackCustomText = ref('');

        const openRecFeedbackModal = (rec) => {
            activeFeedbackRec.value = rec;
            recFeedbackReason.value = 'mastered';
            recFeedbackCustomText.value = '';
            showRecFeedbackModal.value = true;
        };

        const closeRecFeedbackModal = () => {
            showRecFeedbackModal.value = false;
            activeFeedbackRec.value = null;
        };

        const submitRecFeedback = () => {
            if (!activeFeedbackRec.value) return;
            const recId = activeFeedbackRec.value.id;
            const now = Date.now();
            if (!recInteractions.value.feedback) recInteractions.value.feedback = {};
            recInteractions.value.feedback[recId] = {
                reason: recFeedbackReason.value,
                customText: recFeedbackCustomText.value,
                timestamp: now
            };
            saveRecInteractions();
            showRecFeedbackModal.value = false;
            showToast('Cảm ơn bạn đã phản hồi! Gợi ý này đã được thay thế bằng nội dung khác phù hợp hơn.', 'success');
            activeFeedbackRec.value = null;
        };

        const resetRecInteractions = () => {
            recInteractions.value = { dismissed: {}, completed: {}, feedback: {} };
            saveRecInteractions();
            showToast('Đã đặt lại toàn bộ gợi ý học tập về mặc định!', 'info');
        };

        const askAIAboutRecommendation = (rec) => {
            if (!rec) return;
            const prompt = `Lucky ơi, hệ thống đề xuất mình: "${rec.title}". ${rec.reason} Căn cứ: ${JSON.stringify(rec.evidenceMetrics)}. Bạn giải thích kỹ hơn tại sao mình cần học nội dung này và chia sẻ phương pháp ôn tập hiệu quả nhất nhé!`;
            if (window.triggerAIChatQuestion) {
                window.triggerAIChatQuestion(prompt, `Gợi ý học tập: ${rec.title}`);
            } else if (window.openMascotAI) {
                window.openMascotAI();
            } else {
                showToast('Mascot Lucky sẵn sàng hỗ trợ bạn!', 'info');
            }
        };

        const pinTaskByTeacher = async (taskId, note = '') => {
            if (!taskId) {
                showToast('Vui lòng chọn một bài tập để ghim!', 'warning');
                return;
            }
            mentorConfig.value.pinnedTaskId = taskId;
            mentorConfig.value.pinnedTaskNote = (note || '').trim();
            mentorConfig.value.updatedAt = new Date().toLocaleDateString('vi-VN');
            try {
                localStorage.setItem('studyweb_mentor_config', JSON.stringify(mentorConfig.value));
            } catch(e){}
            try {
                await setDoc(doc(db, "settings", "mentor1v1"), mentorConfig.value, { merge: true });
            } catch(e){}
            showToast('Đã ghim bài tập trọng tâm cho học sinh!', 'success');
        };

        const unpinTaskByTeacher = async () => {
            mentorConfig.value.pinnedTaskId = null;
            mentorConfig.value.pinnedTaskNote = '';
            mentorConfig.value.updatedAt = new Date().toLocaleDateString('vi-VN');
            try {
                localStorage.setItem('studyweb_mentor_config', JSON.stringify(mentorConfig.value));
            } catch(e){}
            try {
                await setDoc(doc(db, "settings", "mentor1v1"), mentorConfig.value, { merge: true });
            } catch(e){}
            showToast('Đã hủy ghim nhiệm vụ trọng tâm', 'info');
        };

        return {
            toasts, showToast, confirmModal, askConfirm, executeConfirm,
            mentorConfig, isEditingMentorConfig, saveMentorConfig, daysUntilNationalExam,
            showFocusPopup, pomoMode, pomoSeconds, pomoRunning, ambientSound, setAmbientSound, togglePomodoro, resetPomodoro,
            flashcards, activeCardIdx, isCardFlipped, flipCard, currentFlashcard, nextFlashcard, prevFlashcard, showAddFlashcardModal, newFlashcard, saveNewFlashcard, deleteCurrentFlashcard,
            flashcardFilter, flashcardTopicFilter, filteredFlashcards, flashcardTopicsList,
            calculateNextSpacedReview, rateFlashcardReview, flashcardReviewStats,
            createFlashcardFromMistake, createFlashcardFromDoc,
            askAITutorAboutMistake, askAITutorAboutQuestion,
            newFlashcardFrontPreview, newFlashcardBackPreview,
            rpgProfile, subjectMastery, isNewPersonalBest,
            currentHistoryRecordId, currentTeacherComment, saveTeacherComment,
            reviewQueue1v1, nextSession,
            taskSearchQuery, taskFilterStatus, docSearchQuery, getTaskStatus,
            countFlagged, currentFlaggedList, reviewingStudentName,
            showAnalyticsModal, analyticsTask, openTaskAnalytics, taskAnalyticsData,
            pdfZoom, changePdfZoom, askAIForQuestion, currentExplainingPart,
            formatDeadline, upcomingTasks, groupedTasks,
            selectedChapter, taskViewMode, collapsedChapters, activeRightTab, toggleChapterCollapse, toggleAllChapters, setTaskViewMode, chapterSummaryList, displayedGroupedTasks,
            role, currentView, currentUser, authLoading, isTeacherEmail, isStudentMode, loginWithGoogle, logout, goTo, isDarkMode, toggleDarkMode, isZenMode,
            folders, activeFolderId, showFolderModal, editingFolder, folderForm, flatFolderList, selectableParentFolders, openAddFolder, editFolder, saveFolder, deleteFolder, currentFolderName,
            selectFolder, toggleFolder, currentSubFolders, expandedFolders,
            docsData, showAddDocModal, editingDoc, newDoc, currentFolderDocs, handleDocFileUpload, addDoc: addDocMethod, editDoc, closeDocModal, deleteDoc: deleteDocMethod, handleDocClick,
            tasks, showCreateTaskModal, editingTask, showTitleError, isUploading, uploadProgress, newTask, newAnswerKey, setKeyTrueFalse, autoTag, handleExamFileUpload, openCreateTask, closeTaskModal, addTask, editTask, deleteTask, deleteTaskById,
            ensureDeadlineTime, CANONICAL_CHAPTER_NAMES, normalizeTaskSubject, getDefaultDeadlineStr,
            showExplanationModal, currentExplainingQuestion, currentExplanationText, renderedExplanationText, openExplanation, hasExplanation,
            history, studentData, averageScore, recentHistory, formatTime, viewPastExam, deleteHistoryRecord,
            isTodayStreakEarned, streakStatus, weekStreakDays,
            webPresenceSeconds, webPresenceProgress, formatWebPresenceTime, pendingExamStreakAward,
            mountMascotIn, destroyMascotIn, triggerStreakCelebration, getStreakMilestoneInfo,
            showStreakModal, openStreakModal, closeStreakModal,
            showStreakRewardModal, closeStreakRewardModal,
            activeDocSession, docReadProgress, formatDocTime,
            startDocReadingSession, pauseOrStopDocSession, resumeDocSession,
            closeDocSession, reopenCurrentDoc, awardDailyStreak, validateStreakContinuity, resetStreakData,
            feedbacks, newFeedback, addFeedback, deleteFeedback,
            notifications, showNotifDropdown, unreadNotifsCount, markAllNotifsRead, handleNotifClick,
            calendarEvents, showCalendarModal, newCalendarEvent, deleteEvent,
            editingEvent, openCalendarModal, editEvent, saveCalendarEvent, formatToDDMMYY,
            showChooseModeModal, showExamRulesModal, confirmStartExam, confirmExamRules, cancelExamRules, startExam, isExamStarted, isZenMode, currentExamTask, answers, flagged, focusedQuestion, showPalette, timeLeft, warnings, showWarningModal, forceSubmitCountdown, resumeExam, showPreSubmitModal, unansweredCount, unansweredCountDisplay, focusQuestion, scrollToQuestion, selectP1, selectP2, toggleFlag, hasP2Flag, getP2FlaggedCount, isP2ItemFlagged, getPaletteClass, setTrueFalse, handlePreSubmit, forceSubmit, submitExam, mobileExamView,
            saveStatus, lastSavedTime, retrySaveDraft, confirmExitExam, totalQuestionsCount, unansweredQuestionsList, paletteFilter, isQuestionAnswered, isQuestionFlagged, shouldShowInPalette, isSubmitting, renderPDF,
            downloadCurrentExamPdf,
            examStats, showResultModal, isPassed, finalScore, closeResultModal, isViewingHistory, isReviewMode, reviewParsedKey, exitReviewMode, getP1BoxClass, getP1Status, getP1Class, getP2ItemClass, getP2Class, getP2Status, getP3BoxClass, getP3Status, getCorrectP3,
            embedDriveLink, isPdfLoading, pdfError, 
            currentYear, currentMonth, currentDay, daysInMonth, firstDayOfWeek, selectedDays, toggleAttendance, deadlineMap,
            showChatbotWindow, toggleChatbot,
            showGamingHub, gamingHubMounted, openGamingHub, closeGamingHub, showExamGenerator, examGeneratorMounted, openExamGenerator, closeExamGenerator,
            teacherWorkspaceTab, selectedStudentId, reportSubjectFilter, reportTimeFilter, reportStatusFilter,
            showQuickCommentModal, quickCommentTarget, quickCommentText, openQuickComment, saveQuickComment,
            teacherStudentsList, teacherTriageData, selectedStudentReport, selectStudentForReport, exportStudentReport,
            MISTAKE_REASONS, REVISION_STATUSES, mistakeSubjectFilter, mistakeTypeFilter, mistakeStatusFilter,
            mistakeSearchQuery, mistakeSort, userMistakesList, mistakeSubjectsList, filteredMistakesList,
            mistakeAnalyticsSummary, updateMistakeStatus, updateMistakeReason, saveMistakeCustomNote,
            checkRetryAnswer, openMistakeInExam, retryMistakeInExam, allExplanationsExpanded, toggleAllMistakeExplanations, formatMistakeMethod, scrollToAndHighlightQuestion, reviewReturnView,
            teacherSelectedStudentMistakes, saveTeacherMistakeGuidance,
            formatMistakeReason, renderMarkdownMath,
            REC_FEEDBACK_OPTIONS, recInteractions, nextLearningRecommendations, activeRecommendations,
            primaryRecommendation, secondaryRecommendations, executeRecommendationAction,
            dismissRecommendation, markRecommendationDone, showRecFeedbackModal, activeFeedbackRec,
            recFeedbackReason, recFeedbackCustomText, openRecFeedbackModal, closeRecFeedbackModal,
            submitRecFeedback, resetRecInteractions, askAIAboutRecommendation,
            pinTaskByTeacher, unpinTaskByTeacher,
            isSpecialInspectorEmail, isInspectorAllowed, inspectedStudentId, isInspectingOtherStudent,
            activeStudentId, activeStudentName, availableStudentsForInspection,
            studentHistoryList, displayedHistoryList, loadStudentDataForUid,
            onInspectedStudentChange, openStudentInspectionView
        };
    }
});
window.vueApp = vueRoot.mount('#app');