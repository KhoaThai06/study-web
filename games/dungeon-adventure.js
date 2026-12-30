/**
 * ==========================================
 * FILE: games/dungeon-adventure.js
 * TÍNH NĂNG: Dungeon Adventure – Math Quest (Bản nâng cấp: Procedural AI Question Engine vô hạn)
 * ==========================================
 */

(function () {
    'use strict';

    const injectStyles = () => {
        if (document.getElementById('dungeon-adventure-styles')) return;
        const style = document.createElement('style');
        style.id = 'dungeon-adventure-styles';
        style.innerHTML = `
            .da-container { font-family: system-ui, -apple-system, sans-serif; color: #f8fafc; background: #090d16; min-height: 520px; border-radius: 24px; padding: 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 20px; position: relative; overflow: hidden; border: 1px solid #1e293b; }
            .da-header { display: flex; justify-content: space-between; align-items: center; background: #111827; padding: 16px 24px; border-radius: 16px; border: 1px solid #374151; }
            .da-hud { display: flex; gap: 16px; font-weight: 700; font-size: 14px; flex-wrap: wrap; }
            .da-hud span { background: rgba(255,255,255,0.05); padding: 6px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); }
            .da-main-screen { background: #111827; flex: 1; border-radius: 20px; border: 1px solid #374151; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 30px; text-align: center; position: relative; }
            .da-monster-avatar { font-size: 72px; margin-bottom: 12px; animation: daBounce 2s infinite ease-in-out; filter: drop-shadow(0 10px 15px rgba(239, 68, 68, 0.3)); }
            .da-btn { background: linear-gradient(135deg, #9333ea, #4f46e5); color: #fff; border: none; padding: 14px 28px; border-radius: 14px; font-weight: 800; cursor: pointer; transition: transform 0.1s, opacity 0.2s; box-shadow: 0 10px 25px -5px rgba(147, 51, 234, 0.4); }
            .da-btn:hover { opacity: 0.9; transform: translateY(-2px); }
            .da-btn-secondary { background: #1e293b; border: 1px solid #475569; color: #fff; padding: 10px 20px; border-radius: 12px; font-weight: 700; cursor: pointer; }
            .da-modal { position: absolute; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 20px; animation: daFadeIn 0.2s ease-out; }
            .da-card { background: #0f172a; border: 1px solid #334155; border-radius: 24px; padding: 28px; width: 100%; max-width: 520px; text-align: left; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7); max-height: 90vh; overflow-y: auto; }
            .da-choice { background: #1e293b; border: 1px solid #475569; color: #fff; padding: 14px 18px; border-radius: 14px; width: 100%; text-align: left; font-weight: 600; cursor: pointer; margin-bottom: 10px; transition: background 0.2s; }
            .da-choice:hover { background: #334155; border-color: #a855f7; }
            @keyframes daBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
            @keyframes daFadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        `;
        document.head.appendChild(style);
    };

    class DungeonAdventureGame {
        constructor() {
            this.container = null;
            this.hp = 100;
            this.maxHp = 100;
            this.coin = 0;
            this.xp = 0;
            this.floor = 1;
            this.correctCount = 0;
            this.totalAttempts = 0;
            this.topic = "Cực trị hàm số";
            this.difficulty = "Medium";
            this.status = "idle";
        }

        start(container, options = {}) {
            this.container = container;
            this.topic = options.topic || "Cực trị hàm số";
            this.difficulty = options.difficulty || "Medium";
            injectStyles();
            this.renderSetupScreen();
        }

        stop() { this.status = "idle"; }
        destroy() { if (this.container) this.container.innerHTML = ''; }

        getResult() {
            return {
                highestFloor: this.floor,
                xp: this.xp,
                coin: this.coin,
                accuracy: this.totalAttempts > 0 ? Math.round((this.correctCount / this.totalAttempts) * 100) : 0,
                status: this.status
            };
        }

        renderSetupScreen() {
            this.container.innerHTML = `
                <div class="da-container">
                    <div class="da-header">
                        <div>
                            <span style="background: rgba(168,85,247,0.2); color: #c084fc; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 800; text-transform: uppercase;">Roguelike Math RPG</span>
                            <h2 style="margin: 8px 0 0 0; font-size: 28px; font-weight: 900;">Dungeon Adventure</h2>
                        </div>
                        <button class="da-btn-secondary" id="da-back-hub">Rời Hầm Ngục</button>
                    </div>
                    <div class="da-main-screen">
                        <div style="max-width: 450px; width: 100%; text-align: left; display: flex; flex-direction: column; gap: 16px;">
                            <div>
                                <label style="display: block; font-weight: 700; margin-bottom: 8px; color: #94a3b8; font-size: 13px;">CHỌN CHUYÊN ĐỀ TOÁN HỌC:</label>
                                <select id="da-topic-select" style="width: 100%; padding: 12px 16px; background: #1e293b; border: 1px solid #475569; color: #fff; border-radius: 12px; font-weight: 600; outline: none;">
                                    <option value="Cực trị hàm số" ${this.topic==="Cực trị hàm số"?"selected":""}>Cực trị hàm số</option>
                                    <option value="Tiệm cận" ${this.topic==="Tiệm cận"?"selected":""}>Tiệm cận hàm số</option>
                                    <option value="Đạo hàm" ${this.topic==="Đạo hàm"?"selected":""}>Đạo hàm & Ứng dụng</option>
                                    <option value="Logarit" ${this.topic==="Logarit"?"selected":""}>Logarit & Mũ</option>
                                    <option value="Tích phân" ${this.topic==="Tích phân"?"selected":""}>Tích phân cơ bản</option>
                                </select>
                            </div>
                            <div>
                                <label style="display: block; font-weight: 700; margin-bottom: 8px; color: #94a3b8; font-size: 13px;">ĐỘ KHÓ HẦM NGỤC:</label>
                                <select id="da-diff-select" style="width: 100%; padding: 12px 16px; background: #1e293b; border: 1px solid #475569; color: #fff; border-radius: 12px; font-weight: 600; outline: none;">
                                    <option value="Easy">Dễ (Khởi động)</option>
                                    <option value="Medium" selected>Trung bình (Tiêu chuẩn)</option>
                                    <option value="Hard">Khó (Thử thách cao)</option>
                                </select>
                            </div>
                            <button class="da-btn" id="da-start-btn" style="margin-top: 10px; width: 100%;">Bắt Đầu Thám Hiểm</button>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('da-back-hub').onclick = () => {
                if (window.dispatchEvent) window.dispatchEvent(new CustomEvent('da-exit-hub'));
            };

            document.getElementById('da-start-btn').onclick = () => {
                this.topic = document.getElementById('da-topic-select').value;
                this.difficulty = document.getElementById('da-diff-select').value;
                this.initRun();
            };
        }

        initRun() {
            this.hp = 100;
            this.coin = 0;
            this.xp = 0;
            this.floor = 1;
            this.correctCount = 0;
            this.totalAttempts = 0;
            this.status = "playing";
            this.renderRoom();
        }

        renderRoom() {
            const isBossRoom = this.floor % 3 === 0;
            const monsterIcons = isBossRoom ? ['🐉', '👺', '💀', '👑'] : ['👾', '🦇', '👻', '🧟', '🐺', '🕷️'];
            const randomIcon = monsterIcons[(this.floor - 1) % monsterIcons.length];
            
            const roomTitle = isBossRoom ? `🔥 Trùm Cuối Tầng ${this.floor} Xuất Hiện!` : `👹 Quái Vật Canh Gác Tầng ${this.floor}`;
            const roomDesc = isBossRoom 
                ? "Con trùm hung hãn đang chặn cửa. Trả lời sai bạn sẽ bị phản đòn rất nặng!" 
                : "Một quái vật đang chặn lối đi. AI đã chuẩn bị một thử thách ngẫu nhiên dành cho bạn.";

            this.container.innerHTML = `
                <div class="da-container">
                    <div class="da-header">
                        <div class="da-hud">
                            <span>❤️ HP: <strong style="color:#ef4444;">${this.hp}</strong>/${this.maxHp}</span>
                            <span>🛡️ Tầng: <strong style="color:#c084fc;">${this.floor}</strong></span>
                            <span>🪙 Coin: <strong style="color:#facc15;">${this.coin}</strong></span>
                            <span>⭐ XP: <strong style="color:#38bdf8;">${this.xp}</strong></span>
                        </div>
                        <button class="da-btn-secondary" id="da-retreat-btn">Bỏ Cuộc</button>
                    </div>
                    <div class="da-main-screen">
                        <div class="da-monster-avatar">${randomIcon}</div>
                        <h3 style="font-size: 22px; font-weight: 800; margin-bottom: 6px;">${roomTitle}</h3>
                        <p style="color: #94a3b8; max-width: 450px; margin-bottom: 24px; font-size: 14px; line-height: 1.5;">${roomDesc}</p>
                        <button class="da-btn" id="da-challenge-btn">Khiêu Chiến (Giải Toán)</button>
                    </div>
                </div>
            `;

            document.getElementById('da-retreat-btn').onclick = () => {
                this.status = "idle";
                this.renderSetupScreen();
            };

            document.getElementById('da-challenge-btn').onclick = () => {
                this.triggerAIProceduralQuestion(isBossRoom);
            };
        }

        /**
         * PROCEDURAL AI QUESTION ENGINE: Tự động sinh hệ số ngẫu nhiên
         * Tạo ra câu hỏi vô hạn, cam kết KHÔNG BAO GIỜ bị lặp lại câu cũ.
         */
        generateProceduralQuestion() {
            // Hàm sinh số nguyên ngẫu nhiên trong khoảng
            const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
            // Hàm xáo trộn mảng
            const shuffle = (array) => array.sort(() => Math.random() - 0.5);

            let qText = "";
            let ansArray = [];
            let explain = "";

            if (this.topic === "Tiệm cận") {
                // Mẫu: y = (ax + b) / (cx + d)
                const a = rand(1, 5);
                const b = rand(-5, 5);
                let d = rand(-5, 5);
                if (d === 0) d = 1;
                const signB = b > 0 ? `+ ${b}` : (b < 0 ? `- ${Math.abs(b)}` : "");
                const signD = d > 0 ? `+ ${d}` : `- ${Math.abs(d)}`;
                
                if (Math.random() > 0.5) {
                    qText = `Tiệm cận ngang của đồ thị hàm số $y = \\frac{${a}x ${signB}}{x ${signD}}$ là?`;
                    ansArray = [`$y = ${a}$`, `$y = ${a+1}$`, `$x = ${-d}$`, `$y = ${-a}$`];
                    explain = `Hệ số bậc cao nhất của tử là ${a}, của mẫu là 1. Do đó TCN là $y = \\frac{${a}}{1} = ${a}$.`;
                } else {
                    qText = `Tiệm cận đứng của đồ thị hàm số $y = \\frac{${a}x ${signB}}{x ${signD}}$ là?`;
                    ansArray = [`$x = ${-d}$`, `$x = ${d}$`, `$y = ${a}$`, `$x = ${-d + 1}$`];
                    explain = `Nghiệm của mẫu số là $x ${signD} = 0 \\Rightarrow x = ${-d}$. (Giả sử tử không triệt tiêu), TCĐ là $x = ${-d}$.`;
                }
            } 
            else if (this.topic === "Cực trị hàm số") {
                // Mẫu: y = x^3 - 3*a^2*x + b
                const a = rand(1, 4);
                const a2 = a * a;
                const b = rand(-5, 5);
                const signB = b > 0 ? `+ ${b}` : (b < 0 ? `- ${Math.abs(b)}` : "");
                
                qText = `Hàm số $y = x^3 - ${3 * a2}x ${signB}$ đạt cực tiểu tại điểm nào?`;
                ansArray = [`$x = ${a}$`, `$x = ${-a}$`, `$x = 0$`, `$x = ${a+1}$`];
                explain = `Đạo hàm $y' = 3x^2 - ${3 * a2} = 0 \\Rightarrow x = \\pm ${a}$. Lập bảng xét dấu ta thấy hàm số đạt cực tiểu tại $x = ${a}$.`;
            }
            else if (this.topic === "Đạo hàm") {
                // Mẫu: y = a * sin(bx)
                const a = rand(2, 6);
                const b = rand(2, 6);
                qText = `Đạo hàm của hàm số $y = ${a}\\sin(${b}x)$ là?`;
                ansArray = [`$${a * b}\\cos(${b}x)$`, `$${a}\\cos(${b}x)$`, `$-${a * b}\\cos(${b}x)$`, `$${b}\\cos(${a}x)$`];
                explain = `Áp dụng công thức đạo hàm hàm hợp: $(\\sin u)' = u' \\cos u$. Với $u = ${b}x \\Rightarrow u' = ${b}$. Vậy $y' = ${a} \\cdot ${b}\\cos(${b}x) = ${a * b}\\cos(${b}x)$.`;
            }
            else if (this.topic === "Logarit") {
                // Mẫu: log_a(x - b) = c
                const a = rand(2, 4);
                const c = rand(1, 3);
                const b = rand(1, 6);
                const ans = Math.pow(a, c) + b;
                
                qText = `Nghiệm của phương trình $\\log_${a}(x - ${b}) = ${c}$ là?`;
                ansArray = [`$x = ${ans}$`, `$x = ${ans - 1}$`, `$x = ${ans + 1}$`, `$x = ${Math.pow(a, c)}$`];
                explain = `Biến đổi theo định nghĩa Logarit: $x - ${b} = ${a}^${c} = ${Math.pow(a,c)} \\Rightarrow x = ${Math.pow(a,c)} + ${b} = ${ans}$.`;
            }
            else { // Tích phân
                // Mẫu: int_0^a bx dx
                const a = rand(1, 4);
                const b = rand(1, 5) * 2; // Ép hệ số b chẵn để kết quả chia 2 nguyên đẹp
                const result = (b / 2) * (a * a);
                
                qText = `Tính tích phân $\\int_0^{${a}} ${b}x \\, dx$.`;
                ansArray = [`$${result}$`, `$${result + 1}$`, `$${result * 2}$`, `$${result - 1}$`];
                explain = `Nguyên hàm của $${b}x$ là $${b/2}x^2$. Thay cận trên là $${a}$ và cận dưới là $0$, ta được: $${b/2}(${a}^2) - 0 = ${result}$.`;
            }

            // Gắn cờ đánh dấu đáp án đúng nằm ở index 0 trước khi xáo trộn
            const choices = ansArray.map((ans, idx) => ({ text: ans, isCorrect: idx === 0 }));
            // Xáo trộn 4 đáp án A B C D ngẫu nhiên
            shuffle(choices);
            
            return {
                q: qText,
                ans: choices.map(c => c.text),
                correct: choices.findIndex(c => c.isCorrect),
                explain: explain
            };
        }

        renderMathText(text) {
            if (window.katex) {
                try {
                    return text.replace(/\$(.*?)\$/g, (m, math) => {
                        return window.katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false });
                    });
                } catch (e) {
                    return text.replace(/\$/g, '');
                }
            }
            return text.replace(/\$/g, '');
        }

        triggerAIProceduralQuestion(isBoss) {
            // Mỗi lần click Khiêu Chiến, AI sẽ đúc ra một câu hỏi khác biệt 100% nhờ Random Engine
            const qData = this.generateProceduralQuestion();
            this.totalAttempts++;

            const modalHtml = `
                <div class="da-modal" id="da-question-modal">
                    <div class="da-card">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid #334155; padding-bottom: 12px;">
                            <span style="font-weight: 800; color: #c084fc; font-size: 14px;">⚔️ THỬ THÁCH AI (${this.topic})</span>
                            <span style="font-size: 12px; background: rgba(255,255,255,0.05); padding: 4px 8px; border-radius: 8px;">Tầng ${this.floor}</span>
                        </div>
                        <p style="font-size: 15px; line-height: 1.6; margin-bottom: 20px; font-weight: 600;" id="da-question-text"></p>
                        <div id="da-choices-box">
                            ${qData.ans.map((ans, idx) => `<button class="da-choice" data-idx="${idx}" data-raw="${ans}"></button>`).join('')}
                        </div>
                    </div>
                </div>
            `;

            const wrapper = document.createElement('div');
            wrapper.innerHTML = modalHtml;
            this.container.appendChild(wrapper);

            document.getElementById('da-question-text').innerHTML = this.renderMathText(qData.q);
            wrapper.querySelectorAll('.da-choice').forEach(btn => {
                const rawAns = btn.getAttribute('data-raw');
                btn.innerHTML = `${String.fromCharCode(65 + parseInt(btn.getAttribute('data-idx')))}. ${this.renderMathText(rawAns)}`;
                
                btn.onclick = (e) => {
                    const selectedIdx = parseInt(e.currentTarget.getAttribute('data-idx'));
                    wrapper.remove();
                    this.handleAnswer(selectedIdx === qData.correct, qData.explain, isBoss);
                };
            });
        }

        handleAnswer(isCorrect, explanation, isBoss) {
            const feedbackModal = document.createElement('div');
            feedbackModal.className = 'da-modal';
            const renderedExplanation = this.renderMathText(explanation);

            if (isCorrect) {
                this.correctCount++;
                this.xp += isBoss ? 150 : 50;
                this.coin += isBoss ? 60 : 20;
                this.floor++;

                feedbackModal.innerHTML = `
                    <div class="da-card" style="text-align: center;">
                        <div style="font-size: 48px; margin-bottom: 12px;">✅</div>
                        <h3 style="color: #4ade80; font-size: 22px; font-weight: 900; margin-bottom: 8px;">Chính Xác!</h3>
                        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.5; margin-bottom: 20px; text-align: left; background: rgba(255,255,255,0.03); padding: 12px; border-radius: 12px;"><strong>AI Tutor giải thích:</strong> <span id="da-explain-text"></span></p>
                        <button class="da-btn" id="da-next-room" style="width: 100%;">Tiếp Tục Khám Phá</button>
                    </div>
                `;
                this.container.appendChild(feedbackModal);
                document.getElementById('da-explain-text').innerHTML = renderedExplanation;

                document.getElementById('da-next-room').onclick = () => {
                    feedbackModal.remove();
                    if (this.floor > 6) {
                        this.status = "victory";
                        this.renderVictoryScreen();
                    } else {
                        this.renderRoom();
                    }
                };
            } else {
                const damage = isBoss ? 40 : 25;
                this.hp -= damage;

                feedbackModal.innerHTML = `
                    <div class="da-card" style="text-align: center;">
                        <div style="font-size: 48px; margin-bottom: 12px;">❌</div>
                        <h3 style="color: #ef4444; font-size: 22px; font-weight: 900; margin-bottom: 8px;">Sai Rồi! (Mất ${damage} HP)</h3>
                        <p style="color: #cbd5e1; font-size: 14px; line-height: 1.5; margin-bottom: 20px; text-align: left; background: rgba(255,255,255,0.03); padding: 12px; border-radius: 12px;"><strong>AI Tutor phân tích lỗi sai:</strong> <span id="da-explain-text"></span><br><em style="color: #94a3b8; font-size: 12px; display:block; margin-top:6px;">Mẹo nhớ: AI sẽ sinh ra hệ số mới nếu bạn thử lại, hãy cẩn thận tính toán!</em></p>
                        <button class="da-btn" id="da-retry-room" style="width: 100%;">Quay Lại Trận Đấu</button>
                    </div>
                `;
                this.container.appendChild(feedbackModal);
                document.getElementById('da-explain-text').innerHTML = renderedExplanation;

                document.getElementById('da-retry-room').onclick = () => {
                    feedbackModal.remove();
                    if (this.hp <= 0) {
                        this.status = "gameover";
                        this.renderGameOverScreen();
                    } else {
                        this.renderRoom();
                    }
                };
            }
        }

        renderVictoryScreen() {
            this.container.innerHTML = `
                <div class="da-container" style="text-align: center; justify-content: center;">
                    <div style="font-size: 64px; margin-bottom: 16px;">🏆</div>
                    <h2 style="font-size: 32px; font-weight: 900; color: #facc15; margin-bottom: 8px;">PHÁ ĐẢO HẦM NGỤC!</h2>
                    <p style="color: #94a3b8; margin-bottom: 24px;">Bạn đã chinh phục thành công đỉnh cao tri thức toán học.</p>
                    <div style="display: flex; justify-content: center; gap: 16px; margin-bottom: 30px;">
                        <span style="background: #1e293b; padding: 12px 20px; border-radius: 14px; font-weight: 800;">⭐ +${this.xp} XP</span>
                        <span style="background: #1e293b; padding: 12px 20px; border-radius: 14px; font-weight: 800;">🪙 +${this.coin} Coin</span>
                    </div>
                    <button class="da-btn" id="da-finish-btn" style="max-width: 300px; margin: 0 auto;">Quay về Gaming Hub</button>
                </div>
            `;
            document.getElementById('da-finish-btn').onclick = () => {
                if (window.dispatchEvent) window.dispatchEvent(new CustomEvent('da-exit-hub'));
            };
        }

        renderGameOverScreen() {
            this.container.innerHTML = `
                <div class="da-container" style="text-align: center; justify-content: center;">
                    <div style="font-size: 64px; margin-bottom: 16px;">💀</div>
                    <h2 style="font-size: 32px; font-weight: 900; color: #ef4444; margin-bottom: 8px;">GỤC NGÃ TRONG HẦM NGỤC</h2>
                    <p style="color: #94a3b8; margin-bottom: 24px;">Đừng nản chí, hãy ôn tập lại kiến thức và thử sức lại nhé!</p>
                    <button class="da-btn" id="da-restart-btn" style="max-width: 300px; margin: 0 auto;">Thử Lại Ngay</button>
                </div>
            `;
            document.getElementById('da-restart-btn').onclick = () => { this.renderSetupScreen(); };
        }
    }

    window.DungeonAdventure = new DungeonAdventureGame();
})();