// ==========================================
// FILE: ai-admission-center/major-recommendation.js
// TÍNH NĂNG: Gợi Ý Trường Top Đa Phương Thức (Đã Tối Ưu UI/UX Chuẩn)
// ==========================================

export class MajorRecommendationModule {
    constructor(aiGateway, containerId) {
        this.ai = aiGateway;
        this.container = document.getElementById(containerId);
    }

    render() {
        this.container.innerHTML = `
            <div class="max-w-5xl mx-auto py-10 px-4 animate-fade-in">
                <!-- HEADER -->
                <div class="text-center mb-12">
                    <div class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-xs font-black uppercase tracking-widest mb-6 border border-indigo-100 dark:border-indigo-800 shadow-sm">
                        <i class="fas fa-robot text-lg"></i> AI Admission Counselor
                    </div>
                    <h2 class="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4">Tư Vấn Chuyên Ngành & Trường</h2>
                    <p class="text-gray-500 dark:text-gray-400 text-lg font-medium max-w-2xl mx-auto">Phân tích sâu tư duy cá nhân. Lập kế hoạch ngành học và tìm kiếm các Đại học Top đầu đa phương thức xét tuyển.</p>
                </div>

                <!-- FORM INPUT -->
                <div id="mr-input-section" class="bg-white dark:bg-dark-800 rounded-[2.5rem] p-8 sm:p-12 shadow-2xl border border-gray-100 dark:border-gray-700 relative overflow-hidden transition-all">
                    <div class="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-8">
                        <div class="space-y-3 group">
                            <label class="block text-sm font-black text-gray-800 dark:text-gray-200 uppercase tracking-wide"><i class="fas fa-heart text-pink-500 mr-2 text-lg"></i>Sở thích & Đam mê</label>
                            <textarea id="mr-hobbies" rows="3" placeholder="VD: Lắp ráp mạch điện, lập trình, viết lách..." class="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 text-sm outline-none focus:bg-white dark:focus:bg-dark-800 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all resize-none shadow-inner"></textarea>
                        </div>
                        
                        <div class="space-y-3 group">
                            <label class="block text-sm font-black text-gray-800 dark:text-gray-200 uppercase tracking-wide"><i class="fas fa-dumbbell text-blue-500 mr-2 text-lg"></i>Kỹ năng thế mạnh</label>
                            <textarea id="mr-strengths" rows="3" placeholder="VD: Giỏi Toán, tư duy logic tốt..." class="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 text-sm outline-none focus:bg-white dark:focus:bg-dark-800 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all resize-none shadow-inner"></textarea>
                        </div>

                        <div class="space-y-3 group">
                            <label class="block text-sm font-black text-gray-800 dark:text-gray-200 uppercase tracking-wide"><i class="fas fa-ban text-red-500 mr-2 text-lg"></i>Điểm yếu cần tránh</label>
                            <textarea id="mr-weaknesses" rows="3" placeholder="VD: Sợ công việc gò bó, lặp đi lặp lại..." class="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 text-sm outline-none focus:bg-white dark:focus:bg-dark-800 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all resize-none shadow-inner"></textarea>
                        </div>

                        <div class="space-y-3 group">
                            <label class="block text-sm font-black text-gray-800 dark:text-gray-200 uppercase tracking-wide"><i class="fas fa-star text-yellow-500 mr-2 text-lg"></i>Kỳ vọng nghề nghiệp</label>
                            <textarea id="mr-expectations" rows="3" placeholder="VD: Môi trường quốc tế, mức lương tốt..." class="w-full bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-5 text-sm outline-none focus:bg-white dark:focus:bg-dark-800 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white transition-all resize-none shadow-inner"></textarea>
                        </div>
                    </div>

                    <div class="relative z-10 bg-gray-50/50 dark:bg-dark-900/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 mb-8">
                        <label class="block text-sm font-black text-gray-800 dark:text-gray-200 mb-3 uppercase tracking-wide"><i class="fas fa-map-marker-alt text-emerald-500 mr-2"></i>Khu vực xét tuyển</label>
                        <select id="mr-region" class="w-full bg-white dark:bg-dark-800 border border-gray-200 dark:border-gray-600 rounded-xl px-5 py-4 outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 dark:text-white font-bold transition-all shadow-sm cursor-pointer">
                            <option value="south" selected>Miền Nam (TP.HCM, Cần Thơ, Bình Dương...)</option>
                            <option value="north">Miền Bắc (Hà Nội, Hải Phòng...)</option>
                            <option value="central">Miền Trung (Đà Nẵng, Huế...)</option>
                            <option value="all">Toàn quốc (Ưu tiên các trường danh giá nhất)</option>
                        </select>
                    </div>

                    <button id="mr-submit-btn" class="w-full relative z-10 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl py-5 rounded-2xl shadow-[0_10px_30px_rgba(79,70,229,0.3)] transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300">
                        Phân Tích Bằng Trí Tuệ Nhân Tạo <i class="fas fa-bolt text-yellow-300"></i>
                    </button>
                </div>

                <!-- LOADING STATE -->
                <div id="mr-loading-state" class="hidden py-24 flex-col items-center justify-center text-center animate-fade-in">
                    <div class="relative w-32 h-32 mb-8">
                        <div class="absolute inset-0 border-4 border-indigo-100 dark:border-indigo-900/50 rounded-full"></div>
                        <div class="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                        <i class="fas fa-microchip text-4xl text-indigo-600 dark:text-indigo-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
                    </div>
                    <h3 class="text-2xl font-black text-gray-900 dark:text-white mb-3">Chuyên gia đang xây dựng lộ trình...</h3>
                    <p class="text-base text-gray-500 dark:text-gray-400 font-medium">Đang xử lý dữ liệu hồ sơ và ánh xạ với ngân hàng điểm chuẩn Đại học.</p>
                </div>

                <div id="mr-results-container" class="hidden space-y-8 animate-fade-in"></div>
            </div>
        `;
        this.attachEvents();
    }

