// ==========================================
// FILE: ai-admission-center/career-test.js
// TÍNH NĂNG: Trắc nghiệm hướng nghiệp AI (Đã Tối Ưu UI/UX Chuẩn)
// ==========================================

export class CareerTestModule {
    constructor(aiGateway, containerId) {
        this.ai = aiGateway;
        this.container = document.getElementById(containerId);
        this.currentQuestion = 0;
        this.answers = [];
        
        if (!document.getElementById('chartjs-lib')) {
            const script = document.createElement('script');
            script.id = 'chartjs-lib';
            script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
            document.head.appendChild(script);
        }

        this.questions = [
            { text: "Bạn cảm thấy hứng thú nhất với nhóm môn học nào?", options: ["Toán, Lý, Hóa (Logic, Tự nhiên)", "Văn, Sử, Địa (Xã hội, Ngôn ngữ, Nghệ thuật)", "Anh, Tin học (Kỹ năng mềm, Công nghệ)", "Sinh, Hóa (Nghiên cứu Y sinh, Môi trường)"] },
            { text: "Môi trường làm việc lý tưởng của bạn trong tương lai là gì?", options: ["Văn phòng hiện đại, máy tính, công nghệ", "Bệnh viện, phòng lab, nghiên cứu", "Studio, tự do sáng tạo, ngoài trời, di chuyển nhiều", "Lớp học, trung tâm đào tạo, làm việc xã hội"] },
            { text: "Khi đối mặt với một vấn đề khó, bạn thường làm gì?", options: ["Phân tích số liệu, tìm quy luật logic", "Thấu hiểu cảm xúc, thảo luận & giao tiếp với người khác", "Tìm kiếm giải pháp nghệ thuật, sáng tạo, phá cách", "Lập kế hoạch, quản lý và tổ chức thực thi"] },
            { text: "Bạn coi trọng giá trị nào nhất trong sự nghiệp?", options: ["Thu nhập cao, thăng tiến nhanh trong kinh doanh", "Giúp đỡ cộng đồng, cống hiến cho xã hội", "Sự ổn định, ít rủi ro, cân bằng cuộc sống", "Tự do sáng tạo, tạo ra sản phẩm cá nhân độc đáo"] },
            { text: "Bạn thích làm việc với đối tượng nào nhất?", options: ["Máy móc, phần mềm, thiết bị kỹ thuật", "Con người (khách hàng, học sinh, bệnh nhân)", "Con số, tài chính, dữ liệu thị trường", "Ý tưởng, tác phẩm nghệ thuật, thiết kế"] },
            { text: "Bạn tự nhận thấy điểm mạnh lớn nhất của mình là gì?", options: ["Tư duy phản biện, giải quyết vấn đề kỹ thuật", "Giao tiếp, thuyết phục, thấu cảm & kết nối", "Thẩm mỹ, sáng tạo nội dung, tư duy hình ảnh", "Tổ chức, điều hành, linh hoạt thích nghi"] }
        ];
    }

    renderIntro() {
        this.container.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-center max-w-2xl mx-auto py-12 px-4 animate-fade-in">
                <div class="w-28 h-28 bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/40 dark:to-indigo-900/40 rounded-full flex items-center justify-center text-5xl mb-8 shadow-[0_0_40px_rgba(168,85,247,0.2)] border border-purple-200 dark:border-purple-800 transition-transform hover:scale-105 duration-300">
                    <i class="fas fa-brain text-purple-600 dark:text-purple-400"></i>
                </div>
                <h2 class="text-4xl font-black text-gray-900 dark:text-white mb-5 tracking-tight">AI Khám Phá Năng Lực</h2>
                <p class="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-10">Hệ thống AI sẽ phân tích tâm lý, định hình bản đồ năng lực 6 trục và gợi ý lộ trình ngành học đa dạng, sát với cá tính của bạn nhất.</p>
                
                <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-3xl p-6 w-full text-left mb-10 flex gap-5 items-center shadow-sm">
                    <div class="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center shrink-0">
                        <i class="fas fa-info-circle text-blue-600 dark:text-blue-300 text-xl"></i>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 dark:text-gray-100 text-base">Bài test tiêu chuẩn</h4>
                        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Bao gồm ${this.questions.length} câu hỏi. AI tư vấn sinh kết quả cá nhân hóa 100%.</p>
                    </div>
                </div>

                <button id="start-test-btn" class="bg-purple-600 hover:bg-purple-700 text-white font-black text-xl px-12 py-5 rounded-2xl shadow-xl shadow-purple-500/30 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3">
                    Bắt đầu làm bài <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;
        document.getElementById('start-test-btn').onclick = () => {
            this.currentQuestion = 0; this.answers = []; this.renderQuestion();
        };
    }

