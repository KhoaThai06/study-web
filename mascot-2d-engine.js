// ==========================================
// FILE: mascot-2d-engine.js
// TÍNH NĂNG: Động cơ Linh vật Hoạt hình 2.5D Cao cấp Chú Cún Lucky (Premium EdTech Character)
// Thiết kế: Chuẩn hoạt họa Disney (Squash & Stretch, Anticipation, Secondary Motion)
// Tối ưu 100%: Siêu mượt, 2.5D Parallax Interactive, Idle-Alive System, Hỗ trợ a11y & dark mode
// ==========================================

export class Mascot2DEngine {
    constructor(container, options = {}) {
        this.container = typeof container === 'string' ? document.getElementById(container) : container;
        if (!this.container) return;

        this.options = {
            size: 130,
            mood: 'idle',
            interactive: true,
            isDock: false,
            showShadow: true,
            enableParallax: true,
            enableIdleAlive: true,
            ...options
        };

        this.currentMood = this.options.mood || 'idle';
        this.isWalking = false;
        this.walkDirection = 1; // 1: phải, -1: trái
        this.isTalking = false;
        this.talkTimeout = null;
        this.moodResetTimeout = null;
        this.idleAliveInterval = null;
        this.isTransitioning = false;
        this.isDestroyed = false;
        this.observer = null;
        this.isElementVisible = true;

        // Ưu tiên trạng thái: 0 = ambient (có thể ghi đè), 1 = active_task, 2 = urgent
        this.currentPriority = 0;

        // Bảng ánh xạ tâm trạng sang ảnh Sticker 2.5D tương ứng của chú cún Lucky
        this.imageMap = {
            'idle': 'images/mascot/lucky-idle.png',
            'dog_sit': 'images/mascot/lucky-idle.png',
            'dog_sploot': 'images/mascot/lucky-idle.png',
            'dog_pant': 'images/mascot/lucky-idle.png',
            'dog_play_bow': 'images/mascot/lucky-idle.png',
            'cat_loaf': 'images/mascot/lucky-idle.png',
            'cat_groom': 'images/mascot/lucky-idle.png',
            'cat_sit': 'images/mascot/lucky-idle.png',
            'cat_stretch': 'images/mascot/lucky-idle.png',

            'wave_hello': 'images/mascot/lucky-wave.png',
            'greeting': 'images/mascot/lucky-wave.png',
            'dog_paw': 'images/mascot/lucky-wave.png',
            'dog_shake': 'images/mascot/lucky-wave.png',

            'celebrate_jump': 'images/mascot/lucky-celebrate.png',
            'milestone_5d': 'images/mascot/lucky-celebrate.png',
            'milestone_10d': 'images/mascot/lucky-celebrate.png',
            'milestone_30d': 'images/mascot/lucky-celebrate.png',
            'encourage': 'images/mascot/lucky-celebrate.png',
            'success': 'images/mascot/lucky-celebrate.png',

            'sad_cry': 'images/mascot/lucky-sad.png',
            'error': 'images/mascot/lucky-sad.png',
            'comfort': 'images/mascot/lucky-sad.png',

            'strict_police': 'images/mascot/lucky-police.png',
            'police': 'images/mascot/lucky-police.png',
            'supervisor': 'images/mascot/lucky-police.png',

            'thinking': 'images/mascot/lucky-thinking.png',
            'ai_ask': 'images/mascot/lucky-thinking.png',
            'listening': 'images/mascot/lucky-thinking.png'
        };

        this.init();
    }

    init() {
        this.injectStyles();
        this.buildDOM();
        this.setupEvents();
        this.setupVisibilityObserver();
        this.setMood(this.currentMood, 0, 0);

        if (this.options.enableIdleAlive) {
            this.startIdleAliveCycle();
        }
    }

