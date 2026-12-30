// ==========================================
// FILE: holiday-themes.js
// TÍNH NĂNG: Hệ Thống Giao Diện & Linh Vật Mascot Chào Đón Ngày Lễ Đặc Biệt Tại Việt Nam
// Hỗ trợ: 20/10, 20/11, Giáng Sinh, Tết Nguyên Đán, Tết Tây, Valentine, Halloween,...
// Tự động nhận diện ngày thực tế khi khởi động trang web + Cho phép tự do đổi Theme
// ==========================================

export class HolidayThemeManager {
    static STORAGE_KEY = 'study_web_holiday_theme_pref';
    static SESSION_GREETED_KEY = 'study_web_holiday_greeted_session';
    static PARTICLES_ENABLED_KEY = 'study_web_holiday_particles_enabled';

    static HOLIDAYS = {
        women_day: {
            id: 'women_day',
            name: 'Ngày Phụ Nữ Việt Nam 20/10',
            shortName: '20/10 Phụ Nữ',
            icon: 'fa-spa',
            badge: '20/10 🌸',
            dateDesc: '20 tháng 10 (và 8 tháng 3)',
            mascotImage: 'images/mascot/lucky-women-day.png',
            greetingTitle: 'Chúc Mừng Ngày Phụ Nữ Việt Nam 20/10! 🌸💐',
            greetingSubtitle: 'Tôn vinh và gửi ngàn lời yêu thương đến một nửa thế giới tuyệt vời!',
            greetingMessage: 'Lucky xin gửi lời chúc ngọt ngào và rạng rỡ nhất đến toàn thể các cô giáo, các bạn nữ và những người phụ nữ tuyệt vời! Chúc bạn luôn xinh đẹp, hạnh phúc, tự tin và tỏa sáng rực rỡ trên con đường học tập!',
            mascotSpeech: 'Lucky chúc bạn ngày 20/10 ngập tràn hoa hồng, niềm vui và điểm 10 rực rỡ nhé! 🐾🌸',
            themeColors: {
                primary: '#e11d48',
                primaryHover: '#be123c',
                accent: '#f43f5e',
                bgTint: 'rgba(255, 241, 242, 0.75)',
                borderTint: '#fecdd3',
                headerGradient: 'linear-gradient(135deg, #e11d48 0%, #be185d 100%)',
                badgeBg: 'bg-rose-500',
                badgeText: 'text-rose-100',
                glow: '0 0 25px rgba(225, 29, 72, 0.35)'
            },
            particles: {
                type: 'petals',
                symbols: ['🌸', '🌺', '🌹', '✨', '💖'],
                colors: ['#f43f5e', '#fb7185', '#fda4af', '#f472b6']
            },
            isMatch: (d, m, lunar) => (d === 20 && m === 10) || (d === 8 && m === 3)
        },

        teacher_day: {
            id: 'teacher_day',
            name: 'Ngày Nhà Giáo Việt Nam 20/11',
            shortName: '20/11 Nhà Giáo',
            icon: 'fa-graduation-cap',
            badge: '20/11 🎓',
            dateDesc: '20 tháng 11',
            mascotImage: 'images/mascot/lucky-teacher-day.png',
            greetingTitle: 'Tri Ân Ngày Nhà Giáo Việt Nam 20/11! 🎓💐',
            greetingSubtitle: 'Nét chữ nết người - Kính chúc Quý Thầy Cô vạn sự như ý!',
            greetingMessage: 'Nhân ngày Nhà Giáo Việt Nam 20/11, Lucky và toàn thể học viên xin kính chúc quý Thầy Cô luôn tràn đầy nhiệt huyết, dồi dào sức khỏe và luôn là ngọn hải đăng soi sáng tri thức cho các thế hệ học trò!',
            mascotSpeech: 'Lucky kính chúc Thầy Cô ngày 20/11 ngập tràn hoa tươi, lời chúc ấm áp và thật nhiều hoa điểm 10! 🐾🎓',
            themeColors: {
                primary: '#2563eb',
                primaryHover: '#1d4ed8',
                accent: '#eab308',
                bgTint: 'rgba(239, 246, 255, 0.75)',
                borderTint: '#bfdbfe',
                headerGradient: 'linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #d97706 100%)',
                badgeBg: 'bg-blue-600',
                badgeText: 'text-amber-200',
                glow: '0 0 25px rgba(37, 99, 235, 0.35)'
            },
            particles: {
                type: 'sunflowers',
                symbols: ['🌻', '🎓', '⭐', '💯', '✨', '📖'],
                colors: ['#eab308', '#3b82f6', '#f59e0b', '#60a5fa']
            },
            isMatch: (d, m) => d === 20 && m === 11
        },

        christmas: {
            id: 'christmas',
            name: 'Lễ Giáng Sinh (Noel)',
            shortName: 'Giáng Sinh 🎄',
            icon: 'fa-tree',
            badge: 'Noel 🎄',
            dateDesc: '24 - 25 tháng 12',
            mascotImage: 'images/mascot/lucky-christmas.png',
            greetingTitle: 'Merry Christmas! Giáng Sinh An Lành! 🎄❄️',
            greetingSubtitle: 'Ấm áp bên gia đình, ngọt ngào cùng những món quà tri thức!',
            greetingMessage: 'Jingle bells! Lucky chúc bạn một mùa Giáng Sinh thật nhiều niềm vui, ấm áp bên người thân và nhận được thật nhiều "món quà điểm 10" cho những nỗ lực học tập của mình nhé!',
            mascotSpeech: 'Merry Christmas! Chúc bạn mùa Noel ấm áp, an lành và hạnh phúc bên Lucky nhé! 🐾🎄❄️',
            themeColors: {
                primary: '#dc2626',
                primaryHover: '#b91c1c',
                accent: '#16a34a',
                bgTint: 'rgba(254, 242, 242, 0.75)',
                borderTint: '#fecaca',
                headerGradient: 'linear-gradient(135deg, #dc2626 0%, #15803d 100%)',
                badgeBg: 'bg-red-600',
                badgeText: 'text-white',
                glow: '0 0 25px rgba(220, 38, 38, 0.35)'
            },
            particles: {
                type: 'snowflakes',
                symbols: ['❄️', '⭐', '🎄', '🔔', '🎁', '✨'],
                colors: ['#ffffff', '#bae6fd', '#fecdd3', '#fef08a']
            },
            isMatch: (d, m) => (d >= 23 && d <= 25) && m === 12
        },

        tet: {
            id: 'tet',
            name: 'Tết Nguyên Đán Cổ Truyền',
            shortName: 'Tết Ta 🧧',
            icon: 'fa-fan',
            badge: 'Tết 🧧',
            dateDesc: 'Cuối tháng Chạp đến Mùng 5 Tết Âm Lịch',
            mascotImage: 'images/mascot/lucky-tet.png',
            greetingTitle: 'Chúc Mừng Năm Mới - Vạn Sự Như Ý! 🧧🏮',
            greetingSubtitle: 'Xuân An Khang Thịnh Vượng - Khai Bút Bứt Phá Điểm 10!',
            greetingMessage: 'Cung Chúc Tân Xuân! Lucky diện áo dài đỏ gấm chúc bạn và gia đình năm mới dồi dào sức khỏe, may mắn ngập tràn, vạn sự hanh thông và rinh trọn điểm tuyệt đối trong mọi kì thi!',
            mascotSpeech: 'Năm mới Tết đến, Lucky chúc bạn học siêu giỏi, lộc vào như nước và rinh trọn điểm 10 nhé! 🐾🧧🌸',
            themeColors: {
                primary: '#dc2626',
                primaryHover: '#b91c1c',
                accent: '#eab308',
                bgTint: 'rgba(254, 242, 242, 0.75)',
                borderTint: '#fef08a',
                headerGradient: 'linear-gradient(135deg, #b91c1c 0%, #dc2626 45%, #d97706 100%)',
                badgeBg: 'bg-red-600',
                badgeText: 'text-amber-300',
                glow: '0 0 25px rgba(234, 179, 8, 0.45)'
            },
            particles: {
                type: 'tet_flowers',
                symbols: ['🌸', '🌼', '🧧', '✨', '🏮', '🪙'],
                colors: ['#eab308', '#ef4444', '#f59e0b', '#ec4899']
            },
            isMatch: (d, m, lunar) => {
                // Kiểm tra Âm lịch: Tháng 12 âm (từ ngày 25 trở đi) hoặc Tháng 1 âm (từ mùng 1 đến mùng 6)
                if (lunar) {
                    if (lunar.lunarMonth === 12 && lunar.lunarDay >= 25) return true;
                    if (lunar.lunarMonth === 1 && lunar.lunarDay <= 7) return true;
                }
                // Hoặc khoảng ngày Dương lịch thường rơi vào Tết (cuối tháng 1 đến giữa tháng 2)
                return false;
            }
        },

        new_year: {
            id: 'new_year',
            name: 'Tết Tây (Dương Lịch)',
            shortName: 'Tết Tây 🎆',
            icon: 'fa-champagne-glasses',
            badge: '2027 🎆',
            dateDesc: '31 tháng 12 - 01 tháng 01',
            mascotImage: 'images/mascot/lucky-newyear.png',
            greetingTitle: 'Happy New Year! Chúc Mừng Năm Mới! 🎆🥂',
            greetingSubtitle: 'Khởi đầu mới - Mục tiêu mới - Bứt phá thành công!',
            greetingMessage: 'Chào đón năm mới với thật nhiều ước mơ và hy vọng rực rỡ! Cùng Lucky lên dây cót tinh thần, đặt mục tiêu cao và chinh phục mọi đỉnh cao kiến thức trong năm nay nhé!',
            mascotSpeech: 'Happy New Year! Lucky đồng hành cùng bạn bứt phá phong độ trong năm mới nhé! 🐾🎆✨',
            themeColors: {
                primary: '#0f172a',
                primaryHover: '#1e293b',
                accent: '#f59e0b',
                bgTint: 'rgba(248, 250, 252, 0.8)',
                borderTint: '#fde68a',
                headerGradient: 'linear-gradient(135deg, #090d16 0%, #1e1b4b 60%, #b45309 100%)',
                badgeBg: 'bg-slate-900',
                badgeText: 'text-amber-400',
                glow: '0 0 25px rgba(245, 158, 11, 0.4)'
            },
            particles: {
                type: 'fireworks',
                symbols: ['✨', '⭐', '🎉', '🎆', '🥂', '🌟'],
                colors: ['#fbbf24', '#f59e0b', '#60a5fa', '#a855f7']
            },
            isMatch: (d, m) => (d === 31 && m === 12) || (d === 1 && m === 1)
        },

        valentine: {
            id: 'valentine',
            name: 'Lễ Tình Nhân Valentine',
            shortName: 'Valentine 💖',
            icon: 'fa-heart',
            badge: 'Valentine 💖',
            dateDesc: '14 tháng 02',
            mascotImage: 'images/mascot/lucky-valentine.png',
            greetingTitle: 'Happy Valentine\'s Day! Yêu Thương Lan Tỏa! 💖🍫',
            greetingSubtitle: 'Gửi ngàn trái tim yêu thương đến người bạn đồng hành chăm chỉ!',
            greetingMessage: 'Happy Valentine! Chú cún thiên thần Lucky gửi tặng bạn trái tim ấm áp nhất cùng thật nhiều viên chocolate ngọt ngào. Chúc bạn luôn được yêu thương và giữ trọn ngọn lửa đam mê với môn Toán!',
            mascotSpeech: 'Lucky gửi tặng bạn triệu trái tim yêu thương nhân ngày Valentine ngọt ngào nhé! 🐾💖',
            themeColors: {
                primary: '#ec4899',
                primaryHover: '#db2777',
                accent: '#f43f5e',
                bgTint: 'rgba(253, 242, 248, 0.75)',
                borderTint: '#fbcfe8',
                headerGradient: 'linear-gradient(135deg, #ec4899 0%, #e11d48 100%)',
                badgeBg: 'bg-pink-600',
                badgeText: 'text-white',
                glow: '0 0 25px rgba(236, 72, 153, 0.35)'
            },
            particles: {
                type: 'hearts',
                symbols: ['💖', '💕', '💘', '✨', '🍫', '💌'],
                colors: ['#ec4899', '#f43f5e', '#fb7185', '#fda4af']
            },
            isMatch: (d, m) => d === 14 && m === 2
        },

        halloween: {
            id: 'halloween',
            name: 'Lễ Hội Hóa Trang Halloween',
            shortName: 'Halloween 🎃',
            icon: 'fa-ghost',
            badge: 'Halloween 🎃',
            dateDesc: '30 - 31 tháng 10',
            mascotImage: 'images/mascot/lucky-halloween.png',
            greetingTitle: 'Trick or Treat! Halloween Vui Vẻ! 🎃👻',
            greetingSubtitle: 'Phù thủy cún Lucky hóa trang bí ngô siêu ngọt ngào!',
            greetingMessage: 'Boo! Chú phù thủy nhỏ Lucky đã chuẩn bị cả giỏ kẹo ngọt ngào cho bạn rồi nè! Đừng để các câu hỏi bẫy đánh lừa bạn hôm nay nhé, hãy cùng Lucky chinh phục trọn vẹn điểm số ma thuật nào!',
            mascotSpeech: 'Trick or treat! Hôm nay Lucky hóa trang thành phù thủy bí ngô siêu ngầu nè, cùng học bài nhé! 🐾🎃👻',
            themeColors: {
                primary: '#ea580c',
                primaryHover: '#c2410c',
                accent: '#9333ea',
                bgTint: 'rgba(255, 247, 237, 0.75)',
                borderTint: '#fed7aa',
                headerGradient: 'linear-gradient(135deg, #581c87 0%, #ea580c 100%)',
                badgeBg: 'bg-orange-600',
                badgeText: 'text-amber-100',
                glow: '0 0 25px rgba(234, 88, 12, 0.4)'
            },
            particles: {
                type: 'halloween_spooky',
                symbols: ['🎃', '👻', '🍬', '✨', '🦇', '🍭'],
                colors: ['#ea580c', '#a855f7', '#fbbf24', '#f97316']
            },
            isMatch: (d, m) => (d >= 30 && d <= 31) && m === 10
        }
    };

