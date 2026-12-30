// ==========================================
// FILE: math-cheatsheet.js
// TÍNH NĂNG: Khay tra cứu công thức Toán học nhanh THPTQG
// Tìm kiếm siêu tốc, render công thức KaTeX sắc nét, hỗ trợ phòng thi
// ==========================================

export class MathCheatSheet {
    constructor() {
        this.isOpen = false;
        this.searchQuery = '';
        this.activeCategory = 'all';
        this.container = null;
        this.init();
    }

    init() {
        if (document.getElementById('math-cheatsheet-drawer')) return;

        this.formulas = [
            // 1. ĐẠO HÀM
            { category: 'derivative', name: 'Đạo hàm hàm hợp', formula: '(u^n)\' = n \\cdot u^{n-1} \\cdot u\', \\quad (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}', note: 'Quy tắc cơ bản cho hàm luỹ thừa và căn' },
            { category: 'derivative', name: 'Đạo hàm lượng giác', formula: '(\\sin u)\' = u\' \\cos u, \\quad (\\cos u)\' = -u\' \\sin u, \\quad (\\tan u)\' = \\frac{u\'}{\\cos^2 u}', note: 'Ghi nhớ dấu trừ ở đạo hàm cos' },
            { category: 'derivative', name: 'Đạo hàm Mũ & Logarit', formula: '(e^u)\' = u\' e^u, \\quad (a^u)\' = u\' a^u \\ln a, \\quad (\\ln |u|)\' = \\frac{u\'}{u}, \\quad (\\log_a |u|)\' = \\frac{u\'}{u \\ln a}', note: 'Chú ý nhân thêm ln a hoặc chia ln a' },
            
            // 2. NGUYÊN HÀM & TÍCH PHÂN
            { category: 'integral', name: 'Nguyên hàm cơ bản', formula: '\\int x^\\alpha dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + C \\; (\\alpha \\ne -1), \\quad \\int \\frac{1}{x} dx = \\ln|x| + C', note: 'Công thức xương sống của Giải tích 12' },
            { category: 'integral', name: 'Nguyên hàm Mũ', formula: '\\int e^{ax+b} dx = \\frac{1}{a} e^{ax+b} + C, \\quad \\int a^x dx = \\frac{a^x}{\\ln a} + C', note: 'Nhớ chia cho hệ số a' },
            { category: 'integral', name: 'Tích phân từng phần', formula: '\\int u \\, dv = u \\cdot v - \\int v \\, du', note: 'Thứ tự ưu tiên đặt u: Nhất log, nhì đa, tam lượng, tứ mũ' },
            { category: 'integral', name: 'Thể tích khối tròn xoay', formula: 'V = \\pi \\int_a^b [f(x)]^2 dx \\quad (quay \\; quanh \\; Ox)', note: 'Đừng quên hằng số pi ở phía trước tích phân' },

            // 3. HÌNH HỌC OXYZ
            { category: 'oxyz', name: 'Khoảng cách từ điểm đến mặt phẳng', formula: 'd(M_0, (P)) = \\frac{|A x_0 + B y_0 + C z_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}', note: 'Mặt phẳng (P): Ax + By + Cz + D = 0' },
            { category: 'oxyz', name: 'Phương trình mặt cầu', formula: '(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2', note: 'Tâm I(a, b, c), Bán kính R. Dạng khai triển: R = \\sqrt{a^2 + b^2 + c^2 - d}' },
            { category: 'oxyz', name: 'Tích có hướng 2 vecto', formula: '[\\vec{u}, \\vec{v}] = \\left( y_1 z_2 - z_1 y_2, \\; z_1 x_2 - x_1 z_2, \\; x_1 y_2 - y_1 x_2 \\right)', note: 'Vecto pháp tuyến của mặt phẳng chứa 2 đường thẳng' },
            { category: 'oxyz', name: 'Khoảng cách giữa 2 đường thẳng chéo nhau', formula: 'd(\\Delta_1, \\Delta_2) = \\frac{\\left| [\\vec{u}_1, \\vec{u}_2] \\cdot \\vec{M_1 M_2} \\right|}{\\left| [\\vec{u}_1, \\vec{u}_2] \\right|}', note: 'M_1 \\in \\Delta_1, M_2 \\in \\Delta_2' },

            // 4. THỂ TÍCH & KHỐI ĐA DIỆN
            { category: 'geometry', name: 'Thể tích chóp & Lăng trụ', formula: 'V_{chóp} = \\frac{1}{3} B \\cdot h, \\quad V_{lăng \\; trụ} = B \\cdot h', note: 'B: diện tích đáy, h: chiều cao vuông góc đáy' },
            { category: 'geometry', name: 'Hình Nón - Trụ - Cầu', formula: 'V_{nón} = \\frac{1}{3}\\pi r^2 h, \\quad V_{trụ} = \\pi r^2 h, \\quad V_{cầu} = \\frac{4}{3}\\pi R^3, \\quad S_{cầu} = 4\\pi R^2', note: 'Nón: l^2 = h^2 + r^2, \\; S_{xq} = \\pi r l. Trụ: S_{xq} = 2\\pi r h' },
            { category: 'geometry', name: 'Bán kính mặt cầu ngoại tiếp chóp có cạnh bên vuông góc đáy', formula: 'R = \\sqrt{R_{đáy}^2 + \\left(\\frac{h}{2}\\right)^2}', note: 'Công thức tính siêu nhanh cho đề thi THPTQG' },

            // 5. SỐ PHỨC
            { category: 'complex', name: 'Môđun & Liên hợp', formula: 'z = a + bi \\implies \\bar{z} = a - bi, \\quad |z| = \\sqrt{a^2 + b^2}, \\quad z \\cdot \\bar{z} = |z|^2', note: 'i^2 = -1, i^3 = -i, i^4 = 1' },
            { category: 'complex', name: 'Tập hợp điểm biểu diễn', formula: '|z - (a + bi)| = R \\implies (x - a)^2 + (y - b)^2 = R^2', note: 'Đường tròn tâm I(a, b) bán kính R' }
        ];

        // Lazy render: chỉ tạo DOM & render KaTeX khi người dùng thực sự mở khay công thức
    }

