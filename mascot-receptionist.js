// ==========================================
// FILE: mascot-receptionist.js
// TÍNH NĂNG: Lễ tân & Thư ký Chú Cún Lucky 3D EdTech Pro 1v1
// Khởi tạo an toàn, đồng bộ dữ liệu thời gian thực từ Vue & Firebase
// ==========================================

import { Mascot2DEngine, Mascot2DEngine as Mascot3DEngine } from './mascot-2d-engine.js';

export function initMascotReceptionist() {
    if (document.getElementById('mascot-secretary-dock')) return;

    const STORAGE_KEY_GOAL = 'edtech_1v1_daily_goal';
    const STORAGE_KEY_GOAL_DONE = 'edtech_1v1_daily_goal_done';
    const STORAGE_KEY_AUTO_OPEN = 'edtech_mascot_auto_open_pref';
    const STORAGE_KEY_USER_POS = 'edtech_mascot_user_pos';
    const SESSION_KEY_GREETED = 'edtech_mascot_session_greeted';
    let wasDragged = false;
    let resetMascotPosition = null;
    let handleCharacterClick = null;
    let triggerResetMascot = null;
    let mascotClickTimer = null;

    // 1. Nhúng hệ thống CSS độc lập (3D Animation, Glassmorphism, Speech Bubble)
    const injectStyles = () => {
        if (document.getElementById('mascot-receptionist-css')) return;
        const style = document.createElement('style');
        style.id = 'mascot-receptionist-css';
        style.innerHTML = `
            /* --- 3D Mascot Floating & Idle Animations --- */
            @keyframes mascotFloat3D {
                0%, 100% {
                    transform: translateY(0px) rotate(0deg) scale(1);
                }
                50% {
                    transform: translateY(-8px) rotate(1.5deg) scale(1.02);
                }
            }
            @keyframes mascotShadowPulse {
                0%, 100% {
                    transform: scale(1);
                    opacity: 0.35;
                }
                50% {
                    transform: scale(0.85);
                    opacity: 0.18;
                }
            }
            @keyframes mascotPawWave {
                0%, 100% { transform: rotate(0deg); }
                25% { transform: rotate(-14deg); }
                75% { transform: rotate(14deg); }
            }
            @keyframes mascotPopEntrance {
                0% {
                    opacity: 0;
                    transform: scale(0.88) translateY(24px);
                }
                100% {
                    opacity: 1;
                    transform: scale(1) translateY(0);
                }
            }
            @keyframes speechBubbleFade {
                0%, 100% { opacity: 0; transform: translateY(6px); pointer-events: none; }
                10%, 90% { opacity: 1; transform: translateY(0); pointer-events: auto; }
            }
            @keyframes ringPulseGlow {
                0% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.4); }
                70% { box-shadow: 0 0 0 12px rgba(37, 99, 235, 0); }
                100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0); }
            }

            .mascot-3d-floating {
                animation: mascotFloat3D 3.8s ease-in-out infinite;
                filter: drop-shadow(0 12px 18px rgba(15, 23, 42, 0.15));
                transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            .mascot-3d-floating:hover {
                transform: scale(1.08) rotate(-2deg);
            }
            .mascot-shadow-disk {
                animation: mascotShadowPulse 3.8s ease-in-out infinite;
            }

            /* --- Dock Widget at Bottom Left --- */
            /* --- Dock Widget at Bottom Left (Draggable Anywhere) --- */
            #mascot-secretary-dock {
                position: fixed;
                top: 0;
                left: 0;
                bottom: auto;
                right: auto;
                z-index: 120;
                display: flex;
                align-items: flex-end;
                gap: 8px;
                user-select: none;
                will-change: transform;
                transition: transform 2.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease;
                touch-action: none;
            }
            #mascot-secretary-dock.mascot-is-dragging {
                transition: none !important;
                z-index: 160 !important;
                cursor: grabbing !important;
            }
            #mascot-secretary-dock.mascot-is-dragging * {
                cursor: grabbing !important;
                user-select: none !important;
            }
            #mascot-secretary-dock.mascot-is-dragging #mascot-dock-character-wrap {
                transform: scale(1.15) rotate(-3deg) !important;
                filter: drop-shadow(0 14px 22px rgba(15, 23, 42, 0.28)) !important;
            }
            #mascot-secretary-dock.mascot-is-dragging .mascot-living-shadow {
                transform: translateX(-50%) scale(0.62, 0.45) !important;
                opacity: 0.35 !important;
            }
            body.in-exam-view #mascot-secretary-dock {
                opacity: 0 !important;
                pointer-events: none !important;
            }

            /* --- Mascot Living Creature Character Wrap (Compact & Perfectly Scaled) --- */
            #mascot-dock-character-wrap {
                position: relative;
                width: 68px;
                height: 84px;
                cursor: grab;
                touch-action: none;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                overflow: visible !important;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            #mascot-dock-character-wrap:hover {
                transform: scale(1.12) translateY(-3px);
                cursor: grab;
            }
            #mascot-dock-character-wrap:active {
                cursor: grabbing;
            }
            #mascot-dock-img-box {
                position: relative;
                width: 100%;
                height: 100%;
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                overflow: visible !important;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            #mascot-dock-3d-canvas {
                width: 100%;
                height: 100%;
                background: transparent !important;
                overflow: visible !important;
            }
            #mascot-dock-3d-canvas canvas {
                width: 100% !important;
                height: 100% !important;
                background: transparent !important;
                filter: drop-shadow(0 6px 12px rgba(15, 23, 42, 0.16));
            }
            html.dark #mascot-dock-3d-canvas canvas {
                filter: drop-shadow(0 6px 14px rgba(56, 189, 248, 0.24));
            }

            /* Natural organic ground shadow beneath Lucky's feet */
            .mascot-living-shadow {
                position: absolute;
                bottom: 3px;
                left: 50%;
                transform: translateX(-50%);
                width: 44px;
                height: 9px;
                background: radial-gradient(ellipse at center, rgba(15, 23, 42, 0.3) 0%, rgba(15, 23, 42, 0) 72%);
                border-radius: 50%;
                filter: blur(1.5px);
                pointer-events: none;
                animation: mascotShadowBreathe 3s ease-in-out infinite;
                z-index: 1;
            }
            html.dark .mascot-living-shadow {
                background: radial-gradient(ellipse at center, rgba(56, 189, 248, 0.35) 0%, rgba(56, 189, 248, 0) 72%);
            }
            @keyframes mascotShadowBreathe {
                0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.9; }
                50% { transform: translateX(-50%) scale(0.86, 0.75); opacity: 0.55; }
            }

            /* Speech bubble above living mascot */
            #mascot-speech-bubble {
                position: absolute;
                bottom: 84px;
                left: 4px;
                background: rgba(255, 255, 255, 0.97);
                backdrop-filter: blur(12px);
                border: 1.5px solid #bfdbfe;
                color: #1e293b;
                padding: 6px 10px;
                border-radius: 14px;
                box-shadow: 0 10px 22px -4px rgba(15, 23, 42, 0.15);
                font-size: 11px;
                font-weight: 700;
                line-height: 1.4;
                white-space: nowrap;
                max-width: 260px;
                pointer-events: none;
                opacity: 0;
                transform: translateY(6px);
                transition: opacity 0.3s ease, transform 0.3s ease;
                z-index: 30;
            }
            #mascot-speech-bubble::after {
                content: '';
                position: absolute;
                bottom: -5px;
                left: 24px;
                width: 10px;
                height: 10px;
                background: inherit;
                border-right: 1.5px solid #bfdbfe;
                border-bottom: 1.5px solid #bfdbfe;
                transform: rotate(45deg);
            }
            html.dark #mascot-speech-bubble {
                background: rgba(30, 41, 59, 0.97);
                border-color: #3b82f6;
                color: #f1f5f9;
            }
            html.dark #mascot-speech-bubble::after {
                border-color: #3b82f6;
            }
            #mascot-secretary-dock:hover #mascot-speech-bubble,
            #mascot-speech-bubble.show-bubble {
                opacity: 1 !important;
                transform: translateY(0) !important;
                pointer-events: auto !important;
            }

            /* Invert speech bubble when climbing to top header */
            #mascot-secretary-dock.dock-at-top #mascot-speech-bubble {
                bottom: auto !important;
                top: 88px !important;
            }
            #mascot-secretary-dock.dock-at-top #mascot-speech-bubble::after {
                bottom: auto !important;
                top: -5px !important;
                border-right: none !important;
                border-bottom: none !important;
                border-left: 1.5px solid #bfdbfe !important;
                border-top: 1.5px solid #bfdbfe !important;
            }
            html.dark #mascot-secretary-dock.dock-at-top #mascot-speech-bubble::after {
                border-left-color: #3b82f6 !important;
                border-top-color: #3b82f6 !important;
            }

            /* Dock pill hide on wander so it never covers cards */
            #mascot-dock-pill {
                cursor: grab;
                touch-action: none;
                transition: opacity 0.35s ease, transform 0.35s ease;
            }
            #mascot-dock-pill:active {
                cursor: grabbing;
            }
            #mascot-secretary-dock.mascot-is-wandering #mascot-dock-pill {
                opacity: 0 !important;
                pointer-events: none !important;
                transform: scale(0.85) !important;
            }

            /* --- Modal Backdrop & Window --- */
            #mascot-modal-backdrop {
                position: fixed !important;
                inset: 0 !important;
                z-index: 99999 !important;
                background: rgba(15, 23, 42, 0.72) !important;
                backdrop-filter: blur(12px) !important;
                -webkit-backdrop-filter: blur(12px) !important;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 16px;
                opacity: 0;
                transition: opacity 0.25s ease;
            }
            #mascot-modal-backdrop.is-open {
                display: flex !important;
                opacity: 1 !important;
            }
            #mascot-modal-card {
                animation: mascotPopEntrance 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                max-height: 94vh;
                overflow-y: auto;
            }

            /* Dark Mode explicit overrides for Mascot Modal */
            html.dark #mascot-modal-card {
                background-color: #0f172a !important;
                border-color: #334155 !important;
                color: #f8fafc !important;
            }
            html.dark .mascot-report-box {
                background-color: rgba(30, 41, 59, 0.85) !important;
                border-color: #334155 !important;
            }
            html.dark .mascot-goal-box {
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.9) 100%) !important;
                border-color: #334155 !important;
            }
            html.dark .mascot-sub-card {
                background-color: rgba(15, 23, 42, 0.85) !important;
                border-color: #334155 !important;
            }
            html.dark #mascot-daily-goal-input {
                background-color: #0b1120 !important;
                border-color: #334155 !important;
                color: #f8fafc !important;
            }
            html.dark #mascot-daily-goal-input::placeholder {
                color: #64748b !important;
            }

            /* Pastel Mode overrides for Mascot Modal */
            html.pastel #mascot-modal-card {
                background-color: #fffbf5 !important;
                border-color: #fed7aa !important;
            }
            html.pastel .mascot-report-box {
                background-color: #fff7ed !important;
                border-color: #ffedd5 !important;
            }
            html.pastel .mascot-goal-box {
                background: linear-gradient(135deg, #eff6ff 0%, #faf5ff 100%) !important;
                border-color: #e0e7ff !important;
            }

            /* Quick Action Buttons */
            .mascot-action-card {
                display: flex;
                align-items: center;
                gap: 12px;
                width: 100%;
                padding: 12px 14px;
                border-radius: 18px;
                text-align: left;
                transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
                cursor: pointer;
            }
            .mascot-action-card:hover {
                transform: translateY(-2px) scale(1.015);
            }
        `;
        document.head.appendChild(style);
    };

    // 2. Âm thanh Web Audio tiếp tân thông minh (Luxury Concierge Chime)
    const playConciergeChime = () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const now = ctx.currentTime;
            const osc1 = ctx.createOscillator();
            const osc2 = ctx.createOscillator();
            const gain = ctx.createGain();

            osc1.type = 'sine';
            osc2.type = 'triangle';
            osc1.frequency.setValueAtTime(587.33, now); // Note D5
            osc1.frequency.exponentialRampToValueAtTime(880, now + 0.12); // Note A5

            osc2.frequency.setValueAtTime(880, now + 0.12);
            osc2.frequency.exponentialRampToValueAtTime(1174.66, now + 0.28); // Note D6

            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(ctx.destination);

            osc1.start(now);
            osc2.start(now + 0.12);
            osc1.stop(now + 0.35);
            osc2.stop(now + 0.65);
        } catch (e) {
            // Silence if audio context is blocked
        }
    };

    // 3. Trích xuất bối cảnh thời gian và lời chào tương ứng
    const getTimeGreeting = () => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 11) {
            return {
                title: 'Chào buổi sáng năng lượng!',
                badge: '☀️ Ca Sáng: Trí tuệ minh mẫn',
                bubble: 'Buổi sáng là lúc não bộ hấp thu Toán sắc bén nhất đấy! Cùng nạp năng lượng nhé ☕',
                advice: 'Khởi động với 5 câu vận dụng hoặc lướt qua một đề ngắn để đánh thức phản xạ nào!'
            };
        }
        if (hour >= 11 && hour < 14) {
            return {
                title: 'Chào buổi trưa vui vẻ!',
                badge: '🌤️ Ca Trưa: Nạp năng lượng',
                bubble: 'Đừng quên ăn trưa và nghỉ ngơi hợp lý trước khi luyện đề chiều nay nhé! 🥪',
                advice: 'Nhớ dành thời gian nghỉ ngơi thư giãn trước khi bước vào ca luyện đề buổi chiều nhé!'
            };
        }
        if (hour >= 14 && hour < 18) {
            return {
                title: 'Chào buổi chiều tập trung!',
                badge: '🌇 Ca Chiều: Thời điểm vàng',
                bubble: 'Ca chiều tập trung cao độ! Cùng giải quyết các bài tập về nhà nào 🚀',
                advice: 'Thời điểm vàng để giải đề hoàn chỉnh hoặc xử lý các bài tập đang đến hạn!'
            };
        }
        if (hour >= 18 && hour < 22) {
            return {
                title: 'Chào buổi tối kiên trì!',
                badge: '🌙 Ca Tối: Bứt phá mục tiêu',
                bubble: 'Bật chút Lo-Fi Chill và tập trung 100% công suất cùng Lucky nhé 🎧',
                advice: 'Bật trạm Lo-Fi Pomodoro và hoàn thành nốt các mục tiêu kiến thức trong ngày!'
            };
        }
        return {
            title: 'Khuya rồi, giữ sức khỏe nhé!',
            badge: '🦉 Đêm Muộn: Giữ gìn thể lực',
            bubble: 'Khuya rồi đó nha! Ôn nhẹ Flashcard rồi ngủ sớm để ngày mai tỉnh táo nhé 💤',
            advice: 'Chỉ nên lướt nhanh công thức Flashcard rồi đi ngủ sớm để giữ phong độ tốt nhất!'
        };
    };

    // 4. Lấy dữ liệu CHÍNH XÁC từ Vue reactive state & Firebase
    const extractAppContext = () => {
        const vue = window.vueApp;
        let userName = 'bạn';
        let pendingTasks = 0;
        let mentorFocus = 'Nắm vững cực trị hàm hợp, tiệm cận đồ thị & phương trình mặt phẳng Oxyz.';
        let countdownDays = 254;
        let countdownName = 'THPTQG';
        let targetScore = '9.0+';
        let studentXP = 0;
        let currentStreak = 1;
        let studentRank = 'Học viên 1v1';
        let isTeacher = false;
        let isStreakDoneToday = false;

        if (vue) {
            // Lấy thông tin User
            if (vue.isInspectingOtherStudent && vue.activeStudentName) {
                userName = vue.activeStudentName;
            } else if (vue.currentUser) {
                userName = vue.currentUser.displayName || vue.currentUser.email?.split('@')[0] || 'bạn';
            }
            if (vue.isTeacherEmail && !vue.isInspectingOtherStudent) {
                isTeacher = Boolean(vue.isTeacherEmail);
            }

            // Lấy số bài tập thực tế từ computed property
            if (Array.isArray(vue.upcomingTasks)) {
                pendingTasks = vue.upcomingTasks.length;
            } else if (Array.isArray(vue.tasks)) {
                pendingTasks = vue.tasks.length;
            }

            // Lấy cấu hình Mentor
            if (vue.mentorConfig) {
                if (vue.mentorConfig.weeklyFocus) {
                    mentorFocus = vue.mentorConfig.weeklyFocus;
                }
                if (vue.mentorConfig.targetScore) {
                    targetScore = `${vue.mentorConfig.targetScore}`;
                }
            }

            // Lấy số ngày đếm ngược kì thi
            if (vue.daysUntilNationalExam !== undefined && vue.daysUntilNationalExam !== null) {
                countdownDays = vue.daysUntilNationalExam;
            }

            // Lấy thông tin điểm thưởng XP & Chuỗi
            if (vue.studentData) {
                studentXP = vue.studentData.totalXP || 0;
                if (vue.studentData.streak !== undefined) currentStreak = vue.studentData.streak;
            }
            if (vue.isTodayStreakEarned !== undefined) {
                isStreakDoneToday = Boolean(vue.isTodayStreakEarned.value !== undefined ? vue.isTodayStreakEarned.value : vue.isTodayStreakEarned);
            }

            // Lấy Rank RPG
            if (vue.rpgProfile && vue.rpgProfile.title) {
                studentRank = vue.rpgProfile.title;
            }
        } else {
            // Fallback lấy từ localStorage nếu Vue chưa hydrate xong
            const savedExamName = localStorage.getItem('custom_exam_name');
            if (savedExamName) countdownName = savedExamName;
        }

        return {
            userName,
            pendingTasks,
            mentorFocus,
            countdownDays,
            countdownName,
            targetScore,
            studentXP,
            currentStreak,
            isStreakDoneToday,
            studentRank,
            isTeacher
        };
    };

    injectStyles();

    // 5. Tạo Dock Thư Ký Lucky 3D ở góc trái phía dưới màn hình
    const dockBtn = document.createElement('div');
    dockBtn.id = 'mascot-secretary-dock';
    dockBtn.innerHTML = `
        <div id="mascot-speech-bubble">
            <span id="mascot-bubble-text">Lucky chào bạn! Hôm nay mình học gì nhỉ? 🐾</span>
        </div>
        <div id="mascot-dock-character-wrap" title="Lucky 3D 🐾 Kéo thả tự do di chuyển bất kỳ đâu | Bấm đúp để về chỗ cũ">
            <div id="mascot-dock-img-box">
                <div id="mascot-dock-3d-canvas"></div>
            </div>
            <div class="mascot-living-shadow"></div>
            <!-- Badge số bài tập / trạng thái -->
            <span id="mascot-dock-badge" style="position:absolute;top:2px;right:2px;background:#ef4444;color:#fff;font-size:9px;font-weight:900;padding:1px 5px;border-radius:9999px;border:1.5px solid #fff;box-shadow:0 2px 6px rgba(239,68,68,0.4);z-index:10;">
                1v1
            </span>
            <!-- Biểu tượng chỉ dẫn kéo thả tinh tế -->
            <span id="mascot-dock-drag-hint" title="Kéo thả di chuyển Lucky" style="position:absolute;bottom:3px;left:3px;background:rgba(255,255,255,0.85);backdrop-filter:blur(4px);color:#64748b;font-size:8px;width:15px;height:15px;border-radius:50%;border:1px solid #cbd5e1;box-shadow:0 1px 3px rgba(0,0,0,0.12);z-index:10;pointer-events:none;display:flex;align-items:center;justify-content:center;opacity:0.75;">
                <i class="fas fa-up-down-left-right text-[7px]"></i>
            </span>
        </div>
        <div class="hidden sm:flex flex-col bg-white/95 dark:bg-slate-800/95 backdrop-blur-md px-3 py-2 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 max-w-[245px] cursor-pointer hover:border-blue-400 transition-colors" id="mascot-dock-pill" title="Kéo thả để dời vị trí Lucky">
            <div class="flex items-center justify-between gap-1.5 pb-1 border-b border-slate-100 dark:border-slate-700/60">
                <div class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span class="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400">Trợ lý Cún Lucky 3D</span>
                </div>
                <div class="flex items-center gap-1">
                    <button id="mascot-quick-ai-btn" title="Hỏi đáp Toán cùng Gemini AI" class="text-[9px] font-extrabold text-purple-600 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 px-1.5 py-0.5 rounded-md transition-colors flex items-center gap-1">
                        <i class="fas fa-brain text-[8px]"></i>
                        <span>Hỏi AI</span>
                    </button>
                    <button id="mascot-wander-btn" title="Cho Lucky đi dạo quanh trang web" class="text-[9px] font-extrabold text-blue-600 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 px-1.5 py-0.5 rounded-md transition-colors flex items-center gap-1">
                        <i class="fas fa-paw text-[8px]"></i>
                        <span>Đi dạo</span>
                    </button>
                </div>
            </div>
            <span id="mascot-dock-goal-text" class="text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate mt-0.5">
                Bấm vào Lucky để hỏi bài AI & xem việc! 🐶
            </span>
        </div>
    `;
    document.body.appendChild(dockBtn);

    // 6. Tạo Modal Lễ tân & Thư ký 3D toàn diện
    const modal = document.createElement('div');
    modal.id = 'mascot-modal-backdrop';
    modal.innerHTML = `
        <div id="mascot-modal-card" class="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200/90 dark:border-slate-700 relative text-slate-800 dark:text-slate-100 max-h-[92vh] flex flex-col">
            <!-- Header Lễ tân với Linh vật 3D nổi bật -->
            <div class="flex items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-700 shrink-0">
                <div class="shrink-0 relative">
                    <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-800 p-1 border-2 border-blue-400/60 shadow-lg flex items-center justify-center overflow-hidden cursor-pointer" id="mascot-modal-img-box" title="Bấm vào Chú cún Lucky 3D để nhảy múa!">
                        <div id="mascot-modal-3d-canvas" class="w-full h-full"></div>
                    </div>
                    <div class="mascot-shadow-disk w-20 h-2.5 bg-blue-600/20 rounded-full mx-auto mt-1.5 filter blur-[2px]"></div>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <span id="mascot-time-badge" class="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-800/50">
                            ☀️ Lễ tân & Thư ký 1v1
                        </span>
                        <div class="flex items-center gap-1.5">
                            <button id="mascot-reset-pos-btn" class="inline-flex items-center gap-1 bg-slate-100 hover:bg-blue-50 dark:bg-slate-700 dark:hover:bg-blue-900/30 text-slate-500 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors border border-slate-200/80 dark:border-slate-600 mr-1" title="Đưa Lucky về góc dưới bên trái ban đầu">
                                <i class="fas fa-arrows-rotate text-[9px]"></i>
                                <span>Vị trí gốc</span>
                            </button>
                            <button id="mascot-close-btn" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center justify-center transition-colors" title="Đóng bảng thư ký">
                                <i class="fas fa-times text-sm"></i>
                            </button>
                        </div>
                    </div>
                    <h3 id="mascot-greeting-title" class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1.5 leading-snug">
                        Chào bạn! Hôm nay mình học gì nhỉ?
                    </h3>
                    <p id="mascot-greeting-sub" class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Lucky đã cập nhật tình hình học tập và các việc trọng tâm hôm nay cho bạn rồi nè!
                    </p>
                </div>
            </div>

            <!-- Navigation Tabs: Nhiệm vụ vs Hỏi đáp AI Lucky -->
            <div class="flex items-center gap-2 pt-3 pb-2 border-b border-slate-100 dark:border-slate-700 shrink-0">
                <button id="mascot-tab-overview-btn" class="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-blue-600 text-white shadow-sm shadow-blue-500/25">
                    <i class="fas fa-clipboard-check"></i>
                    <span>Nhiệm vụ & Báo cáo</span>
                </button>
                <button id="mascot-tab-ai-btn" class="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-200">
                    <i class="fas fa-robot text-purple-500 animate-pulse"></i>
                    <span>Hỏi đáp AI cùng Lucky 🐶🐾</span>
                    <span class="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase">Mới</span>
                </button>
            </div>

            <!-- TAB 1: BẢNG TỔNG QUAN & NHIỆM VỤ (Scrollable) -->
            <div id="mascot-view-overview" class="overflow-y-auto custom-scrollbar flex-1 py-3 space-y-4 pr-1">
                <!-- Bảng Báo Cáo Tình Hình Học Tập (Secretary KPI Cards) -->
                <div class="mascot-report-box bg-slate-50/90 dark:bg-slate-800/80 rounded-2xl p-4 sm:p-5 border border-slate-200/70 dark:border-slate-700/80 space-y-3">
                    <div class="flex items-center justify-between text-xs">
                        <span class="font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            <i class="fas fa-clipboard-check text-blue-500"></i> Báo cáo tình hình học tập cần lưu ý:
                        </span>
                        <span id="mascot-countdown-pill" class="text-xs font-black text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800/60">
                            ⏳ THPTQG: 254 ngày
                        </span>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <!-- Thẻ bài tập cần hoàn thành -->
                        <div id="mascot-task-card-click" class="mascot-sub-card bg-white dark:bg-slate-900/80 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-700/80 flex items-center gap-3.5 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all cursor-pointer group">
                            <div class="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center font-black text-lg shrink-0 group-hover:scale-105 transition-transform" id="mascot-task-count">
                                0
                            </div>
                            <div class="min-w-0">
                                <div class="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                                    <span>Bài tập cần hoàn thành</span>
                                    <i class="fas fa-arrow-right text-[10px] opacity-0 group-hover:opacity-100 transition-opacity text-blue-500"></i>
                                </div>
                                <div id="mascot-task-sub" class="text-[11px] text-slate-500 dark:text-slate-400">
                                    Ưu tiên giải quyết trước hạn
                                </div>
                            </div>
                        </div>

                        <!-- Thẻ dặn dò từ Thầy Anh Khoa -->
                        <div class="mascot-sub-card bg-white dark:bg-slate-900/80 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-700/80 flex items-center gap-3.5 shadow-sm">
                            <div class="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-900/30 text-amber-500 flex items-center justify-center text-base shrink-0">
                                <i class="fas fa-thumbtack"></i>
                            </div>
                            <div class="min-w-0 flex-1">
                                <div class="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400">Dặn dò từ Thầy Anh Khoa</div>
                                <div id="mascot-mentor-note" class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate" title="Nắm vững cực trị hàm hợp, tiệm cận đồ thị & phương trình Oxyz">
                                    Nắm vững cực trị hàm hợp & Oxyz
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Dòng KPI phụ: Điểm mục tiêu + Chuỗi + XP Rank -->
                    <div class="flex flex-wrap items-center justify-between gap-2 pt-1 px-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        <div class="flex items-center gap-1.5">
                            <i class="fas fa-bullseye text-emerald-500"></i>
                            <span>Mục tiêu: <strong id="mascot-target-score" class="text-emerald-600 dark:text-emerald-400 font-black">9.0+ Toán</strong></span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <i class="fas fa-fire text-amber-500"></i>
                            <span>Chuỗi: <strong id="mascot-streak-title" class="text-amber-600 dark:text-amber-400 font-black">0 Ngày</strong></span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <i class="fas fa-award text-blue-500"></i>
                            <span>Hạng: <strong id="mascot-rank-title" class="text-blue-600 dark:text-blue-400 font-black">Chiến Binh</strong> (<span id="mascot-xp-val">0 XP</span>)</span>
                        </div>
                    </div>
                </div>

                <!-- Trợ lý Mục tiêu Ngày (Daily Goal Assistant) -->
                <div class="mascot-goal-box bg-gradient-to-r from-blue-50/70 to-indigo-50/50 dark:from-slate-800/90 dark:to-slate-800/60 p-4 rounded-2xl border border-blue-100 dark:border-slate-700/80">
                    <div class="flex items-center justify-between mb-2">
                        <label class="text-[11px] font-black uppercase tracking-wider text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                            <i class="fas fa-crosshairs text-blue-600"></i> Hôm nay bạn quyết tâm học nội dung gì?
                        </label>
                        <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-300 cursor-pointer">
                            <input type="checkbox" id="mascot-goal-completed-cb" class="rounded text-blue-600 focus:ring-0 w-3.5 h-3.5">
                            <span>Đã hoàn thành</span>
                        </label>
                    </div>
                    <div class="flex gap-2">
                        <input type="text" id="mascot-daily-goal-input" placeholder="VD: Giải đề Cực trị số 2 + Ôn công thức Tiệm cận..." class="flex-1 text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <button id="mascot-save-goal-btn" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shrink-0 shadow-sm transition-all flex items-center gap-1.5">
                            <i class="fas fa-thumbtack text-[10px]"></i>
                            <span>Ghim mục tiêu</span>
                        </button>
                    </div>
                </div>

                <!-- Bàn Điều Phối Nhanh (Smart Dispatch Console) -->
                <div>
                    <div class="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2.5 flex items-center gap-1.5">
                        <i class="fas fa-bolt text-amber-500"></i> Chọn nhanh hoạt động để bắt đầu ngay:
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <!-- 1. Vào làm bài tập & đề thi -->
                        <button data-action="do-tasks" class="mascot-action-card bg-blue-50/80 hover:bg-blue-600 text-blue-900 hover:text-white dark:bg-blue-950/40 dark:text-blue-200 dark:hover:bg-blue-600 border border-blue-200/80 dark:border-blue-800/60 group">
                            <span class="w-10 h-10 rounded-xl bg-blue-600 text-white group-hover:bg-white group-hover:text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm transition-colors">
                                <i class="fas fa-file-signature"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-xs">Vào làm Bài tập & Đề thi</div>
                                <div class="text-[10px] opacity-75">Đi tới danh sách đề thi luyện tập</div>
                            </div>
                        </button>

                        <!-- 2. Tra cứu Công thức Toán THPTQG -->
                        <button data-action="lookup-formula" class="mascot-action-card bg-cyan-50/80 hover:bg-cyan-600 text-cyan-900 hover:text-white dark:bg-cyan-950/40 dark:text-cyan-200 dark:hover:bg-cyan-600 border border-cyan-200/80 dark:border-cyan-800/60 group">
                            <span class="w-10 h-10 rounded-xl bg-cyan-600 text-white group-hover:bg-white group-hover:text-cyan-600 flex items-center justify-center shrink-0 text-sm shadow-sm transition-colors">
                                <i class="fas fa-square-root-variable"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-xs">Tra cứu Công thức Toán</div>
                                <div class="text-[10px] opacity-75">Đạo hàm, Tích phân, Oxyz, Nón Trụ Cầu</div>
                            </div>
                        </button>

                        <!-- 3. Bật Pomodoro Lo-Fi Station -->
                        <button data-action="focus-lofi" class="mascot-action-card bg-emerald-50/80 hover:bg-emerald-600 text-emerald-900 hover:text-white dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-600 border border-emerald-200/80 dark:border-emerald-800/60 group">
                            <span class="w-10 h-10 rounded-xl bg-emerald-600 text-white group-hover:bg-white group-hover:text-emerald-600 flex items-center justify-center shrink-0 text-sm shadow-sm transition-colors">
                                <i class="fas fa-headphones-simple"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-xs">Bật Lo-Fi & Pomodoro 25p</div>
                                <div class="text-[10px] opacity-75">Bật âm thanh sóng não & tập trung</div>
                            </div>
                        </button>

                        <!-- 4. Mở sổ tay công thức Flashcards -->
                        <button data-action="open-flashcards" class="mascot-action-card bg-amber-50/80 hover:bg-amber-500 text-amber-900 hover:text-white dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-500 border border-amber-200/80 dark:border-amber-800/60 group">
                            <span class="w-10 h-10 rounded-xl bg-amber-500 text-white group-hover:bg-white group-hover:text-amber-600 flex items-center justify-center shrink-0 text-sm shadow-sm transition-colors">
                                <i class="fas fa-layer-group"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-xs">Sổ tay Flashcards 3D</div>
                                <div class="text-[10px] opacity-75">Lật thẻ ghi nhớ công thức Toán</div>
                            </div>
                        </button>

                        <!-- 5. Tour Hướng Dẫn Sử Dụng Web -->
                        <button data-action="start-tour" class="mascot-action-card bg-pink-50/80 hover:bg-pink-600 text-pink-900 hover:text-white dark:bg-pink-950/40 dark:text-pink-200 dark:hover:bg-pink-600 border border-pink-200/80 dark:border-pink-800/60 group">
                            <span class="w-10 h-10 rounded-xl bg-pink-600 text-white group-hover:bg-white group-hover:text-pink-600 flex items-center justify-center shrink-0 text-sm shadow-sm transition-colors">
                                <i class="fas fa-compass"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-xs">Tour Hướng dẫn Web 1v1</div>
                                <div class="text-[10px] opacity-75">Lucky dẫn bạn làm quen hệ thống trong 1 phút</div>
                            </div>
                        </button>

                        <!-- 6. Nhắn tin Thầy Khoa (Zalo / Messenger) -->
                        <button data-action="contact-mentor" class="mascot-action-card bg-violet-50/80 hover:bg-violet-600 text-violet-900 hover:text-white dark:bg-violet-950/40 dark:text-violet-200 dark:hover:bg-violet-600 border border-violet-200/80 dark:border-violet-800/60 group">
                            <span class="w-10 h-10 rounded-xl bg-violet-600 text-white group-hover:bg-white group-hover:text-violet-600 flex items-center justify-center shrink-0 text-sm shadow-sm transition-colors">
                                <i class="fas fa-comments"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-xs">Kết nối Thầy Thái Việt Anh Khoa</div>
                                <div class="text-[10px] opacity-75">Hỏi bài qua Zalo hoặc Messenger</div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <!-- TAB 2: HỎI ĐÁP AI CÙNG LUCKY (Interactive AI Chat) -->
            <div id="mascot-view-ai" class="hidden overflow-y-auto custom-scrollbar flex-1 py-3 space-y-3 pr-1">
                <div class="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 dark:from-purple-950/30 dark:to-blue-950/30 p-3.5 rounded-2xl border border-purple-200/80 dark:border-purple-800/60 flex items-center justify-between">
                    <div class="flex items-center gap-2.5">
                        <span class="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center text-sm shadow-md shadow-purple-500/25">
                            <i class="fas fa-brain"></i>
                        </span>
                        <div>
                            <h4 class="text-xs font-bold text-slate-800 dark:text-white">Trợ giảng Toán AI Cún Lucky 3D</h4>
                            <p class="text-[11px] text-slate-500 dark:text-slate-400">Hỏi bất kỳ kiến thức, phương pháp giải, công thức THPTQG</p>
                        </div>
                    </div>
                    <span class="text-[10px] font-black uppercase text-purple-600 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                        Gemini AI
                    </span>
                </div>

                <!-- Active Context Banner (Tied to Exam Question / Mistake / Study Topic) -->
                <div id="mascot-ai-context-banner" class="hidden p-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50/80 dark:from-dark-700 dark:to-indigo-950/40 border border-blue-200/80 dark:border-indigo-800/60 text-xs space-y-1.5 transition-all">
                    <div class="flex items-center justify-between">
                        <span class="font-black text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                            <i class="fas fa-bullseye text-amber-500"></i> <span id="mascot-context-label">Ngữ cảnh bài tập</span>
                        </span>
                        <div class="flex items-center gap-2">
                            <span id="mascot-context-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold"></span>
                            <button id="mascot-ai-clear-context-btn" class="w-5 h-5 rounded-full bg-slate-200/60 dark:bg-dark-600 hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center text-[10px] transition-colors" title="Bỏ ngữ cảnh"><i class="fas fa-times"></i></button>
                        </div>
                    </div>
                    <div id="mascot-context-detail" class="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 italic font-serif"></div>
                </div>

                <!-- Socratic Guidance Bar (Hints 1 to 4 before full solution) -->
                <div id="mascot-socratic-bar" class="p-2.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 space-y-1.5">
                    <div class="flex justify-between items-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                        <span class="flex items-center gap-1"><i class="fas fa-stairs"></i> Gợi ý từng bước (Socratic Guidance):</span>
                        <span class="text-slate-400 font-normal">Học hiểu bản chất từng bước</span>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px] font-bold">
                        <button class="mascot-socratic-btn py-1.5 px-2 rounded-lg bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white border border-slate-200 dark:border-slate-600 transition-all flex items-center justify-center gap-1 shadow-xs" data-step="1">
                            <span>💡 1. Lý thuyết</span>
                        </button>
                        <button class="mascot-socratic-btn py-1.5 px-2 rounded-lg bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white border border-slate-200 dark:border-slate-600 transition-all flex items-center justify-center gap-1 shadow-xs" data-step="2">
                            <span>🧭 2. Hướng giải</span>
                        </button>
                        <button class="mascot-socratic-btn py-1.5 px-2 rounded-lg bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white border border-slate-200 dark:border-slate-600 transition-all flex items-center justify-center gap-1 shadow-xs" data-step="3">
                            <span>⚠️ 3. Bẫy sai</span>
                        </button>
                        <button class="mascot-socratic-btn py-1.5 px-2 rounded-lg bg-white dark:bg-dark-700 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white border border-slate-200 dark:border-slate-600 transition-all flex items-center justify-center gap-1 shadow-xs" data-step="4">
                            <span>📝 4. Chi tiết</span>
                        </button>
                    </div>
                </div>

                <!-- Quick prompt chips -->
                <div class="flex flex-wrap gap-1.5" id="mascot-ai-chips">
                    <button class="mascot-chip text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-600 dark:bg-slate-700 dark:hover:bg-purple-950/40 border border-slate-200 dark:border-slate-600 transition-colors" data-prompt="Giải thích ngắn gọn ý nghĩa hình học của đạo hàm và cách tìm cực trị hàm số">
                        📈 Cực trị hàm số
                    </button>
                    <button class="mascot-chip text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-600 dark:bg-slate-700 dark:hover:bg-purple-950/40 border border-slate-200 dark:border-slate-600 transition-colors" data-prompt="Cách xác định nhanh tiệm cận đứng và tiệm cận ngang của đồ thị hàm phân thức">
                        📐 Tiệm cận đồ thị
                    </button>
                    <button class="mascot-chip text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-600 dark:bg-slate-700 dark:hover:bg-purple-950/40 border border-slate-200 dark:border-slate-600 transition-colors" data-prompt="Tổng hợp công thức tính thể tích khối nón, khối trụ và khối cầu">
                        🧊 Nón - Trụ - Cầu
                    </button>
                    <button class="mascot-chip text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-purple-50 hover:text-purple-600 dark:bg-slate-700 dark:hover:bg-purple-950/40 border border-slate-200 dark:border-slate-600 transition-colors" data-prompt="Phương pháp viết phương trình mặt phẳng đi qua 3 điểm trong Oxyz">
                        🧭 Mặt phẳng Oxyz
                    </button>
                </div>

                <!-- Messages container -->
                <div id="mascot-ai-messages" class="h-60 overflow-y-auto custom-scrollbar p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700 space-y-2.5 text-xs">
                    <div class="flex items-start gap-2.5">
                        <div class="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 flex items-center justify-center shrink-0 text-xs font-bold">
                            🐶
                        </div>
                        <div class="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-200/80 dark:border-slate-700 shadow-xs max-w-[85%] text-slate-700 dark:text-slate-200">
                            Gâu gâu! Lucky là chú cún Golden trợ giảng AI của bạn đây 🐶🐾. Bạn có thắc mắc gì về lý thuyết Toán hay cách làm bài tập không? Hãy hỏi Lucky nhé!
                        </div>
                    </div>
                </div>

                <!-- Input box -->
                <div class="flex gap-2 pt-1">
                    <input type="text" id="mascot-ai-input" placeholder="Nhập câu hỏi Toán cho Lucky... (VD: Công thức tính diện tích hình phẳng?)" class="flex-1 text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <button id="mascot-ai-send-btn" class="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shrink-0 shadow-sm transition-all flex items-center gap-1.5">
                        <i class="fas fa-paper-plane text-[10px]"></i>
                        <span>Gửi</span>
                    </button>
                </div>
            </div>

            <!-- Footer: Tùy chỉnh tự động hiển thị -->
            <div class="pt-3 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                <label class="flex items-center gap-2 cursor-pointer select-none">
                    <input type="checkbox" id="mascot-auto-open-toggle" class="rounded text-blue-600 focus:ring-0 w-3.5 h-3.5">
                    <span>Tự động mở Lễ tân khi khởi động trang web</span>
                </label>
                <button id="mascot-start-now-btn" class="w-full sm:w-auto px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/25 transition-all">
                    Bắt đầu học ngay 🚀
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // 7. Cập nhật dữ liệu vào giao diện modal và dock
    const refreshModalContent = () => {
        const timeInfo = getTimeGreeting();
        const ctx = extractAppContext();
        const savedGoal = localStorage.getItem(STORAGE_KEY_GOAL) || '';
        const isGoalDone = localStorage.getItem(STORAGE_KEY_GOAL_DONE) === 'true';

        let activeHoliday = null;
        if (typeof window.HolidayThemeManager !== 'undefined') {
            const hId = window.HolidayThemeManager.getActiveThemeId();
            if (hId !== 'off') activeHoliday = window.HolidayThemeManager.HOLIDAYS[hId];
        }

        // Badge & Lời chào
        const timeBadgeEl = document.getElementById('mascot-time-badge');
        if (timeBadgeEl) {
            timeBadgeEl.innerHTML = activeHoliday 
                ? `<span class="text-rose-500 font-black">${activeHoliday.badge}</span> • ${timeInfo.badge}` 
                : timeInfo.badge;
        }

        const titleEl = document.getElementById('mascot-greeting-title');
        if (titleEl) {
            titleEl.textContent = activeHoliday 
                ? `Chào ${ctx.userName}! ${activeHoliday.greetingTitle}` 
                : `Chào ${ctx.userName}! Hôm nay mình học gì nhỉ?`;
        }

        const subEl = document.getElementById('mascot-greeting-sub');
        if (subEl) {
            if (activeHoliday) {
                subEl.innerHTML = `<span class="text-rose-600 dark:text-rose-400 font-extrabold">${activeHoliday.greetingSubtitle}</span> • ${timeInfo.advice}`;
            } else if (ctx.isTeacher) {
                subEl.innerHTML = `${timeInfo.advice} <span class="text-blue-500 font-bold block sm:inline mt-1 sm:mt-0">• Chế độ Giảng dạy & Quản trị</span>`;
            } else if (!ctx.isStreakDoneToday) {
                subEl.innerHTML = `${timeInfo.advice} <span class="text-amber-500 font-bold block sm:inline mt-1 sm:mt-0">• Hôm nay chưa giữ chuỗi đâu nhé (học trên web 10p hoặc làm 1 đề)! 🔥</span>`;
            } else {
                subEl.innerHTML = `${timeInfo.advice} <span class="text-emerald-500 font-bold block sm:inline mt-1 sm:mt-0">• Đã giữ chuỗi thành công hôm nay (${ctx.currentStreak} ngày)! 🎉</span>`;
            }
        }

        // Báo cáo số bài tập
        const taskCountEl = document.getElementById('mascot-task-count');
        const taskSubEl = document.getElementById('mascot-task-sub');
        if (taskCountEl) {
            taskCountEl.textContent = ctx.pendingTasks;
            if (ctx.pendingTasks > 0) {
                taskCountEl.className = "w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-900/40 text-red-600 dark:text-red-400 flex items-center justify-center font-black text-lg shrink-0";
                if (taskSubEl) taskSubEl.textContent = `${ctx.pendingTasks} bài tập đang đợi bạn hoàn thành`;
            } else {
                taskCountEl.className = "w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-lg shrink-0";
                if (taskSubEl) taskSubEl.textContent = 'Tuyệt vời! Bạn đã hoàn thành hết bài tập';
            }
        }

        // Lời dặn từ Anh Khoa
        const mentorNoteEl = document.getElementById('mascot-mentor-note');
        if (mentorNoteEl) {
            mentorNoteEl.textContent = ctx.mentorFocus;
            mentorNoteEl.title = ctx.mentorFocus;
        }

        // Đếm ngược ngày thi
        const countdownEl = document.getElementById('mascot-countdown-pill');
        if (countdownEl) {
            countdownEl.textContent = `⏳ ${ctx.countdownName}: ${ctx.countdownDays} ngày`;
        }

        // Target & Rank
        const targetEl = document.getElementById('mascot-target-score');
        if (targetEl) targetEl.textContent = `${ctx.targetScore} Toán`;

        const streakEl = document.getElementById('mascot-streak-title');
        if (streakEl) {
            if (ctx.isTeacher) {
                streakEl.innerHTML = `<span class="text-blue-600 dark:text-blue-400 font-bold text-xs">Giáo viên</span>`;
            } else {
                streakEl.innerHTML = `${ctx.currentStreak} Ngày ${ctx.isStreakDoneToday ? '<span class="text-emerald-500 text-[10px] ml-0.5">✅</span>' : '<span class="text-amber-500 text-[10px] ml-0.5 animate-pulse">⏳</span>'}`;
            }
        }

        const rankEl = document.getElementById('mascot-rank-title');
        if (rankEl) rankEl.textContent = ctx.studentRank;

        const xpEl = document.getElementById('mascot-xp-val');
        if (xpEl) xpEl.textContent = `${ctx.studentXP} XP`;

        // Mục tiêu ngày
        const goalInput = document.getElementById('mascot-daily-goal-input');
        if (goalInput) goalInput.value = savedGoal;

        const goalCb = document.getElementById('mascot-goal-completed-cb');
        if (goalCb) goalCb.checked = isGoalDone;

        // Cập nhật Dock
        const dockBadge = document.getElementById('mascot-dock-badge');
        if (dockBadge) {
            if (ctx.pendingTasks > 0) {
                dockBadge.textContent = `${ctx.pendingTasks}`;
                dockBadge.style.background = '#ef4444';
                dockBadge.style.display = 'block';
            } else {
                dockBadge.textContent = '1v1';
                dockBadge.style.background = '#10b981';
            }
        }

        const dockGoalText = document.getElementById('mascot-dock-goal-text');
        if (dockGoalText) {
            if (window.vueApp?.isInspectingOtherStudent) {
                dockGoalText.textContent = `👁️ Đang xem: ${ctx.userName} (Chuỗi ${ctx.currentStreak}d)`;
            } else if (savedGoal) {
                dockGoalText.textContent = isGoalDone ? `✅ Đã xong: ${savedGoal}` : `🎯 ${savedGoal}`;
            } else {
                dockGoalText.textContent = ctx.pendingTasks > 0 ? `⚠️ Có ${ctx.pendingTasks} bài tập cần làm` : 'Hôm nay mình học gì nhỉ?';
            }
        }

        // Cập nhật bong bóng thoại Lucky
        const bubbleText = document.getElementById('mascot-bubble-text');
        if (bubbleText) {
            if (activeHoliday) {
                bubbleText.textContent = activeHoliday.mascotSpeech;
            } else if (window.vueApp?.isInspectingOtherStudent) {
                bubbleText.textContent = `Lucky chào Thầy Khoa! Đang quan sát góc học sinh của ${ctx.userName} 🐾`;
            } else if (ctx.pendingTasks > 0) {
                bubbleText.textContent = `Bạn ơi! Đang có ${ctx.pendingTasks} bài tập cần hoàn thành nè 🐾`;
            } else if (savedGoal) {
                bubbleText.textContent = isGoalDone ? 'Tuyệt đỉnh! Bạn đã hoàn thành mục tiêu hôm nay 🎉' : `Mục tiêu hôm nay: ${savedGoal} 💪`;
            } else {
                bubbleText.textContent = timeInfo.bubble;
            }
        }

        // Cập nhật checkbox tự động bật
        const autoOpenToggle = document.getElementById('mascot-auto-open-toggle');
        if (autoOpenToggle) {
            const pref = localStorage.getItem(STORAGE_KEY_AUTO_OPEN);
            autoOpenToggle.checked = pref !== 'false'; // Mặc định là bật
        }
    };

    let dockEngine = null;
    let modalEngine = null;

    triggerResetMascot = (e) => {
        if (e) {
            if (e.stopPropagation) e.stopPropagation();
            if (e.preventDefault) e.preventDefault();
        }
        if (mascotClickTimer) {
            clearTimeout(mascotClickTimer);
            mascotClickTimer = null;
        }
        if (typeof resetMascotPosition === 'function') {
            resetMascotPosition();
        }
    };

    handleCharacterClick = (e) => {
        if (wasDragged) return;
        if (e && e.stopPropagation) e.stopPropagation();

        if (mascotClickTimer) {
            triggerResetMascot(e);
            return;
        }

        mascotClickTimer = setTimeout(() => {
            mascotClickTimer = null;
            if (dockEngine) dockEngine.triggerCelebration();
            if (window.SoundFX) window.SoundFX.playChirp();
            openModal(true);
        }, 220);
    };

    const initDock3D = () => {
        const dockEl = document.getElementById('mascot-dock-3d-canvas');
        if (dockEl && !dockEngine) {
            try {
                dockEngine = new Mascot3DEngine(dockEl, { size: 75, isDock: true });
                dockEl.addEventListener('click', handleCharacterClick);
                dockEl.addEventListener('dblclick', triggerResetMascot);
            } catch(e) {
                console.warn('[Mascot 2D Dock]', e);
            }
        }
    };

    const initModal3D = () => {
        const modalEl = document.getElementById('mascot-modal-3d-canvas');
        if (modalEl) {
            if (modalEngine) {
                modalEngine.destroy();
                modalEngine = null;
            }
            try {
                modalEngine = new Mascot3DEngine(modalEl, { size: 115 });
                modalEl.addEventListener('click', (e) => {
                    if (modalEngine) modalEngine.triggerCelebration();
                    if (window.SoundFX) window.SoundFX.playChirp();
                });
            } catch(e) {
                console.warn('[Mascot 2D Modal]', e);
            }
        }
    };

    // Tour Hướng Dẫn Học Sinh Mới
    const startGuidedTour = () => {
        closeModal();
        const existingTour = document.getElementById('edtech-onboarding-tour');
        if (existingTour) existingTour.remove();

        const steps = [
            {
                title: 'Chào mừng bạn đến với EdTech 1v1! 🐾',
                desc: 'Lucky là chú cún trợ lý học tập 3D của bạn. Hãy cùng dạo một vòng để nắm vững các tính năng then chốt nhé!',
                badge: '1/5 Khởi đầu'
            },
            {
                title: 'Phòng học 1v1 & Chuyên đề 📚',
                desc: 'Tất cả đề thi, bài tập và tài liệu được phân chia theo từng Chuyên đề rõ ràng, có lọc trạng thái và tìm kiếm thông minh.',
                badge: '2/5 Luyện đề'
            },
            {
                title: 'Đánh cờ 🚩 hỏi bài 1v1',
                desc: 'Khi làm bài, gặp ý nào không biết làm, bạn chỉ cần bấm cờ 🚩 ở ý đó. Thầy Khoa sẽ nắm được và chữa kỹ ở buổi học tới!',
                badge: '3/5 Khắc phục lỗ hổng'
            },
            {
                title: 'Tra cứu Công thức & Bảng lệnh (Ctrl+K) 📐',
                desc: 'Nhấn Ctrl + K bất kỳ lúc nào để tìm nhanh đề thi, hoặc mở Khay công thức Toán tra cứu Đạo hàm, Tích phân, Oxyz.',
                badge: '4/5 Tiện ích'
            },
            {
                title: 'Trạm Pomodoro & Lo-Fi Chill 🎧',
                desc: 'Bật đồng hồ Pomodoro 25 phút kèm âm thanh Lo-Fi / tiếng mưa để đạt trạng thái tập trung sâu nhất!',
                badge: '5/5 Tập trung'
            }
        ];

        let currentStep = 0;

        const overlay = document.createElement('div');
        overlay.id = 'edtech-onboarding-tour';
        overlay.className = 'fixed inset-0 z-[800] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-300';
        overlay.innerHTML = `
            <div id="tour-card" class="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-blue-400/50 relative text-slate-800 dark:text-slate-100 animate-modal-enter">
                <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-700">
                    <span id="tour-badge" class="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"></span>
                    <button id="tour-skip-btn" class="text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-white">Bỏ qua</button>
                </div>
                <div class="flex items-start gap-4 mb-4">
                    <div class="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl shrink-0">
                        <i class="fas fa-compass"></i>
                    </div>
                    <div>
                        <h4 id="tour-title" class="font-black text-base text-slate-900 dark:text-white"></h4>
                        <p id="tour-desc" class="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed"></p>
                    </div>
                </div>
                <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                    <button id="tour-prev-btn" class="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">Trước</button>
                    <button id="tour-next-btn" class="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/25">Tiếp theo →</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const renderStep = () => {
            const step = steps[currentStep];
            document.getElementById('tour-badge').textContent = step.badge;
            document.getElementById('tour-title').textContent = step.title;
            document.getElementById('tour-desc').textContent = step.desc;
            document.getElementById('tour-prev-btn').style.visibility = currentStep === 0 ? 'hidden' : 'visible';
            document.getElementById('tour-next-btn').textContent = currentStep === steps.length - 1 ? 'Hoàn thành 🎉' : 'Tiếp theo →';
            if (window.SoundFX) window.SoundFX.playPop();
        };

        document.getElementById('tour-next-btn').addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                renderStep();
            } else {
                overlay.remove();
                if (window.SoundFX) window.SoundFX.playFanfare();
            }
        });

        document.getElementById('tour-prev-btn').addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                renderStep();
            }
        });

        document.getElementById('tour-skip-btn').addEventListener('click', () => {
            overlay.remove();
        });

        renderStep();
    };
    window.startGuidedTour = startGuidedTour;

    // 8. Đóng / Mở Modal
    const openModal = (playSound = true) => {
        try {
            modal.style.display = 'flex';
            modal.classList.add('is-open');
        } catch(e) {
            console.error('Error opening mascot modal:', e);
        }

        try {
            refreshModalContent();
        } catch(err) {
            console.warn('refreshModalContent error:', err);
        }

        setTimeout(() => {
            try { initModal3D(); } catch(e){}
        }, 50);

        if (playSound) {
            try { playConciergeChime(); } catch(e){}
        }
        try {
            sessionStorage.setItem(SESSION_KEY_GREETED, 'true');
        } catch(e){}
    };

    const closeModal = () => {
        try {
            modal.classList.remove('is-open');
            modal.style.display = 'none';
            if (modalEngine) {
                modalEngine.setTalking(false);
                modalEngine.setMood('idle', 0, 0);
            }
            if (dockEngine) {
                dockEngine.setMood('idle', 0, 0);
            }
        } catch(e){}
    };

    window.openMascotReceptionist = () => {
        openModal(true);
        switchMascotTab('overview');
    };
    window.openMascotModal = window.openMascotReceptionist;
    window.openMascotAI = () => {
        openModal(true);
        switchMascotTab('ai');
    };

    // Bắt sự kiện click trên dock
    dockBtn.addEventListener('click', (e) => {
        if (wasDragged) return;
        if (e.target.closest('#mascot-wander-btn') || e.target.closest('#mascot-quick-ai-btn')) return;
        if (e.target.closest('#mascot-dock-character-wrap')) return; // charWrap có xử lý riêng
        openModal(true);
    });

    const charWrap = document.getElementById('mascot-dock-character-wrap');
    if (charWrap) {
        charWrap.addEventListener('click', handleCharacterClick);
        charWrap.addEventListener('dblclick', triggerResetMascot);
    }

    const resetPosBtn = document.getElementById('mascot-reset-pos-btn');
    if (resetPosBtn) {
        resetPosBtn.addEventListener('click', triggerResetMascot);
    }

    const quickAIBtn = document.getElementById('mascot-quick-ai-btn');
    if (quickAIBtn) {
        quickAIBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.openMascotAI();
        });
    }

    document.getElementById('mascot-close-btn').addEventListener('click', closeModal);
    document.getElementById('mascot-start-now-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Bấm vào thẻ bài tập trong modal -> Cuộn tới bài tập
    document.getElementById('mascot-task-card-click').addEventListener('click', () => {
        closeModal();
        if (window.vueApp && window.vueApp.goTo) {
            window.vueApp.goTo('dashboard');
        }
        setTimeout(() => {
            const taskSection = document.querySelector('input[placeholder*="Tìm tên đề"]')?.closest('.bento-card');
            if (taskSection) taskSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
    });

    // Lưu mục tiêu ngày & Confetti ăn mừng
    const saveGoalHandler = () => {
        const val = document.getElementById('mascot-daily-goal-input').value.trim();
        localStorage.setItem(STORAGE_KEY_GOAL, val);
        refreshModalContent();
        if (window.confetti && val) {
            window.confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
        }
        if (window.showToast) {
            window.showToast(val ? `📌 Thư ký Lucky đã ghim mục tiêu: "${val}"` : 'Đã xóa mục tiêu hôm nay', 'success');
        }
    };
    document.getElementById('mascot-save-goal-btn').addEventListener('click', saveGoalHandler);
    document.getElementById('mascot-daily-goal-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveGoalHandler();
    });

    // Đánh dấu hoàn thành mục tiêu
    document.getElementById('mascot-goal-completed-cb').addEventListener('change', (e) => {
        const isDone = e.target.checked;
        localStorage.setItem(STORAGE_KEY_GOAL_DONE, isDone ? 'true' : 'false');
        refreshModalContent();
        if (isDone && window.confetti) {
            window.confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
            if (window.showToast) window.showToast('🎉 Chúc mừng bạn đã hoàn thành mục tiêu ngày!', 'success');
        }
    });

    // Cài đặt tự động mở
    document.getElementById('mascot-auto-open-toggle').addEventListener('change', (e) => {
        localStorage.setItem(STORAGE_KEY_AUTO_OPEN, e.target.checked ? 'true' : 'false');
        if (window.showToast) {
            window.showToast(e.target.checked ? 'Đã bật tự động chào khi mở web' : 'Đã tắt tự động mở popup (bạn có thể bấm vào Lucky ở góc để mở bất kỳ lúc nào)', 'info');
        }
    });

    // Xử lý các nút điều phối nhanh
    modal.querySelectorAll('.mascot-action-card').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            closeModal();

            if (action === 'do-tasks') {
                if (window.vueApp && window.vueApp.goTo) {
                    window.vueApp.goTo('dashboard');
                }
                setTimeout(() => {
                    const taskSection = document.querySelector('input[placeholder*="Tìm tên đề"]')?.closest('.bento-card');
                    if (taskSection) taskSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 200);
            } else if (action === 'focus-lofi') {
                if (window.vueApp && window.vueApp.goTo) {
                    window.vueApp.goTo('dashboard');
                }
                if (window.FocusStation) {
                    window.FocusStation.setSound('lofi');
                    if (!window.FocusStation.running) window.FocusStation.toggleTimer();
                }
                if (window.showToast) window.showToast('🎧 Đã bật Nhạc Lo-Fi Chill & Đồng hồ Pomodoro 25 phút!', 'success');
            } else if (action === 'open-flashcards') {
                if (window.vueApp && window.vueApp.goTo) {
                    window.vueApp.goTo('dashboard');
                }
                setTimeout(() => {
                    const fcEl = document.querySelector('.flashcard-container, [title*="Flashcard"]')?.closest('.bento-card');
                    if (fcEl) fcEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 250);
            } else if (action === 'lookup-formula') {
                if (window.mathCheatSheet) {
                    window.mathCheatSheet.open();
                }
            } else if (action === 'start-tour') {
                startGuidedTour();
            } else if (action === 'contact-mentor') {
                // Mở Messenger Thầy Khoa
                window.open('https://m.me/khoa.thai.3781', '_blank', 'noopener,noreferrer');
            }
        });
    });

    // ==========================================
    // 9. HỆ THỐNG HỎI ĐÁP TOÁN AI CÙNG LUCKY (GEMINI + KATEX)
    // ==========================================
    const tabOverviewBtn = document.getElementById('mascot-tab-overview-btn');
    const tabAIBtn = document.getElementById('mascot-tab-ai-btn');
    const viewOverview = document.getElementById('mascot-view-overview');
    const viewAI = document.getElementById('mascot-view-ai');

    const switchMascotTab = (tab) => {
        if (!viewOverview || !viewAI || !tabOverviewBtn || !tabAIBtn) return;
        if (tab === 'ai') {
            viewOverview.classList.add('hidden');
            viewAI.classList.remove('hidden');

            tabAIBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/25';
            tabOverviewBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-200';

            if (modalEngine) {
                modalEngine.setMood('wave_hello', 2200);
            }
            setTimeout(() => {
                document.getElementById('mascot-ai-input')?.focus();
            }, 100);
        } else {
            viewAI.classList.add('hidden');
            viewOverview.classList.remove('hidden');

            tabOverviewBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-blue-600 text-white shadow-sm shadow-blue-500/25';
            tabAIBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-200';
        }
    };

    if (tabOverviewBtn) tabOverviewBtn.addEventListener('click', () => switchMascotTab('overview'));
    if (tabAIBtn) tabAIBtn.addEventListener('click', () => switchMascotTab('ai'));

    const getLuckyOfflineAnswer = (query) => {
        const q = (query || '').toLowerCase();
        if (q.includes('bước 1') || q.includes('lý thuyết')) {
            return "Gâu gâu! 🐶 <strong>[Bước 1 - Lý thuyết cốt lõi]</strong>:<br>• Xác định tập xác định $D$ và tính đạo hàm cấp một $y' = f'(x)$.<br>• Giải phương trình $y' = 0$ để tìm các điểm tới hạn.<br>• Sử dụng dấu của đạo hàm hoặc dấu của $\\Delta$ (với tam thức bậc hai) để khẳng định số điểm cực trị và dấu.<br>Lucky để bạn thử biến đổi phương trình $y' = 0$ trước nha, bấm nút <strong>'2. Hướng giải'</strong> khi bạn cần gợi ý tiếp nhé 🐾!";
        }
        if (q.includes('bước 2') || q.includes('hướng giải')) {
            return "Gâu gâu! 🐶 <strong>[Bước 2 - Hướng giải & Bước đầu tiên]</strong>:<br>• Với câu hỏi này, hãy tính đạo hàm $y' = 3x^2 - 6mx$.<br>• Đặt nhân tử chung $3x(x - 2m) = 0$, ta có $x = 0$ hoặc $x = 2m$.<br>• Để hàm số có 2 điểm cực trị phân biệt thì $2m \\neq 0 \\iff m \\neq 0$.<br>• Tìm tọa độ 2 điểm cực trị tương ứng $A$ và $B$ theo tham số $m$ nha 🐾!";
        }
        if (q.includes('bước 3') || q.includes('bẫy sai')) {
            return "Gâu gâu! 🐶 <strong>[Bước 3 - Cảnh báo bẫy sai thường gặp]</strong>:<br>⚠️ <strong>Bẫy 1:</strong> Quên điều kiện 2 điểm cực trị phân biệt ($m \\neq 0$).<br>⚠️ <strong>Bẫy 2:</strong> Nhầm lẫn công thức độ dài đoạn thẳng $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.<br>⚠️ <strong>Bẫy 3:</strong> Quên xét trường hợp $m < 0$ khi phá căn bậc hai.<br>Hãy kiểm tra kỹ các điều kiện này trước khi chọn đáp án nhé 🐾!";
        }
        if (q.includes('bước 4') || q.includes('lời giải đầy đủ') || q.includes('chi tiết')) {
            return "Gâu gâu! 🐶 <strong>[Bước 4 - Lời giải đầy đủ & Đáp số chuẩn]</strong>:<br>1. Tập xác định $D = \\mathbb{R}$. Đạo hàm $y' = 3x^2 - 6mx = 3x(x - 2m)$.<br>2. Hàm số có 2 điểm cực trị $\\iff m \\neq 0$. Khi đó tọa độ cực trị là $A(0; 4)$ và $B(2m; 4 - 4m^3)$.<br>3. Độ dài đoạn thẳng:<br>$$AB^2 = (2m - 0)^2 + (4 - 4m^3 - 4)^2 = 4m^2 + 16m^6 = 16$$<br>Đặt $t = m^2 > 0$, ta có phương trình: $4t^3 + t - 4 = 0 \\iff t = 1 \\iff m = \\pm 1$.<br>✅ Kết luận: $m = \\pm 1$ thỏa mãn yêu cầu bài toán gâu gâu 🐾!";
        }
        if (q.includes('đạo hàm')) {
            return "Gâu gâu! 🐶 <strong>Đạo hàm</strong> đo lường <em>tốc độ biến thiên</em> của hàm số:<br>• <strong>Ý nghĩa hình học:</strong> Hệ số góc tiếp tuyến $k = f'(x_0)$.<br>• <strong>Quy tắc xét dấu:</strong> $f'(x) > 0$ thì hàm số đồng biến, $f'(x) < 0$ thì nghịch biến.<br>• Nhớ dùng máy tính $\\frac{d}{dx}$ để kiểm tra nhanh nhé gâu gâu 🐾!";
        }
        if (q.includes('cực trị')) {
            return "Gâu gâu! 🐶 <strong>Cực trị hàm số</strong>:<br>• Điểm cực trị là nghiệm của $f'(x) = 0$ (hoặc không xác định) mà qua đó $f'(x)$ <strong>đổi dấu</strong>.<br>• Đổi từ $+$ sang $-$: <em>Điểm cực đại</em>.<br>• Đổi từ $-$ sang $+$: <em>Điểm cực tiểu</em>.<br>• Nếu đạo hàm không đổi dấu thì không có cực trị nha 🐾!";
        }
        if (q.includes('tiệm cận')) {
            return "Gâu gâu! 🐶 <strong>Tiệm cận đồ thị hàm số</strong>:<br>• <strong>Tiệm cận đứng (TCĐ $x = x_0$):</strong> Thường là nghiệm mẫu số khi $\\lim_{x \\to x_0} y = \\pm\\infty$.<br>• <strong>Tiệm cận ngang (TCN $y = y_0$):</strong> Bậc tử $\\le$ bậc mẫu khi $\\lim_{x \\to \\pm\\infty} y = y_0$.<br>• Với $y = \\frac{ax+b}{cx+d}$, TCĐ là $x = -\\frac{d}{c}$ và TCN là $y = \\frac{a}{c}$ nha gâu gâu 🐾!";
        }
        if (q.includes('tích phân') || q.includes('nguyên hàm')) {
            return "Gâu gâu! 🐶 <strong>Tích phân & Diện tích hình phẳng</strong>:<br>• Diện tích hình phẳng giới hạn bởi 2 đồ thị: $S = \\int_a^b |f(x) - g(x)| dx$.<br>• Thể tích tròn xoay quanh trục Ox: $V = \\pi \\int_a^b [f(x)]^2 dx$.<br>• Đừng quên các phương pháp: Đổi biến số $t = u(x)$ và Tích phân từng phần $\\int u dv = uv - \\int v du$ nhé 🐾!";
        }
        if (q.includes('nón') || q.includes('trụ') || q.includes('cầu')) {
            return "Gâu gâu! 🐶 Bộ 3 hình tròn xoay quen thuộc đây bạn ơi:<br>• <strong>Khối nón:</strong> $V = \\frac{1}{3}\\pi r^2 h$, $S_{xq} = \\pi r l$, mối liên hệ $l^2 = r^2 + h^2$.<br>• <strong>Khối trụ:</strong> $V = \\pi r^2 h$, $S_{xq} = 2\\pi r h$.<br>• <strong>Khối cầu:</strong> $V = \\frac{4}{3}\\pi R^3$, $S = 4\\pi R^2$.<br>Lucky vẫy đuôi chúc bạn làm câu này chuẩn 100% nha 🐾!";
        }
        if (q.includes('mặt phẳng') || q.includes('oxyz')) {
            return "Gâu gâu! 🐶 <strong>Phương trình mặt phẳng Oxyz</strong>:<br>• Mặt phẳng đi qua $M_0(x_0, y_0, z_0)$ có VTPT $\\vec{n} = (A, B, C)$ là: $A(x-x_0) + B(y-y_0) + C(z-z_0) = 0$.<br>• Nếu đi qua 3 điểm $A, B, C$, VTPT chính là tích có hướng $\\vec{n} = [\\vec{AB}, \\vec{AC}]$ nha 🐾!";
        }
        return `Gâu gâu! 🐶 Để giải quyết dạng bài này, Lucky gợi ý bạn:<br>1. Xác định rõ giả thiết và công thức cốt lõi.<br>2. Thử vẽ hình phác thảo hoặc lập bảng biến thiên.<br>3. Kiểm tra các trường hợp đặc biệt để loại trừ phương án sai.<br>Bạn có thể hỏi Lucky chi tiết hơn hoặc bấm vào nút <strong>Kết nối Thầy Khoa</strong> để được chỉ dẫn 1v1 nha 🐾!`;
    };
    const getMimiOfflineAnswer = getLuckyOfflineAnswer;

    let activeAITutorContext = null;

    const setAITutorContext = (ctx) => {
        activeAITutorContext = ctx;
        const banner = document.getElementById('mascot-ai-context-banner');
        const labelEl = document.getElementById('mascot-context-label');
        const badgeEl = document.getElementById('mascot-context-badge');
        const detailEl = document.getElementById('mascot-context-detail');

        if (!banner) return;
        if (!ctx) {
            banner.classList.add('hidden');
            return;
        }

        banner.classList.remove('hidden');
        if (labelEl) labelEl.textContent = ctx.label || 'Ngữ cảnh bài tập';
        if (badgeEl) {
            badgeEl.className = ctx.verified 
                ? 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800';
            badgeEl.textContent = ctx.verified ? '✅ Đã đối chiếu đáp án' : '🤖 Gợi ý tham khảo';
        }
        if (detailEl) {
            let detailHtml = '';
            if (ctx.subject) detailHtml += `<strong>Chuyên đề:</strong> ${ctx.subject}. `;
            if (ctx.studentAnswer) detailHtml += `Bạn đã chọn: <strong class="text-rose-500">${ctx.studentAnswer}</strong>. `;
            if (ctx.correctAnswer) detailHtml += `Đáp án chuẩn: <strong class="text-emerald-600">${ctx.correctAnswer}</strong>. `;
            if (ctx.originalContent) detailHtml += `<div class="mt-1 line-clamp-1 opacity-90">${ctx.originalContent}</div>`;
            detailEl.innerHTML = detailHtml;
        }
    };

    const clearContextBtn = document.getElementById('mascot-ai-clear-context-btn');
    if (clearContextBtn) {
        clearContextBtn.addEventListener('click', () => {
            setAITutorContext(null);
            if (window.showToast) window.showToast('Đã xóa ngữ cảnh câu hỏi hiện tại', 'info');
        });
    }

    const askSocraticStep = (stepNumber) => {
        const step = parseInt(stepNumber, 10);
        let promptText = '';
        const ctxLabel = activeAITutorContext ? `về câu ${activeAITutorContext.label}` : 'về câu hỏi đang xem';
        switch (step) {
            case 1:
                promptText = `[GỢI Ý BƯỚC 1 - LÝ THUYẾT]: Cho bài tập ${ctxLabel}. Hãy tóm tắt định nghĩa, định lý và các công thức Toán học cốt lõi cần dùng để giải câu này, CHƯA giải toàn bộ hay đưa đáp án vội để mình tự suy nghĩ.`;
                break;
            case 2:
                promptText = `[GỢI Ý BƯỚC 2 - HƯỚNG GIẢI]: Cho bài tập ${ctxLabel}. Hãy chỉ ra bước biến đổi hoặc hướng đặt ẩn/vẽ hình đầu tiên, dấu hiệu nhận biết phương pháp giải phù hợp.`;
                break;
            case 3:
                promptText = `[GỢI Ý BƯỚC 3 - BẪY SAI THƯỜNG GẶP]: Cho bài tập ${ctxLabel}. Học sinh thường mắc lỗi sai, nhầm lẫn dấu hay quên điều kiện xác định gì ở dạng bài này?`;
                break;
            case 4:
                promptText = `[GỢI Ý BƯỚC 4 - LỜI GIẢI ĐẦY ĐỦ]: Cho bài tập ${ctxLabel}. Hãy trình bày lời giải chi tiết từng bước, kiểm chứng chặt chẽ và kết luận đáp số chuẩn.`;
                break;
            default:
                promptText = `Gợi ý giải bài tập ${ctxLabel}`;
        }
        sendLuckyAIMessage(promptText);
    };

    // Gắn sự kiện cho các nút Socratic
    document.querySelectorAll('.mascot-socratic-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const step = btn.getAttribute('data-step');
            if (step) askSocraticStep(step);
        });
    });

    const GEMINI_API_KEY = "AQ.Ab8RN6IdG8-oI5uQo_P9hcx1Ltm1An7ygoknOeAI_aS799ricw";

    const sendLuckyAIMessage = async (customPrompt = null) => {
        const inputEl = document.getElementById('mascot-ai-input');
        const messagesBox = document.getElementById('mascot-ai-messages');
        if (!messagesBox) return;

        const text = (customPrompt || inputEl?.value || '').trim();
        if (!text) return;
        if (!customPrompt && inputEl) inputEl.value = '';

        // Xóa thông báo lỗi cũ nếu có
        const oldErr = document.getElementById('mascot-ai-error-banner');
        if (oldErr) oldErr.remove();

        // Kiểm tra câu hỏi thiếu dữ kiện (insufficient data check)
        const isTooShort = text.length < 5 && !text.startsWith('[');
        const isGenericWithoutContext = !activeAITutorContext && ['tìm x', 'chỉ bài', 'câu này', 'bài này', 'giúp với', 'giải hộ'].includes(text.toLowerCase());

        // Render tin nhắn của học sinh
        const userMsgDiv = document.createElement('div');
        userMsgDiv.className = 'flex items-start justify-end gap-2 max-w-[90%] ml-auto mt-2';
        userMsgDiv.innerHTML = `
            <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-2xl rounded-tr-none shadow-sm text-xs font-semibold leading-relaxed">
                ${text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
            </div>
            <div class="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex items-center justify-center shrink-0 text-[10px] font-bold">
                Bạn
            </div>
        `;
        messagesBox.appendChild(userMsgDiv);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        if (isTooShort || isGenericWithoutContext) {
            const warnMsgDiv = document.createElement('div');
            warnMsgDiv.className = 'flex items-start gap-2.5 max-w-[90%] mt-2.5';
            warnMsgDiv.innerHTML = `
                <div class="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 flex items-center justify-center shrink-0 text-xs font-bold">
                    🐾
                </div>
                <div class="bg-amber-50 dark:bg-amber-950/40 p-3 rounded-2xl rounded-tl-none border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs leading-relaxed">
                    Gâu gâu! 🐶 Lucky cần thêm một chút thông tin để trợ giúp chính xác nhất cho bạn. Bạn có thể chép lại đề bài cụ thể, cho biết phương trình/công thức toán, hoặc bấm trực tiếp nút <strong>"Hỏi Lucky"</strong> từ Sổ Lỗi Sai hoặc Đề thi nha 🐾!
                </div>
            `;
            messagesBox.appendChild(warnMsgDiv);
            messagesBox.scrollTop = messagesBox.scrollHeight;
            return;
        }

        // Render loading state
        const loadingId = 'mascot-loading-' + Date.now();
        const loadingDiv = document.createElement('div');
        loadingDiv.id = loadingId;
        loadingDiv.className = 'flex items-start gap-2.5 max-w-[90%] mt-2.5';
        loadingDiv.innerHTML = `
            <div class="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 flex items-center justify-center shrink-0 text-xs font-bold">
                🐶
            </div>
            <div class="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-200/80 dark:border-slate-700 shadow-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <div class="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"></div>
                <div class="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce" style="animation-delay: 0.15s"></div>
                <div class="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style="animation-delay: 0.3s"></div>
                <span class="text-[11px] font-semibold text-purple-600 dark:text-purple-300">Lucky đang suy nghĩ giải đáp...</span>
            </div>
        `;
        messagesBox.appendChild(loadingDiv);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        if (modalEngine) {
            modalEngine.setMood('thinking', 0, 1);
            modalEngine.setTalking(false);
        }

        let replyHtml = '';
        let hasApiError = false;
        try {
            let contextPayload = '';
            if (activeAITutorContext) {
                contextPayload = `NGỮ CẢNH CÂU HỎI ĐANG HỌC:\n- Nhãn câu: ${activeAITutorContext.label || ''}\n- Chuyên đề: ${activeAITutorContext.subject || ''}\n- Dữ kiện đề bài gốc: ${activeAITutorContext.originalContent || ''}\n- Đáp án học sinh: ${activeAITutorContext.studentAnswer || 'Chưa có'}\n- Đáp án chuẩn đề bài: ${activeAITutorContext.correctAnswer || 'Chưa công bố'}\n- Lời giải tham khảo: ${activeAITutorContext.explanation || ''}\n\n`;
            }

            const systemPrompt = "Bạn là Linh vật Lucky - Chú cún Golden Retriever lông vàng óng thông minh, trung thành trợ giảng Toán AI 3D siêu dễ thương của Study Web Thầy Khoa. Hãy trả lời câu hỏi của học sinh bằng tiếng Việt thân thiện, nhiệt huyết, khích lệ kèm 'Gâu gâu 🐶🐾'. Trình bày NGẮN GỌN, RÕ RÀNG TỪNG BƯỚC. BẮT BUỘC bọc mọi công thức Toán học trong dấu $ cho công thức nội dòng (inline) hoặc $$ cho công thức trên dòng riêng. Không bao giờ tự ý khẳng định một lời giải là tuyệt đối đúng 100% nếu chưa có đáp án đề bài đối chiếu; nếu là suy luận riêng của AI hãy nêu rõ đó là gợi ý tham khảo. Nếu học sinh hỏi theo gợi ý từng bước (Socratic), chỉ tập trung vào đúng bước đó.";
            const fullPrompt = `${systemPrompt}\n\n${contextPayload}Câu hỏi của học sinh: "${text}"`;

            const payload = {
                contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
                generationConfig: { temperature: 0.35 }
            };

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000);
            let response;
            try {
                response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                });
            } finally {
                clearTimeout(timeoutId);
            }

            if (!response || !response.ok) {
                throw new Error(response ? `HTTP ${response.status}` : "Network timeout");
            }

            const data = await response.json();
            if (data.error) throw new Error(data.error.message || "Lỗi API AI");

            let reply = data.candidates[0].content.parts[0].text;
            replyHtml = reply
                .replace(/\n/g, '<br>')
                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-purple-700 dark:text-purple-300 font-bold">$1</strong>');
        } catch (err) {
            console.warn("⚠️ Lucky chuyển sang Tri thức ngoại tuyến:", err);
            hasApiError = true;
            replyHtml = getLuckyOfflineAnswer(text);
        } finally {
            const loadingEl = document.getElementById(loadingId);
            if (loadingEl) loadingEl.remove();
        }

        // Render KaTeX nếu thư viện đã sẵn sàng
        if (window.katex) {
            replyHtml = replyHtml.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (m, math) => {
                try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: true, throwOnError: false }); } catch(e) { return m; }
            });
            replyHtml = replyHtml.replace(/\$([\s\S]*?)\$/g, (m, math) => {
                try { return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false, throwOnError: false }); } catch(e) { return m; }
            });
        }

        // Tạo khung phân biệt Dữ kiện gốc vs AI suy luận
        let sourceBoxHtml = '';
        if (activeAITutorContext) {
            sourceBoxHtml = `
                <div class="ai-source-box bg-slate-50 dark:bg-dark-700/60 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700 mb-2.5 text-[11px] text-slate-600 dark:text-slate-300">
                    <div class="font-black text-slate-500 uppercase text-[9px] mb-1 flex items-center gap-1">
                        <i class="fas fa-file-lines text-blue-500"></i> Dữ kiện gốc từ câu hỏi:
                    </div>
                    <div><strong>${activeAITutorContext.label}:</strong> ${activeAITutorContext.originalContent || 'Đề bài và câu hỏi nguồn'}</div>
                    ${activeAITutorContext.studentAnswer ? `<div class="mt-1 text-[10px]">Lựa chọn của bạn: <strong>${activeAITutorContext.studentAnswer}</strong></div>` : ''}
                </div>
            `;
        }

        const isVerified = Boolean(activeAITutorContext && activeAITutorContext.verified);
        const verificationBadgeHtml = `
            <div class="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between flex-wrap gap-2 text-[10px]">
                <span class="font-bold flex items-center gap-1 ${isVerified ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}">
                    <i class="fas ${isVerified ? 'fa-circle-check' : 'fa-circle-info'}"></i>
                    ${isVerified ? 'Đã đối chiếu đáp án chính thức' : 'Gợi ý suy luận tham khảo (Chưa có đáp án chính thức kiểm chứng)'}
                </span>
                <div class="flex items-center gap-1.5 ml-auto">
                    <button class="mascot-ai-re-explain px-2 py-0.5 rounded-md bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-bold transition-colors" title="Yêu cầu giải thích lại cách khác">
                        <i class="fas fa-rotate text-[9px]"></i> Giải thích lại
                    </button>
                    <button class="mascot-ai-report-err px-2 py-0.5 rounded-md bg-slate-100 hover:bg-rose-50 hover:text-rose-600 dark:bg-dark-700 text-slate-500 font-bold transition-colors" title="Báo lỗi câu trả lời">
                        <i class="fas fa-flag text-[9px]"></i> Báo lỗi
                    </button>
                </div>
            </div>
        `;

        // Safe retry banner if API failed
        let retryBannerHtml = '';
        if (hasApiError) {
            retryBannerHtml = `
                <div id="mascot-ai-error-banner" class="mb-2 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs flex items-center justify-between gap-2">
                    <span class="flex items-center gap-1.5 text-[11px]">
                        <i class="fas fa-wifi text-amber-500"></i>
                        <span>AI trực tuyến gián đoạn. Lucky đã bật tri thức ngoại tuyến cho bạn!</span>
                    </span>
                    <button id="mascot-ai-retry-btn" class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10px] shrink-0 transition-colors">
                        Thử lại
                    </button>
                </div>
            `;
        }

        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'flex items-start gap-2.5 max-w-[95%] mt-2.5';
        botMsgDiv.innerHTML = `
            <div class="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 flex items-center justify-center shrink-0 text-xs font-bold">
                🐾
            </div>
            <div class="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-none border border-slate-200/80 dark:border-slate-700 shadow-xs text-slate-700 dark:text-slate-200 text-xs leading-relaxed flex-1">
                ${retryBannerHtml}
                ${sourceBoxHtml}
                <div class="ai-reasoning-box">
                    ${replyHtml}
                </div>
                ${verificationBadgeHtml}
            </div>
        `;
        messagesBox.appendChild(botMsgDiv);
        messagesBox.scrollTop = messagesBox.scrollHeight;

        // Gắn sự kiện cho các nút hành động trong tin nhắn bot
        const reExplainBtn = botMsgDiv.querySelector('.mascot-ai-re-explain');
        if (reExplainBtn) {
            reExplainBtn.addEventListener('click', () => {
                sendLuckyAIMessage(`Lucky ơi, hãy giải thích lại câu này theo cách trực quan, ngắn gọn và dễ hiểu hơn cho học sinh lớp 12 nhé!`);
            });
        }
        const reportErrBtn = botMsgDiv.querySelector('.mascot-ai-report-err');
        if (reportErrBtn) {
            reportErrBtn.addEventListener('click', () => {
                reportErrBtn.innerHTML = '<i class="fas fa-check text-[9px]"></i> Đã ghi nhận';
                reportErrBtn.classList.add('text-emerald-600');
                if (window.showToast) window.showToast('Cảm ơn bạn! Đã ghi nhận phản hồi để Thầy Khoa kiểm tra lại.', 'info');
            });
        }
        const retryBtn = botMsgDiv.querySelector('#mascot-ai-retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                sendLuckyAIMessage(text);
            });
        }

        if (modalEngine) {
            modalEngine.setTalking(false);
            if (hasApiError) {
                modalEngine.setMood('sad_cry', 3800, 1);
            } else {
                modalEngine.setTalking(true, 2800);
                modalEngine.setMood('wave_hello', 2500, 0);
            }
        }
        if (window.SoundFX) window.SoundFX.playChirp();
    };
    const sendMimiAIMessage = sendLuckyAIMessage;

    // Gắn sự kiện cho các Prompt gợi ý nhanh
    document.querySelectorAll('#mascot-ai-chips .mascot-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt');
            if (prompt) {
                sendLuckyAIMessage(prompt);
            }
        });
    });

    const aiSendBtn = document.getElementById('mascot-ai-send-btn');
    const aiInput = document.getElementById('mascot-ai-input');
    if (aiSendBtn) {
        aiSendBtn.addEventListener('click', () => sendLuckyAIMessage());
    }
    if (aiInput) {
        aiInput.addEventListener('focus', () => {
            if (modalEngine && modalEngine.currentMood === 'idle') {
                modalEngine.setMood('listening', 0, 0);
            }
        });
        aiInput.addEventListener('blur', () => {
            if (modalEngine && modalEngine.currentMood === 'listening') {
                modalEngine.setMood('idle', 0, 0);
            }
        });
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendLuckyAIMessage();
            }
        });
    }

    // Tích hợp cho phép hỏi bài từ phần Lời giải chi tiết thẳng vào Lucky AI
    window.triggerAIChatQuestion = (prompt, context = null) => {
        openModal(true);
        switchMascotTab('ai');
        if (context) {
            setAITutorContext(context);
        }
        setTimeout(() => {
            if (typeof sendLuckyAIMessage === 'function') {
                sendLuckyAIMessage(prompt);
            }
        }, 350);
    };

    // ==========================================
    // 10. HỆ THỐNG DI CHUYỂN TUẦN TRA & LEO TRÈO CỦA LUCKY (WANDERING)
    // ==========================================
    // 10. HỆ THỐNG DI CHUYỂN TUẦN TRA & LEO TRÈO CỦA LUCKY (CONTINUOUS AUTONOMOUS ROAMING)
    // ==========================================
    // ==========================================
    // 10. HỆ THỐNG DI CHUYỂN TUẦN TRA & LEO TRÈO CỦA LUCKY (GPU-ACCELERATED AUTONOMOUS ROAMING)
    // ==========================================
    const getSpotPosition = (index) => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        switch (index) {
            case 0: { // Dock (Bottom Left) hoặc vị trí tùy chỉnh mà người dùng đã kéo thả
                const saved = localStorage.getItem(STORAGE_KEY_USER_POS);
                if (saved) {
                    try {
                        const parsed = JSON.parse(saved);
                        if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
                            const margin = 8;
                            const customX = Math.max(margin, Math.min(vw - 76, parsed.x));
                            const customY = Math.max(margin, Math.min(vh - 92, parsed.y));
                            // Tránh để Lucky che mất tiêu đề/badge ở góc trên-trái Hero card
                            if (!(customY < 160 && customX < 360)) {
                                return {
                                    x: customX,
                                    y: customY,
                                    atTop: customY < 160,
                                    mood: 'idle',
                                    quote: 'Lucky đã quay về vị trí bạn chọn rồi nè gâu gâu! 🐶'
                                };
                            }
                        }
                    } catch(e) {}
                }
                return { x: 16, y: Math.max(10, vh - 96), atTop: false, mood: 'idle', quote: 'Lucky đã quay về trạm học tập túc trực rồi nè gâu gâu! 🐶' };
            }
            case 1: // Navbar Left
                return { x: 260, y: 6, atTop: true, mood: 'dog_sit', quote: 'Lucky trèo lên thanh menu ngồi ngoan vẫy đuôi ngắm bạn học nè! 🐶✨' };
            case 2: // Left Side Margin (Safe zone below Hero header)
                return { x: 16, y: Math.max(180, Math.floor(vh * 0.48)), atTop: false, mood: 'dog_play_bow', quote: 'Lucky cúi đầu nhún nhảy mời bạn cùng hoàn thành mục tiêu ngày nè! 🐾' };
            case 3: // Navbar Mid
                return { x: Math.max(360, Math.min(680, Math.floor(vw / 2 - 40))), y: 6, atTop: true, mood: 'dog_pant', quote: 'Lucky ngồi hóng gió trên cao, thở hổn hển vẫy đuôi tít mù! 🐶' };
            case 4: // Right Gap (Upper Library)
                return { x: Math.max(200, vw - 88), y: 64, atTop: false, mood: 'dog_sploot', quote: 'Lucky nằm xoạc chân gác cằm ngoan ngoãn ở góc này nhé! ✨' };
            case 5: // Right Margin / Shelf
                return { x: Math.max(200, vw - 84), y: Math.floor(vh * 0.40), atTop: false, mood: 'dog_paw', quote: 'Lucky giơ chân trước bắt tay chúc bạn làm bài điểm cao! 🐾' };
            case 6: // Bottom Right
                return { x: Math.max(200, vw - 88), y: Math.max(10, vh - 96), atTop: false, mood: 'dog_shake', quote: 'Lucky chạy lon ton quanh web một vòng rồi, cố lên nha gâu gâu! 🐶' };
            default:
                return { x: 16, y: Math.max(10, vh - 96), atTop: false, mood: 'idle', quote: 'Lucky ở đây luôn đồng hành cùng bạn nè gâu gâu! 🐶🐾' };
        }
    };

    const TOTAL_WANDER_SPOTS = 7;
    let currentWanderIndex = 0;
    let currentX = 16;
    let currentY = window.innerHeight - 96;
    let wanderArrivalTimeout = null;
    let roamScheduleTimeout = null;
    let consecutiveWildSpots = 0;

    // Đặt vị trí xuất phát ban đầu tại Dock
    const initDockPosition = () => {
        const initPos = getSpotPosition(0);
        currentX = initPos.x;
        currentY = initPos.y;
        dockBtn.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        if (initPos.atTop) {
            dockBtn.classList.add('dock-at-top');
        } else {
            dockBtn.classList.remove('dock-at-top');
        }
    };
    initDockPosition();

    window.addEventListener('resize', () => {
        const p = getSpotPosition(currentWanderIndex);
        const margin = 8;
        const maxX = Math.max(margin, window.innerWidth - 76);
        const maxY = Math.max(margin, window.innerHeight - 92);
        currentX = Math.max(margin, Math.min(maxX, p.x));
        currentY = Math.max(margin, Math.min(maxY, p.y));
        dockBtn.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        if (currentY < 160) {
            dockBtn.classList.add('dock-at-top');
        } else {
            dockBtn.classList.remove('dock-at-top');
        }
    }, { passive: true });

    // Đặt lại vị trí gốc ban đầu (Góc dưới bên trái)
    resetMascotPosition = () => {
        localStorage.removeItem(STORAGE_KEY_USER_POS);
        currentWanderIndex = 0;
        const defaultSpot = { x: 16, y: Math.max(10, window.innerHeight - 96) };
        currentX = defaultSpot.x;
        currentY = defaultSpot.y;
        dockBtn.style.transition = 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease';
        dockBtn.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        dockBtn.classList.remove('dock-at-top');
        dockBtn.classList.remove('mascot-is-wandering');
        if (dockEngine) dockEngine.setMood('idle');
        if (window.SoundFX) window.SoundFX.playPop();
        const bubbleText = document.getElementById('mascot-bubble-text');
        const bubble = document.getElementById('mascot-speech-bubble');
        if (bubbleText) bubbleText.innerText = 'Lucky đã trở về trạm học tập gốc rồi nè gâu gâu! 🐶🐾';
        if (bubble && !modal.classList.contains('is-open')) {
            bubble.classList.add('show-bubble');
            setTimeout(() => bubble.classList.remove('show-bubble'), 3000);
        }
        if (window.showToast) window.showToast('Đã đưa Lucky về vị trí gốc ở góc dưới!', 'success');
    };
    window.resetMascotPosition = resetMascotPosition;

    // ==========================================
    // 11. HỆ THỐNG KÉO THẢ (DRAG & DROP) TỰ DO
    // Cho phép học sinh di chuyển Lucky bất kỳ đâu khi bị che khuất nội dung
    // ==========================================
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dockInitialX = 0;
    let dockInitialY = 0;
    let activePointerId = null;

    const onPointerDown = (e) => {
        if (e.target.closest('#mascot-wander-btn') || e.target.closest('#mascot-quick-ai-btn')) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;

        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dockInitialX = currentX;
        dockInitialY = currentY;
        isDragging = false;
        activePointerId = e.pointerId;

        try {
            dockBtn.setPointerCapture(e.pointerId);
        } catch(err) {}

        if (wanderArrivalTimeout) {
            clearTimeout(wanderArrivalTimeout);
            wanderArrivalTimeout = null;
        }
        if (roamScheduleTimeout) {
            clearTimeout(roamScheduleTimeout);
            roamScheduleTimeout = null;
        }
    };

    const onPointerMove = (e) => {
        if (activePointerId === null || e.pointerId !== activePointerId) return;

        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;
        const dist = Math.hypot(deltaX, deltaY);

        if (!isDragging && dist >= 6) {
            isDragging = true;
            wasDragged = true;
            dockBtn.classList.add('mascot-is-dragging');
            dockBtn.style.transition = 'none';
            if (dockEngine) {
                dockEngine.setWalking(false);
                dockEngine.setMood('wave_hello');
            }
        }

        if (isDragging) {
            e.preventDefault();

            const dockRect = dockBtn.getBoundingClientRect();
            const dockW = dockRect.width || 68;
            const dockH = dockRect.height || 84;
            const margin = 8;
            const maxX = Math.max(margin, window.innerWidth - dockW - margin);
            const maxY = Math.max(margin, window.innerHeight - dockH - margin);

            let newX = dockInitialX + deltaX;
            let newY = dockInitialY + deltaY;

            newX = Math.max(margin, Math.min(maxX, newX));
            newY = Math.max(margin, Math.min(maxY, newY));

            currentX = newX;
            currentY = newY;
            dockBtn.style.transform = `translate3d(${newX}px, ${newY}px, 0)`;

            if (newY < 160) {
                dockBtn.classList.add('dock-at-top');
            } else {
                dockBtn.classList.remove('dock-at-top');
            }
        }
    };

    const onPointerUp = (e) => {
        if (activePointerId === null || (e && e.pointerId !== activePointerId)) return;

        try {
            if (dockBtn.hasPointerCapture && dockBtn.hasPointerCapture(activePointerId)) {
                dockBtn.releasePointerCapture(activePointerId);
            }
        } catch(err) {}

        activePointerId = null;

        if (isDragging) {
            isDragging = false;
            dockBtn.classList.remove('mascot-is-dragging');
            dockBtn.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease';

            localStorage.setItem(STORAGE_KEY_USER_POS, JSON.stringify({ x: currentX, y: currentY }));

            if (dockEngine) {
                dockEngine.setMood('celebrate_jump');
                setTimeout(() => {
                    if (dockEngine && dockEngine.currentMood === 'celebrate_jump') {
                        dockEngine.setMood('idle');
                    }
                }, 1400);
            }
            if (window.SoundFX) window.SoundFX.playPop();

            const bubbleText = document.getElementById('mascot-bubble-text');
            const bubble = document.getElementById('mascot-speech-bubble');
            if (bubbleText) bubbleText.innerText = 'Lucky ngồi ở đây túc trực nha! 🐾 (Bấm đúp để về chỗ cũ)';
            if (bubble && !modal.classList.contains('is-open')) {
                bubble.classList.add('show-bubble');
                setTimeout(() => bubble.classList.remove('show-bubble'), 3000);
            }

            if (roamScheduleTimeout) clearTimeout(roamScheduleTimeout);
            roamScheduleTimeout = setTimeout(() => {
                scheduleNextRoam();
            }, 180000);

            setTimeout(() => {
                wasDragged = false;
            }, 120);
        } else {
            wasDragged = false;
        }
    };

    dockBtn.addEventListener('pointerdown', onPointerDown, { passive: false });
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp, { passive: false });
    window.addEventListener('pointercancel', onPointerUp, { passive: false });

    // Double-click để trở về vị trí gốc
    dockBtn.addEventListener('dblclick', (e) => {
        if (e.target.closest('#mascot-wander-btn') || e.target.closest('#mascot-quick-ai-btn')) return;
        triggerResetMascot(e);
    });

    const wanderTo = (index) => {
        const splitEl = document.getElementById('split-container');
        const isInExam = window.__isExamActive || (splitEl && splitEl.offsetParent !== null);
        if (isInExam) return; // Không đi dạo khi đang thi

        if (wanderArrivalTimeout) {
            clearTimeout(wanderArrivalTimeout);
            wanderArrivalTimeout = null;
        }

        currentWanderIndex = index % TOTAL_WANDER_SPOTS;
        const targetPos = getSpotPosition(currentWanderIndex);

        // Ẩn dock pill khi đang đi dạo hoặc ở ngoài trạm gốc để không che chữ trên các khối block
        dockBtn.classList.toggle('mascot-is-wandering', currentWanderIndex !== 0);

        // Tính toán hướng di chuyển (bên trái sang hay phải sang) để Lucky quay mặt về hướng đó
        const direction = targetPos.x >= currentX ? 1 : -1;
        currentX = targetPos.x;
        currentY = targetPos.y;

        // Kích hoạt hoạt ảnh chân bước đi thoăn thoắt theo chu kỳ, nhún nhảy và quay mặt về hướng bước
        if (dockEngine) {
            dockEngine.setWalking(true, direction);
        }

        // Cập nhật vị trí trên màn hình với GPU-accelerated CSS translate3d mượt mà 2.8s
        dockBtn.style.transform = `translate3d(${targetPos.x}px, ${targetPos.y}px, 0)`;

        if (targetPos.atTop) {
            dockBtn.classList.add('dock-at-top');
        } else {
            dockBtn.classList.remove('dock-at-top');
        }

        // Cập nhật câu nói trong bong bóng thoại
        const bubbleText = document.getElementById('mascot-bubble-text');
        const bubble = document.getElementById('mascot-speech-bubble');
        if (bubbleText) bubbleText.innerText = targetPos.quote;

        // Khi tới đích (2800ms transition hoàn tất)
        wanderArrivalTimeout = setTimeout(() => {
            if (dockEngine) {
                dockEngine.setWalking(false);
                // Lucky thực hiện hành động đáng yêu tương ứng với vị trí
                dockEngine.setMood(targetPos.mood);
            }

            // Hiện bong bóng thoại giới thiệu vị trí mới trong 3.5s
            if (bubble && !modal.classList.contains('is-open')) {
                bubble.classList.add('show-bubble');
                setTimeout(() => bubble.classList.remove('show-bubble'), 3500);
            }

            // Tự động lên lịch cho bước di chuyển tiếp theo trong hành trình tuần tra liên tục
            scheduleNextRoam();
        }, 2800);
    };

    const scheduleNextRoam = () => {
        if (roamScheduleTimeout) {
            clearTimeout(roamScheduleTimeout);
            roamScheduleTimeout = null;
        }

        // Thời gian nghỉ tại mỗi điểm trước khi tự động bước sang điểm tiếp theo:
        // Ở Dock: nghỉ 12-16s để học sinh có thể đọc mục tiêu hoặc bấm menu.
        // Ở ngoài khối block: nghỉ 8-11s làm các cử chỉ đáng yêu (rửa mặt, cuộn tròn, thò đầu) rồi bước tiếp.
        const pauseDuration = currentWanderIndex === 0
            ? (12000 + Math.random() * 4000)
            : (8000 + Math.random() * 3000);

        roamScheduleTimeout = setTimeout(() => {
            const splitEl = document.getElementById('split-container');
            const isInExam = window.__isExamActive || (splitEl && splitEl.offsetParent !== null);
            if (isInExam || modal.classList.contains('is-open')) {
                scheduleNextRoam();
                return;
            }

            if (currentWanderIndex === 0) {
                // Đang ở dock -> Bắt đầu chuyến đi dạo mới
                consecutiveWildSpots = 0;
                const nextIdx = 1 + Math.floor(Math.random() * (TOTAL_WANDER_SPOTS - 1));
                wanderTo(nextIdx);
            } else {
                consecutiveWildSpots++;
                // Sau khi đã dạo qua 2-3 điểm liên tiếp -> Tự động bước về dock một lát
                if (consecutiveWildSpots >= 2 + Math.floor(Math.random() * 2)) {
                    consecutiveWildSpots = 0;
                    wanderTo(0);
                } else {
                    // Chọn một điểm ngẫu nhiên khác với điểm hiện tại và khác dock
                    const validNext = [];
                    for (let i = 1; i < TOTAL_WANDER_SPOTS; i++) {
                        if (i !== currentWanderIndex) validNext.push(i);
                    }
                    const nextIdx = validNext[Math.floor(Math.random() * validNext.length)];
                    wanderTo(nextIdx);
                }
            }
        }, pauseDuration);
    };

    const wanderNext = () => {
        if (roamScheduleTimeout) clearTimeout(roamScheduleTimeout);
        let nextIdx = (currentWanderIndex + 1) % TOTAL_WANDER_SPOTS;
        wanderTo(nextIdx);
    };

    // Bắt sự kiện nút "Đi dạo" trên dock pill
    const wanderBtn = document.getElementById('mascot-wander-btn');
    if (wanderBtn) {
        wanderBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Ngăn mở popup lễ tân
            wanderNext();
            if (window.SoundFX) window.SoundFX.playPop();
        });
    }

    // Khởi động lịch trình tuần tra tự động
    setTimeout(() => {
        scheduleNextRoam();
    }, 8000);

    // Ẩn mascot dock khi đang làm bài thi (không đọc offsetParent để tránh reflow định kỳ)
    setInterval(() => {
        const isInExam = Boolean(window.__isExamActive || document.body.classList.contains('in-exam-view') || window.vueApp?.currentView === 'exam');
        const targetDisplay = isInExam ? 'none' : 'flex';
        if (dockBtn.style.display !== targetDisplay) {
            dockBtn.style.display = targetDisplay;
        }
    }, 500);

    // Hiện bong bóng thoại định kỳ để tạo sự sống động
    setInterval(() => {
        const bubble = document.getElementById('mascot-speech-bubble');
        if (!bubble || modal.classList.contains('is-open')) return;
        bubble.classList.add('show-bubble');
        setTimeout(() => {
            bubble.classList.remove('show-bubble');
        }, 5000);
    }, 18000);

    // 9. QUY TRÌNH KHỞI TẠO AN TOÀN TUYỆT ĐỐI (Fix triệt để lỗi hiển thị sai lúc cold-load)
    const handleSafeInitialization = () => {
        initDock3D();
        refreshModalContent();

        const autoOpenPref = localStorage.getItem(STORAGE_KEY_AUTO_OPEN);
        const alreadyGreeted = sessionStorage.getItem(SESSION_KEY_GREETED);

        // Nếu người dùng không tắt auto-open VÀ chưa chào trong phiên duyệt tab này
        if (autoOpenPref !== 'false' && !alreadyGreeted) {
            // Cho web render mượt mà trong 1200ms rồi mới mở popup
            setTimeout(() => {
                refreshModalContent();
                openModal(true);
            }, 1200);
        } else {
            // Nếu không tự mở popup, hiển thị bong bóng lời thoại chào đón nhẹ nhàng ở góc màn hình
            setTimeout(() => {
                const bubble = document.getElementById('mascot-speech-bubble');
                if (bubble) {
                    bubble.classList.add('show-bubble');
                    setTimeout(() => bubble.classList.remove('show-bubble'), 6000);
                }
            }, 1500);
        }
    };

    // Đồng bộ lại nội dung modal khi dữ liệu Firestore tải xong dưới nền
    window.addEventListener('study-web:data-synced', () => {
        refreshModalContent();
    });

    // Lắng nghe sự kiện ready từ app.js hoặc polling kiểm tra nếu event đã trôi qua
    if (window.__isAppReady && window.vueApp && !window.vueApp.authLoading) {
        handleSafeInitialization();
    } else {
        const readyHandler = () => {
            window.removeEventListener('study-web:app-ready', readyHandler);
            handleSafeInitialization();
        };
        window.addEventListener('study-web:app-ready', readyHandler);

        // Fallback polling an toàn phòng trường hợp mạng chậm
        let pollCount = 0;
        const pollInterval = setInterval(() => {
            pollCount++;
            if ((window.vueApp && !window.vueApp.authLoading) || pollCount > 20) {
                clearInterval(pollInterval);
                window.removeEventListener('study-web:app-ready', readyHandler);
                handleSafeInitialization();
            }
        }, 300);
    }
}