    // Thuật toán chuyển đổi Dương Lịch sang Âm Lịch Việt Nam (GMT+7)
    static getLunarDate(solarDay, solarMonth, solarYear) {
        // Bảng tra cứu ngày Mùng 1 Tết Âm Lịch các năm gần đây (Dương lịch tương ứng)
        const TET_DAYS = {
            2024: { m: 2, d: 10 },
            2025: { m: 1, d: 29 },
            2026: { m: 2, d: 17 },
            2027: { m: 2, d: 6 },
            2028: { m: 1, d: 26 },
            2029: { m: 2, d: 13 },
            2030: { m: 2, d: 3 }
        };

        const tet = TET_DAYS[solarYear];
        if (!tet) return null;

        // Tính khoảng cách ngày so với ngày Mùng 1 Tết
        const curDate = new Date(solarYear, solarMonth - 1, solarDay);
        const tetDate = new Date(solarYear, tet.m - 1, tet.d);
        const diffDays = Math.round((curDate - tetDate) / (1000 * 60 * 60 * 24));

        if (diffDays >= -5 && diffDays <= 6) {
            // Rơi đúng vào mùa Tết Nguyên Đán
            if (diffDays < 0) {
                return { lunarDay: 30 + diffDays, lunarMonth: 12, isTet: true };
            } else {
                return { lunarDay: diffDays + 1, lunarMonth: 1, isTet: true };
            }
        }
        return { lunarDay: 15, lunarMonth: 5, isTet: false };
    }

