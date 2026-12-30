// ==========================================
// FILE: main.js
// TÍNH NĂNG: Khởi chạy tập trung tất cả các module an toàn (Tối ưu Lazy-Load)
// ==========================================

import { initPastelMode } from './pastel-mode.js';
import { initMascotReceptionist } from './mascot-receptionist.js';
import { HolidayThemeManager } from './holiday-themes.js';
import { SoundFX } from './audio-fx.js';
import { mathCheatSheet } from './math-cheatsheet.js';
import { commandPalette } from './command-palette.js';
import { Mascot2DEngine, Mascot2DEngine as Mascot3DEngine } from './mascot-2d-engine.js';
import { initSpatial3DEngine } from './spatial-3d-engine.js';

// Lazy-load các module nặng chỉ khi người dùng thực sự mở
let _examGenPromise = null;
window.ensureExamGenerator = () => {
    if (_examGenPromise) return _examGenPromise;
    _examGenPromise = import('./exam-generator.js')
        .then(({ initExamGenerator }) => {
            initExamGenerator();
            console.log("✅ Exam Generator (lazy): OK");
        })
        .catch((e) => {
            _examGenPromise = null;
            console.error("❌ Lỗi Exam Gen:", e);
            if (window.showToast) window.showToast('Không thể tải Trạm Soạn Đề AI: ' + e.message, 'error');
        });
    return _examGenPromise;
};

let _gamingHubPromise = null;
window.ensureGamingHub = () => {
    if (_gamingHubPromise) return _gamingHubPromise;
    _gamingHubPromise = import('./game-badges.js')
        .then(({ initGameBadges }) => {
            initGameBadges();
            console.log("✅ Game Badges (lazy): OK");
        })
        .catch((e) => {
            _gamingHubPromise = null;
            console.error("❌ Lỗi Game Badges:", e);
        });
    return _gamingHubPromise;
};

let _admissionCenterPromise = null;
let _admissionCenterInstance = null;
window.openAdmissionModal = async () => {
    try {
        if (!_admissionCenterInstance) {
            if (!_admissionCenterPromise) {
                _admissionCenterPromise = import('./ai-admission-center/admission-core.js');
            }
            const { AIAdmissionCenter } = await _admissionCenterPromise;
            _admissionCenterInstance = new AIAdmissionCenter();
            console.log("✅ AI Admission Center (lazy): OK");
        }
        if (typeof _admissionCenterInstance.open === 'function') {
            _admissionCenterInstance.open();
        }
    } catch (e) {
        _admissionCenterPromise = null;
        console.error("❌ Lỗi AI Admission Center:", e);
        if (window.showToast) window.showToast('Không thể tải Tư vấn Đại học: ' + e.message, 'error');
    }
};

const bootAllModules = () => {
    console.log("=== BẮT ĐẦU CHẠY MAIN.JS ===");

    try { initSpatial3DEngine(); console.log("✅ Spatial 3D UI Engine: OK"); } catch(e) { console.error("❌ Lỗi Spatial 3D UI:", e); }
    try { initPastelMode(); console.log("✅ Pastel Mode: OK"); } catch(e) { console.error("❌ Lỗi Pastel Mode:", e); }

    // Trì hoãn Mascot & Holiday Themes sang frame tiếp theo để first paint siêu mượt
    requestAnimationFrame(() => {
        try { initMascotReceptionist(); console.log("✅ Mascot Receptionist: OK"); } catch(e) { console.error("❌ Lỗi Mascot:", e); }
        try {
            window.HolidayThemeManager = HolidayThemeManager;
            HolidayThemeManager.init();
            console.log("✅ Holiday Themes & Mascot: OK");
        } catch(e) {
            console.error("❌ Lỗi Holiday Themes:", e);
        }
    });
};

// Đảm bảo luôn chạy kể cả khi DOMContentLoaded đã kết thúc trước đó
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAllModules);
} else {
    bootAllModules();
}