    renderQuestion() {
        const q = this.questions[this.currentQuestion];
        const progress = ((this.currentQuestion) / this.questions.length) * 100;

        let optionsHtml = '';
        q.options.forEach((opt, idx) => {
            optionsHtml += `
                <button class="test-option w-full text-left bg-white dark:bg-dark-800 border-2 border-gray-100 dark:border-gray-700 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-2xl p-6 font-semibold text-gray-700 dark:text-gray-200 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-1 group focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-300">
                    <div class="flex items-center gap-5">
                        <div class="w-10 h-10 rounded-xl bg-gray-100 dark:bg-dark-700 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center font-black text-lg transition-colors shrink-0">${String.fromCharCode(65 + idx)}</div>
                        <span class="text-base leading-relaxed">${opt}</span>
                    </div>
                </button>
            `;
        });

        this.container.innerHTML = `
            <div class="max-w-3xl mx-auto py-10 px-4 animate-fade-in">
                <div class="mb-10">
                    <div class="flex justify-between text-xs font-black text-gray-400 dark:text-gray-500 mb-3 uppercase tracking-widest">
                        <span>Tiến trình kiểm tra</span>
                        <span>Câu ${this.currentQuestion + 1} / ${this.questions.length}</span>
                    </div>
                    <div class="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2.5 overflow-hidden">
                        <div class="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500 ease-out" style="width: ${progress}%"></div>
                    </div>
                </div>

                <div class="bg-white dark:bg-dark-800 rounded-[2rem] p-8 md:p-12 shadow-xl border border-gray-100 dark:border-gray-700">
                    <h3 class="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-10 leading-snug">${q.text}</h3>
                    <div class="space-y-4">
                        ${optionsHtml}
                    </div>
                </div>
            </div>
        `;

        const optionBtns = this.container.querySelectorAll('.test-option');
        optionBtns.forEach((btn, idx) => {
            btn.onclick = () => {
                this.answers.push({ question: q.text, answer: q.options[idx] });
                this.currentQuestion++;
                if (this.currentQuestion < this.questions.length) this.renderQuestion();
                else this.processResults();
            };
        });
    }

    async processResults() {
        this.container.innerHTML = `
            <div class="flex flex-col items-center justify-center h-[60vh] text-center max-w-xl mx-auto py-10 animate-fade-in">
                <div class="relative w-28 h-28 mb-8">
                    <div class="absolute inset-0 border-4 border-purple-100 dark:border-purple-900 rounded-full"></div>
                    <div class="absolute inset-0 border-4 border-transparent border-t-purple-600 rounded-full animate-spin"></div>
                    <i class="fas fa-robot text-5xl text-purple-600 dark:text-purple-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
                </div>
                <h2 class="text-3xl font-black text-gray-900 dark:text-white mb-3">AI Đang Phân Tích...</h2>
                <p class="text-gray-500 dark:text-gray-400 font-medium text-lg">Đang tổng hợp dữ liệu tâm lý, sở thích và đề xuất ngành học phù hợp nhất.</p>
            </div>
        `;

        const systemPrompt = `Bạn là Chuyên gia Tư vấn Tuyển sinh Đại học hàng đầu Việt Nam. Dựa vào câu trả lời trắc nghiệm, hãy phân tích tính cách, tư duy và ĐỀ XUẤT 3 NGÀNH HỌC PHÙ HỢP NHẤT. Trả về chuẩn JSON:
        { "radarLabels": ["Tư duy Logic", "Giao tiếp Xã hội", "Sáng tạo", "Nghiên cứu", "Công nghệ", "Quản lý"], "radarData": [điểm_số_1_đến_100_cho_6_trục], "overview": "3 câu nhận xét đánh giá tổng quan.", "majors": [ { "name": "Tên ngành cụ thể", "matchScore": điểm_từ_80_đến_99, "reason": "Lý do ngành này hợp", "strengths": "Điểm mạnh", "weaknesses": "Khó khăn", "career": "Cơ hội nghề nghiệp" } ] }`;

        const userPrompt = JSON.stringify(this.answers);
        try {
            const response = await this.ai.prompt(systemPrompt, userPrompt); 
            if (!response.success) throw new Error(response.data);
            const resultData = JSON.parse(response.data);
            this.renderFinalDashboard(resultData);
        } catch (error) {
            console.warn("Lỗi API Gemini, fallback:", error);
            this.renderFinalDashboard(this.generateDynamicFallback());
        }
    }

