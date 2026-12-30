// ==========================================
// FILE: ai-admission-center/admission-core.js
// TÍNH NĂNG: Khởi tạo UI (Đã Tối Ưu Giao Diện & Spacing)
// ==========================================

import { GeminiGateway } from './ai-gateway.js';
import { CareerTestModule } from './career-test.js';
import { MajorRecommendationModule } from './major-recommendation.js';

export class AIAdmissionCenter {
    constructor() {
        this.aiGateway = new GeminiGateway();
        this.currentTab = 'career-test'; 
    }

    open() {
        const overlay = document.createElement('div');
        overlay.id = 'aac-root-overlay';
        overlay.className = 'fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex flex-col transition-all duration-300 animate-fade-in';
        
        // CSS Nội bộ cho Admission Center
        const aacStyles = `
            .aac-sidebar { 
                width: 280px; 
                transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease; 
                will-change: transform, opacity;
                transform-origin: left center;
            }
            .aac-sidebar.collapsed { transform: translateX(-100%); opacity: 0; width: 0; padding: 0; margin: 0; border: none; }
            .aac-nav-item { 
                display: flex; align-items: center; gap: 16px; padding: 16px 20px; border-radius: 16px; 
                font-weight: 700; font-size: 15px; color: #6b7280; cursor: pointer; 
                transition: background-color 150ms ease, color 150ms ease, transform 150ms ease; 
                margin-bottom: 8px; border: 1px solid transparent; 
            }
            .dark .aac-nav-item { color: #9ca3af; }
            .aac-nav-item:hover { background-color: #f3f4f6; color: #111827; transform: translateX(4px); }
            .dark .aac-nav-item:hover { background-color: rgba(255,255,255,0.05); color: #fff; transform: translateX(4px); }
            .aac-nav-item.active { background-color: #eff6ff; color: #2563eb; border-color: #bfdbfe; box-shadow: 0 4px 10px rgba(37,99,235,0.05); }
            .dark .aac-nav-item.active { background-color: rgba(37,99,235,0.15); color: #60a5fa; border-color: rgba(59,130,246,0.3); }
        `;

        overlay.innerHTML = `
            <style>${aacStyles}</style>
            <!-- HEADER -->
            <div class="bg-white/95 dark:bg-dark-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-between items-center shrink-0 shadow-sm z-20">
                <div class="flex items-center gap-5">
                    <button id="aac-btn-toggle" class="w-10 h-10 rounded-xl bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <i class="fas fa-bars text-lg"></i>
                    </button>
                    <div class="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg">
                        <i class="fas fa-university"></i>
                    </div>
                    <div>
                        <h1 class="text-2xl font-black text-gray-900 dark:text-white tracking-tight">AI Admission Center</h1>
                        <p class="text-sm font-bold text-gray-500 dark:text-gray-400">Hệ Thống Tư Vấn Tuyển Sinh Thông Minh</p>
                    </div>
                </div>
                <button id="aac-btn-close" class="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 border border-red-100 dark:border-red-900">
                    Đóng phiên <i class="fas fa-sign-out-alt"></i>
                </button>
            </div>

            <!-- LAYOUT -->
            <div class="flex flex-1 overflow-hidden bg-slate-50 dark:bg-dark-900 relative">
                <!-- SIDEBAR -->
                <nav id="aac-sidebar" class="aac-sidebar bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-gray-800 p-5 flex flex-col shrink-0 overflow-y-auto custom-scrollbar z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
                    <div class="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6 px-2 mt-2">Tính năng tư vấn</div>
                    
                    <button class="aac-nav-item active group" data-tab="career-test">
                        <i class="fas fa-brain w-6 text-center text-purple-500 group-hover:scale-110 transition-transform"></i>
                        <span>Khám phá năng lực</span>
                    </button>
                    
                    <button class="aac-nav-item group" data-tab="major-rec">
                        <i class="fas fa-compass w-6 text-center text-blue-500 group-hover:scale-110 transition-transform"></i>
                        <span>Tư vấn Ngành & Trường</span>
                    </button>
                </nav>

                <!-- MAIN CONTENT -->
                <main class="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
                    <div id="aac-dynamic-view" class="w-full h-full"></div>
                </main>
            </div>
        `;

        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden'; 

        this.attachEvents();
        this.renderTabContent(this.currentTab);
    }

    attachEvents() {
        document.getElementById('aac-btn-close').onclick = () => {
            const overlay = document.getElementById('aac-root-overlay');
            overlay.classList.add('opacity-0');
            setTimeout(() => { overlay.remove(); document.body.style.overflow = ''; }, 300);
        };

        document.getElementById('aac-btn-toggle').onclick = () => {
            document.getElementById('aac-sidebar').classList.toggle('collapsed');
        };

        const navItems = document.querySelectorAll('.aac-nav-item');
        navItems.forEach(item => {
            item.onclick = (e) => {
                navItems.forEach(nav => nav.classList.remove('active'));
                const target = e.currentTarget;
                target.classList.add('active');
                this.currentTab = target.getAttribute('data-tab');
                this.renderTabContent(this.currentTab);
            };
        });
    }

    renderTabContent(tabId) {
        const view = document.getElementById('aac-dynamic-view');
        view.innerHTML = ''; 
        if (tabId === 'career-test') {
            const careerTest = new CareerTestModule(this.aiGateway, 'aac-dynamic-view');
            careerTest.renderIntro();
        } else if (tabId === 'major-rec') {
            const majorRec = new MajorRecommendationModule(this.aiGateway, 'aac-dynamic-view');
            majorRec.render();
        }
    }
}