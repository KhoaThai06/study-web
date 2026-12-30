// ==========================================
// FILE: spatial-3d-engine.js
// TÍNH NĂNG: Động cơ hiệu ứng 3D Perspective Tilt, Optical Glare & Hero Parallax
// Tương thích hoàn toàn với Vue 3 reactivity, tự động tắt trong phòng thi & thiết bị cảm ứng
// ==========================================

const TILT_SELECTOR = '.card-3d-interactive, .ds-rec-secondary-card';

export function initSpatial3DEngine() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return null;
    if (window.Spatial3DEngine?.initialized) return window.Spatial3DEngine;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;

    const state = {
        initialized: true,
        activeCard: null,
        rafId: null,
        pendingEvent: null,
        parallaxRafId: null,
        parallaxEvent: null
    };

    const resetCard = (card) => {
        if (!card) return;
        card.style.setProperty('--tilt-rx', '0deg');
        card.style.setProperty('--tilt-ry', '0deg');
        card.style.setProperty('--glare-opacity', '0');
    };

    const isExamOrPopoverBlocked = (card, target) => {
        if (document.body.classList.contains('in-exam-view')) return true;
        // Không nghiêng thẻ khi đang tương tác với form input hoặc popover đếm ngược
        if (target && target.closest('input, textarea, select, #exam-countdown-popover:not(.hidden)')) {
            return true;
        }
        const popover = card.querySelector('#exam-countdown-popover:not(.hidden)');
        if (popover) return true;
        return false;
    };

    const applyCardTilt = (card, clientX, clientY, target) => {
        if (!card || isExamOrPopoverBlocked(card, target)) {
            resetCard(card);
            return;
        }

        const rect = card.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const normX = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
        const normY = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));

        // Thẻ lớn dùng góc nghiêng tinh tế để chữ luôn sắc nét, thẻ vừa dùng độ nổi 3D rõ hơn
        const isLargeCard = rect.width > 540 || rect.height > 420;
        const maxTilt = isLargeCard ? 3.2 : 6.2;

        const rotateY = (normX * 2 * maxTilt).toFixed(2);
        const rotateX = (-normY * 2 * maxTilt).toFixed(2);
        const glareX = ((normX + 0.5) * 100).toFixed(1);
        const glareY = ((normY + 0.5) * 100).toFixed(1);

        card.style.setProperty('--tilt-rx', `${rotateX}deg`);
        card.style.setProperty('--tilt-ry', `${rotateY}deg`);
        card.style.setProperty('--glare-x', `${glareX}%`);
        card.style.setProperty('--glare-y', `${glareY}%`);
        card.style.setProperty('--glare-opacity', '1');
    };

    const applyHeroStageParallax = (clientX, clientY) => {
        if (window.vueApp && window.vueApp.currentView !== 'landing') return;
        if (document.body.classList.contains('in-exam-view')) return;
        const stages = document.querySelectorAll('.hero-3d-stage');
        if (!stages.length) return;

        const nx = (clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        const ny = (clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        stages.forEach((stage) => {
            stage.style.setProperty('--parallax-x', nx.toFixed(3));
            stage.style.setProperty('--parallax-y', ny.toFixed(3));
        });
    };

    if (isFinePointer && !prefersReducedMotion) {
        document.addEventListener('pointermove', (e) => {
            if (e.pointerType && e.pointerType !== 'mouse') return;

            const card = e.target?.closest ? e.target.closest(TILT_SELECTOR) : null;
            if (state.activeCard && state.activeCard !== card) {
                resetCard(state.activeCard);
            }
            state.activeCard = card;

            if (card) {
                state.pendingEvent = { card, x: e.clientX, y: e.clientY, target: e.target };
                if (!state.rafId) {
                    state.rafId = requestAnimationFrame(() => {
                        state.rafId = null;
                        const ev = state.pendingEvent;
                        if (ev && state.activeCard === ev.card) {
                            applyCardTilt(ev.card, ev.x, ev.y, ev.target);
                        }
                    });
                }
            }

            state.parallaxEvent = { x: e.clientX, y: e.clientY };
            if (!state.parallaxRafId) {
                state.parallaxRafId = requestAnimationFrame(() => {
                    state.parallaxRafId = null;
                    const pev = state.parallaxEvent;
                    if (pev) applyHeroStageParallax(pev.x, pev.y);
                });
            }
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            if (state.activeCard) {
                resetCard(state.activeCard);
                state.activeCard = null;
            }
        }, { passive: true });

        // Reset khi cuộn trang để thẻ không kẹt ở góc nghiêng cũ
        window.addEventListener('scroll', () => {
            if (state.activeCard) {
                resetCard(state.activeCard);
                state.activeCard = null;
            }
        }, { passive: true });
    }

    const api = {
        initialized: true,
        resetAll() {
            document.querySelectorAll(TILT_SELECTOR).forEach(resetCard);
        }
    };
    window.Spatial3DEngine = api;
    return api;
}
