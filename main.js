// ==========================================
// FILE: main.js
// TÍNH NĂNG: Khởi chạy tập trung tất cả các module an toàn
// ==========================================

import { initPastelMode } from './pastel-mode.js';
import { initGameBadges } from './game-badges.js'; 
import { initExamGenerator } from './exam-generator.js';
import { AIAdmissionCenter } from './ai-admission-center/admission-core.js'; 
import { initMascotReceptionist } from './mascot-receptionist.js';
import { HolidayThemeManager } from './holiday-themes.js';
import { SoundFX } from './audio-fx.js';
import { mathCheatSheet } from './math-cheatsheet.js';
import { commandPalette } from './command-palette.js';
import { Mascot2DEngine, Mascot2DEngine as Mascot3DEngine } from './mascot-2d-engine.js';
import { initSpatial3DEngine } from './spatial-3d-engine.js';

const bootAllModules = () => {
    console.log("=== BẮT ĐẦU CHẠY MAIN.JS ===");

    try { console.log("✅ SoundFX Web Audio Engine: Ready"); } catch(e) {}
    try { console.log("✅ Math Cheat-Sheet Drawer: Ready"); } catch(e) {}
    try { console.log("✅ Command Palette (Ctrl+K): Ready"); } catch(e) {}

    try { initSpatial3DEngine(); console.log("✅ Spatial 3D UI Engine: OK"); } catch(e) { console.error("❌ Lỗi Spatial 3D UI:", e); }
    try { initPastelMode(); console.log("✅ Pastel Mode: OK"); } catch(e) { console.error("❌ Lỗi Pastel Mode:", e); }
    try { initGameBadges(); console.log("✅ Game Badges: OK"); } catch(e) { console.error("❌ Lỗi Game Badges:", e); }
    try { initExamGenerator(); console.log("✅ Exam Generator: OK"); } catch(e) { console.error("❌ Lỗi Exam Gen:", e); }
    try { initMascotReceptionist(); console.log("✅ Mascot Receptionist: OK"); } catch(e) { console.error("❌ Lỗi Mascot:", e); }
    try { 
        window.HolidayThemeManager = HolidayThemeManager;
        HolidayThemeManager.init(); 
        console.log("✅ Holiday Themes & Mascot: OK"); 
    } catch(e) { 
        console.error("❌ Lỗi Holiday Themes:", e); 
    }

    try { 
        const admissionCenter = new AIAdmissionCenter();
        window.openAdmissionModal = () => {
            if (typeof admissionCenter.open === 'function') {
                admissionCenter.open();
            }
        };
        console.log("✅ AI Admission Center: OK"); 
    } catch(e) { 
        console.error("❌ Lỗi AI Admission Center:", e); 
    }
};

// Đảm bảo luôn chạy kể cả khi DOMContentLoaded đã kết thúc trước đó
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAllModules);
} else {
    bootAllModules();
}