    injectStyles() {
        if (document.getElementById('mascot-2d-styles')) return;
        const style = document.createElement('style');
        style.id = 'mascot-2d-styles';
        style.textContent = `
            /* =================================================== */
            /* 2.5D CHARACTER PERSPECTIVE CONTAINER & ROOT */
            /* =================================================== */
            .mascot-2d-root {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                width: 100%;
                height: 100%;
                user-select: none;
                pointer-events: auto;
                cursor: pointer;
                perspective: 750px;
                transform-style: preserve-3d;
            }

            .mascot-2d-puppet-box {
                position: relative;
                width: 90%;
                height: 90%;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2;
                transform-origin: bottom center;
                will-change: transform, filter;
                transform-style: preserve-3d;
                transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
            }

            /* Cross-state blending transition */
            .mascot-2d-puppet-box.mascot-state-blending {
                transform: scale(0.96, 0.94) translateY(2px) !important;
                transition: transform 0.12s cubic-bezier(0.4, 0, 0.2, 1) !important;
            }

            /* High-definition crisp character sprite */
            .mascot-2d-img {
                max-width: 100%;
                max-height: 100%;
                width: auto;
                height: auto;
                object-fit: contain;
                display: block;
                image-rendering: -webkit-optimize-contrast;
                transform-style: preserve-3d;
                pointer-events: none;
                /* Soft layered ambient occlusion shadow */
                filter: drop-shadow(0 10px 20px rgba(15, 23, 42, 0.15)) drop-shadow(0 2px 5px rgba(15, 23, 42, 0.08));
                transition: filter 0.35s ease, opacity 0.2s ease, transform 0.25s ease;
            }

            /* Dark mode: warm golden backlight rim glow for Lucky */
            html.dark .mascot-2d-img {
                filter: drop-shadow(0 0 16px rgba(245, 197, 85, 0.26)) 
                        drop-shadow(0 8px 18px rgba(0, 0, 0, 0.55));
            }

            /* Natural Dual-Layer Ambient Occlusion Ground Shadow */
            .mascot-2d-shadow {
                position: absolute;
                bottom: 2px;
                left: 50%;
                transform: translateX(-50%);
                width: 58%;
                height: 11px;
                background: radial-gradient(ellipse at center, rgba(15, 23, 42, 0.38) 0%, rgba(15, 23, 42, 0.12) 48%, rgba(15, 23, 42, 0) 74%);
                border-radius: 50%;
                filter: blur(1.2px);
                z-index: 1;
                pointer-events: none;
                will-change: transform, opacity;
                transition: transform 0.35s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.35s ease;
            }
            html.dark .mascot-2d-shadow {
                background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.22) 50%, rgba(0, 0, 0, 0) 75%);
            }

            /* Floating sparkling particles container */
            .mascot-2d-particle-container {
                position: absolute;
                inset: 0;
                pointer-events: none;
                overflow: visible;
                z-index: 12;
            }
            .mascot-2d-particle {
                position: absolute;
                font-size: 15px;
                opacity: 1;
                pointer-events: none;
                animation: mascotParticleFloat 1.35s cubic-bezier(0.25, 1, 0.5, 1) forwards;
            }
            @keyframes mascotParticleFloat {
                0% { transform: translateY(0) scale(0.5) rotate(0deg); opacity: 1; }
                50% { transform: translateY(-22px) scale(1.15) rotate(15deg); opacity: 0.95; }
                100% { transform: translateY(-42px) scale(0.7) rotate(-10deg); opacity: 0; }
            }

            /* =================================================== */
            /* DISNEY ANIMATION PRINCIPLES (Squash, Stretch, Easing) */
            /* =================================================== */

            /* 1. ORGANIC DIAPHRAGMATIC BREATHING (IDLE) */
            .mascot-2d-anim-idle {
                animation: luckyOrganicBreath 3.4s cubic-bezier(0.37, 0, 0.63, 1) infinite;
            }
            @keyframes luckyOrganicBreath {
                0% {
                    transform: translateY(0px) scale(1, 1) rotate(0deg);
                }
                38% {
                    /* Inhale: gentle chest expansion & slight rise */
                    transform: translateY(-3.5px) scale(1.025, 0.985) rotate(0.4deg);
                }
                48% {
                    /* Breath retention pause */
                    transform: translateY(-3.2px) scale(1.02, 0.988) rotate(0.3deg);
                }
                85% {
                    /* Exhale: gentle settling */
                    transform: translateY(0px) scale(0.99, 1.01) rotate(-0.2deg);
                }
                100% {
                    /* Rest pause before next breath */
                    transform: translateY(0px) scale(1, 1) rotate(0deg);
                }
            }

            /* 2. CELEBRATION JUMP (Joyful Disney Squash & Stretch) */
            .mascot-2d-anim-celebrate {
                animation: luckyCelebratePop 0.95s cubic-bezier(0.34, 1.35, 0.64, 1) infinite;
            }
            @keyframes luckyCelebratePop {
                0% {
                    transform: translateY(0) scale(1, 1) rotate(0deg);
                }
                12% {
                    /* Anticipation: deep crouch & squash */
                    transform: translateY(5px) scale(1.14, 0.86) rotate(0deg);
                }
                42% {
                    /* Explosive jump: stretch in air */
                    transform: translateY(-26px) scale(0.92, 1.12) rotate(-3.5deg);
                }
                58% {
                    /* Apex floating suspension */
                    transform: translateY(-27px) scale(0.95, 1.08) rotate(2.5deg);
                }
                78% {
                    /* Impact landing: squash absorption */
                    transform: translateY(4px) scale(1.12, 0.88) rotate(-1deg);
                }
                92% {
                    /* Rebound spring */
                    transform: translateY(-2px) scale(0.98, 1.02) rotate(0.5deg);
                }
                100% {
                    transform: translateY(0) scale(1, 1) rotate(0deg);
                }
            }

            /* 3. SAD / EMPATHETIC COMFORT */
            .mascot-2d-anim-sad {
                animation: luckySadSigh 3.2s ease-in-out infinite;
            }
            @keyframes luckySadSigh {
                0%, 100% {
                    transform: translateY(2px) scale(0.98, 0.97) rotate(-1.5deg);
                }
                50% {
                    /* Sighing droop */
                    transform: translateY(5px) scale(0.96, 0.95) rotate(0.8deg);
                }
            }

            /* 4. POLICE / EXAM PROCTOR INSPECTION */
            .mascot-2d-anim-police {
                animation: luckyPolicePatrol 2.8s ease-in-out infinite;
            }
            @keyframes luckyPolicePatrol {
                0%, 100% {
                    transform: translateY(0) scale(1, 1) rotate(0deg);
                }
                25% {
                    /* Alert scan left */
                    transform: translateY(-3px) scale(1.01, 0.99) rotate(-2.5deg);
                }
                50% {
                    transform: translateY(0) scale(1, 1) rotate(0deg);
                }
                75% {
                    /* Alert scan right */
                    transform: translateY(-3px) scale(1.01, 0.99) rotate(2.5deg);
                }
            }

            /* 5. THINKING / SOCRATIC CONTEMPLATION */
            .mascot-2d-anim-thinking {
                animation: luckyThinkingPulse 2.4s ease-in-out infinite;
            }
            @keyframes luckyThinkingPulse {
                0%, 100% {
                    transform: translateY(0) rotate(2deg) scale(1, 1);
                }
                50% {
                    /* Inquisitive tilt with gentle wonder */
                    transform: translateY(-5px) rotate(4.8deg) scale(1.025, 0.975);
                }
            }

            /* 6. LISTENING / ATTENTIVE RECEPTIVE STANCE */
            .mascot-2d-anim-listening {
                animation: luckyListeningAttentive 2.2s ease-in-out infinite;
            }
            @keyframes luckyListeningAttentive {
                0%, 100% {
                    transform: translateY(-2px) scale(1.04, 0.99) rotate(1deg);
                }
                50% {
                    /* Subtle attentive perk */
                    transform: translateY(-4px) scale(1.05, 0.98) rotate(1.8deg);
                }
            }

            /* 7. FRIENDLY WAVING HELLO */
            .mascot-2d-anim-wave {
                animation: luckyWavingHello 2.0s ease-in-out infinite;
            }
            @keyframes luckyWavingHello {
                0%, 100% {
                    transform: translateY(0) rotate(0deg);
                }
                25% {
                    transform: translateY(-4px) rotate(-4deg);
                }
                50% {
                    transform: translateY(-1.5px) rotate(2.5deg);
                }
                75% {
                    transform: translateY(-5px) rotate(-3deg);
                }
            }

            /* 8. WALKING / TROTTING */
            .mascot-2d-is-walking {
                animation: luckyTrotting 0.42s cubic-bezier(0.4, 0, 0.2, 1) infinite !important;
            }
            @keyframes luckyTrotting {
                0%, 100% {
                    transform: translateY(0) rotate(-3.5deg) scale(1, 0.94);
                }
                50% {
                    transform: translateY(-12px) rotate(3.5deg) scale(0.95, 1.06);
                }
            }

            /* 9. TALKING / SPEAKING (Natural Multi-Syllable Cadence) */
            .mascot-2d-is-talking {
                animation: luckyTalkingCadence 0.48s ease-in-out infinite alternate !important;
            }
            @keyframes luckyTalkingCadence {
                0% { transform: translateY(0) scale(1, 1); }
                30% { transform: translateY(-3.5px) scale(1.025, 0.975) rotate(-0.5deg); }
                65% { transform: translateY(-1px) scale(1, 1); }
                100% { transform: translateY(-5px) scale(1.03, 0.97) rotate(0.8deg); }
            }

            /* 10. MICRO-BEHAVIORS (Secondary Motion Shimmers) */
            .mascot-micro-ear-twitch {
                animation: luckyEarTwitch 0.24s ease-in-out !important;
            }
            @keyframes luckyEarTwitch {
                0%, 100% { transform: rotate(0deg); }
                30% { transform: rotate(2deg) scale(1.02, 0.98); }
                70% { transform: rotate(-2deg) scale(0.99, 1.01); }
            }

            .mascot-micro-blink {
                animation: luckyNaturalBlink 0.16s ease-in-out !important;
            }
            @keyframes luckyNaturalBlink {
                0%, 100% { transform: scaleY(1); }
                50% { transform: scaleY(0.92) translateY(2px); }
            }

            /* Dynamic shadow reaction to jumping */
            .mascot-2d-puppet-box.mascot-2d-anim-celebrate ~ .mascot-2d-shadow,
            .mascot-2d-puppet-box.mascot-2d-is-walking ~ .mascot-2d-shadow {
                animation: luckyShadowPulse 0.95s ease-in-out infinite;
            }
            @keyframes luckyShadowPulse {
                0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.38; }
                42% { transform: translateX(-50%) scale(0.62); opacity: 0.14; }
                78% { transform: translateX(-50%) scale(1.15); opacity: 0.48; }
            }

            /* =================================================== */
            /* ACCESSIBILITY: PREFERS-REDUCED-MOTION */
            /* =================================================== */
            @media (prefers-reduced-motion: reduce) {
                .mascot-2d-puppet-box,
                .mascot-2d-anim-idle,
                .mascot-2d-anim-celebrate,
                .mascot-2d-anim-sad,
                .mascot-2d-anim-police,
                .mascot-2d-anim-thinking,
                .mascot-2d-anim-listening,
                .mascot-2d-anim-wave,
                .mascot-2d-is-walking,
                .mascot-2d-is-talking,
                .mascot-2d-shadow {
                    animation: none !important;
                    transition: opacity 0.3s ease !important;
                    transform: none !important;
                }
                .mascot-2d-particle {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    buildDOM() {
        this.container.innerHTML = '';

        const root = document.createElement('div');
        root.className = 'mascot-2d-root';

        const puppetBox = document.createElement('div');
        puppetBox.className = 'mascot-2d-puppet-box';

        const img = document.createElement('img');
        img.className = 'mascot-2d-img';
        img.alt = 'Lucky Golden Retriever Mascot';
        img.src = this.getImageSrc(this.currentMood);
        img.loading = 'eager';

        puppetBox.appendChild(img);

        const particles = document.createElement('div');
        particles.className = 'mascot-2d-particle-container';

        const shadow = document.createElement('div');
        shadow.className = 'mascot-2d-shadow';

        root.appendChild(puppetBox);
        root.appendChild(particles);
        if (this.options.showShadow) {
            root.appendChild(shadow);
        }

        this.container.appendChild(root);

        this.rootEl = root;
        this.puppetBox = puppetBox;
        this.imgEl = img;
        this.particleBox = particles;
        this.shadowEl = shadow;
    }

    setupEvents() {
        if (!this.options.interactive) return;

        // Click interaction: joyful celebration & burst particles
        this.container.addEventListener('click', () => {
            this.triggerCelebration();
            this.spawnParticles(['✨', '🐶', '💖', '⭐', '🐾']);
        });

        // Hover entrance
        this.container.addEventListener('mouseenter', () => {
            if (!this.isWalking && this.currentMood === 'idle' && this.currentPriority === 0) {
                this.setMood('wave_hello', 2400, 0);
                this.spawnParticles(['🐾']);
            }
        });

        // Interactive 2.5D Parallax & Depth Tilt on mousemove
        if (this.options.enableParallax) {
            let rect = null;

            this.container.addEventListener('mouseenter', () => {
                rect = this.container.getBoundingClientRect();
            });

            this.container.addEventListener('mousemove', (e) => {
                if (!rect || this.isWalking || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const normX = (x / rect.width - 0.5) * 2; // -1 to 1
                const normY = (y / rect.height - 0.5) * 2; // -1 to 1

                const rotY = normX * 8.5; // deg
                const rotX = -normY * 6.5; // deg

                if (this.puppetBox) {
                    this.puppetBox.style.transform = `perspective(650px) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) translateZ(8px)`;
                }
                if (this.shadowEl) {
                    this.shadowEl.style.transform = `translateX(calc(-50% + ${normX * 4}px)) scale(${1 - Math.abs(normY) * 0.1})`;
                }
            });

            this.container.addEventListener('mouseleave', () => {
                rect = null;
                if (this.puppetBox) {
                    this.puppetBox.style.transform = '';
                }
                if (this.shadowEl) {
                    this.shadowEl.style.transform = '';
                }
            });
        }
    }

    setupVisibilityObserver() {
        if (typeof IntersectionObserver !== 'undefined' && this.container) {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    this.isElementVisible = entry.isIntersecting;
                });
            }, { threshold: 0.1 });
            this.observer.observe(this.container);
        }

        // Pause idle loops when browser tab is inactive
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.isElementVisible = false;
            } else {
                this.isElementVisible = true;
            }
        });
    }

    startIdleAliveCycle() {
        if (this.idleAliveInterval) clearInterval(this.idleAliveInterval);

        // Chu kỳ micro-action ngẫu nhiên mỗi 4.2 - 6.5 giây
        const scheduleNext = () => {
            const delay = 4200 + Math.random() * 2300;
            this.idleAliveInterval = setTimeout(() => {
                if (!this.isDestroyed && this.isElementVisible && this.currentMood === 'idle' && !this.isWalking && !this.isTalking) {
                    this.performRandomMicroBehavior();
                }
                scheduleNext();
            }, delay);
        };
        scheduleNext();
    }

    performRandomMicroBehavior() {
        if (!this.puppetBox || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rand = Math.random();

        if (rand < 0.40) {
            // Natural Blink
            this.puppetBox.classList.add('mascot-micro-blink');
            setTimeout(() => {
                if (this.puppetBox) this.puppetBox.classList.remove('mascot-micro-blink');
            }, 180);
        } else if (rand < 0.75) {
            // Subtle Ear Perk / Head Tilt
            this.puppetBox.classList.add('mascot-micro-ear-twitch');
            setTimeout(() => {
                if (this.puppetBox) this.puppetBox.classList.remove('mascot-micro-ear-twitch');
            }, 260);
        } else {
            // Gentle Curiosity Sparkle
            this.spawnParticles(['✨']);
        }
    }

    getImageSrc(mood) {
        if ((mood === 'idle' || !this.imageMap[mood]) && typeof window.HolidayThemeManager !== 'undefined') {
            const activeHolidayId = window.HolidayThemeManager.getActiveThemeId();
            if (activeHolidayId !== 'off' && window.HolidayThemeManager.HOLIDAYS[activeHolidayId]) {
                return window.HolidayThemeManager.HOLIDAYS[activeHolidayId].mascotImage;
            }
        }
        return this.imageMap[mood] || this.imageMap['idle'];
    }

    setMood(mood, autoResetDelay = 0, priority = 0) {
        if (this.isDestroyed) return;

        // Nếu hành động mới có độ ưu tiên thấp hơn hành động đang diễn ra (ví dụ hover làm gián đoạn thinking/celebrate) -> bỏ qua
        if (priority < this.currentPriority) {
            return;
        }

        this.currentMood = mood || 'idle';
        this.currentPriority = priority;

        if (this.moodResetTimeout) {
            clearTimeout(this.moodResetTimeout);
            this.moodResetTimeout = null;
        }

        const targetSrc = this.getImageSrc(this.currentMood);

        // Cross-state blending: tránh giật vị trí khi đổi tư thế
        if (this.puppetBox && this.imgEl && this.imgEl.src !== targetSrc) {
            this.puppetBox.classList.add('mascot-state-blending');
            setTimeout(() => {
                if (this.isDestroyed) return;
                this.imgEl.src = targetSrc;
                this.applyAnimationClasses();
                setTimeout(() => {
                    if (this.puppetBox) this.puppetBox.classList.remove('mascot-state-blending');
                }, 60);
            }, 90);
        } else {
            this.applyAnimationClasses();
        }

        if (autoResetDelay > 0) {
            this.moodResetTimeout = setTimeout(() => {
                this.currentPriority = 0;
                this.setMood('idle', 0, 0);
            }, autoResetDelay);
        }
    }

    applyAnimationClasses() {
        if (!this.puppetBox) return;

        this.puppetBox.classList.remove(
            'mascot-2d-anim-idle',
            'mascot-2d-anim-celebrate',
            'mascot-2d-anim-sad',
            'mascot-2d-anim-police',
            'mascot-2d-anim-thinking',
            'mascot-2d-anim-listening',
            'mascot-2d-anim-wave'
        );

        if (this.currentMood.includes('celebrate') || this.currentMood.includes('milestone') || this.currentMood === 'encourage' || this.currentMood === 'success') {
            this.puppetBox.classList.add('mascot-2d-anim-celebrate');
            this.spawnParticles(['🎉', '⭐', '✨', '🏆']);
        } else if (this.currentMood === 'sad_cry' || this.currentMood === 'error' || this.currentMood === 'comfort') {
            this.puppetBox.classList.add('mascot-2d-anim-sad');
            this.spawnParticles(['💧', '🥺']);
        } else if (this.currentMood === 'strict_police' || this.currentMood === 'supervisor' || this.currentMood === 'police') {
            this.puppetBox.classList.add('mascot-2d-anim-police');
        } else if (this.currentMood === 'thinking' || this.currentMood === 'ai_ask') {
            this.puppetBox.classList.add('mascot-2d-anim-thinking');
            this.spawnParticles(['💡']);
        } else if (this.currentMood === 'listening') {
            this.puppetBox.classList.add('mascot-2d-anim-listening');
        } else if (this.currentMood === 'wave_hello' || this.currentMood === 'dog_paw' || this.currentMood === 'greeting') {
            this.puppetBox.classList.add('mascot-2d-anim-wave');
        } else {
            this.puppetBox.classList.add('mascot-2d-anim-idle');
        }
    }

    setWalking(walking, direction = 1) {
        this.isWalking = !!walking;
        this.walkDirection = direction >= 0 ? 1 : -1;

        if (this.puppetBox && this.imgEl) {
            if (this.isWalking) {
                this.puppetBox.classList.add('mascot-2d-is-walking');
                this.imgEl.style.transform = this.walkDirection < 0 ? 'scaleX(-1)' : 'scaleX(1)';
            } else {
                this.puppetBox.classList.remove('mascot-2d-is-walking');
                this.imgEl.style.transform = 'scaleX(1)';
            }
        }
    }

    setTalking(talking, duration = 0) {
        this.isTalking = !!talking;
        if (this.talkTimeout) {
            clearTimeout(this.talkTimeout);
            this.talkTimeout = null;
        }

        if (this.puppetBox) {
            if (this.isTalking) {
                this.puppetBox.classList.add('mascot-2d-is-talking');
            } else {
                this.puppetBox.classList.remove('mascot-2d-is-talking');
            }
        }

        if (this.isTalking && duration > 0) {
            this.talkTimeout = setTimeout(() => {
                this.setTalking(false);
            }, duration);
        }
    }

    triggerCelebration() {
        this.setMood('celebrate_jump', 3200, 2); // Priority 2 = Urgent/Event
        if (window.confetti) {
            try {
                window.confetti({ particleCount: 38, spread: 65, origin: { y: 0.7 } });
            } catch (e) {}
        }
        if (window.SoundFX && window.SoundFX.playChirp) {
            window.SoundFX.playChirp();
        }
    }

    spawnParticles(icons = ['✨', '💖', '⭐']) {
        if (!this.particleBox || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                if (this.isDestroyed || !this.particleBox) return;
                const p = document.createElement('span');
                p.className = 'mascot-2d-particle';
                p.textContent = icons[Math.floor(Math.random() * icons.length)];
                p.style.left = `${30 + Math.random() * 40}%`;
                p.style.bottom = `${40 + Math.random() * 30}%`;
                this.particleBox.appendChild(p);
                setTimeout(() => p.remove(), 1350);
            }, i * 140);
        }
    }

    destroy() {
        this.isDestroyed = true;
        if (this.talkTimeout) clearTimeout(this.talkTimeout);
        if (this.moodResetTimeout) clearTimeout(this.moodResetTimeout);
        if (this.idleAliveInterval) clearInterval(this.idleAliveInterval);
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
}

// Global hook
if (typeof window !== 'undefined') {
    window.Mascot2DEngine = Mascot2DEngine;
    window.Mascot3DEngine = Mascot2DEngine;
}
