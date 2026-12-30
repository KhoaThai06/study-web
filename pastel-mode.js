export function initPastelMode() {
    const PASTEL_PALETTES = {
        pink: {
            name: 'Hồng Dâu', icon: 'fa-spa', textClass: 'text-pink-600',
            vars: { 
                '--p-bg': '#fdf2f8', '--p-card': '#ffffff', '--p-hover': '#fce7f3',
                '--p-border': '#fbcfe8', '--p-border-light': '#fce7f3', 
                '--p-primary': '#be185d', '--p-primary-hover': '#9d174d', '--p-primary-subtle': '#fce7f3',
                '--p-text-bold': '#831843', '--p-text': '#9d174d' 
            }
        },
        red: {
            name: 'Đỏ Nhạt', icon: 'fa-heart', textClass: 'text-rose-600',
            vars: { 
                '--p-bg': '#fff1f2', '--p-card': '#ffffff', '--p-hover': '#ffe4e6',
                '--p-border': '#fecdd3', '--p-border-light': '#ffe4e6', 
                '--p-primary': '#e11d48', '--p-primary-hover': '#be123c', '--p-primary-subtle': '#ffe4e6',
                '--p-text-bold': '#881337', '--p-text': '#be123c' 
            }
        },
        blue: {
            name: 'Xanh Mây', icon: 'fa-water', textClass: 'text-sky-600',
            vars: { 
                '--p-bg': '#f0f9ff', '--p-card': '#ffffff', '--p-hover': '#e0f2fe',
                '--p-border': '#bae6fd', '--p-border-light': '#e0f2fe', 
                '--p-primary': '#0284c7', '--p-primary-hover': '#0369a1', '--p-primary-subtle': '#e0f2fe',
                '--p-text-bold': '#0c4a6e', '--p-text': '#0369a1' 
            }
        },
        green: {
            name: 'Xanh Lá Non', icon: 'fa-leaf', textClass: 'text-emerald-600',
            vars: { 
                '--p-bg': '#f0fdf4', '--p-card': '#ffffff', '--p-hover': '#dcfce7',
                '--p-border': '#bbf7d0', '--p-border-light': '#dcfce7', 
                '--p-primary': '#059669', '--p-primary-hover': '#047857', '--p-primary-subtle': '#dcfce7',
                '--p-text-bold': '#064e3b', '--p-text': '#047857' 
            }
        },
        purple: {
            name: 'Tím Khoai Môn', icon: 'fa-gem', textClass: 'text-purple-600',
            vars: { 
                '--p-bg': '#faf5ff', '--p-card': '#ffffff', '--p-hover': '#f3e8ff',
                '--p-border': '#e9d5ff', '--p-border-light': '#f3e8ff', 
                '--p-primary': '#7c3aed', '--p-primary-hover': '#6d28d9', '--p-primary-subtle': '#f3e8ff',
                '--p-text-bold': '#4c1d95', '--p-text': '#6d28d9' 
            }
        }
    };

    if (!document.getElementById('pastel-global-styles')) {
        const style = document.createElement('style');
        style.id = 'pastel-global-styles';
        style.innerHTML = `
            html.pastel {
                --color-bg: var(--p-bg) !important;
                --color-surface: var(--p-card) !important;
                --color-surface-elevated: var(--p-card) !important;
                --color-surface-hover: var(--p-hover) !important;
                --color-border: var(--p-border) !important;
                --color-border-light: var(--p-border-light) !important;
                --color-text: var(--p-text-bold) !important;
                --color-text-secondary: var(--p-text) !important;
                --color-text-muted: var(--p-text) !important;
                --color-primary: var(--p-primary) !important;
                --color-primary-hover: var(--p-primary-hover) !important;
                --color-primary-subtle: var(--p-primary-subtle) !important;
                --focus-ring: 0 0 0 3px var(--p-border) !important;
            }
            html.pastel body {
                background-color: var(--p-bg) !important;
                color: var(--p-text-bold) !important;
            }
            html.pastel .bento-card,
            html.pastel .bg-white {
                background-color: var(--p-card) !important;
                border-color: var(--p-border) !important;
            }
            html.pastel .bg-gray-50,
            html.pastel .bg-slate-50,
            html.pastel .bg-gray-100 {
                background-color: var(--p-hover) !important;
            }
            html.pastel .mentor-hero-banner {
                background: linear-gradient(135deg, var(--p-primary) 0%, var(--p-text-bold) 100%) !important;
            }
            html.pastel .bg-blue-600 {
                background-color: var(--p-primary) !important;
                color: #ffffff !important;
            }
            html.pastel .bg-blue-600:hover {
                background-color: var(--p-primary-hover) !important;
            }
            html.pastel .text-blue-600,
            html.pastel .text-blue-700 {
                color: var(--p-primary) !important;
            }
            html.pastel .bg-blue-50 {
                background-color: var(--p-primary-subtle) !important;
            }
            html.pastel .exam-sheet-card {
                background: var(--p-card) !important;
                border-color: var(--p-border) !important;
            }
            html.pastel .bubble-btn {
                border-color: var(--p-border) !important;
                color: var(--p-text-bold) !important;
                background-color: var(--p-card) !important;
            }
            html.pastel .bubble-btn:hover:not(:disabled) {
                border-color: var(--p-primary) !important;
                color: var(--p-primary) !important;
                background-color: var(--p-hover) !important;
            }
            html.pastel .bubble-btn.selected {
                background-color: var(--p-primary) !important;
                border-color: var(--p-primary) !important;
                color: #ffffff !important;
            }
            html.pastel .active-question-ring {
                border-color: var(--p-primary) !important;
                box-shadow: 0 0 0 3px var(--p-border) !important;
            }
            html.pastel .score-chip-high,
            html.pastel .score-chip-med {
                background-color: var(--p-primary) !important;
                color: #ffffff !important;
            }
            html.pastel .score-chip-low {
                background-color: #e11d48 !important;
                color: #ffffff !important;
            }
        `;
        document.head.appendChild(style);
    }

    const getAccountKey = () => {
        let accountId = 'default_1v1';
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            if (node.nodeValue.includes('Chào mừng') && node.nodeValue.includes('quay trở lại')) {
                accountId = node.nodeValue.split('!')[0].replace('Chào mừng', '').replace('quay trở lại', '').trim();
                break;
            }
        }
        return `themeSettings_${accountId}`;
    };

    const insertUI = () => {
        const themeBtnIcon = document.querySelector('.fa-sun, .fa-moon');
        if (!themeBtnIcon) { setTimeout(insertUI, 150); return; }

        const themeBtn = themeBtnIcon.closest('button');
        if (document.getElementById('pastel-wrapper')) return;

        const wrapper = document.createElement('div');
        wrapper.id = 'pastel-wrapper';
        wrapper.className = 'relative inline-block';

        const pastelBtn = document.createElement('button');
        pastelBtn.id = 'pastel-toggle-btn';
        pastelBtn.className = 'text-gray-500 dark:text-amber-400 hover:text-pink-500 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors rounded-xl p-2';
        pastelBtn.title = "Bảng màu Pastel";
        pastelBtn.setAttribute('aria-label', 'Chọn giao diện màu Pastel');
        pastelBtn.innerHTML = '<i class="fas fa-palette text-base"></i>';

        const dropdown = document.createElement('div');
        dropdown.id = 'pastel-dropdown';
        dropdown.className = 'absolute right-0 mt-2 w-52 bg-white dark:bg-dark-800 shadow-xl rounded-2xl border border-gray-200 dark:border-gray-700 py-2.5 hidden z-[100]';
        
        let menuHTML = `<div class="px-4 pb-2 mb-1.5 border-b border-gray-100 dark:border-gray-700 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Chủ đề Pastel 1v1</div>`;
        Object.keys(PASTEL_PALETTES).forEach(key => {
            const p = PASTEL_PALETTES[key];
            menuHTML += `<button data-color="${key}" class="pastel-option w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors flex items-center justify-start gap-3"><i class="fas ${p.icon} ${p.textClass} text-sm w-5 text-center"></i> <span class="text-gray-700 dark:text-gray-200">${p.name}</span></button>`;
        });
        menuHTML += `<div class="border-t border-gray-100 dark:border-gray-700 my-1.5"></div>`;
        menuHTML += `<button data-color="off" class="pastel-option w-full text-left px-4 py-2 text-xs font-semibold text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center justify-start gap-3"><i class="fas fa-undo text-sm w-5 text-center"></i> Mặc định</button>`;
        dropdown.innerHTML = menuHTML;

        wrapper.appendChild(pastelBtn);
        wrapper.appendChild(dropdown);
        themeBtn.parentNode.insertBefore(wrapper, themeBtn.nextSibling);

        const htmlEl = document.documentElement;
        const mainIcon = pastelBtn.querySelector('i');

        const applyTheme = (colorKey) => {
            if (colorKey === 'off' || !PASTEL_PALETTES[colorKey]) {
                htmlEl.classList.remove('pastel');
                mainIcon.className = 'fas fa-palette text-base text-gray-500 dark:text-amber-400';
                return;
            }
            if (htmlEl.classList.contains('dark')) {
                htmlEl.classList.remove('dark');
                localStorage.setItem('darkMode', 'false');
            }
            const palette = PASTEL_PALETTES[colorKey];
            Object.keys(palette.vars).forEach(varName => {
                htmlEl.style.setProperty(varName, palette.vars[varName]);
            });
            htmlEl.classList.add('pastel');
            mainIcon.className = `fas ${palette.icon} text-base ${palette.textClass}`;
        };

        pastelBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('hidden');
        });

        dropdown.querySelectorAll('.pastel-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selectedColor = e.currentTarget.getAttribute('data-color');
                applyTheme(selectedColor);
                localStorage.setItem(getAccountKey(), selectedColor);
                localStorage.setItem('themeSettings_global', selectedColor);
                dropdown.classList.add('hidden');
            });
        });

        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) dropdown.classList.add('hidden');
        });

        setTimeout(() => {
            const savedColor = localStorage.getItem(getAccountKey()) || localStorage.getItem('themeSettings_global') || 'off';
            applyTheme(savedColor);
        }, 600);
        
        themeBtn.addEventListener('click', () => {
            if (htmlEl.classList.contains('pastel')) {
                applyTheme('off');
                localStorage.setItem(getAccountKey(), 'off');
                localStorage.setItem('themeSettings_global', 'off');
            }
        });
    };
    insertUI();
}