    // Nhận diện ngày lễ tự động hôm nay
    static detectHoliday(customDate = null) {
        const now = customDate || new Date();
        const day = now.getDate();
        const month = now.getMonth() + 1; // 1 - 12
        const year = now.getFullYear();
        const lunar = this.getLunarDate(day, month, year);

        // Duyệt danh sách ngày lễ
        for (const key of Object.keys(this.HOLIDAYS)) {
            const h = this.HOLIDAYS[key];
            if (h.isMatch && h.isMatch(day, month, lunar)) {
                return h;
            }
        }
        return null;
    }

    // Lấy theme đang được chọn (Auto theo ngày, hoặc thủ công do người dùng chọn, hoặc 'off')
    static getActiveThemeId() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved && saved !== 'auto') {
            return saved; // 'women_day', 'teacher_day', ..., hoặc 'off'
        }
        // Chế độ Auto: Nhận diện theo ngày hôm nay
        const autoDetected = this.detectHoliday();
        return autoDetected ? autoDetected.id : 'off';
    }

    // Kích hoạt theme
    static applyTheme(themeId, options = {}) {
        const { showGreeting = false, isUserInitiated = false } = options;
        const htmlEl = document.documentElement;
        const bodyEl = document.body;

        // Xóa các class holiday cũ
        Object.keys(this.HOLIDAYS).forEach(id => {
            htmlEl.classList.remove(`theme-${id}`);
        });
        htmlEl.classList.remove('has-holiday-theme');

        if (themeId === 'off' || !this.HOLIDAYS[themeId]) {
            // Tắt theme lễ hội, khôi phục trạng thái chuẩn
            this.clearStyles();
            this.stopParticles();
            this.updateMascotVisual(null);
            this.updateNavbarButton(null);
            return;
        }

        const holiday = this.HOLIDAYS[themeId];
        htmlEl.classList.add('has-holiday-theme', `theme-${holiday.id}`);

        // Áp dụng CSS Variables
        this.injectStyles(holiday);

        // Cập nhật Mascot Lucky sang trang phục lễ hội
        this.updateMascotVisual(holiday);

        // Bật hiệu ứng rơi hạt lãng mạn trong thời lượng 16 giây (sau đó tự động dừng mượt mà để tập trung học)
        const particlesEnabled = localStorage.getItem(this.PARTICLES_ENABLED_KEY) !== 'false';
        if (particlesEnabled) {
            this.startParticles(holiday, { duration: 16000, fadeDuration: 3500 });
        } else {
            this.stopParticles();
        }

        // Cập nhật nút điều khiển trên Navbar
        this.updateNavbarButton(holiday);

        // Hiển thị Lời chào / Banner đặc biệt khi khởi động (hoặc khi người dùng đổi thủ công)
        if (showGreeting) {
            this.showGreetingModal(holiday);
        }
    }

    // Nhúng CSS độc lập cho Holiday Theme
    static injectStyles(holiday) {
        let style = document.getElementById('holiday-theme-styles');
        if (!style) {
            style = document.createElement('style');
            style.id = 'holiday-theme-styles';
            document.head.appendChild(style);
        }

        const c = holiday.themeColors;
        style.innerHTML = `
            :root {
                --holiday-primary: ${c.primary};
                --holiday-primary-hover: ${c.primaryHover};
                --holiday-accent: ${c.accent};
                --holiday-bg-tint: ${c.bgTint};
                --holiday-border: ${c.borderTint};
                --holiday-glow: ${c.glow};
            }

            /* Điểm xuyết tinh tế thanh điều hướng và các card */
            html.has-holiday-theme nav.fixed {
                border-bottom: 2px solid var(--holiday-border) !important;
            }
            html.has-holiday-theme .holiday-accent-border {
                border-color: var(--holiday-primary) !important;
            }

            /* Badge Mascot Dock */
            #mascot-dock-badge.holiday-badge {
                background: ${c.primary} !important;
                color: #ffffff !important;
                box-shadow: 0 2px 8px ${c.glow} !important;
                animation: holidayBadgePulse 2.5s infinite ease-in-out;
            }

            @keyframes holidayBadgePulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.12); }
            }

            /* Canvas hiệu ứng hạt rơi */
            #holiday-particles-canvas {
                position: fixed;
                inset: 0;
                width: 100vw;
                height: 100vh;
                pointer-events: none;
                z-index: 45;
                user-select: none;
            }
        `;
    }

    static clearStyles() {
        const style = document.getElementById('holiday-theme-styles');
        if (style) style.remove();
    }

    // Cập nhật hình ảnh Mascot Lucky sang trang phục lễ hội
    static updateMascotVisual(holiday) {
        const dockCanvas = document.getElementById('mascot-dock-3d-canvas');
        const dockBadge = document.getElementById('mascot-dock-badge');
        const dockGoalText = document.getElementById('mascot-dock-goal-text');
        const bubbleText = document.getElementById('mascot-bubble-text');

        if (!holiday) {
            // Khôi phục mặc định
            if (dockBadge) {
                dockBadge.className = '';
                dockBadge.innerText = '1v1';
                dockBadge.style.background = '#ef4444';
            }
            const imgEl = dockCanvas?.querySelector('.mascot-2d-img');
            if (imgEl) {
                imgEl.src = 'images/mascot/lucky-idle.png';
            }
            return;
        }

        // Cập nhật ảnh mascot sang trang phục lễ hội
        if (dockCanvas) {
            const imgEl = dockCanvas.querySelector('.mascot-2d-img');
            if (imgEl) {
                imgEl.src = holiday.mascotImage;
                imgEl.alt = `Lucky 3D - ${holiday.name}`;
            }
        }

        // Cập nhật badge lễ hội
        if (dockBadge) {
            dockBadge.className = 'holiday-badge';
            dockBadge.innerText = holiday.badge;
        }

        // Cập nhật lời chào trên dock pill và speech bubble
        if (dockGoalText) {
            dockGoalText.innerText = `${holiday.shortName}: Bấm để nhận lời chúc! 🐶🐾`;
        }
        if (bubbleText) {
            bubbleText.innerText = holiday.mascotSpeech;
        }

        // Bấm vào Mascot Lucky ở dock cũng kích hoạt lại hiệu ứng hạt rơi 16s
        const charWrap = document.getElementById('mascot-dock-character-wrap');
        if (charWrap && !charWrap._holidayParticlesBound) {
            charWrap._holidayParticlesBound = true;
            charWrap.addEventListener('click', () => {
                const curId = HolidayThemeManager.getActiveThemeId();
                if (curId !== 'off' && HolidayThemeManager.HOLIDAYS[curId]) {
                    HolidayThemeManager.startParticles(HolidayThemeManager.HOLIDAYS[curId], { duration: 16000 });
                }
            });
        }

        // Cập nhật hình đại diện trong Modal Mascot Receptionist (nếu mở)
        const modalImg = document.querySelector('#mascot-modal-card .mascot-2d-img, #mascot-reception-3d-canvas .mascot-2d-img');
        if (modalImg) {
            modalImg.src = holiday.mascotImage;
        }
    }

    // Quản lý hạt rơi hoạt họa trên Canvas Siêu Mượt (Thời lượng 16s tự dừng mượt mà, Aerodynamic 3D Physics)
    static activeParticleLoop = null;

    static startParticles(holiday, options = {}) {
        this.stopParticles();

        // Kiểm tra xem người dùng có tắt hiệu ứng hạt rơi không
        if (localStorage.getItem(this.PARTICLES_ENABLED_KEY) === 'false') {
            return;
        }

        let canvas = document.getElementById('holiday-particles-canvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'holiday-particles-canvas';
            document.body.appendChild(canvas);
        }

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resizeCanvas = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const pConfig = holiday.particles || { type: 'petals', symbols: ['🌸', '✨', '🌹'] };
        const symbols = pConfig.symbols || ['🌸', '✨'];
        const themeType = pConfig.type || 'petals';

        // Tối ưu số lượng hạt: 30 hạt Desktop, 18 hạt Mobile để cực kỳ thanh thoát, không cản trở việc học
        const isMobile = window.innerWidth < 768;
        const particleCount = isMobile ? 18 : 30;
        const particles = [];

        // Cấu hình vật lý riêng biệt theo từng chủ đề
        const getPhysicsProfile = (type) => {
            switch (type) {
                case 'snowflakes':
                    return {
                        minSpeedY: 0.35, maxSpeedY: 0.70,
                        minSize: 13, maxSize: 21,
                        minSwayAmp: 14, maxSwayAmp: 25,
                        swayFreqScale: 0.0011,
                        flutterSpeedScale: 0.015
                    };
                case 'hearts':
                    return {
                        minSpeedY: 0.38, maxSpeedY: 0.76,
                        minSize: 14, maxSize: 23,
                        minSwayAmp: 15, maxSwayAmp: 27,
                        swayFreqScale: 0.0013,
                        flutterSpeedScale: 0.018
                    };
                case 'fireworks':
                    return {
                        minSpeedY: 0.55, maxSpeedY: 1.05,
                        minSize: 13, maxSize: 22,
                        minSwayAmp: 22, maxSwayAmp: 38,
                        swayFreqScale: 0.0016,
                        flutterSpeedScale: 0.030
                    };
                case 'sunflowers':
                    return {
                        minSpeedY: 0.44, maxSpeedY: 0.82,
                        minSize: 14, maxSize: 23,
                        minSwayAmp: 16, maxSwayAmp: 30,
                        swayFreqScale: 0.0013,
                        flutterSpeedScale: 0.020
                    };
                case 'tet_flowers':
                    return {
                        minSpeedY: 0.46, maxSpeedY: 0.88,
                        minSize: 14, maxSize: 24,
                        minSwayAmp: 18, maxSwayAmp: 34,
                        swayFreqScale: 0.0014,
                        flutterSpeedScale: 0.024
                    };
                case 'halloween_spooky':
                    return {
                        minSpeedY: 0.42, maxSpeedY: 0.82,
                        minSize: 13, maxSize: 23,
                        minSwayAmp: 16, maxSwayAmp: 30,
                        swayFreqScale: 0.0014,
                        flutterSpeedScale: 0.022
                    };
                case 'petals':
                default:
                    // 20/10 Phụ Nữ: Cánh hoa rơi cực êm, lượn bồng bềnh thanh thoát
                    return {
                        minSpeedY: 0.40, maxSpeedY: 0.78,
                        minSize: 14, maxSize: 23,
                        minSwayAmp: 18, maxSwayAmp: 34,
                        swayFreqScale: 0.0013,
                        flutterSpeedScale: 0.022
                    };
            }
        };

        const profile = getPhysicsProfile(themeType);

        // Khởi tạo các hạt phân bổ đều tự nhiên
        for (let i = 0; i < particleCount; i++) {
            const symbol = symbols[Math.floor(Math.random() * symbols.length)];
            const isStar = symbol === '⭐' || symbol === '✨' || symbol === '🌟';
            const isEnvelope = symbol === '🧧';
            const isHeart = symbol === '💖' || symbol === '💕' || symbol === '💘';
            const isSnow = symbol === '❄️';

            particles.push({
                x: Math.random() * width,
                y: (i / particleCount) * (height + 60) - 30,
                size: profile.minSize + Math.random() * (profile.maxSize - profile.minSize),
                vy: profile.minSpeedY + Math.random() * (profile.maxSpeedY - profile.minSpeedY),
                baseVx: (Math.random() - 0.5) * 0.22,
                swayAmp: profile.minSwayAmp + Math.random() * (profile.maxSwayAmp - profile.minSwayAmp),
                swayFreq: profile.swayFreqScale * (0.85 + Math.random() * 0.3),
                flutterAngle: Math.random() * Math.PI * 2,
                flutterSpeed: profile.flutterSpeedScale * (0.85 + Math.random() * 0.3),
                phase: Math.random() * Math.PI * 2,
                rot: (Math.random() - 0.5) * Math.PI,
                rotSpeed: (Math.random() - 0.5) * 0.008,
                windResponse: 0.7 + Math.random() * 0.6,
                opacity: 0.55 + Math.random() * 0.35,
                symbol,
                isStar,
                isEnvelope,
                isHeart,
                isSnow
            });
        }

        let isRunning = true;
        let lastTime = performance.now();
        const startTime = performance.now();
        // Thời lượng chạy hiệu ứng: mặc định 16 giây (sau đó tự tắt mượt mà, không phiền khi học)
        const runDuration = options.duration !== undefined ? options.duration : 16000;
        const fadeDuration = 3500; // 3.5 giây cuối cùng mờ dần hoàn toàn

        const animate = (timestamp) => {
            if (!isRunning) return;

            // Kiểm tra thời lượng chạy
            const activeTime = timestamp - startTime;
            let lifeFade = 1.0;

            if (runDuration > 0) {
                if (activeTime >= runDuration) {
                    this.stopParticles();
                    return;
                } else if (activeTime >= runDuration - fadeDuration) {
                    lifeFade = Math.max(0, (runDuration - activeTime) / fadeDuration);
                }
            }

            // Delta time tính chuẩn hoá
            const elapsed = timestamp - lastTime;
            lastTime = timestamp;
            const dt = Math.min(Math.max(elapsed / 16.667, 0.2), 2.0);

            // Gió nhẹ nhàng tự nhiên đa tầng tần số
            const ambientBreeze = (
                Math.sin(timestamp * 0.0003) * 0.35 +
                Math.cos(timestamp * 0.00075 + 1.2) * 0.2
            );

            ctx.save();
            ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // 1. Góc lật 3D không gian
                p.flutterAngle += p.flutterSpeed * dt;

                let scaleX = 1;
                let scaleY = 1;
                let drag = 1;

                if (p.isSnow) {
                    scaleX = 0.94 + 0.06 * Math.cos(p.flutterAngle);
                    scaleY = 0.94 + 0.06 * Math.sin(p.flutterAngle * 0.85);
                    drag = 1.05;
                } else if (p.isEnvelope) {
                    scaleX = 0.88 + 0.12 * Math.sin(p.flutterAngle * 0.5);
                    scaleY = Math.cos(p.flutterAngle);
                    drag = 0.8 + 0.4 * Math.abs(scaleY);
                } else if (p.isHeart) {
                    const heartBeat = 1.0 + 0.07 * Math.sin(timestamp * 0.0035 + p.phase);
                    scaleX = heartBeat * (0.92 + 0.08 * Math.cos(p.flutterAngle * 0.7));
                    scaleY = heartBeat;
                    drag = 1.12;
                } else if (p.isStar) {
                    const twinkle = 0.88 + 0.2 * Math.sin(timestamp * 0.004 + p.phase);
                    scaleX = twinkle;
                    scaleY = twinkle;
                    drag = 1.0;
                } else {
                    scaleX = Math.cos(p.flutterAngle);
                    scaleY = 0.86 + 0.14 * Math.sin(p.flutterAngle * 1.2);
                    drag = 0.76 + 0.44 * Math.abs(scaleX);
                }

                // 2. Rơi tự do có lực cản không khí
                p.y += (p.vy / drag) * dt;

                // 3. Chuyển động ngang: dao động hình sin điều hòa + trôi theo gió
                const sway = Math.sin(timestamp * p.swayFreq + p.phase) * p.swayAmp;
                p.x += (p.baseVx + ambientBreeze * p.windResponse) * dt;

                // 4. Xoay 2D nghiêng theo nhịp lắc của gió
                const swayVel = Math.cos(timestamp * p.swayFreq + p.phase);
                p.rot += p.rotSpeed * dt;
                const visualRotation = p.rot + (swayVel * 0.22);

                // 5. Tái sinh hạt khi ra ngoài màn hình
                if (p.y > height + 35) {
                    p.y = -35;
                    p.x = Math.random() * width;
                    p.phase = Math.random() * Math.PI * 2;
                }
                if (p.x < -60) p.x = width + 40;
                if (p.x > width + 60) p.x = -40;

                // 6. Làm mờ biên trên/dưới + làm mờ dần khi sắp hết thời gian (lifeFade)
                const fadeTop = Math.min(1, Math.max(0, p.y / 60));
                const fadeBottom = Math.min(1, Math.max(0, (height - p.y) / 60));
                const finalAlpha = p.opacity * fadeTop * fadeBottom * lifeFade;

                if (finalAlpha <= 0.015) continue;

                // 7. Vẽ lên canvas với phép biến đổi ma trận 3D
                ctx.save();
                ctx.translate(p.x + sway, p.y);
                ctx.rotate(visualRotation);
                ctx.scale(scaleX, scaleY);
                ctx.globalAlpha = finalAlpha;
                ctx.font = `${p.size}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(p.symbol, 0, 0);
                ctx.restore();
            }

            ctx.restore();
            this.activeParticleLoop = requestAnimationFrame(animate);
        };

        this.activeParticleLoop = requestAnimationFrame(animate);

        const handleVisibilityChange = () => {
            if (document.hidden) {
                if (this.activeParticleLoop) cancelAnimationFrame(this.activeParticleLoop);
            } else {
                lastTime = performance.now();
                if (isRunning) {
                    this.activeParticleLoop = requestAnimationFrame(animate);
                }
            }
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);

        this.cleanupParticles = () => {
            isRunning = false;
            if (this.activeParticleLoop) cancelAnimationFrame(this.activeParticleLoop);
            window.removeEventListener('resize', resizeCanvas);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            if (canvas) canvas.remove();
        };
    }

    static stopParticles() {
        if (typeof this.cleanupParticles === 'function') {
            this.cleanupParticles();
            this.cleanupParticles = null;
        }
        const canvas = document.getElementById('holiday-particles-canvas');
        if (canvas) canvas.remove();
    }

    // Modal Chào Mừng Lễ Hội Khi Khởi Động Trang Web
    static showGreetingModal(holiday) {
        // Kiểm tra xem đã hiển thị trong phiên này chưa
        const sessionGreeted = sessionStorage.getItem(`${this.SESSION_GREETED_KEY}_${holiday.id}`);
        if (sessionGreeted) return;

        // Tạo Modal Chúc Mừng Lễ Hội Tinh Tế
        let existing = document.getElementById('holiday-greeting-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'holiday-greeting-modal';
        modal.className = 'fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4 transition-opacity duration-300';
        
        modal.innerHTML = `
            <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 dark:border-slate-700 relative text-slate-800 dark:text-slate-100 flex flex-col items-center text-center transform transition-all duration-300 scale-95 animate-modal-enter">
                <!-- Nút đóng nhanh -->
                <button id="close-holiday-modal-btn" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors">
                    <i class="fas fa-times"></i>
                </button>

                <!-- Badge Tiêu đề -->
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-sm mb-3" style="background: ${holiday.themeColors.headerGradient};">
                    <i class="fas ${holiday.icon}"></i>
                    <span>${holiday.name}</span>
                </div>

                <!-- Hình ảnh Mascot Lucky Hoạt Họa Lễ Hội -->
                <div class="relative w-44 h-44 sm:w-52 sm:h-52 my-1 group cursor-pointer" id="holiday-mascot-img-wrap" title="Bấm vào Lucky để nghe tiếng sủa và xem pháo hoa!">
                    <img src="${holiday.mascotImage}" alt="${holiday.name}" class="w-full h-full object-contain filter drop-shadow-xl transform group-hover:scale-105 transition-transform duration-300">
                    <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-extrabold text-slate-700 dark:text-slate-200 shadow-md border border-slate-200/80 dark:border-slate-700 shrink-0 whitespace-nowrap">
                        🐾 Lucky chúc bạn ngày lễ tuyệt vời!
                    </div>
                </div>

                <!-- Tiêu đề & Thông điệp -->
                <h3 class="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-4 leading-snug">
                    ${holiday.greetingTitle}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed px-2 font-medium">
                    ${holiday.greetingMessage}
                </p>

                <!-- Thao tác hành động -->
                <div class="flex flex-wrap items-center justify-center gap-3 mt-6 w-full pt-4 border-t border-slate-100 dark:border-slate-700/80">
                    <button id="btn-holiday-celebrate-now" class="px-5 py-2.5 rounded-xl font-black text-xs text-white shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center gap-2" style="background: ${holiday.themeColors.headerGradient}; box-shadow: 0 4px 15px ${holiday.themeColors.glow};">
                        <i class="fas fa-heart text-amber-300 animate-pulse"></i>
                        <span>Cảm ơn Lucky! Bắt đầu học nào</span>
                    </button>
                    <button id="btn-holiday-open-menu" class="px-4 py-2.5 rounded-xl font-bold text-xs bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1.5">
                        <i class="fas fa-palette text-blue-500"></i>
                        <span>Đổi theme lễ hội khác</span>
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Kích hoạt pháo hoa chúc mừng khi mở modal
        if (typeof confetti === 'function') {
            try {
                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { y: 0.6 }
                });
            } catch(e) {}
        }

        // Đóng modal
        const closeModal = () => {
            sessionStorage.setItem(`${this.SESSION_GREETED_KEY}_${holiday.id}`, 'true');
            modal.classList.add('opacity-0');
            setTimeout(() => modal.remove(), 250);
        };

        modal.querySelector('#close-holiday-modal-btn')?.addEventListener('click', closeModal);
        modal.querySelector('#btn-holiday-celebrate-now')?.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        modal.querySelector('#btn-holiday-open-menu')?.addEventListener('click', () => {
            closeModal();
            const btn = document.getElementById('holiday-theme-btn');
            if (btn) btn.click();
        });

        modal.querySelector('#holiday-mascot-img-wrap')?.addEventListener('click', () => {
            if (typeof confetti === 'function') {
                confetti({ particleCount: 40, spread: 55, origin: { y: 0.65 } });
            }
        });
    }

    // Tích hợp Nút Theme Switcher trên Navbar (Cạnh Dark Mode & Pastel)
    static insertNavbarUI() {
        if (document.getElementById('holiday-theme-wrapper')) return;

        // Tìm vị trí gần nút dark mode hoặc pastel
        const anchorEl = document.getElementById('pastel-wrapper') || 
                         document.querySelector('.dark-toggle-icon')?.closest('button');
        if (!anchorEl) {
            setTimeout(() => this.insertNavbarUI(), 200);
            return;
        }

        const wrapper = document.createElement('div');
        wrapper.id = 'holiday-theme-wrapper';
        wrapper.className = 'relative inline-block';

        const button = document.createElement('button');
        button.id = 'holiday-theme-btn';
        button.className = 'text-slate-500 dark:text-amber-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-dark-700 transition-colors rounded-xl p-2 relative group';
        button.title = "Chủ đề Ngày Lễ & Mascot Việt Nam";
        button.setAttribute('aria-label', 'Chọn giao diện ngày lễ Việt Nam');
        button.innerHTML = `
            <i class="fas fa-gift text-base holiday-main-icon group-hover:scale-110 transition-transform"></i>
            <span id="holiday-navbar-indicator" class="hidden absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
        `;

        const dropdown = document.createElement('div');
        dropdown.id = 'holiday-theme-dropdown';
        dropdown.className = 'absolute right-0 mt-2 w-64 bg-white dark:bg-dark-800 shadow-2xl rounded-2xl border border-slate-200 dark:border-slate-700 py-3 hidden z-[150] animate-modal-enter';

        let menuHtml = `
            <div class="px-4 pb-2 mb-2 border-b border-slate-100 dark:border-slate-700/80 flex items-center justify-between">
                <div>
                    <div class="text-[10px] font-black uppercase text-slate-400 tracking-wider">Themes Ngày Lễ & Mascot</div>
                    <div class="text-[11px] font-extrabold text-slate-800 dark:text-white mt-0.5">Sự Kiện Đặc Biệt Việt Nam 🇻🇳</div>
                </div>
                <span class="w-6 h-6 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 flex items-center justify-center text-xs">
                    <i class="fas fa-calendar-day"></i>
                </span>
            </div>

            <!-- Tùy chọn Tự động theo ngày (Recommended) -->
            <button data-holiday="auto" id="holiday-auto-btn" class="holiday-option-btn w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-rose-50 dark:hover:bg-dark-700 transition-all flex items-center justify-between group rounded-xl">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="w-7 h-7 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white flex items-center justify-center text-xs shadow-sm shrink-0">
                        <i class="fas fa-wand-magic-sparkles"></i>
                    </span>
                    <div class="min-w-0">
                        <div class="text-slate-800 dark:text-slate-100 font-extrabold flex items-center gap-1.5">
                            <span>Tự Động Theo Lịch</span>
                        </div>
                        <div class="holiday-auto-status text-[10px] text-slate-400 font-normal truncate mt-0.5">
                            Tự khớp đúng ngày 20/10, 20/11, Tết...
                        </div>
                    </div>
                </div>
                <i class="fas fa-check text-rose-500 text-xs holiday-active-check hidden shrink-0 ml-2"></i>
            </button>

            <div class="px-4 py-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1">Danh Sách Lễ Hội Tùy Chọn:</div>
            <div class="max-h-60 overflow-y-auto custom-scrollbar space-y-0.5">
        `;

        Object.keys(this.HOLIDAYS).forEach(key => {
            const h = this.HOLIDAYS[key];
            menuHtml += `
                <button data-holiday="${h.id}" class="holiday-option-btn w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-dark-700 transition-colors flex items-center justify-between group rounded-lg">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <img data-src="${h.mascotImage}" alt="${h.name}" loading="lazy" decoding="async" class="w-7 h-7 rounded-lg object-contain bg-slate-100 dark:bg-dark-700 p-0.5 shrink-0">
                        <div class="min-w-0">
                            <div class="text-slate-700 dark:text-slate-200 font-bold truncate">${h.name}</div>
                            <div class="text-[10px] text-slate-400 truncate">${h.dateDesc}</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0 ml-2">
                        <span class="holiday-item-tag"></span>
                        <i class="fas fa-check text-rose-500 text-xs holiday-active-check hidden"></i>
                    </div>
                </button>
            `;
        });

        menuHtml += `
            </div>
            <div class="border-t border-slate-100 dark:border-slate-700/80 my-2"></div>
            
            <!-- Tùy chọn Bật/Tắt và Phát lại hiệu ứng hạt rơi (16 giây) -->
            <div class="px-4 py-1.5 bg-slate-50/60 dark:bg-dark-700/40 rounded-xl mx-2 mb-1">
                <div class="flex items-center justify-between text-xs mb-1">
                    <span class="text-slate-700 dark:text-slate-200 font-bold flex items-center gap-1.5">
                        <i class="fas fa-sparkles text-amber-500"></i> Hạt rơi khi vào trang (16s)
                    </span>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="toggle-holiday-particles-cb" class="sr-only peer" checked>
                        <div class="w-8 h-4.5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-rose-500"></div>
                    </label>
                </div>
                <div class="text-[10px] text-slate-400 mb-2 leading-tight">
                    Hạt rơi nhẹ nhàng trong 16s rồi tự tắt để bạn tập trung học bài.
                </div>
                <button id="btn-replay-particles" class="w-full py-1.5 px-3 rounded-lg bg-white dark:bg-dark-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-dark-600 text-[11px] font-bold text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                    <i class="fas fa-play text-[10px] text-rose-500"></i>
                    <span>Phát lại hiệu ứng rơi (16 giây)</span>
                </button>
            </div>

            <!-- Tùy chọn Mặc định / Tắt Theme -->
            <button data-holiday="off" class="holiday-option-btn w-full text-left px-4 py-2 text-xs font-bold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center justify-between mt-1 rounded-lg">
                <div class="flex items-center gap-2.5">
                    <span class="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 flex items-center justify-center text-xs">
                        <i class="fas fa-undo"></i>
                    </span>
                    <span>Tắt Theme Lễ Hội (Mặc định)</span>
                </div>
                <i class="fas fa-check text-rose-500 text-xs holiday-active-check hidden"></i>
            </button>
        `;

        dropdown.innerHTML = menuHtml;
        wrapper.appendChild(button);
        wrapper.appendChild(dropdown);
        anchorEl.parentNode.insertBefore(wrapper, anchorEl.nextSibling);

        // Xử lý sự kiện click dropdown (lazy-load ảnh thumbnail lần đầu mở menu)
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.querySelectorAll('img[data-src]').forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
            dropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) dropdown.classList.add('hidden');
        });

        // Xử lý chọn theme
        dropdown.querySelectorAll('.holiday-option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const choice = e.currentTarget.getAttribute('data-holiday');
                localStorage.setItem(this.STORAGE_KEY, choice);

                if (choice === 'auto') {
                    const detected = this.detectHoliday();
                    if (detected) {
                        this.applyTheme(detected.id, { showGreeting: true, isUserInitiated: true });
                        if (typeof window.showToast === 'function') {
                            window.showToast(`✨ Chế độ Tự Động: Đã kích hoạt ${detected.name}!`, 'success');
                        }
                    } else {
                        this.applyTheme('off', { isUserInitiated: true });
                        if (typeof window.showToast === 'function') {
                            window.showToast('📅 Chế độ Tự Động: Hôm nay là ngày thường, theme lễ hội sẽ tự động bật khi đến ngày lễ!', 'info');
                        }
                    }
                } else if (choice === 'off') {
                    this.applyTheme('off', { isUserInitiated: true });
                    if (typeof window.showToast === 'function') {
                        window.showToast('Đã tắt theme lễ hội, khôi phục giao diện chuẩn.', 'info');
                    }
                } else {
                    this.applyTheme(choice, { showGreeting: true, isUserInitiated: true });
                    const h = this.HOLIDAYS[choice];
                    if (h && typeof window.showToast === 'function') {
                        window.showToast(`Đang xem thử: ${h.name}!`, 'info');
                    }
                }

                dropdown.classList.add('hidden');
            });
        });

        // Nút phát lại hiệu ứng hạt rơi
        const replayBtn = dropdown.querySelector('#btn-replay-particles');
        if (replayBtn) {
            replayBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const curTheme = this.getActiveThemeId();
                if (curTheme !== 'off' && this.HOLIDAYS[curTheme]) {
                    this.startParticles(this.HOLIDAYS[curTheme], { duration: 16000 });
                    if (typeof window.showToast === 'function') {
                        window.showToast('🌸 Đang phát lại hiệu ứng hạt rơi bồng bềnh (16s)...', 'info');
                    }
                } else {
                    if (typeof window.showToast === 'function') {
                        window.showToast('Vui lòng bật một Theme Lễ Hội để phát lại hạt rơi!', 'warning');
                    }
                }
            });
        }

        // Toggle hạt rơi
        const particleCb = document.getElementById('toggle-holiday-particles-cb');
        if (particleCb) {
            particleCb.checked = localStorage.getItem(this.PARTICLES_ENABLED_KEY) !== 'false';
            particleCb.addEventListener('change', (e) => {
                const enabled = e.target.checked;
                localStorage.setItem(this.PARTICLES_ENABLED_KEY, enabled ? 'true' : 'false');
                const curTheme = this.getActiveThemeId();
                if (curTheme !== 'off' && this.HOLIDAYS[curTheme]) {
                    if (enabled) {
                        this.startParticles(this.HOLIDAYS[curTheme], { duration: 16000 });
                        if (typeof window.showToast === 'function') {
                            window.showToast('Đã bật hiệu ứng hạt rơi khi vào trang (16s)', 'success');
                        }
                    } else {
                        this.stopParticles();
                        if (typeof window.showToast === 'function') {
                            window.showToast('Đã tắt hiệu ứng hạt rơi', 'info');
                        }
                    }
                }
            });
        }
    }

    // Cập nhật biểu tượng và trạng thái trên Navbar
    static updateNavbarButton(holiday) {
        const btn = document.getElementById('holiday-theme-btn');
        const icon = btn?.querySelector('.holiday-main-icon');
        const indicator = document.getElementById('holiday-navbar-indicator');
        const dropdown = document.getElementById('holiday-theme-dropdown');

        if (!btn || !icon) return;

        const currentPref = localStorage.getItem(this.STORAGE_KEY) || 'auto';
        const isAuto = currentPref === 'auto';

        if (!holiday) {
            icon.className = 'fas fa-gift text-base holiday-main-icon text-slate-500 dark:text-amber-400';
            if (indicator) indicator.classList.add('hidden');
        } else {
            icon.className = `fas ${holiday.icon} text-base holiday-main-icon text-rose-500 animate-pulse`;
            if (indicator) indicator.classList.remove('hidden');
        }

        // Cập nhật dấu check và trạng thái rõ ràng trong dropdown
        if (dropdown) {
            const autoBtn = dropdown.querySelector('button[data-holiday="auto"]');
            const autoCheck = autoBtn?.querySelector('.holiday-active-check');
            const autoBadge = autoBtn?.querySelector('.holiday-auto-status');

            if (autoCheck) {
                if (isAuto) {
                    autoCheck.classList.remove('hidden');
                    autoBtn?.classList.add('bg-rose-50/70', 'dark:bg-rose-950/30', 'border', 'border-rose-200', 'dark:border-rose-800');
                } else {
                    autoCheck.classList.add('hidden');
                    autoBtn?.classList.remove('bg-rose-50/70', 'dark:bg-rose-950/30', 'border', 'border-rose-200', 'dark:border-rose-800');
                }
            }

            if (autoBadge) {
                if (isAuto) {
                    if (holiday) {
                        autoBadge.innerHTML = `<span class="text-[9px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/40 px-2 py-0.5 rounded-full whitespace-nowrap">✓ Đang Bật (Hôm nay: ${holiday.shortName})</span>`;
                    } else {
                        autoBadge.innerHTML = `<span class="text-[9px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full whitespace-nowrap">✓ Đang Bật (Hôm nay: Ngày thường — Nghỉ theme)</span>`;
                    }
                } else {
                    autoBadge.innerHTML = `<span class="text-[9px] text-slate-400">Bấm để tự khớp đúng ngày lễ thực tế</span>`;
                }
            }

            // Danh sách các lễ hội tùy chọn
            dropdown.querySelectorAll('.holiday-option-btn').forEach(b => {
                const hId = b.getAttribute('data-holiday');
                if (hId === 'auto') return;

                const check = b.querySelector('.holiday-active-check');
                const tag = b.querySelector('.holiday-item-tag');

                if (hId === 'off') {
                    if (check) {
                        if (currentPref === 'off') check.classList.remove('hidden');
                        else check.classList.add('hidden');
                    }
                    return;
                }

                // Với các nút theme cụ thể:
                if (check) {
                    // CHỈ hiển thị dấu tick nếu người dùng CHỦ ĐỘNG bấm chọn thủ công theme đó
                    if (!isAuto && currentPref === hId) {
                        check.classList.remove('hidden');
                    } else {
                        check.classList.add('hidden');
                    }
                }

                if (tag) {
                    if (isAuto && holiday && holiday.id === hId) {
                        tag.innerHTML = `<span class="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">Khớp hôm nay</span>`;
                    } else if (!isAuto && currentPref === hId) {
                        tag.innerHTML = `<span class="text-[9px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800">Xem thủ công</span>`;
                    } else {
                        tag.innerHTML = '';
                    }
                }
            });
        }
    }

    // Khởi chạy toàn bộ hệ thống Holiday Themes
    static init() {
        console.log('🎉 Khởi động Hệ Thống Themes & Mascot Lễ Hội Việt Nam...');
        this.insertNavbarUI();

        // Mặc định luôn là 'auto' nếu chưa từng thiết lập
        if (!localStorage.getItem(this.STORAGE_KEY)) {
            localStorage.setItem(this.STORAGE_KEY, 'auto');
        }

        // Nhận diện và áp dụng theme phù hợp khi khởi động web
        const activeThemeId = this.getActiveThemeId();
        const autoDetected = this.detectHoliday();

        // Nếu hôm nay là ngày lễ thực tế (ví dụ 20/10) và chưa chào trong phiên -> Hiển thị Modal chào mừng!
        const shouldShowGreeting = autoDetected && (activeThemeId === autoDetected.id);

        this.applyTheme(activeThemeId, { showGreeting: shouldShowGreeting });

        // Cập nhật lại một lần nữa sau khi DOM/Mascot 2D Engine đã nạp xong
        setTimeout(() => {
            const curTheme = this.getActiveThemeId();
            if (curTheme !== 'off' && this.HOLIDAYS[curTheme]) {
                this.updateMascotVisual(this.HOLIDAYS[curTheme]);
                this.updateNavbarButton(this.HOLIDAYS[curTheme]);
            }
        }, 800);
    }
}