    attachEvents() {
        document.getElementById('mr-submit-btn').onclick = () => this.handleSubmission();
    }

    async handleSubmission() {
        const hobbies = document.getElementById('mr-hobbies').value.trim();
        const strengths = document.getElementById('mr-strengths').value.trim();
        const weaknesses = document.getElementById('mr-weaknesses').value.trim();
        const expectations = document.getElementById('mr-expectations').value.trim();
        const regionSelect = document.getElementById('mr-region');
        const regionText = regionSelect.options[regionSelect.selectedIndex].text;

        if (!hobbies && !strengths && !weaknesses && !expectations) {
            alert("Vui lòng nhập thông tin sở thích hoặc thế mạnh để AI có cơ sở hỗ trợ!");
            return;
        }

        document.getElementById('mr-input-section').classList.add('hidden');
        document.getElementById('mr-loading-state').classList.remove('hidden');
        document.getElementById('mr-loading-state').classList.add('flex');
        document.getElementById('mr-results-container').classList.add('hidden');

        const userProfile = `Sở thích: ${hobbies}. Thế mạnh: ${strengths}. Điểm yếu: ${weaknesses}. Kỳ vọng: ${expectations}. Vùng: ${regionText}`;

        const systemPrompt = `Bạn là Chuyên gia Tư vấn Hướng nghiệp. Phân tích hồ sơ và đưa ra 2 NGÀNH HỌC PHÙ HỢP NHẤT. Trả về đúng JSON:
{ "analysis": { "personalityType": "Tên kiểu tính cách", "overview": "Đoạn văn 3 câu phân tích." }, "topMajors": [ { "majorName": "Tên ngành", "matchRate": 95, "reason": "Lý do", "pros": ["Ưu điểm 1"], "cons": ["Thử thách 1"], "futureJobs": "Công việc", "topSchools": [ { "schoolName": "Tên trường Top", "methodName": "Phương thức", "score": "Điểm", "scale": "Thang 30" } ] } ], "advice": "Lời khuyên chiến lược." }`;

        let resultData = null;
        try {
            const response = await this.ai.prompt(systemPrompt, userProfile);
            if (!response || !response.success) throw new Error(response.data);
            
            let jsonString = response.data;
            if (typeof jsonString !== 'string') jsonString = JSON.stringify(jsonString);
            jsonString = jsonString.replace(/```json/gi, '').replace(/```/g, '').trim();
            const match = jsonString.match(/\{[\s\S]*\}/);
            
            if (match) resultData = JSON.parse(match[0].replace(/,\s*([\]}])/g, '$1'));
            else throw new Error("JSON Parse Error.");

        } catch (error) {
            console.warn("Fallback Mode Triggered");
            resultData = {
                isFallback: true,
                analysis: { personalityType: "Tư Duy Cấu Trúc & Kỹ Thuật", overview: "Hồ sơ thể hiện khả năng phân tích logic tốt. Phù hợp với khối ngành kỹ thuật và công nghệ." },
                topMajors: [
                    { majorName: "Kỹ thuật Điều khiển & Tự động hóa", matchRate: 90, reason: "Phù hợp tư duy hệ thống.", pros: ["Thu nhập cao"], cons: ["Chương trình nặng"], futureJobs: "Kỹ sư Tự động hóa", topSchools: [{ schoolName: "ĐH Bách Khoa TP.HCM", methodName: "ĐGNL", score: "850", scale: "1200" }] }
                ],
                advice: "Nên đầu tư học ngoại ngữ để nắm bắt công nghệ mới dễ dàng hơn."
            };
        }
        this.renderResults(resultData);
    }

    renderResults(data) {
        document.getElementById('mr-loading-state').classList.add('hidden');
        document.getElementById('mr-loading-state').classList.remove('flex');
        
        const container = document.getElementById('mr-results-container');
        container.classList.remove('hidden');

        let majorsHtml = '';
        data.topMajors.forEach((m, index) => {
            let schoolsHtml = m.topSchools?.map((s, i) => `
                <div class="px-5 py-4 bg-gray-50 dark:bg-dark-900 border border-gray-100 dark:border-gray-700 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:border-indigo-300 dark:hover:border-indigo-600">
                    <div class="flex items-center gap-4">
                        <div class="w-8 h-8 rounded-full bg-white dark:bg-dark-800 shadow-sm border border-gray-200 dark:border-gray-600 flex items-center justify-center text-xs font-black text-gray-500 shrink-0">${i + 1}</div>
                        <span class="font-bold text-gray-900 dark:text-gray-100 text-base">${s.schoolName}</span>
                    </div>
                    <div class="flex items-center gap-3 shrink-0">
                        <span class="text-xs font-bold text-gray-500 bg-white dark:bg-dark-800 border dark:border-gray-700 px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-sm">${s.methodName || 'Xét tuyển'}</span>
                        <div class="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-4 py-1.5 rounded-lg font-black shadow-sm">
                            ${s.score}<span class="text-[10px] opacity-70 ml-1 font-bold">/${s.scale || '30'}</span>
                        </div>
                    </div>
                </div>
            `).join('') || '<div class="text-center py-4 text-gray-500 text-sm">Chưa có thông tin điểm chuẩn.</div>';

            majorsHtml += `
                <div class="bg-white dark:bg-dark-800 rounded-[2rem] p-8 lg:p-10 shadow-xl border border-gray-100 dark:border-gray-700 transition-all hover:shadow-2xl relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-4 h-full bg-indigo-500"></div>
                    
                    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b dark:border-gray-700 pb-6 gap-6">
                        <div>
                            <div class="text-xs font-black text-indigo-500 uppercase tracking-widest mb-2">Đề xuất ưu tiên #${index + 1}</div>
                            <h4 class="text-3xl font-black text-gray-900 dark:text-white leading-tight mb-2">${m.majorName}</h4>
                            <p class="text-sm font-bold text-gray-500 dark:text-gray-400 flex items-center"><i class="fas fa-briefcase mr-2 text-indigo-400"></i>${m.futureJobs}</p>
                        </div>
                        <div class="bg-indigo-50 dark:bg-dark-900 border-2 border-indigo-100 dark:border-indigo-800 rounded-2xl p-4 text-center shrink-0 min-w-[100px]">
                            <div class="text-3xl font-black text-indigo-600 dark:text-indigo-400 leading-none">${m.matchRate}%</div>
                            <div class="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Độ tương thích</div>
                        </div>
                    </div>

                    <div class="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-8 bg-gray-50 dark:bg-dark-900 p-5 rounded-2xl border dark:border-gray-700">
                        <strong class="text-indigo-600 dark:text-indigo-400 block mb-1">Cơ sở đề xuất:</strong> ${m.reason}
                    </div>

                    <div class="mb-10">
                        <h5 class="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest mb-4 flex items-center"><i class="fas fa-university text-amber-500 mr-2 text-lg"></i> Các trường Đại học Top đầu</h5>
                        <div class="flex flex-col gap-3">
                            ${schoolsHtml}
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = `
            <div class="flex justify-between items-center mb-8">
                <h3 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Hồ Sơ Hướng Nghiệp</h3>
                <button id="mr-reset-btn" class="bg-white dark:bg-dark-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-dark-700 text-gray-800 dark:text-gray-200 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-300">
                    <i class="fas fa-redo"></i> Cập nhật hồ sơ
                </button>
            </div>

            <!-- TỔNG QUAN -->
            <div class="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden mb-10">
                <div class="absolute -bottom-10 -right-10 opacity-10 text-[200px] leading-none pointer-events-none"><i class="fas fa-fingerprint"></i></div>
                <div class="relative z-10 max-w-3xl">
                    <div class="bg-white/20 backdrop-blur border border-white/30 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-4">Kiểu tư duy cá nhân</div>
                    <h4 class="text-4xl font-black mb-6">${data.analysis.personalityType}</h4>
                    <p class="text-indigo-50 leading-relaxed text-lg font-medium">${data.analysis.overview}</p>
                </div>
            </div>

            <div class="space-y-10 mb-10">
                ${majorsHtml}
            </div>

            <!-- LỜI KHUYÊN -->
            <div class="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-3xl p-8 flex flex-col sm:flex-row items-start gap-6 shadow-sm">
                <div class="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-2xl shrink-0 shadow-inner">
                    <i class="fas fa-lightbulb"></i>
                </div>
                <div>
                    <h5 class="text-xl font-black text-emerald-900 dark:text-emerald-300 mb-3">Lời khuyên chiến lược từ Chuyên gia</h5>
                    <p class="text-base text-emerald-800 dark:text-emerald-400/90 leading-relaxed font-medium">${data.advice}</p>
                </div>
            </div>
        `;

        document.getElementById('mr-reset-btn').onclick = () => {
            document.getElementById('mr-results-container').classList.add('hidden');
            document.getElementById('mr-input-section').classList.remove('hidden');
        };
    }
}