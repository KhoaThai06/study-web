// ==========================================
// FILE: mascot-3d-engine.js
// TÍNH NĂNG: Adapter đồng bộ hợp nhất chuyển đổi sang Mascot 2D Hoạt Hình Cao Cấp Chú Cún Lucky
// Đảm bảo tương thích ngược 100% với tất cả các lời gọi hàm Mascot3DEngine cũ
// ==========================================

import { Mascot2DEngine } from './mascot-2d-engine.js';

export { Mascot2DEngine, Mascot2DEngine as Mascot3DEngine };

if (typeof window !== 'undefined') {
    window.Mascot2DEngine = Mascot2DEngine;
    window.Mascot3DEngine = Mascot2DEngine;
}
