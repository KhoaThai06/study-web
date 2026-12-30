// ==========================================
// FILE: games/math-maze.js
// TÍNH NĂNG: MODULE MATH MAZE ESCAPE (Tối ưu tốc độ tức thì - Không giật lag)
// ==========================================

export function startMathMaze(hubLobby, container) {
    container.innerHTML = `
        <!-- TẦNG 2: PHÒNG CHỜ CHỌN CHỦ ĐỀ -->
        <div id="game-setup-room" class="flex flex-col gap-6 animate-fade-in">
            <div class="bg-gradient-to-br from-slate-900 to-black rounded-3xl p-8 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center shadow-2xl gap-4">
                <div>
                    <h1 class="text-3xl font-black text-white tracking-widest uppercase font-mono mb-2">Math Maze Escape</h1>
                    <p class="text-gray-400 text-sm">Vượt qua cửa vàng bằng cách giải toán tốc độ cao!</p>
                </div>
                <button id="back-to-hub-btn" class="bg-slate-800 hover:bg-slate-700 text-white font-bold px-5 py-3 rounded-xl border border-slate-600 transition-colors w-full md:w-auto">
                    <i class="fas fa-arrow-left mr-2"></i> Trở về Sảnh Hub
                </button>
            </div>

            <div class="bg-[#1e1e1e] rounded-3xl p-6 border border-gray-800 shadow-xl">
                <div class="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
                    <h2 class="text-lg font-black text-white flex items-center"><i class="fas fa-map text-emerald-500 mr-2"></i> Chọn Chủ Đề</h2>
                    <div class="flex items-center bg-black border border-gray-700 rounded-xl px-3 py-1">
                        <span class="text-xs text-gray-400 mr-2 uppercase font-bold">Độ khó:</span>
                        <select id="maze-difficulty" class="bg-transparent text-sm font-bold py-1 outline-none cursor-pointer text-yellow-500">
                            <option value="easy">Dễ</option>
                            <option value="medium" selected>🟡 Trung bình</option>
                            <option value="hard">Khó</option>
                        </select>
                    </div>
                </div>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button class="topic-btn bg-[#111111] hover:bg-[#222222] border border-gray-800 p-5 rounded-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-1 group" data-topic="cuc_tri" data-name="Cực trị hàm số">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 text-rose-500 bg-black/50 shadow-inner group-hover:scale-110 transition-transform"><i class="fas fa-chart-line"></i></div>
                        <h3 class="font-bold text-gray-300 group-hover:text-white">Cực trị hàm số</h3>
                    </button>
                    <button class="topic-btn bg-[#111111] hover:bg-[#222222] border border-gray-800 p-5 rounded-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-1 group" data-topic="dao_ham" data-name="Đạo hàm">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 text-amber-500 bg-black/50 shadow-inner group-hover:scale-110 transition-transform"><i class="fas fa-wave-square"></i></div>
                        <h3 class="font-bold text-gray-300 group-hover:text-white">Đạo hàm</h3>
                    </button>
                    <button class="topic-btn bg-[#111111] hover:bg-[#222222] border border-gray-800 p-5 rounded-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-1 group" data-topic="logarit" data-name="Logarit & Mũ">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 text-blue-500 bg-black/50 shadow-inner group-hover:scale-110 transition-transform"><i class="fas fa-subscript"></i></div>
                        <h3 class="font-bold text-gray-300 group-hover:text-white">Logarit & Mũ</h3>
                    </button>
                    <button class="topic-btn bg-[#111111] hover:bg-[#222222] border border-gray-800 p-5 rounded-2xl flex flex-col items-center text-center transition-transform hover:-translate-y-1 group" data-topic="tich_phan" data-name="Tích phân">
                        <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 text-purple-500 bg-black/50 shadow-inner group-hover:scale-110 transition-transform"><i class="fas fa-square-root-variable"></i></div>
                        <h3 class="font-bold text-gray-300 group-hover:text-white">Tích phân</h3>
                    </button>
                </div>
            </div>
        </div>

        <!-- TẦNG 3: MÀN HÌNH CHƠI GAME (CANVAS) -->
        <div id="maze-game-play-area" class="hidden flex flex-col items-center w-full animate-zoom-in">
            <div class="w-full max-w-2xl bg-[#1e1e1e] p-4 rounded-2xl shadow-lg mb-4 flex justify-between items-center border border-gray-800">
                <div class="flex gap-6 font-bold text-sm">
                    <span class="text-cyan-400 bg-cyan-900/30 px-3 py-1 rounded-lg"><i class="fas fa-star text-yellow-400 mr-1"></i> XP: <span id="m-xp">0</span></span>
                </div>
                <button id="maze-exit-btn" class="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-xl text-xs font-black transition-colors border border-red-500/30">THOÁT GAME</button>
            </div>

            <div class="bg-black p-4 rounded-3xl shadow-2xl border-4 border-slate-800 relative flex justify-center items-center">
                <canvas id="maze-canvas" class="rounded-xl"></canvas>
                
                <div id="maze-question-modal" class="hidden absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center rounded-2xl z-50 p-4">
                    <div id="maze-q-content" class="bg-[#111] border border-gray-700 w-full max-w-md p-6 rounded-3xl shadow-2xl"></div>
                </div>
            </div>
        </div>
    `;

    hubLobby.classList.add('hidden');
    container.classList.remove('hidden');

    let currentGameInstance = null;
    const setupRoom = document.getElementById('game-setup-room');
    const playArea = document.getElementById('maze-game-play-area');

    document.getElementById('back-to-hub-btn').onclick = () => {
        container.innerHTML = '';
        container.classList.add('hidden');
        hubLobby.classList.remove('hidden');
    };

    document.getElementById('maze-exit-btn').onclick = () => {
        if(currentGameInstance) currentGameInstance.destroy(); 
        playArea.classList.add('hidden');
        setupRoom.classList.remove('hidden');
    };

    // Ngân hàng câu hỏi phong phú, đa dạng hiển thị lập tức 0ms
    const QUESTION_BANK = {
        'cuc_tri': [
            { q: "Hàm số $y=x^3-3x+2$ đạt cực tiểu tại điểm nào?", ans: ["$x=1$", "$x=-1$", "$x=0$", "$x=2$"], correct: 0 },
            { q: "Số điểm cực trị của hàm số $y=x^4-2x^2+1$ là bao nhiêu?", ans: ["1", "2", "3", "0"], correct: 2 },
            { q: "Hàm số $y=-x^3+3x^2-1$ có giá trị cực đại bằng bao nhiêu?", ans: ["3", "2", "4", "1"], correct: 0 },
            { q: "Điểm cực tiểu của đồ thị hàm số $y=x^3-3x^2+2$ là?", ans: ["$(2; -2)$", "$(0; 2)$", "$(1; 0)$", "$(2; 2)$"], correct: 0 }
        ],
        'dao_ham': [
            { q: "Đạo hàm của hàm số $y=\\sin(2x)$ là?", ans: ["$\\cos(2x)$", "$2\\cos(2x)$", "$-\\cos(2x)$", "$-2\\cos(2x)$"], correct: 1 },
            { q: "Tính $y'$ của hàm số $y = x^e + e^x$", ans: ["$e \\cdot x^{e-1} + e^x$", "$x^e + e^x$", "$e \\cdot x^{e-1} + x \\cdot e^{x-1}$", "$e^x$"], correct: 0 },
            { q: "Đạo hàm của hàm số $y = \\ln(3x)$ là?", ans: ["$\\frac{1}{x}$", "$\\frac{1}{3x}$", "$\\frac{3}{x}$", "$\\frac{x}{3}$"], correct: 0 },
            { q: "Cho hàm số $y = \\sqrt{x^2+1}$. Tính $y'(0)$?", ans: ["$0$", "$1$", "$1/2$", "$-1$"], correct: 0 }
        ],
        'logarit': [
            { q: "Nghiệm của phương trình $\\log_2(x-1) = 3$ là?", ans: ["$x = 7$", "$x = 9$", "$x = 8$", "$x = 10$"], correct: 1 },
            { q: "Tập xác định của hàm số $y = \\ln(x^2-4)$ là?", ans: ["$(-2; 2)$", "$(2; +\\infty)$", "$(-\\infty; -2) \\cup (2; +\\infty)$", "$\\mathbb{R} \\setminus \\{-2; 2\\}$"], correct: 2 },
            { q: "Giải phương trình $3^{x+1} = 27$", ans: ["$x=1$", "$x=2$", "$x=3$", "$x=0$"], correct: 1 },
            { q: "Cho $\\log_a b = 2$. Tính giá trị của biểu thức $\\log_a (a^2 b)$?", ans: ["2", "3", "4", "5"], correct: 2 }
        ],
        'tich_phan': [
            { q: "Tính tích phân $\\int_0^1 2x \\, dx$.", ans: ["$1$", "$2$", "$0$", "$\\frac{1}{2}$"], correct: 0 },
            { q: "Họ nguyên hàm của hàm số $f(x) = e^{2x}$ là?", ans: ["$e^{2x} + C$", "$\\frac{1}{2}e^{2x} + C$", "$2e^{2x} + C$", "$e^{2x}$"], correct: 1 },
            { q: "Tính $\\int_0^{\\pi} \\sin x \\, dx$", ans: ["$0$", "$1$", "$2$", "$-2$"], correct: 2 },
            { q: "Diện tích hình phẳng giới hạn bởi $y=x^2$, trục hoành và các đường thẳng $x=0, x=1$ là?", ans: ["$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{1}{4}$", "$1$"], correct: 1 }
        ]
    };

    class MathMazeGameEngine {
        constructor(topicId, topicName, difficulty) {
            this.topicId = topicId;
            this.topicName = topicName;
            this.difficulty = difficulty;
            this.canvas = document.getElementById('maze-canvas');
            this.ctx = this.canvas.getContext('2d');
            this.cellSize = 30; 
            
            this.cols = difficulty === 'easy' ? 11 : (difficulty === 'medium' ? 15 : 21);
            this.rows = difficulty === 'easy' ? 11 : (difficulty === 'medium' ? 15 : 21);
            this.canvas.width = this.cols * this.cellSize;
            this.canvas.height = this.rows * this.cellSize;
            
            this.grid = [];
            this.player = { x: 1, y: 1 };
            this.exit = { x: this.cols - 2, y: this.rows - 2 };
            this.xp = 0;
            this.isQuestionActive = false;
            
            // Xáo trộn trước bộ câu hỏi cho mỗi lần chơi để đảm bảo ngẫu nhiên 100%
            const pool = QUESTION_BANK[this.topicId] || QUESTION_BANK['cuc_tri'];
            this.shuffledQuestions = [...pool].sort(() => Math.random() - 0.5);
            this.questionIndex = 0;

            this.handleKeyDown = this.handleKeyDown.bind(this);
            window.addEventListener('keydown', this.handleKeyDown, { passive: false });
        }

        destroy() { 
            window.removeEventListener('keydown', this.handleKeyDown); 
        }

        generateMaze() {
            for (let y = 0; y < this.rows; y++) {
                this.grid[y] = [];
                for (let x = 0; x < this.cols; x++) this.grid[y][x] = 1; 
            }
            const carve = (x, y) => {
                this.grid[y][x] = 0;
                const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]].sort(() => Math.random() - 0.5);
                for (let [dx, dy] of dirs) {
                    const nx = x + dx, ny = y + dy;
                    if (ny > 0 && ny < this.rows - 1 && nx > 0 && nx < this.cols - 1 && this.grid[ny][nx] === 1) {
                        this.grid[y + dy / 2][x + dx / 2] = 0; 
                        carve(nx, ny);
                    }
                }
            };
            carve(1, 1);

            let numDoors = this.difficulty === 'easy' ? 2 : (this.difficulty === 'medium' ? 4 : 7);
            let attempts = 0, doorsPlaced = 0;
            while(doorsPlaced < numDoors && attempts < 1000) {
                let rx = Math.floor(Math.random() * (this.cols - 2)) + 1;
                let ry = Math.floor(Math.random() * (this.rows - 2)) + 1;
                if (this.grid[ry][rx] === 0 && !(rx === 1 && ry === 1) && !(rx === this.exit.x && ry === this.exit.y)) {
                    this.grid[ry][rx] = 2; doorsPlaced++;
                }
                attempts++;
            }
            this.grid[this.exit.y][this.exit.x] = 3; 
            this.grid[this.exit.y - 1][this.exit.x] = 0; 
            this.grid[this.exit.y][this.exit.x - 1] = 0; 
            this.draw();
        }

        draw() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            for (let y = 0; y < this.rows; y++) {
                for (let x = 0; x < this.cols; x++) {
                    if (this.grid[y][x] === 1) { this.ctx.fillStyle = '#1e293b'; this.ctx.fillRect(x * this.cellSize, y * this.cellSize, this.cellSize, this.cellSize); } 
                    else if (this.grid[y][x] === 2) { this.ctx.fillStyle = '#eab308'; this.ctx.fillRect(x * this.cellSize + 2, y * this.cellSize + 2, this.cellSize - 4, this.cellSize - 4); } 
                    else if (this.grid[y][x] === 3) { this.ctx.fillStyle = '#10b981'; this.ctx.fillRect(x * this.cellSize, y * this.cellSize, this.cellSize, this.cellSize); }
                }
            }
            this.ctx.fillStyle = '#3b82f6';
            this.ctx.beginPath();
            this.ctx.arc(this.player.x * this.cellSize + this.cellSize/2, this.player.y * this.cellSize + this.cellSize/2, this.cellSize/2 - 4, 0, Math.PI * 2);
            this.ctx.fill();
        }

        handleKeyDown(e) {
            if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)) e.preventDefault(); 
            if (this.isQuestionActive || playArea.classList.contains('hidden')) return;
            
            let nx = this.player.x;
            let ny = this.player.y;

            if (e.key === 'ArrowUp' || e.key === 'w') ny--;
            if (e.key === 'ArrowDown' || e.key === 's') ny++;
            if (e.key === 'ArrowLeft' || e.key === 'a') nx--;
            if (e.key === 'ArrowRight' || e.key === 'd') nx++;

            if (nx >= 0 && nx < this.cols && ny >= 0 && ny < this.rows) {
                const cell = this.grid[ny][nx];
                if (cell === 0) {
                    this.player.x = nx; this.player.y = ny; this.draw();
                } else if (cell === 2) {
                    this.triggerQuestion(nx, ny);
                } else if (cell === 3) {
                    this.player.x = nx; this.player.y = ny; this.draw(); this.winGame();
                }
            }
        }

        triggerQuestion(doorX, doorY) {
            this.isQuestionActive = true;
            const modal = document.getElementById('maze-question-modal');
            const content = document.getElementById('maze-q-content');
            modal.classList.remove('hidden');
            
            // Lấy câu hỏi tuần tự không trùng lặp từ bộ xáo trộn (vòng lặp vô hạn nếu hết câu)
            const currentQ = this.shuffledQuestions[this.questionIndex % this.shuffledQuestions.length];
            this.questionIndex++;

            let html = `
                <h3 class="font-black text-white mb-4 text-lg border-b border-gray-700 pb-2"><i class="fas fa-lock text-yellow-500 mr-2"></i> Bẻ khóa Cổng</h3>
                <p class="mb-5 text-gray-300 font-medium leading-relaxed">${currentQ.q}</p>
                <div class="grid grid-cols-1 gap-2">`;
            
            currentQ.ans.forEach((ansText, index) => {
                const isCorrect = index === currentQ.correct;
                html += `<button class="ans-btn bg-[#111111] hover:bg-[#222222] border border-gray-700 p-3 rounded-xl text-left font-medium transition-colors text-white" data-correct="${isCorrect}">${String.fromCharCode(65 + index)}. ${ansText}</button>`;
            });
            html += `</div>
                <div class="flex justify-between mt-6">
                    <button id="maze-run-btn" class="text-gray-500 hover:text-gray-300 text-sm font-bold">Lùi Lại</button>
                </div>`;
            
            content.innerHTML = html;

            // Render công thức Toán học KaTeX tức thì
            if (window.katex) {
                content.innerHTML = content.innerHTML.replace(/\$(.*?)\$/g, (m, math) => {
                    try { return katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false }); } catch(e) { return m; }
                });
            }

            content.querySelectorAll('.ans-btn').forEach(btn => {
                btn.onclick = (e) => {
                    if (e.target.closest('button').getAttribute('data-correct') === 'true') {
                        this.grid[doorY][doorX] = 0; 
                        this.xp += 50;
                        document.getElementById('m-xp').innerText = this.xp;
                    } else { 
                        alert("Đáp án sai! Cổng vẫn khóa, hãy tìm đường khác hoặc thử lại."); 
                    }
                    modal.classList.add('hidden');
                    this.isQuestionActive = false;
                    this.draw();
                };
            });

            document.getElementById('maze-run-btn').onclick = () => { 
                modal.classList.add('hidden'); 
                this.isQuestionActive = false; 
            };
        }

        winGame() {
            this.destroy(); 
            this.isQuestionActive = true;
            setTimeout(() => {
                const modal = document.getElementById('maze-question-modal');
                const content = document.getElementById('maze-q-content');
                content.innerHTML = `
                    <div class="text-center py-6">
                        <i class="fas fa-trophy text-yellow-500 text-6xl mb-6 animate-bounce"></i>
                        <h2 class="text-3xl font-black text-white mb-2 uppercase tracking-widest font-mono">Mission Passed!</h2>
                        <div class="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-full font-black mb-6 mt-4 shadow-lg text-lg">
                            +${this.xp} XP
                        </div><br>
                        <button id="win-exit-btn" class="bg-white/10 hover:bg-white text-white hover:text-black border border-white/30 font-bold py-3 px-8 rounded-xl transition-all">Về Sảnh Chờ</button>
                    </div>`;
                modal.classList.remove('hidden');
                document.getElementById('win-exit-btn').onclick = () => {
                    modal.classList.add('hidden');
                    playArea.classList.add('hidden');
                    setupRoom.classList.remove('hidden');
                };
            }, 200);
        }
    }

    setupRoom.querySelectorAll('.topic-btn').forEach(btn => {
        btn.onclick = (e) => {
            const target = e.currentTarget;
            const topicId = target.getAttribute('data-topic');
            const topicName = target.getAttribute('data-name');
            const diff = document.getElementById('maze-difficulty').value;
            
            setupRoom.classList.add('hidden');
            playArea.classList.remove('hidden');

            if (currentGameInstance) currentGameInstance.destroy();
            currentGameInstance = new MathMazeGameEngine(topicId, topicName, diff);
            currentGameInstance.generateMaze();
        };
    });
}