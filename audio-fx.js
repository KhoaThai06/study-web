// ==========================================
// FILE: audio-fx.js
// TÍNH NĂNG: Bộ tạo âm thanh Web Audio API thuần (Zero External Files)
// Siêu nhẹ, độ trễ 0ms, không phụ thuộc mạng, hỗ trợ bật/tắt toàn cục
// ==========================================

class AudioFXEngine {
    constructor() {
        this.ctx = null;
        this.enabled = localStorage.getItem('edtech_sound_enabled') !== 'false'; // Mặc định bật
    }

    getContext() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem('edtech_sound_enabled', this.enabled ? 'true' : 'false');
        if (this.enabled) this.playPop();
        return this.enabled;
    }

    isEnabled() {
        return this.enabled;
    }

    // 1. Tiếng 'Pop' êm tai khi chọn đáp án A, B, C, D hoặc Đ/S
    playPop() {
        if (!this.enabled) return;
        try {
            const ctx = this.getContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(420, now);
            osc.frequency.exponentialRampToValueAtTime(840, now + 0.06);

            gain.gain.setValueAtTime(0.09, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.09);
        } catch(e) {}
    }

    // 2. Tiếng 'Ding' trong trẻo khi nhấn cờ 🚩 hoặc lưu thay đổi
    playDing() {
        if (!this.enabled) return;
        try {
            const ctx = this.getContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, now); // Note A5
            osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.15); // Note E6

            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.5);
        } catch(e) {}
    }

    // 3. Tiếng 'Whoosh' mềm mại khi chuyển trang hoặc mở khay
    playWhoosh() {
        if (!this.enabled) return;
        try {
            const ctx = this.getContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.12);

            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.16);
        } catch(e) {}
    }

    // 4. Tiếng kêu 'Chirp' dễ thương khi chạm vào Mascot Mimi 3D
    playChirp() {
        if (!this.enabled) return;
        try {
            const ctx = this.getContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(750, now);
            osc.frequency.exponentialRampToValueAtTime(1250, now + 0.08);
            osc.frequency.exponentialRampToValueAtTime(950, now + 0.15);

            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.24);
        } catch(e) {}
    }

    // 5. Khúc nhạc chiến thắng rực rỡ khi thăng cấp RPG hoặc nộp bài đạt điểm cao
    playFanfare() {
        if (!this.enabled) return;
        try {
            const ctx = this.getContext();
            if (!ctx) return;
            const now = ctx.currentTime;
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Hợp âm Trưởng)
            
            notes.forEach((freq, idx) => {
                const startTime = now + (idx * 0.1);
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, startTime);

                gain.gain.setValueAtTime(0.1, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.6);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(startTime);
                osc.stop(startTime + 0.65);
            });
        } catch(e) {}
    }
}

export const SoundFX = new AudioFXEngine();
window.SoundFX = SoundFX;

window.toggleAppSound = () => {
    const enabled = SoundFX.toggle();
    const icon = document.getElementById('sound-fx-icon');
    if (icon) {
        icon.className = enabled ? 'fas fa-volume-high' : 'fas fa-volume-xmark text-slate-400';
    }
    return enabled;
};

if (typeof document !== 'undefined') {
    const syncSoundIcon = () => {
        const icon = document.getElementById('sound-fx-icon');
        if (icon && !SoundFX.isEnabled()) {
            icon.className = 'fas fa-volume-xmark text-slate-400';
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncSoundIcon);
    } else {
        syncSoundIcon();
    }
}
