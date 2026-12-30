// ==========================================
// FILE: command-palette.js
// TÍNH NĂNG: Hộp tìm kiếm lệnh thông minh toàn năng (Ctrl + K)
// Tìm kiếm đề thi, chuyên đề, tài liệu & điều hướng phím tắt siêu tốc
// ==========================================

export class CommandPalette {
    constructor() {
        this.isOpen = false;
        this.query = '';
        this.selectedIndex = 0;
        this.filteredItems = [];
        this.modal = null;
        this.init();
    }

    init() {
        if (document.getElementById('command-palette-backdrop')) return;
        this.renderModal();
        this.setupKeyboardShortcuts();
    }

    renderModal() {
        const el = document.createElement('div');
        el.id = 'command-palette-backdrop';
        el.className = 'fixed inset-0 z-[700] bg-slate-900/60 backdrop-blur-md hidden items-start justify-center pt-20 px-4 sm:pt-28 transition-all';
        el.innerHTML = `
            <div id="command-palette-card" class="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col transform scale-95 transition-all">
                <!-- Search input row -->
                <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <i class="fas fa-search text-slate-400 text-sm pl-2"></i>
                    <input type="text" id="cmd-palette-input" placeholder="Tìm đề thi, chuyên đề, công thức hoặc hành động nhanh..." class="flex-1 bg-transparent border-none outline-none font-bold text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400">
                    <span class="text-[10px] font-black text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700">ESC</span>
                </div>

                <!-- Results list -->
                <div id="cmd-palette-list" class="max-h-[380px] overflow-y-auto p-2.5 space-y-1">
                    <!-- Dynamic results -->
                </div>

                <!-- Footer hint -->
                <div class="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-slate-400 flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <span><kbd class="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">↑</kbd> <kbd class="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">↓</kbd> để di chuyển</span>
                        <span><kbd class="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">↵</kbd> để chọn</span>
                    </div>
                    <span>EdTech Pro Search</span>
                </div>
            </div>
        `;
        document.body.appendChild(el);
        this.modal = el;

        // Click ngoài để đóng
        el.addEventListener('click', (e) => {
            if (e.target === el) this.close();
        });

        const input = document.getElementById('cmd-palette-input');
        input.addEventListener('input', (e) => {
            this.query = e.target.value.toLowerCase().trim();
            this.selectedIndex = 0;
            this.updateResults();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.selectedIndex = Math.min(this.selectedIndex + 1, this.filteredItems.length - 1);
                this.highlightSelection();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
                this.highlightSelection();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                this.executeSelection();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                this.close();
            }
        });
    }

    setupKeyboardShortcuts() {
        window.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
                e.preventDefault();
                this.toggle();
            }
        });
    }

    getItems() {
        const vue = window.vueApp;
        const items = [
            // Hành động điều hướng nhanh
            { type: 'nav', title: 'Vào Phòng Học 1v1', desc: 'Xem danh sách bài tập & chuyên đề', icon: 'fa-chalkboard-teacher', color: 'bg-blue-500', action: () => vue?.goTo?.('study1v1') },
            { type: 'nav', title: 'Trang Chủ Dashboard', desc: 'Tổng quan tiến độ & mục tiêu THPTQG', icon: 'fa-house', color: 'bg-indigo-500', action: () => vue?.goTo?.('dashboard') },
            { type: 'nav', title: 'Kho Tài Liệu & Đề Thi', desc: 'Thư viện số phân cấp', icon: 'fa-folder-open', color: 'bg-purple-500', action: () => vue?.goTo?.('documents') },
            { type: 'nav', title: 'Lịch Sử Làm Bài & Báo Cáo', desc: 'Xem chi tiết các bài thi đã nộp', icon: 'fa-chart-line', color: 'bg-emerald-500', action: () => vue?.goTo?.('history') },
            { type: 'tool', title: 'Tra Cứu Công Thức Toán THPTQG', desc: 'Bảng công thức Đạo hàm, Tích phân, Oxyz, Nón Trụ Cầu', icon: 'fa-square-root-variable', color: 'bg-amber-500', action: () => window.mathCheatSheet?.open?.() },
            { type: 'tool', title: 'Bật / Tắt Hiệu Ứng Âm Thanh', desc: 'Tiếng Pop khi chọn đáp án và Fanfare chiến thắng', icon: 'fa-volume-high', color: 'bg-cyan-500', action: () => {
                const state = window.SoundFX?.toggle?.();
                vue?.showToast?.(`Đã ${state ? 'BẬT' : 'TẮT'} hiệu ứng âm thanh!`, 'info');
            }},
            { type: 'tool', title: 'Chuyển Đổi Dark / Light Mode', desc: 'Bảo vệ mắt khi học bài đêm', icon: 'fa-moon', color: 'bg-slate-700', action: () => vue?.toggleDarkMode?.() },
            { type: 'mascot', title: 'Gặp Thư Ký Mimi 3D', desc: 'Xem nhiệm vụ trọng tâm & báo cáo học tập hôm nay', icon: 'fa-cat', color: 'bg-pink-500', action: () => window.openMascotModal?.() }
        ];

        // Lấy danh sách bài tập thực tế từ Vue
        if (vue && Array.isArray(vue.tasks)) {
            vue.tasks.forEach(task => {
                items.push({
                    type: 'task',
                    title: task.title,
                    desc: `Chuyên đề: ${task.chapter || 'Toán 12'} | ${task.timeLimit || 45} phút`,
                    icon: 'fa-file-lines',
                    color: 'bg-blue-600',
                    action: () => {
                        vue.startExam?.(task);
                    }
                });
            });
        }

        return items;
    }

    updateResults() {
        const allItems = this.getItems();
        this.filteredItems = allItems.filter(item => {
            if (!this.query) return true;
            return item.title.toLowerCase().includes(this.query) || 
                   item.desc.toLowerCase().includes(this.query);
        }).slice(0, 8);

        const listEl = document.getElementById('cmd-palette-list');
        if (!listEl) return;

        if (this.filteredItems.length === 0) {
            listEl.innerHTML = `
                <div class="py-8 text-center text-slate-400">
                    <p class="text-xs font-semibold">Không tìm thấy kết quả cho "${this.query}"</p>
                </div>
            `;
            return;
        }

        listEl.innerHTML = this.filteredItems.map((item, idx) => `
            <div class="cmd-palette-item flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${idx === this.selectedIndex ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100' : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'}" data-index="${idx}">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-8 h-8 rounded-xl ${item.color} text-white flex items-center justify-center text-xs shrink-0 shadow-xs">
                        <i class="fas ${item.icon}"></i>
                    </div>
                    <div class="min-w-0">
                        <h5 class="text-xs font-black truncate">${item.title}</h5>
                        <p class="text-[11px] text-slate-400 truncate">${item.desc}</p>
                    </div>
                </div>
                <i class="fas fa-arrow-turn-down text-[10px] text-slate-300 dark:text-slate-600"></i>
            </div>
        `).join('');

        // Click event on item
        listEl.querySelectorAll('.cmd-palette-item').forEach(el => {
            el.addEventListener('click', () => {
                const idx = Number(el.getAttribute('data-index'));
                this.selectedIndex = idx;
                this.executeSelection();
            });
        });
    }

    highlightSelection() {
        const items = document.querySelectorAll('.cmd-palette-item');
        items.forEach((item, idx) => {
            if (idx === this.selectedIndex) {
                item.className = 'cmd-palette-item flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all bg-blue-50 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100';
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.className = 'cmd-palette-item flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200';
            }
        });
    }

    executeSelection() {
        const target = this.filteredItems[this.selectedIndex];
        if (target && typeof target.action === 'function') {
            this.close();
            target.action();
            if (window.SoundFX) window.SoundFX.playPop();
        }
    }

    open() {
        if (!this.modal) this.renderModal();
        this.modal.classList.remove('hidden');
        this.modal.classList.add('flex');
        this.isOpen = true;
        this.query = '';
        this.selectedIndex = 0;
        const input = document.getElementById('cmd-palette-input');
        if (input) {
            input.value = '';
            setTimeout(() => input.focus(), 50);
        }
        this.updateResults();
        if (window.SoundFX) window.SoundFX.playWhoosh();
    }

    close() {
        if (!this.modal) return;
        this.modal.classList.add('hidden');
        this.modal.classList.remove('flex');
        this.isOpen = false;
    }

    toggle() {
        if (this.isOpen) this.close();
        else this.open();
    }
}

export const commandPalette = new CommandPalette();
window.commandPalette = commandPalette;