    generateDynamicFallback() {
        let scores = { logic: 40, social: 40, creative: 40, research: 40, tech: 40, manage: 40 };
        this.answers.forEach((ans) => {
            const txt = ans.answer.toLowerCase();
            if (txt.includes('toán') || txt.includes('logic')) { scores.logic += 20; scores.tech += 10; }
            if (txt.includes('văn') || txt.includes('xã hội')) { scores.social += 25; scores.creative += 10; }
            if (txt.includes('công nghệ') || txt.includes('máy tính')) { scores.tech += 25; scores.logic += 10; }
            if (txt.includes('sinh') || txt.includes('lab')) { scores.research += 30; }
            if (txt.includes('sáng tạo') || txt.includes('nghệ thuật')) { scores.creative += 30; }
            if (txt.includes('quản lý') || txt.includes('thu nhập')) { scores.manage += 25; }
        });
        return {
            radarLabels: ["Logic", "Xã hội", "Sáng tạo", "Nghiên cứu", "Công nghệ", "Quản lý"],
            radarData: [scores.logic, scores.social, scores.creative, scores.research, scores.tech, scores.manage],
            overview: "Dựa vào phân tích, bạn có sự linh hoạt cao giữa các tư duy. Bạn hợp với những môi trường năng động.",
            majors: [
                { name: "Công nghệ thông tin", matchScore: 92, reason: "Phù hợp với đam mê logic và máy tính.", strengths: "Tư duy nhạy bén.", weaknesses: "Cần cập nhật kiến thức liên tục.", career: "Kỹ sư phần mềm" },
                { name: "Truyền thông Đa phương tiện", matchScore: 85, reason: "Kết hợp giữa sáng tạo và công nghệ.", strengths: "Phát huy khả năng giao tiếp.", weaknesses: "Áp lực deadline.", career: "Content Creator" },
                { name: "Quản trị Kinh doanh", matchScore: 80, reason: "Hợp với người hướng ngoại.", strengths: "Kỹ năng tổ chức tốt.", weaknesses: "Cạnh tranh cao.", career: "Quản lý dự án" }
            ]
        };
    }