    renderDrawer() {
        const el = document.createElement('div');
        el.id = 'math-cheatsheet-drawer';
        el.className = 'fixed inset-y-0 right-0 z-[600] w-full max-w-md bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-l border-slate-200/90 dark:border-slate-800 shadow-2xl flex flex-col transform translate-x-full transition-transform duration-300 ease-in-out';
        el.innerHTML = `
            <!-- Header -->
            <div class="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-blue-500/20">
                        <i class="fas fa-square-root-variable"></i>
                    </div>
                    <div>
                        <h4 class="font-black text-slate-800 dark:text-slate-100 text-sm">Tra Cứu Công Thức Toán</h4>
                        <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Trọng tâm THPTQG 12</p>
                    </div>
                </div>
                <button id="cheatsheet-close-btn" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white flex items-center justify-center transition-colors">
                    <i class="fas fa-times text-xs"></i>
                </button>
            </div>

            <!-- Search Bar -->
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <div class="relative">
                    <i class="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                    <input type="text" id="cheatsheet-search-input" placeholder="Tìm công thức (VD: tích phân, oxyz, nón)..." class="w-full h-10 pl-9 pr-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30">
                </div>
                <!-- Category Tabs -->
                <div class="flex gap-1.5 mt-2.5 overflow-x-auto pb-1 no-scrollbar text-[11px] font-bold">
                    <button class="cs-tab-btn active px-2.5 py-1 rounded-lg bg-blue-600 text-white" data-cat="all">Tất cả</button>
                    <button class="cs-tab-btn px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200" data-cat="derivative">Đạo hàm</button>
                    <button class="cs-tab-btn px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200" data-cat="integral">Tích phân</button>
                    <button class="cs-tab-btn px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200" data-cat="oxyz">Oxyz</button>
                    <button class="cs-tab-btn px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200" data-cat="geometry">Hình không gian</button>
                    <button class="cs-tab-btn px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200" data-cat="complex">Số phức</button>
                </div>
            </div>

            <!-- Formulas List -->
            <div id="cheatsheet-formula-list" class="flex-1 overflow-y-auto p-4 space-y-3.5">
                <!-- Formulas will be injected dynamically -->
            </div>
        `;
        document.body.appendChild(el);
        this.container = el;

        // Events
        document.getElementById('cheatsheet-close-btn').addEventListener('click', () => this.close());
        const searchInput = document.getElementById('cheatsheet-search-input');
        searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase().trim();
            this.updateList();
        });

        const tabBtns = el.querySelectorAll('.cs-tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => {
                    b.classList.remove('bg-blue-600', 'text-white', 'active');
                    b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
                });
                btn.classList.add('bg-blue-600', 'text-white', 'active');
                btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
                this.activeCategory = btn.getAttribute('data-cat');
                this.updateList();
            });
        });

        this.updateList();
    }

    updateList() {
        const listEl = document.getElementById('cheatsheet-formula-list');
        if (!listEl) return;

        const filtered = this.formulas.filter(item => {
            const matchCat = this.activeCategory === 'all' || item.category === this.activeCategory;
            const matchSearch = !this.searchQuery || 
                item.name.toLowerCase().includes(this.searchQuery) || 
                item.note.toLowerCase().includes(this.searchQuery);
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            listEl.innerHTML = `
                <div class="py-12 text-center text-slate-400">
                    <i class="fas fa-search text-2xl mb-2 opacity-50"></i>
                    <p class="text-xs font-semibold">Không tìm thấy công thức phù hợp</p>
                </div>
            `;
            return;
        }

        listEl.innerHTML = filtered.map(item => `
            <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs hover:border-blue-400 transition-colors">
                <div class="flex items-center justify-between mb-1.5">
                    <span class="font-black text-xs text-slate-800 dark:text-slate-100">${item.name}</span>
                </div>
                <div class="math-render-box py-2 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center overflow-x-auto text-xs my-1" data-formula="${item.formula}">
                    $$${item.formula}$$
                </div>
                <p class="text-[11px] text-slate-500 dark:text-slate-400 font-medium italic mt-1.5 flex items-center gap-1">
                    <i class="fas fa-lightbulb text-amber-500 text-[10px]"></i> ${item.note}
                </p>
            </div>
        `).join('');

        // Render KaTeX for all math formulas
        if (window.katex) {
            listEl.querySelectorAll('.math-render-box').forEach(box => {
                const rawFormula = box.getAttribute('data-formula');
                try {
                    window.katex.render(rawFormula, box, {
                        throwOnError: false,
                        displayMode: true
                    });
                } catch(e) {}
            });
        }
    }

    open() {
        if (!this.container) this.renderDrawer();
        this.container.classList.remove('translate-x-full');
        this.isOpen = true;
        if (window.SoundFX) window.SoundFX.playWhoosh();
    }

    close() {
        if (!this.container) return;
        this.container.classList.add('translate-x-full');
        this.isOpen = false;
    }

    toggle() {
        if (this.isOpen) this.close();
        else this.open();
    }
}

export const mathCheatSheet = new MathCheatSheet();
window.mathCheatSheet = mathCheatSheet;
