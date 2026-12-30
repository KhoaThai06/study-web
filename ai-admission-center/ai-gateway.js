// ==========================================
// FILE: ai-admission-center/ai-gateway.js
// TÍNH NĂNG: Lõi AI Gemini 2.5 Flash (Chỉ phân tích RAG, CẤM Search)
// ==========================================

export class GeminiProvider {
    constructor() {
        this.apiKey = "AQ.Ab8RN6IdG8-oI5uQo_P9hcx1Ltm1An7ygoknOeAI_aS799ricw"; 
        this.model = "gemini-1.5-flash";; 
    }

    async prompt(systemInstruction, userPrompt) {
        try {
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;
            
            const payload = {
                contents: [{ role: "user", parts: [{ text: userPrompt }] }],
                // ĐÃ XÓA TÍNH NĂNG TÌM KIẾM WEB Ở ĐÂY ĐỂ ÉP AI DÙNG DATABASE
                systemInstruction: { parts: [{ text: systemInstruction }] },
                generationConfig: {
                    temperature: 0.0, // Đặt nhiệt độ = 0 để AI trả lời khô khan, chính xác tuyệt đối, không sáng tạo
                    responseMimeType: "application/json"
                }
            };

            const response = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.error?.message || `Lỗi máy chủ Gemini (${response.status})`);
            }

            const data = await response.json();
            
            if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
                let aiText = data.candidates[0].content.parts[0].text;
                aiText = aiText.replace(/```json/gi, '').replace(/```/g, '').trim();
                return { success: true, data: aiText };
            }

            throw new Error("Không nhận được dữ liệu JSON hợp lệ từ AI.");

        } catch (error) {
            console.error("Gemini API Error:", error);
            return { success: false, error: `Lỗi kết nối: ${error.message}` }; 
        }
    }
}

export class GeminiGateway {
    constructor() { this.provider = new GeminiProvider(); }
    async prompt(systemInstruction, userPrompt) { return await this.provider.prompt(systemInstruction, userPrompt); }
}