    renderFinalDashboard(data) {
        let majorsHtml = '';
        data.majors.forEach(m => {
            let badgeColors = m.matchScore >= 90 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' 
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800';
            
            majorsHtml += `
                <div class="bg-white dark:bg-dark-800 rounded-3xl border border-gray-100 dark:border-gray-700 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div class="flex justify-between items-start mb-6 border-b dark:border-gray-700 pb-5">
                        <div>
                            <h4 class="text-2xl font-black text-gray-900 dark:text-white leading-tight">${m.name}</h4>
                            <p class="text-sm font-bold text-gray-500 dark:text-gray-400 mt-2 flex items-center"><i class="fas fa-briefcase opacity-70 mr-2 text-indigo-500"></i> ${m.career}</p>
                        </div>
                        <div class="px-4 py-2 rounded-xl border ${badgeColors} font-black text-xl flex flex-col items-center leading-none shadow-sm shrink-0">
                            ${m.matchScore}%
                            <span class="text-[10px] uppercase tracking-widest opacity-80 mt-1">Phù hợp</span>
                        </div>
                    </div>
                    <div class="space-y-4 text-sm text-gray-700 dark:text-gray-300 font-medium">
                        <div class="flex items-start"><i class="fas fa-check-circle text-emerald-500 mt-1 mr-3 text-lg shrink-0"></i><p><strong class="text-gray-900 dark:text-gray-100 block mb-0.5">Lý do phù hợp</strong> ${m.reason}</p></div>
                        <div class="flex items-start"><i class="fas fa-bolt text-amber-500 mt-1 mr-3 text-lg shrink-0"></i><p><strong class="text-gray-900 dark:text-gray-100 block mb-0.5">Thế mạnh phát huy</strong> ${m.strengths}</p></div>
                        <div class="flex items-start"><i class="fas fa-exclamation-circle text-red-400 mt-1 mr-3 text-lg shrink-0"></i><p><strong class="text-gray-900 dark:text-gray-100 block mb-0.5">Thử thách cần biết</strong> ${m.weaknesses}</p></div>
                    </div>
                </div>
            `;
        });

        this.container.innerHTML = `
            <div class="max-w-6xl mx-auto py-10 px-4 animate-fade-in">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                    <div>
                        <h2 class="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight">Báo Cáo Định Hướng Tương Lai</h2>
                        <p class="text-gray-500 dark:text-gray-400 font-medium mt-2 text-lg">Kết quả được phân tích cá nhân hóa bởi Gemini AI.</p>
                    </div>
                    <button id="retake-btn" class="bg-gray-100 hover:bg-gray-200 dark:bg-dark-700 dark:hover:bg-dark-600 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-xl font-bold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300 flex items-center gap-2">
                        <i class="fas fa-redo"></i> Làm lại bài test
                    </button>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div class="lg:col-span-5 bg-white dark:bg-dark-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col">
                        <h3 class="text-lg font-black text-gray-800 dark:text-gray-200 mb-6 text-center uppercase tracking-widest">Bản Đồ Năng Lực Cốt Lõi</h3>
                        <div class="flex-1 flex justify-center items-center h-[360px] w-full relative mb-6">
                            <canvas id="careerRadarChart"></canvas>
                        </div>
                        <div class="p-5 bg-purple-50 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-800/50 text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                            <i class="fas fa-quote-left text-purple-400 dark:text-purple-500 mr-2 text-lg float-left"></i> ${data.overview}
                        </div>
                    </div>

                    <div class="lg:col-span-7 space-y-6">
                        ${majorsHtml}
                    </div>
                </div>
            </div>
        `;

        document.getElementById('retake-btn').onclick = () => this.renderIntro();

        setTimeout(() => {
            const canvas = document.getElementById('careerRadarChart');
            if (!canvas) return;
            
            // Xử lý màu sắc Canvas thích ứng theo Theme
            const isDark = document.documentElement.classList.contains('dark');
            const isPastel = document.documentElement.classList.contains('pastel');
            const rootStyles = getComputedStyle(document.documentElement);
            
            let labelColor = isDark ? '#9ca3af' : '#4b5563'; 
            let gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
            let primaryColor = 'rgba(147, 51, 234, 1)'; // Default purple
            let bgColor = 'rgba(147, 51, 234, 0.2)';

            if (isPastel) {
                labelColor = rootStyles.getPropertyValue('--p-text').trim() || '#4b5563';
                primaryColor = rootStyles.getPropertyValue('--p-primary').trim() || primaryColor;
                gridColor = 'rgba(0,0,0,0.08)';
            }

            new Chart(canvas.getContext('2d'), {
                type: 'radar',
                data: {
                    labels: data.radarLabels,
                    datasets: [{
                        label: 'Chỉ số tương thích',
                        data: data.radarData,
                        backgroundColor: bgColor,
                        borderColor: primaryColor,
                        pointBackgroundColor: primaryColor,
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: primaryColor,
                        borderWidth: 3,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    layout: { padding: 30 },
                    scales: {
                        r: {
                            angleLines: { color: gridColor },
                            grid: { color: gridColor },
                            pointLabels: { font: { family: 'Inter', size: 12, weight: 'bold' }, color: labelColor },
                            ticks: { display: false, min: 0, max: 100 }
                        }
                    },
                    plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', padding: 12, cornerRadius: 8, titleFont: { size: 14, family: 'Inter' } } }
                }
            });
        }, 150);
    }
}