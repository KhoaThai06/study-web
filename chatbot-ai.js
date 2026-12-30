export function initChatbot() {
    const PRESET_API_KEY = "AQ.Ab8RN6IdG8-oI5uQo_P9hcx1Ltm1An7ygoknOeAI_aS799ricw";
    const widget = document.getElementById('ai-chatbot-widget');
    const sendBtn = document.getElementById('chatbot-send-btn');
    const chatInput = document.getElementById('chatbot-input');
    const messagesBox = document.getElementById('chatbot-messages');

    const getOfflineKnowledgeAnswer = (query) => {
        const q = query.toLowerCase();
        if (q.includes('đạo hàm')) {
            return "<strong>Đạo hàm</strong> đo lường <em>tốc độ biến thiên</em> của hàm số.<br>• <strong>Ý nghĩa hình học:</strong> Hệ số góc tiếp tuyến $k = f'(x_0)$.<br>• <strong>Ứng dụng:</strong> Xét tính đơn điệu ($f'(x) > 0$ đồng biến, $f'(x) < 0$ nghịch biến), tìm cực trị và GTLN/GTNN.";
        }
        if (q.includes('tích phân')) {
            return "<strong>Tích phân</strong> là phép tính ngược với đạo hàm, dùng để tính <em>diện tích hình phẳng</em> $S = \\int_a^b \vert{}f(x) - g(x)\vert{}dx$ và thể tích khối tròn xoay.";
        }
        if (q.includes('cực trị')) {
            return "<strong>Cực trị hàm số</strong> là điểm mà đạo hàm $f'(x)$ đổi dấu khi đi qua đó (từ $+$ sang $-$ là Cực đại, từ $-$ sang $+$ là Cực tiểu).";
        }
        if (q.includes('tiệm cận')) {
            return "<strong>Tiệm cận đồ thị:</strong><br>• <strong>TCĐ ($x = x_0$):</strong> $\\lim_{x \\to x_0} y = \\pm\\infty$.<br>• <strong>TCN ($y = y_0$):</strong> $\\lim_{x \\to \\pm\\infty} y = y_0$.";
        }
        return `<strong>Phân tích yêu cầu:</strong><br>Để giải quyết dạng toán này, bạn hãy kiểm tra điều kiện xác định, xét dấu biểu thức hoặc đối chiếu với công thức gốc trong phần <strong>Lời giải chi tiết</strong> nhé!`;
    };

    const sendMessage = async (customPrompt = null, displayBubbleText = null) => {
        const text = customPrompt || chatInput.value.trim();
        if (!text) return;
        if (!customPrompt) chatInput.value = ''; 

        const shownUserText = displayBubbleText || text;
        messagesBox.innerHTML += `
            <div class="flex items-start gap-2 max-w-[90%] self-end flex-row-reverse mt-2">
                <div class="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none shadow-md text-xs sm:text-sm">
                    ${shownUserText}
                </div>
            </div>
        `;
        messagesBox.scrollTop = messagesBox.scrollHeight;

        const loadingId = 'loading-' + Date.now();
        messagesBox.innerHTML += `
            <div id="${loadingId}" class="flex items-start gap-2 max-w-[90%] mt-2">
                <div class="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center shrink-0">
                    <i class="fas fa-robot text-blue-600 dark:text-blue-400"></i>
                </div>
                <div class="bg-white dark:bg-dark-800 border border-gray-100 dark:border-gray-700 p-3 rounded-2xl rounded-tl-none shadow-sm text-gray-400 flex items-center gap-1.5">
                    <div class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                    <div class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                    <div class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
                </div>
            </div>
        `;
        messagesBox.scrollTop = messagesBox.scrollHeight;

        let replyHtml = "";
        try {
            const systemPrompt = "Bạn là Trợ giảng ảo AI thân thiện. Hãy giải thích NGẮN GỌN, DỄ HIỂU, TỪNG BƯỚC câu hỏi của học sinh. Bắt buộc bọc công thức toán học trong dấu $. Không dùng HTML entity.";
            const payload = {
                contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nCâu hỏi học sinh: "${text}"` }] }],
                generationConfig: { temperature: 0.4 }
            };

            let response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${PRESET_API_KEY}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                // Fallback nếu 2.0 bận
                response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${PRESET_API_KEY}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
            }
            if (!response.ok) {
                response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${PRESET_API_KEY}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
            }

            const data = await response.json();
            if (!response.ok || data.error) throw new Error(data.error?.message || "Lỗi API");

            let reply = data.candidates[0].content.parts[0].text;
            replyHtml = reply.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong class="text-blue-700 dark:text-blue-400">$1</strong>');
        } catch (err) {
            console.warn("⚠️ Chuyển sang Smart Knowledge Engine:", err);
            replyHtml = getOfflineKnowledgeAnswer(text);
        }

        const loadingEl = document.getElementById(loadingId);
        if (loadingEl) loadingEl.remove();

        if (window.katex) {
            replyHtml = replyHtml.replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (m, math) => {
                try { return katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: true, throwOnError: false }); } catch(e) { return m; }
            });
            replyHtml = replyHtml.replace(/\$([\s\S]*?)\$/g, (m, math) => {
                try { return katex.renderToString(math.replace(/&gt;/g, '>').replace(/&lt;/g, '<'), { displayMode: false, throwOnError: false }); } catch(e) { return m; }
            });
        }

        messagesBox.innerHTML += `
            <div class="flex items-start gap-2 max-w-[90%] mt-2">
                <div class="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center shrink-0 mt-1">
                    <i class="fas fa-robot text-blue-600 dark:text-blue-400"></i>
                </div>
                <div class="bg-white dark:bg-dark-800 border border-gray-100 dark:border-gray-700 p-3 rounded-2xl rounded-tl-none shadow-sm text-gray-700 dark:text-gray-200 leading-relaxed text-xs sm:text-sm">
                    ${replyHtml}
                </div>
            </div>
        `;
        messagesBox.scrollTop = messagesBox.scrollHeight;
    };

    window.triggerAIChatQuestion = (fullPrompt, shortLabel) => {
        sendMessage(fullPrompt, `🤖 ${shortLabel}`);
    };

    if (sendBtn) sendBtn.onclick = () => sendMessage();
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); sendMessage(); }
        });
    }

    // Chỉ ẩn Chatbot khi học sinh ĐANG LÀM BÀI THI, cho phép hiện khi Xem lại bài (Review Mode)
    setInterval(() => {
        if (!widget) return;
        if (window.__isExamActive) {
            widget.style.display = 'none';
        } else {
            widget.style.display = 'block';
        }
    }, 400);
}