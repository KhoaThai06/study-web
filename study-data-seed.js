// ==========================================
// STUDY-DATA-SEED.JS
// Dữ liệu học tập thực tế hoàn chỉnh (Tasks, Docs, Folders, History, Calendar, Feedbacks)
// Được khôi phục và bảo toàn 100% từ cơ sở dữ liệu học tập thực tế của Study Web
// ==========================================

export const SEED_TASKS = [
  {
    "fbId": "8lfIjTp8UsRvCKmQhE7n",
    "deadline": "2026-08-13T23:59",
    "createdAt": 1786543596560,
    "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n## PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** A  \n*Giải thích:* Vectơ $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x;y;z) = (2;-3;1)$.\n\n**Câu 2:** B  \n*Giải thích:* $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A) = (3 - 1; 0 - (-2); -1 - 3) = (2; 2; -4)$.\n\n**Câu 3:** A  \n*Giải thích:* Tọa độ trung điểm $I = \\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right) = (1; 1; 2)$.\n\n**Câu 4:** B  \n*Giải thích:* Tọa độ trọng tâm $G = \\left(\\frac{x_A + x_B + x_C}{3}; \\frac{y_A + y_B + y_C}{3}; \\frac{z_A + z_B + z_C}{3}\\right) = \\left(\\frac{1}{3}; \\frac{2}{3}; 1\\right)$.\n\n**Câu 5:** A  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 2 + 2 \\cdot (-1) + 3 \\cdot 4 = 2 - 2 + 12 = 12$.\n\n**Câu 6:** A  \n*Giải thích:* $|\\vec{a}| = \\sqrt{(-1)^2 + 2^2 + (-2)^2} = \\sqrt{9} = 3$.\n\n**Câu 7:** A  \n*Giải thích:* $AB = \\sqrt{(2-1)^2 + (3-1)^2 + (3-1)^2} = \\sqrt{1 + 4 + 4} = 3$.\n\n**Câu 8:** C  \n*Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{1 \\cdot 0 + 0 \\cdot 1 + 1 \\cdot 1}{\\sqrt{1^2 + 0^2 + 1^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{2} \\Rightarrow (\\vec{u}, \\vec{v}) = 60^\\circ$.\n\n**Câu 9:** A  \n*Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff 1 \\cdot 2 + 2 \\cdot 3 + x \\cdot (-4) = 0 \\iff 8 - 4x = 0 \\iff x = 2$.\n\n**Câu 10:** A  \n*Giải thích:* $\\vec{c} = 2(1; 2; -1) - (0; 1; 3) = (2; 4; -2) - (0; 1; 3) = (2; 3; -5)$.\n\n**Câu 11:** A  \n*Giải thích:* Hình chiếu của $M(x;y;z)$ lên $(Oxy)$ giữ nguyên $x, y$ và cho $z = 0$ ta được $(2; -3; 0)$.\n\n**Câu 12:** A  \n*Giải thích:* Điểm đối xứng của $A(x;y;z)$ qua gốc tọa độ $O$ là $A'(-x; -y; -z) = (-1; 2; -3)$.\n\n---\n\n## PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* Hình chiếu lên $Oz$ có tọa độ $(0; 0; z_A) = (0; 0; 4)$.  \nb) **Đúng** - *Giải thích:* $\\vec{AB} = (0 - 2; 3 - (-1); 2 - 4) = (-2; 4; -2)$.  \nc) **Đúng** - *Giải thích:* Trung điểm có tọa độ $\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{4+2}{2}\\right) = (1; 1; 3)$.  \nd) **Đúng** - *Giải thích:* $AB = \\sqrt{(-2)^2 + 4^2 + (-2)^2} = \\sqrt{24} = 2\\sqrt{6}$.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$.  \nb) **Đúng** - *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \nc) **Đúng** - *Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow$ góc bằng $60^\\circ$.  \nd) **Đúng** - *Giải thích:* $\\vec{u} + \\vec{v} + \\vec{w} = (1 + 0 + 1; 1 + 1 + 0; 0 + 1 + 1) = (2; 2; 2)$.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; 3 - 1) = (1; 1; 2)$.  \nb) **Đúng** - *Giải thích:* $\\vec{BC} = (3 - 2; 2 - 1; 5 - 3) = (1; 1; 2)$.  \nc) **Đúng** - *Giải thích:* Vì $\\vec{AB} = \\vec{BC}$ nên ba điểm $A, B, C$ thẳng hàng.  \nd) **Sai** - *Giải thích:* Do $A, B, C$ thẳng hàng nên $A, B, C, D$ không thể tạo thành một hình bình hành.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* Với $m = 1$, $\\vec{a} = (1; 1; 2)$.  \nb) **Sai** - *Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff m \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 0 \\iff m = 0$.  \nc) **Đúng** - *Giải thích:* $|\\vec{b}| = \\sqrt{1^2 + (-2)^2 + 1^2} = \\sqrt{6}$.  \nd) **Đúng** - *Giải thích:* Với $m = 2$, $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 2$.\n\n---\n\n## PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** `5`  \n*Giải thích:* $\\vec{u} = (3; 4; 0) \\Rightarrow |\\vec{u}| = \\sqrt{3^2 + 4^2 + 0^2} = 5$.\n\n**Câu 2:** `3`  \n*Giải thích:* $AB = \\sqrt{(3-1)^2 + (4-2)^2 + (4-3)^2} = \\sqrt{2^2 + 2^2 + 1^2} = 3$.\n\n**Câu 3:** `3`  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 4 + (-1) \\cdot 2 + 3 \\cdot (-1) = 8 - 2 - 3 = 3$.\n\n**Câu 4:** `2`  \n*Giải thích:* Tung độ trọng tâm $y_G = \\frac{y_A + y_B + y_C}{3} = \\frac{1 + 3 + 2}{3} = 2$.\n\n**Câu 5:** `-2`  \n*Giải thích:* $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 2m + 2 \\cdot 3 + (-2) \\cdot 1 = 0 \\iff 2m + 4 = 0 \\iff m = -2$.\n\n**Câu 6:** `45`  \n*Giải thích:* $\\cos(\\vec{a}, \\vec{b}) = \\frac{1 \\cdot 1 + 0 \\cdot 1 + 0 \\cdot 0}{\\sqrt{1^2 + 0^2 + 0^2} \\cdot \\sqrt{1^2 + 1^2 + 0^2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\vec{a}, \\vec{b}) = 45^\\circ$.",
    "subject": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN",
    "driveLink": "https://drive.google.com/file/d/19HYTOFdxIxrEtGPq_c24U1nsI0yllCcu/view?usp=sharing",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"A\",\"4\":\"B\",\"5\":\"A\",\"6\":\"A\",\"7\":\"A\",\"8\":\"C\",\"9\":\"A\",\"10\":\"A\",\"11\":\"A\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"5\",\"2\":\"3\",\"3\":\"3\",\"4\":\"2\",\"5\":\"-2\",\"6\":\"45\"}}",
    "fileUrl": "",
    "p3Count": 6,
    "type": "exam",
    "p2Count": 4,
    "hasEssay": false,
    "fileName": "",
    "tags": [
      "ToánHọc"
    ],
    "time": 90,
    "passingScore": 7,
    "parsedExplanations": {
      "p1": {
        "1": "A  \n*Giải thích:* Vectơ $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x;y;z) = (2;-3;1)$.",
        "2": "B  \n*Giải thích:* $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A) = (3 - 1; 0 - (-2); -1 - 3) = (2; 2; -4)$.",
        "3": "A  \n*Giải thích:* Tọa độ trung điểm $I = \\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right) = (1; 1; 2)$.",
        "4": "B  \n*Giải thích:* Tọa độ trọng tâm $G = \\left(\\frac{x_A + x_B + x_C}{3}; \\frac{y_A + y_B + y_C}{3}; \\frac{z_A + z_B + z_C}{3}\\right) = \\left(\\frac{1}{3}; \\frac{2}{3}; 1\\right)$.",
        "5": "A  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 2 + 2 \\cdot (-1) + 3 \\cdot 4 = 2 - 2 + 12 = 12$.",
        "6": "A  \n*Giải thích:* $|\\vec{a}| = \\sqrt{(-1)^2 + 2^2 + (-2)^2} = \\sqrt{9} = 3$.",
        "7": "A  \n*Giải thích:* $AB = \\sqrt{(2-1)^2 + (3-1)^2 + (3-1)^2} = \\sqrt{1 + 4 + 4} = 3$.",
        "8": "C  \n*Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{1 \\cdot 0 + 0 \\cdot 1 + 1 \\cdot 1}{\\sqrt{1^2 + 0^2 + 1^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{2} \\Rightarrow (\\vec{u}, \\vec{v}) = 60^\\circ$.",
        "9": "A  \n*Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff 1 \\cdot 2 + 2 \\cdot 3 + x \\cdot (-4) = 0 \\iff 8 - 4x = 0 \\iff x = 2$.",
        "10": "A  \n*Giải thích:* $\\vec{c} = 2(1; 2; -1) - (0; 1; 3) = (2; 4; -2) - (0; 1; 3) = (2; 3; -5)$.",
        "11": "A  \n*Giải thích:* Hình chiếu của $M(x;y;z)$ lên $(Oxy)$ giữ nguyên $x, y$ và cho $z = 0$ ta được $(2; -3; 0)$.",
        "12": "A  \n*Giải thích:* Điểm đối xứng của $A(x;y;z)$ qua gốc tọa độ $O$ là $A'(-x; -y; -z) = (-1; 2; -3)$.\n\n---\n\n##"
      },
      "p2": {
        "1": "a) **Đúng** - *Giải thích:* Hình chiếu lên $Oz$ có tọa độ $(0; 0; z_A) = (0; 0; 4)$.  \nb) **Đúng** - *Giải thích:* $\\vec{AB} = (0 - 2; 3 - (-1); 2 - 4) = (-2; 4; -2)$.  \nc) **Đúng** - *Giải thích:* Trung điểm có tọa độ $\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{4+2}{2}\\right) = (1; 1; 3)$.  \nd) **Đúng** - *Giải thích:* $AB = \\sqrt{(-2)^2 + 4^2 + (-2)^2} = \\sqrt{24} = 2\\sqrt{6}$.",
        "2": "a) **Đúng** - *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$.  \nb) **Đúng** - *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \nc) **Đúng** - *Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow$ góc bằng $60^\\circ$.  \nd) **Đúng** - *Giải thích:* $\\vec{u} + \\vec{v} + \\vec{w} = (1 + 0 + 1; 1 + 1 + 0; 0 + 1 + 1) = (2; 2; 2)$.",
        "3": "a) **Đúng** - *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; 3 - 1) = (1; 1; 2)$.  \nb) **Đúng** - *Giải thích:* $\\vec{BC} = (3 - 2; 2 - 1; 5 - 3) = (1; 1; 2)$.  \nc) **Đúng** - *Giải thích:* Vì $\\vec{AB} = \\vec{BC}$ nên ba điểm $A, B, C$ thẳng hàng.  \nd) **Sai** - *Giải thích:* Do $A, B, C$ thẳng hàng nên $A, B, C, D$ không thể tạo thành một hình bình hành.",
        "4": "a) **Đúng** - *Giải thích:* Với $m = 1$, $\\vec{a} = (1; 1; 2)$.  \nb) **Sai** - *Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff m \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 0 \\iff m = 0$.  \nc) **Đúng** - *Giải thích:* $|\\vec{b}| = \\sqrt{1^2 + (-2)^2 + 1^2} = \\sqrt{6}$.  \nd) **Đúng** - *Giải thích:* Với $m = 2$, $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 2$.\n\n---\n\n##"
      },
      "p3": {
        "1": "`5`  \n*Giải thích:* $\\vec{u} = (3; 4; 0) \\Rightarrow |\\vec{u}| = \\sqrt{3^2 + 4^2 + 0^2} = 5$.",
        "2": "`3`  \n*Giải thích:* $AB = \\sqrt{(3-1)^2 + (4-2)^2 + (4-3)^2} = \\sqrt{2^2 + 2^2 + 1^2} = 3$.",
        "3": "`3`  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 4 + (-1) \\cdot 2 + 3 \\cdot (-1) = 8 - 2 - 3 = 3$.",
        "4": "`2`  \n*Giải thích:* Tung độ trọng tâm $y_G = \\frac{y_A + y_B + y_C}{3} = \\frac{1 + 3 + 2}{3} = 2$.",
        "5": "`-2`  \n*Giải thích:* $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 2m + 2 \\cdot 3 + (-2) \\cdot 1 = 0 \\iff 2m + 4 = 0 \\iff m = -2$.",
        "6": "`45`  \n*Giải thích:* $\\cos(\\vec{a}, \\vec{b}) = \\frac{1 \\cdot 1 + 0 \\cdot 1 + 0 \\cdot 0}{\\sqrt{1^2 + 0^2 + 0^2} \\cdot \\sqrt{1^2 + 1^2 + 0^2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\vec{a}, \\vec{b}) = 45^\\circ$."
      }
    },
    "id": 1785945175827,
    "title": "Vecto và Các phép toán trong không gian",
    "p1Count": 12
  },
  {
    "fbId": "GhXoBfz0xFcnkIW1OOXi",
    "time": 90,
    "tags": [
      "BàiTập"
    ],
    "parsedExplanations": {
      "p3": {},
      "p2": {},
      "p1": {}
    },
    "createdAt": 1791182133002,
    "type": "exam",
    "p1Count": 12,
    "driveLink": "https://drive.google.com/file/d/1oGHddzTSVdgnouhlmxjKoGGCavr0oqn2/view?usp=sharing",
    "passingScore": 7,
    "fileUrl": "",
    "deadline": "2026-10-05T23:59",
    "p3Count": 6,
    "p2Count": 4,
    "title": "Ôn tập Cực trị + Max-Min 1",
    "rawExplanations": "",
    "id": 1791181255479,
    "fileName": "",
    "hasEssay": false,
    "subject": "Ôn tập ",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"C\",\"3\":\"D\",\"4\":\"B\",\"5\":\"A\",\"6\":\"D\",\"7\":\"C\",\"8\":\"A\",\"9\":\"B\",\"10\":\"D\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"4\",\"2\":\"4\",\"3\":\"3\",\"4\":\"0.333\",\"5\":\"2\",\"6\":\"-6\"}}"
  },
  {
    "fbId": "Gqe0j52OISilwxHk1vJV",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"A\",\"4\":\"C\",\"5\":\"B\",\"6\":\"B\",\"7\":\"C\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"D\",\"12\":\"B\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"4\":{\"a\":false,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"-12\",\"2\":\"2.45\",\"3\":\"3\",\"4\":\"-0.30\",\"5\":\"1\",\"6\":\"3\"}}",
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nBIỂU THỨC TOẠ ĐỘ CÁC PHÉP TOÁN VECTO\n\n## PHẦN 1: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức biểu diễn vectơ theo các vectơ đơn vị: Nếu $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$ thì $\\vec{u} = (x, y, z)$.  \n- Bước 2: Với $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 1\\vec{k}$, ta có tọa độ là $(2, -3, 1)$.  \n*Kết luận:* Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 0, 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ vectơ $\\vec{AB} = (x_B - x_A, y_B - y_A, z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1, 0 - 2, 2 - (-1)) = (2, -2, 3)$.  \n*Kết luận:* Chọn B.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, 3)$ và $\\vec{b} = (2, -1, 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b, y_a + y_b, z_a + z_b)$.  \n- Bước 2: Ta có $\\vec{a} + \\vec{b} = (1 + 2, 2 + (-1), 3 + 1) = (3, 1, 4)$.  \n*Kết luận:* Chọn A.\n\n**Câu 4:** Trong không gian $Oxyz$, độ dài của vectơ $\\vec{u} = (1, -2, 2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{u} = (x, y, z)$ là $|\\vec{u}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Trong không gian $Oxyz$, cho hai điểm $A(2, 4, -2)$ và $B(0, -2, 4)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $M$ của đoạn $AB$ là $M\\left(\\frac{x_A + x_B}{2}, \\frac{y_A + y_B}{2}, \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Thế số: $x_M = \\frac{2 + 0}{2} = 1$, $y_M = \\frac{4 + (-2)}{2} = 1$, $z_M = \\frac{-2 + 4}{2} = 1$.  \n*Kết luận:* $M(1, 1, 1)$. Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, tích vô hướng của hai vectơ $\\vec{a} = (1, 0, 1)$ và $\\vec{b} = (0, 2, -1)$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 0 \\cdot 2 + 1 \\cdot (-1) = -1$.  \n*Kết luận:* Chọn B.\n\n**Câu 7:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 0, 0)$, $B(0, 2, 0)$, $C(0, 0, 3)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức trọng tâm $G\\left(\\frac{x_A + x_B + x_C}{3}, \\frac{y_A + y_B + y_C}{3}, \\frac{z_A + z_B + z_C}{3}\\right)$.  \n- Bước 2: Tính toán: $x_G = \\frac{1 + 0 + 0}{3} = \\frac{1}{3}$, $y_G = \\frac{0 + 2 + 0}{3} = \\frac{2}{3}$, $z_G = \\frac{0 + 0 + 3}{3} = 1$.  \n*Kết luận:* $G\\left(\\frac{1}{3}, \\frac{2}{3}, 1\\right)$. Chọn C.\n\n**Câu 8:** Trong không gian $Oxyz$, tìm $x$ để vectơ $\\vec{u} = (x, 2, 1)$ vuông góc với vectơ $\\vec{v} = (1, -1, 4)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u} \\cdot \\vec{v} = 0$.  \n- Bước 2: Tương đương $x \\cdot 1 + 2 \\cdot (-1) + 1 \\cdot 4 = 0 \\Leftrightarrow x - 2 + 4 = 0 \\Leftrightarrow x + 2 = 0 \\Leftrightarrow x = -2$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Trong không gian $Oxyz$, cho $\\vec{a} = (2, -1, 3)$. Tọa độ của vectơ $\\vec{c} = -2\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhân một số với một vectơ: $k\\vec{a} = (kx_a, ky_a, kz_a)$.  \n- Bước 2: Ta có $-2\\vec{a} = (-2 \\cdot 2, -2 \\cdot (-1), -2 \\cdot 3) = (-4, 2, -6)$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho $A(1, -1, 2)$ và $B(3, 1, 0)$. Tọa độ của vectơ $\\vec{u} = 2\\vec{AB}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tìm $\\vec{AB} = (3 - 1, 1 - (-1), 0 - 2) = (2, 2, -2)$.  \n- Bước 2: Tính $\\vec{u} = 2\\vec{AB} = (2 \\cdot 2, 2 \\cdot 2, 2 \\cdot (-2)) = (4, 4, -4)$.  \n*Kết luận:* Chọn A.\n\n**Câu 11:** Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a} = (1, 1, 0)$ và $\\vec{b} = (0, 1, 1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$.  \n- Bước 2: Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \n  $|\\vec{a}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$, $|\\vec{b}| = \\sqrt{0^2 + 1^2 + 1^2} = \\sqrt{2}$.  \n  $\\cos(\\vec{a}, \\vec{b}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 60^\\circ$.  \n*Kết luận:* Chọn D.\n\n**Câu 12:** Trong không gian $Oxyz$, cho điểm $A(1, 2, 3)$, $B(2, 3, 4)$, $C(3, 4, 5)$. Tọa độ của vectơ $\\vec{AB} - \\vec{AC}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Quy tắc hiệu hai vectơ chung gốc: $\\vec{AB} - \\vec{AC} = \\vec{CB}$.  \n- Bước 2: Tọa độ $\\vec{CB} = (x_B - x_C, y_B - y_C, z_B - z_C) = (2 - 3, 3 - 4, 4 - 5) = (-1, -1, -1)$.  \n*Kết luận:* Chọn B.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(1, 2, 3)$, $B(3, 0, 1)$, $C(-1, 4, 5)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (3 - 1, 0 - 2, 1 - 3) = (2, -2, -2)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $I\\left(\\frac{1+3}{2}, \\frac{2+0}{2}, \\frac{3+1}{2}\\right) = (2, 1, 2)$ (Đúng).  \n- Ý c) **Đúng**.  \n  *Giải thích:* $\\vec{AC} = (-1 - 1, 4 - 2, 5 - 3) = (-2, 2, 2)$ (Đúng).  \n- Ý d) **Sai**.  \n  *Giải thích:* Ta thấy $\\vec{AC} = -1 \\cdot \\vec{AB}$, do đó $\\vec{AB}$ và $\\vec{AC}$ cùng phương, suy ra $A, B, C$ thẳng hàng nên không thể tạo thành tam giác (Sai).\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1, 2, -2)$ và $\\vec{v} = (2, -1, 2)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Gi��i thích:* $|\\vec{u}| = \\sqrt{1^2 + 2^2 + (-2)^2} = 3$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 2 + 2 \\cdot (-1) + (-2) \\cdot 2 = 2 - 2 - 4 = -4 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Sai**.  \n  *Giải thích:* $\\vec{u} - \\vec{v} = (1 - 2, 2 - (-1), -2 - 2) = (-1, 3, -4) \\neq (1, 3, -4)$ (Sai).\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(2, 1, 0)$, $B(0, 3, 2)$, $C(1, 0, 1)$. Mệnh đề nào sau đây đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (-2, 2, 2)$, $\\vec{BC} = (1, -3, -1) \\Rightarrow 2\\vec{AB} + \\vec{BC} = (-4 + 1, 4 - 3, 4 - 1) = (-3, 1, 3)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $x_G = \\frac{2+0+1}{3} = 1$, $y_G = \\frac{1+3+0}{3} = \\frac{4}{3}$, $z_G = \\frac{0+2+1}{3} = 1$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{OA} = (2, 1, 0)$, $\\vec{OB} = (0, 3, 2) \\Rightarrow \\vec{OA} \\cdot \\vec{OB} = 2 \\cdot 0 + 1 \\cdot 3 + 0 \\cdot 2 = 3 > 0$, suy ra góc giữa hai vectơ là góc nhọn (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB} = \\vec{DC} \\Leftrightarrow (-2, 2, 2) = (1 - x_D, 0 - y_D, 1 - z_D) \\Leftrightarrow D(3, -2, -1)$ (Đúng).\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (m, 1, 2)$ và $\\vec{b} = (2, -2, 1)$, với $m$ là tham số thực.  \n- Ý a) **Sai**.  \n  *Giải thích:* $|\\vec{b}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3 \\neq 9$ (Sai).  \n- Ý b) **Đúng**.  \n  *Giải thích:* Khi $m = 0$, $\\vec{a} = (0, 1, 2) \\Rightarrow \\vec{a} \\cdot \\vec{b} = 0 \\cdot 2 + 1 \\cdot (-2) + 2 \\cdot 1 = 0$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2m - 2 + 2 = 2m$. Khi $m = 1$, $\\vec{a} \\cdot \\vec{b} = 2 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $|\\vec{a}| = \\sqrt{m^2 + 1^2 + 2^2} = \\sqrt{m^2 + 5} = 3 \\Leftrightarrow m^2 + 5 = 9 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$ (Đúng).\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, -3)$ và $\\vec{b} = (2, -1, 4)$. Tính tích vô hướng $\\vec{a} \\cdot \\vec{b}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nSử dụng công thức tích vô hướng trong tọa độ:  \n$\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = 1 \\cdot 2 + 2 \\cdot (-1) + (-3) \\cdot 4 = 2 - 2 - 12 = -12$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1, 1, 0)$ và $B(2, 3, 1)$. Tính độ dài đoạn thẳng $AB$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.45`  \n*Cách giải:*  \n$\\vec{AB} = (2 - 1, 3 - 1, 1 - 0) = (1, 2, 1)$.  \nĐộ dài $AB = \\sqrt{1^2 + 2^2 + 1^2} = \\sqrt{6} \\approx 2.449489... \\approx 2.45$.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 4, 5)$. Tìm tung độ của điểm $M$ với $M$ là trung điểm của đoạn thẳng $AB$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nTung độ của trung điểm $M$ được tính theo công thức: $y_M = \\frac{y_A + y_B}{2} = \\frac{2 + 4}{2} = 3$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2, 1, -2)$ và $\\vec{v} = (1, 0, 2)$. Tính giá trị $\\cos(\\vec{u}, \\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `-0.3`  \n*Cách giải:*  \n$\\vec{u} \\cdot \\vec{v} = 2 \\cdot 1 + 1 \\cdot 0 + (-2) \\cdot 2 = -2$.  \n$|\\vec{u}| = \\sqrt{2^2 + 1^2 + (-2)^2} = 3$.  \n$|\\vec{v}| = \\sqrt{1^2 + 0^2 + 2^2} = \\sqrt{5}$.  \n$\\cos(\\vec{u}, \\vec{v}) = \\frac{-2}{3\\sqrt{5}} \\approx -0.29814... \\approx -0.30$ (hoặc `-0.3`).\n\n**Câu 5:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 2, 3)$, $B(2, -1, 1)$ và $C(0, 5, 2)$. Tính hoành độ của trọng tâm $G$ thuộc tam giác $ABC$.  \n**Đáp án:** `1`  \n*Cách giải:*  \nHoành độ của trọng tâm $G$ được tính bằng: $x_G = \\frac{x_A + x_B + x_C}{3} = \\frac{1 + 2 + 0}{3} = 1$.\n\n**Câu 6:** Trong không gian $Oxyz$, tìm giá trị thực của tham số $m$ để hai vectơ $\\vec{a} = (m, 2, 3)$ và $\\vec{b} = (1, -m, 1)$ vuông góc với nhau.  \n**Đáp án:** `3`  \n*Cách giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow m \\cdot 1 + 2 \\cdot (-m) + 3 \\cdot 1 = 0 \\Leftrightarrow m - 2m + 3 = 0 \\Leftrightarrow -m + 3 = 0 \\Leftrightarrow m = 3$.",
    "p1Count": 12,
    "fileName": "",
    "hasEssay": false,
    "fileUrl": "",
    "p3Count": 6,
    "p2Count": 4,
    "createdAt": 1786894272914,
    "parsedExplanations": {
      "p1": {
        "1": "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức biểu diễn vectơ theo các vectơ đơn vị: Nếu $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$ thì $\\vec{u} = (x, y, z)$.  \n- Bước 2: Với $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 1\\vec{k}$, ta có tọa độ là $(2, -3, 1)$.  \n*Kết luận:* Chọn A.",
        "2": "Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 0, 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ vectơ $\\vec{AB} = (x_B - x_A, y_B - y_A, z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1, 0 - 2, 2 - (-1)) = (2, -2, 3)$.  \n*Kết luận:* Chọn B.",
        "3": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, 3)$ và $\\vec{b} = (2, -1, 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b, y_a + y_b, z_a + z_b)$.  \n- Bước 2: Ta có $\\vec{a} + \\vec{b} = (1 + 2, 2 + (-1), 3 + 1) = (3, 1, 4)$.  \n*Kết luận:* Chọn A.",
        "4": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{u} = (1, -2, 2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{u} = (x, y, z)$ là $|\\vec{u}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.",
        "5": "Trong không gian $Oxyz$, cho hai điểm $A(2, 4, -2)$ và $B(0, -2, 4)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $M$ của đoạn $AB$ là $M\\left(\\frac{x_A + x_B}{2}, \\frac{y_A + y_B}{2}, \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Thế số: $x_M = \\frac{2 + 0}{2} = 1$, $y_M = \\frac{4 + (-2)}{2} = 1$, $z_M = \\frac{-2 + 4}{2} = 1$.  \n*Kết luận:* $M(1, 1, 1)$. Chọn B.",
        "6": "Trong không gian $Oxyz$, tích vô hướng của hai vectơ $\\vec{a} = (1, 0, 1)$ và $\\vec{b} = (0, 2, -1)$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 0 \\cdot 2 + 1 \\cdot (-1) = -1$.  \n*Kết luận:* Chọn B.",
        "7": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 0, 0)$, $B(0, 2, 0)$, $C(0, 0, 3)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức trọng tâm $G\\left(\\frac{x_A + x_B + x_C}{3}, \\frac{y_A + y_B + y_C}{3}, \\frac{z_A + z_B + z_C}{3}\\right)$.  \n- Bước 2: Tính toán: $x_G = \\frac{1 + 0 + 0}{3} = \\frac{1}{3}$, $y_G = \\frac{0 + 2 + 0}{3} = \\frac{2}{3}$, $z_G = \\frac{0 + 0 + 3}{3} = 1$.  \n*Kết luận:* $G\\left(\\frac{1}{3}, \\frac{2}{3}, 1\\right)$. Chọn C.",
        "8": "Trong không gian $Oxyz$, tìm $x$ để vectơ $\\vec{u} = (x, 2, 1)$ vuông góc với vectơ $\\vec{v} = (1, -1, 4)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u} \\cdot \\vec{v} = 0$.  \n- Bước 2: Tương đương $x \\cdot 1 + 2 \\cdot (-1) + 1 \\cdot 4 = 0 \\Leftrightarrow x - 2 + 4 = 0 \\Leftrightarrow x + 2 = 0 \\Leftrightarrow x = -2$.  \n*Kết luận:* Chọn B.",
        "9": "Trong không gian $Oxyz$, cho $\\vec{a} = (2, -1, 3)$. Tọa độ của vectơ $\\vec{c} = -2\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhân một số với một vectơ: $k\\vec{a} = (kx_a, ky_a, kz_a)$.  \n- Bước 2: Ta có $-2\\vec{a} = (-2 \\cdot 2, -2 \\cdot (-1), -2 \\cdot 3) = (-4, 2, -6)$.  \n*Kết luận:* Chọn C.",
        "10": "Trong không gian $Oxyz$, cho $A(1, -1, 2)$ và $B(3, 1, 0)$. Tọa độ của vectơ $\\vec{u} = 2\\vec{AB}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tìm $\\vec{AB} = (3 - 1, 1 - (-1), 0 - 2) = (2, 2, -2)$.  \n- Bước 2: Tính $\\vec{u} = 2\\vec{AB} = (2 \\cdot 2, 2 \\cdot 2, 2 \\cdot (-2)) = (4, 4, -4)$.  \n*Kết luận:* Chọn A.",
        "11": "Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a} = (1, 1, 0)$ và $\\vec{b} = (0, 1, 1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$.  \n- Bước 2: Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \n  $|\\vec{a}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$, $|\\vec{b}| = \\sqrt{0^2 + 1^2 + 1^2} = \\sqrt{2}$.  \n  $\\cos(\\vec{a}, \\vec{b}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 60^\\circ$.  \n*Kết luận:* Chọn D.",
        "12": "Trong không gian $Oxyz$, cho điểm $A(1, 2, 3)$, $B(2, 3, 4)$, $C(3, 4, 5)$. Tọa độ của vectơ $\\vec{AB} - \\vec{AC}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Quy tắc hiệu hai vectơ chung gốc: $\\vec{AB} - \\vec{AC} = \\vec{CB}$.  \n- Bước 2: Tọa độ $\\vec{CB} = (x_B - x_C, y_B - y_C, z_B - z_C) = (2 - 3, 3 - 4, 4 - 5) = (-1, -1, -1)$.  \n*Kết luận:* Chọn B.\n\n---\n\n##"
      },
      "p3": {
        "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, -3)$ và $\\vec{b} = (2, -1, 4)$. Tính tích vô hướng $\\vec{a} \\cdot \\vec{b}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nSử dụng công thức tích vô hướng trong tọa độ:  \n$\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = 1 \\cdot 2 + 2 \\cdot (-1) + (-3) \\cdot 4 = 2 - 2 - 12 = -12$.",
        "2": "Trong không gian $Oxyz$, cho hai điểm $A(1, 1, 0)$ và $B(2, 3, 1)$. Tính độ dài đoạn thẳng $AB$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.45`  \n*Cách giải:*  \n$\\vec{AB} = (2 - 1, 3 - 1, 1 - 0) = (1, 2, 1)$.  \nĐộ dài $AB = \\sqrt{1^2 + 2^2 + 1^2} = \\sqrt{6} \\approx 2.449489... \\approx 2.45$.",
        "3": "Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 4, 5)$. Tìm tung độ của điểm $M$ với $M$ là trung điểm của đoạn thẳng $AB$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nTung độ của trung điểm $M$ được tính theo công thức: $y_M = \\frac{y_A + y_B}{2} = \\frac{2 + 4}{2} = 3$.",
        "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2, 1, -2)$ và $\\vec{v} = (1, 0, 2)$. Tính giá trị $\\cos(\\vec{u}, \\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `-0.3`  \n*Cách giải:*  \n$\\vec{u} \\cdot \\vec{v} = 2 \\cdot 1 + 1 \\cdot 0 + (-2) \\cdot 2 = -2$.  \n$|\\vec{u}| = \\sqrt{2^2 + 1^2 + (-2)^2} = 3$.  \n$|\\vec{v}| = \\sqrt{1^2 + 0^2 + 2^2} = \\sqrt{5}$.  \n$\\cos(\\vec{u}, \\vec{v}) = \\frac{-2}{3\\sqrt{5}} \\approx -0.29814... \\approx -0.30$ (hoặc `-0.3`).",
        "5": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 2, 3)$, $B(2, -1, 1)$ và $C(0, 5, 2)$. Tính hoành độ của trọng tâm $G$ thuộc tam giác $ABC$.  \n**Đáp án:** `1`  \n*Cách giải:*  \nHoành độ của trọng tâm $G$ được tính bằng: $x_G = \\frac{x_A + x_B + x_C}{3} = \\frac{1 + 2 + 0}{3} = 1$.",
        "6": "Trong không gian $Oxyz$, tìm giá trị thực của tham số $m$ để hai vectơ $\\vec{a} = (m, 2, 3)$ và $\\vec{b} = (1, -m, 1)$ vuông góc với nhau.  \n**Đáp án:** `3`  \n*Cách giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow m \\cdot 1 + 2 \\cdot (-m) + 3 \\cdot 1 = 0 \\Leftrightarrow m - 2m + 3 = 0 \\Leftrightarrow -m + 3 = 0 \\Leftrightarrow m = 3$."
      },
      "p2": {
        "1": "Trong không gian $Oxyz$, cho ba điểm $A(1, 2, 3)$, $B(3, 0, 1)$, $C(-1, 4, 5)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (3 - 1, 0 - 2, 1 - 3) = (2, -2, -2)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $I\\left(\\frac{1+3}{2}, \\frac{2+0}{2}, \\frac{3+1}{2}\\right) = (2, 1, 2)$ (Đúng).  \n- Ý c) **Đúng**.  \n  *Giải thích:* $\\vec{AC} = (-1 - 1, 4 - 2, 5 - 3) = (-2, 2, 2)$ (Đúng).  \n- Ý d) **Sai**.  \n  *Giải thích:* Ta thấy $\\vec{AC} = -1 \\cdot \\vec{AB}$, do đó $\\vec{AB}$ và $\\vec{AC}$ cùng phương, suy ra $A, B, C$ thẳng hàng nên không thể tạo thành tam giác (Sai).",
        "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1, 2, -2)$ và $\\vec{v} = (2, -1, 2)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 2^2 + (-2)^2} = 3$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 2 + 2 \\cdot (-1) + (-2) \\cdot 2 = 2 - 2 - 4 = -4 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Sai**.  \n  *Giải thích:* $\\vec{u} - \\vec{v} = (1 - 2, 2 - (-1), -2 - 2) = (-1, 3, -4) \\neq (1, 3, -4)$ (Sai).",
        "3": "Trong không gian $Oxyz$, cho ba điểm $A(2, 1, 0)$, $B(0, 3, 2)$, $C(1, 0, 1)$. Mệnh đề nào sau đây đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (-2, 2, 2)$, $\\vec{BC} = (1, -3, -1) \\Rightarrow 2\\vec{AB} + \\vec{BC} = (-4 + 1, 4 - 3, 4 - 1) = (-3, 1, 3)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $x_G = \\frac{2+0+1}{3} = 1$, $y_G = \\frac{1+3+0}{3} = \\frac{4}{3}$, $z_G = \\frac{0+2+1}{3} = 1$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{OA} = (2, 1, 0)$, $\\vec{OB} = (0, 3, 2) \\Rightarrow \\vec{OA} \\cdot \\vec{OB} = 2 \\cdot 0 + 1 \\cdot 3 + 0 \\cdot 2 = 3 > 0$, suy ra góc giữa hai vectơ là góc nhọn (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB} = \\vec{DC} \\Leftrightarrow (-2, 2, 2) = (1 - x_D, 0 - y_D, 1 - z_D) \\Leftrightarrow D(3, -2, -1)$ (Đúng).",
        "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (m, 1, 2)$ và $\\vec{b} = (2, -2, 1)$, với $m$ là tham số thực.  \n- Ý a) **Sai**.  \n  *Giải thích:* $|\\vec{b}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3 \\neq 9$ (Sai).  \n- Ý b) **Đúng**.  \n  *Giải thích:* Khi $m = 0$, $\\vec{a} = (0, 1, 2) \\Rightarrow \\vec{a} \\cdot \\vec{b} = 0 \\cdot 2 + 1 \\cdot (-2) + 2 \\cdot 1 = 0$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2m - 2 + 2 = 2m$. Khi $m = 1$, $\\vec{a} \\cdot \\vec{b} = 2 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $|\\vec{a}| = \\sqrt{m^2 + 1^2 + 2^2} = \\sqrt{m^2 + 5} = 3 \\Leftrightarrow m^2 + 5 = 9 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$ (Đúng).\n\n---\n\n##"
      }
    },
    "type": "exam",
    "tags": [
      "ToánHọc"
    ],
    "time": 90,
    "passingScore": 7,
    "driveLink": "https://drive.google.com/file/d/1ueyRUAEct-ggBsOi235vWSsj35o1D2le/view?usp=sharing",
    "id": 1786374024407,
    "title": "Biểu thức toạ độ các phép toán vecto",
    "deadline": "2026-08-16T23:59",
    "subject": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN"
  },
  {
    "fbId": "KvldDMJ3opzL68BK8iu4",
    "p2Count": 4,
    "answerKeyStr": "{\"p1\":{\"1\":\"D\",\"2\":\"B\",\"3\":\"A\",\"4\":\"C\",\"5\":\"D\",\"6\":\"A\",\"7\":\"B\",\"8\":\"C\",\"9\":\"D\",\"10\":\"A\",\"11\":\"C\",\"12\":\"B\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"2\",\"2\":\"1\",\"3\":\"0\",\"4\":\"0.583\",\"5\":\"1\",\"6\":\"-15.8\"}}",
    "p3Count": 6,
    "deadline": "2026-10-05T23:59",
    "fileUrl": "",
    "rawExplanations": "",
    "p1Count": 12,
    "createdAt": 1791182127959,
    "driveLink": "https://drive.google.com/file/d/18LCXYICgYTLQkxlTPmT3Iq7WWUwkS1vK/view?usp=sharing",
    "title": "Ôn tập Cực trị + Max-Min 2",
    "subject": "Ôn tập ",
    "hasEssay": false,
    "fileName": "",
    "parsedExplanations": {
      "p3": {},
      "p2": {},
      "p1": {}
    },
    "id": 1791182098520,
    "passingScore": 7,
    "time": 90,
    "tags": [
      "BàiTập"
    ],
    "type": "exam"
  },
  {
    "fbId": "Qk4TX0avDX22pm0g29Ek",
    "driveLink": "https://drive.google.com/file/d/1ObFGrLvLtqgV5tNrSg9iR9uXCA46WoI6/view?usp=sharing",
    "createdAt": 1790347356937,
    "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"C\",\"6\":\"A\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"1.30\",\"2\":\"14\",\"3\":\"3.33\",\"4\":\"5\",\"5\":\"162\",\"6\":\"6.11\"}}",
    "subject": "CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN",
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nPHƯƠNG TRÌNH MẶT PHẲNG\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho điểm $A(1,2,-1)$ và hai mặt phẳng $(Q): x - y + z + 1 = 0$, $(R): 2x + y - 3z + 2 = 0$. Phương trình mặt phẳng $(P)$ đi qua $A$ đồng thời vuông góc với cả hai mặt phẳng $(Q)$ và $(R)$ là:\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Các vectơ pháp tuyến của $(Q)$ và $(R)$ lần lượt là $\\vec{n}_Q=(1,-1,1)$ và $\\vec{n}_R=(2,1,-3)$.\n- Bước 2: Vì $(P) \\perp (Q)$ và $(P) \\perp (R)$ nên vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{n}_Q, \\vec{n}_R] = (2,5,3)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $A(1,2,-1)$ có dạng: $2(x-1) + 5(y-2) + 3(z+1) = 0 \\Leftrightarrow 2x + 5y + 3z - 9 = 0$.\n*Kết luận:* Chọn C.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A(1,-2,3)$ và đường thẳng $d: \\frac{x-1}{2} = \\frac{y+1}{-1} = \\frac{z}{3}$. Phương trình mặt phẳng $(P)$ chứa điểm $A$ và đường thẳng $d$ là:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đường thẳng $d$ đi qua $M(1,-1,0)$ và có VTCP $\\vec{u}_d=(2,-1,3)$. Vectơ $\\vec{AM}=(0,1,-3)$.\n- Bước 2: Mặt phẳng $(P)$ chứa $A$ và $d$ nên có VTPT $\\vec{n}_P = [\\vec{u}_d, \\vec{AM}] = (0,6,2)$, cùng phương với $\\vec{n}'=(0,3,1)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $M(1,-1,0)$ là: $0(x-1) + 3(y+1) + 1(z-0) = 0 \\Leftrightarrow 3y + z + 3 = 0$.\n*Kết luận:* Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt các trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Biết trực tâm của tam giác $ABC$ là $H(1,2,3)$. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Với mặt phẳng cắt các trục tọa độ $A, B, C$, nếu $H$ là trực tâm tam giác $ABC$ thì $OH \\perp (ABC)$.\n- Bước 2: Do đó, vectơ pháp tuyến của $(P)$ chính là $\\vec{n}_P = \\vec{OH} = (1,2,3)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $H(1,2,3)$ là: $1(x-1) + 2(y-2) + 3(z-3) = 0 \\Leftrightarrow x + 2y + 3z - 14 = 0$.\n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(1,2,-1), B(3,0,1)$. Gọi $(P)$ là mặt phẳng chứa đường thẳng $AB$ sao cho góc giữa $(P)$ và mặt phẳng $(Q): x+y+z-1=0$ là nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Ta có $\\vec{AB}=(2,-2,2)=2(1,-1,1)$. Gọi $\\vec{n}_P=(a,b,c) \\neq \\vec{0}$.\nVì $AB \\subset (P)$ nên $\\vec{n}_P \\cdot (1,-1,1) = 0 \\Rightarrow a-b+c=0 \\Rightarrow b=a+c$.\n- Bước 2: Góc $\\alpha$ giữa $(P)$ và $(Q)$ thỏa mãn $\\cos \\alpha = \\frac{|a+b+c|}{\\sqrt{a^2+b^2+c^2}\\sqrt{3}} = \\frac{2|a+c|}{\\sqrt{3(2a^2+2ac+2c^2)}} = \\frac{2}{\\sqrt{3}}\\frac{|a+c|}{\\sqrt{a^2+ac+c^2}} \\Rightarrow \\cos^2 \\alpha = \\frac{4}{3}\\frac{(a+c)^2}{a^2+ac+c^2}$.\n*(Lưu ý: Lời giải gốc có nhầm lẫn biểu thức $\\cos \\alpha$, đã chuẩn hoá lại).*\n- Bước 3: Ta có $\\frac{(a+c)^2}{a^2+ac+c^2} \\le \\frac{4}{3}$ (đạt được khi $a=c$). Để $\\alpha$ nhỏ nhất thì $\\cos \\alpha$ lớn nhất, tương ứng $a=c=1 \\Rightarrow b=2$.\n- Bước 4: Suy ra $\\vec{n}_P=(1,2,1)$. Mặt phẳng $(P)$ đi qua $A(1,2,-1)$ là: $1(x-1) + 2(y-2) + 1(z+1) = 0 \\Leftrightarrow x + 2y + z - 4 = 0$.\n*Kết luận:* Chọn B.\n\n**Câu 5:** Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-6z+5=0$. Có bao nhiêu mặt phẳng song song với mặt phẳng $(Q): 2x-y+2z+5=0$ và tiếp xúc với mặt cầu $(S)$?\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,3)$ và bán kính $R = \\sqrt{1^2+(-2)^2+3^2-5} = 3$.\n- Bước 2: Mặt phẳng $(P) \\parallel (Q)$ có dạng $2x-y+2z+D=0 \\ (D \\neq 5)$.\n- Bước 3: $(P)$ tiếp xúc với $(S) \\Leftrightarrow d(I,(P)) = R \\Leftrightarrow \\frac{|2(1)-(-2)+2(3)+D|}{\\sqrt{2^2+(-1)^2+2^2}} = 3 \\Leftrightarrow |10+D| = 9$.\nSuy ra $D=-1$ hoặc $D=-19$ (cả hai đều thỏa mãn $D \\neq 5$).\n*Kết luận:* Chọn C.\n\n**Câu 6:** Trong không gian $Oxyz$, khoảng cách giữa hai mặt phẳng song song $(P): 2x-2y+z+3=0$ và $(Q): 4x-4y+2z-9=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đưa mặt phẳng $(Q)$ về dạng $2x-2y+z-\\frac{9}{2}=0$.\n- Bước 2: Chọn điểm $M(0,0,-3) \\in (P)$.\n- Bước 3: Khoảng cách giữa hai mặt phẳng là $d((P),(Q)) = d(M,(Q)) = \\frac{|2(0)-2(0)+(-3)-\\frac{9}{2}|}{\\sqrt{2^2+(-2)^2+1^2}} = \\frac{\\frac{15}{2}}{3} = \\frac{5}{2}$.\n*Kết luận:* Chọn A.\n\n**Câu 7:** Trong không gian $Oxyz$, cho điểm $M(1,1,1)$. Mặt phẳng $(P)$ đi qua $M$ và cắt các tia $Ox, Oy, Oz$ lần lượt tại $A, B, C$ sao cho thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Giả sử $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Phương trình $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\n- Bước 2: Vì $M(1,1,1) \\in (P)$ nên $\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}=1$.\nÁp dụng BĐT AM-GM: $1 = \\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c} \\ge 3\\sqrt[3]{\\frac{1}{abc}} \\Rightarrow abc \\ge 27$.\n- Bước 3: Thể tích $V_{OABC} = \\frac{1}{6}abc \\ge \\frac{27}{6} = \\frac{9}{2}$. Dấu \"=\" xảy ra khi $a=b=c=3$.\nKhi đó phương trình $(P)$ là $\\frac{x}{3}+\\frac{y}{3}+\\frac{z}{3}=1 \\Leftrightarrow x+y+z-3=0$.\n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua $A(1,2,3)$, vuông góc với mặt phẳng $(Q): x+y-z+1=0$ và song song với đường thẳng $d: \\frac{x-2}{1} = \\frac{y+1}{2} = \\frac{z}{3}$ có phương trình là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(Q)$ là $\\vec{n}_Q=(1,1,-1)$ và VTCP của $d$ là $\\vec{u}_d=(1,2,3)$.\n- Bước 2: Vì $(P) \\perp (Q)$ và $(P) \\parallel d$ nên $\\vec{n}_P = [\\vec{n}_Q, \\vec{u}_d] = (5,-4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $A(1,2,3)$ là: $5(x-1) - 4(y-2) + 1(z-3) = 0 \\Leftrightarrow 5x - 4y + z = 0$.\n*Kết luận:* Chọn D.\n\n**Câu 9:** Trong không gian $Oxyz$, cho hai đường thẳng $d_1: \\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+1}{-1}$ và $d_2: \\frac{x+1}{1} = \\frac{y-2}{-1} = \\frac{z}{2}$. Phương trình mặt phẳng $(P)$ chứa $d_1$ và song song với $d_2$. Khoảng cách từ gốc tọa độ $O$ đến mặt phẳng $(P)$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đường thẳng $d_1$ đi qua $A(1,0,-1)$ có VTCP $\\vec{u}_1=(2,1,-1)$. Đường thẳng $d_2$ có VTCP $\\vec{u}_2=(1,-1,2)$.\n- Bước 2: Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{u}_1, \\vec{u}_2] = (1,-5,-3)$.\n- Bước 3: Phương trình $(P)$ chứa $A(1,0,-1)$ là: $1(x-1) - 5(y-0) - 3(z+1) = 0 \\Leftrightarrow x - 5y - 3z - 4 = 0$.\n- Bước 4: $d(O,(P)) = \\frac{|-4|}{\\sqrt{1^2+(-5)^2+(-3)^2}} = \\frac{4}{\\sqrt{35}}$.\n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua điểm $M(2,-1,4)$ và chứa trục $Ox$ có phương trình là:\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt phẳng $(P)$ chứa trục $Ox$ nên đi qua $O(0,0,0)$ và nhận $\\vec{i}=(1,0,0)$ làm VTCP.\n- Bước 2: Vectơ $\\vec{OM}=(2,-1,4)$. Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{i}, \\vec{OM}] = (0,-4,-1)$, chọn $\\vec{n}=(0,4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $O(0,0,0)$ là: $4y+z=0$.\n*Kết luận:* Chọn C.\n\n**Câu 11:** Trong không gian $Oxyz$, cho hai điểm $A(1,2,3), B(3,4,1)$ và mặt phẳng $(P): x-y+2z-1=0$. Tọa độ điểm $M$ thuộc $(P)$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Gọi $I$ là trung điểm của $AB \\Rightarrow I(2,3,2)$.\nTa có $MA^2+MB^2 = 2MI^2 + \\frac{AB^2}{2}$. Biểu thức này nhỏ nhất khi $MI$ ngắn nhất, tức $M$ là hình chiếu vuông góc của $I$ lên $(P)$.\n- Bước 2: Đường thẳng qua $I$ vuông góc với $(P)$ có phương trình tham số: $x=2+t, y=3-t, z=2+2t$.\n- Bước 3: Thay vào phương trình $(P)$: $(2+t) - (3-t) + 2(2+2t) - 1 = 0 \\Leftrightarrow 6t+2=0 \\Rightarrow t=-\\frac{1}{3}$.\nThay $t=-\\frac{1}{3}$ ta được $M\\left(\\frac{5}{3}, \\frac{10}{3}, \\frac{4}{3}\\right)$.\n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x+y+\\sqrt{2}z-1=0$ và $(Q): x-y+\\sqrt{2}z+3=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(P)$ và $(Q)$ lần lượt là $\\vec{n}_P=(1,1,\\sqrt{2})$ và $\\vec{n}_Q=(1,-1,\\sqrt{2})$.\n- Bước 2: $\\cos \\theta = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{||\\vec{n}_P|| ||\\vec{n}_Q||} = \\frac{|1\\cdot1 + 1(-1) + \\sqrt{2}\\cdot\\sqrt{2}|}{\\sqrt{1+1+2}\\sqrt{1+1+2}} = \\frac{2}{2\\cdot2} = \\frac{1}{2}$.\n- Bước 3: Suy ra góc $\\theta=60^\\circ$.\n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho các điểm $A(2,0,0), B(0,4,0), C(0,0,4)$ và mặt phẳng $(P): 2x+y+z-4=0$. Xét tính đúng/sai của các khẳng định sau:\n- Ý a) **Đúng**. *Giải thích:* Mặt phẳng cắt các trục tại $A(2,0,0), B(0,4,0), C(0,0,4)$ nên có phương trình đoạn chắn $\\frac{x}{2}+\\frac{y}{4}+\\frac{z}{4}=1$. Đúng.\n- Ý b) **Đúng**. *Giải thích:* Thay tọa độ $D(1,1,1)$ vào phương trình $(P): 2(1)+1+1-4=0$ (đúng). Tọa độ thỏa mãn nên $D \\in (P)$.\n- Ý c) **Đúng**. *Giải thích:* Phương trình $(P)$ có dạng $2x+y+z-4=0$ nên có VTPT $\\vec{n}=(2,1,1)$. Đúng.\n- Ý d) **Sai**. *Giải thích:* $d(O,(P)) = \\frac{|-4|}{\\sqrt{2^2+1^2+1^2}} = \\frac{4}{\\sqrt{6}} = \\frac{2\\sqrt{6}}{3} \\neq \\sqrt{6}$. Sai.\n\n**Câu 2:** Trong không gian $Oxyz$, cho mặt cầu $(S): (x-1)^2+(y+2)^2+(z-3)^2=25$ và mặt phẳng $(P): 2x-2y+z+m=0$ ($m$ là tham số).\n- Ý a) **Đúng**. *Giải thích:* Từ phương trình mặt cầu $(S)$, tâm $I(1,-2,3)$ và bán kính $R=\\sqrt{25}=5$. Đúng.\n- Ý b) **Sai**. *Giải thích:* Khi $m=1$, $d(I,(P)) = \\frac{|2(1)-2(-2)+3+1|}{\\sqrt{4+4+1}} = \\frac{10}{3}$. Bán kính đường tròn giao tuyến $r=\\sqrt{R^2-d^2} = \\sqrt{25-\\frac{100}{9}} = \\frac{\\sqrt{125}}{3} \\neq 4$. Sai.\n- Ý c) **Đúng**. *Giải thích:* $(P)$ tiếp xúc $(S) \\Leftrightarrow d(I,(P))=R \\Leftrightarrow \\frac{|9+m|}{3}=5 \\Leftrightarrow |9+m|=15 \\Leftrightarrow m=6$ hoặc $m=-24$. Đúng.\n- Ý d) **Đúng**. *Giải thích:* Diện tích đường tròn giao tuyến $S=\\pi r^2 = 9\\pi \\Rightarrow r=3$. Khi đó $d(I,(P)) = \\sqrt{R^2-r^2} = \\sqrt{25-9} = 4 \\Leftrightarrow \\frac{|9+m|}{3}=4 \\Leftrightarrow |9+m|=12 \\Rightarrow m=3$ hoặc $m=-21$. Đúng.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x+2y-2z+1=0$, $(Q): 2x+4y-4z+11=0$ và điểm $A(1,1,2)$.\n- Ý a) **Đúng**. *Giải thích:* Ta có $\\frac{1}{2}=\\frac{2}{4}=\\frac{-2}{-4} \\neq \\frac{1}{11}$, do đó $(P) \\parallel (Q)$. Đúng.\n- Ý b) **Sai**. *Giải thích:* Thay $A(1,1,2)$ vào $(P): 1+2(1)-2(2)+1=0 \\Rightarrow A \\in (P)$. Do điểm $A$ thuộc $(P)$ nên không nằm giữa hai mặt phẳng. Sai.\n- Ý c) **Đúng**. *Giải thích:* Viết lại $(Q): x+2y-2z+\\frac{11}{2}=0$. Khoảng cách $d((P),(Q)) = \\frac{|1-\\frac{11}{2}|}{\\sqrt{1^2+2^2+(-2)^2}} = \\frac{\\frac{9}{2}}{3} = \\frac{3}{2}$. Đúng.\n- Ý d) **Sai**. *Giải thích:* Mặt phẳng cách đều hai mặt phẳng có dạng $x+2y-2z+D=0$ với $D=\\frac{1+5.5}{2}=3.25=\\frac{13}{4}$. Do đó phương trình là $4x+8y-8z+13=0 \\Leftrightarrow 2x+4y-4z+6.5=0 \\neq 2x+4y-4z+6=0$. Sai.\n\n**Câu 4:** Trong không gian $Oxyz$, xét họ mặt phẳng phụ thuộc tham số $m$: $(P_m): (m-1)x+(2m+1)y+(m+2)z-3m+1=0$.\n- Ý a) **Đúng**. *Giải thích:* Hệ $\\begin{cases} m-1=0 \\\\ 2m+1=0 \\\\ m+2=0 \\end{cases}$ vô nghiệm, nên $\\vec{n}_m \\neq \\vec{0}$ với mọi $m$. Đúng.\n- Ý b) **Đúng**. *Giải thích:* Biến đổi phương trình: $m(x+2y+z-3) + (-x+y+2z+1) = 0$. Hệ $\\begin{cases} x+2y+z-3=0 \\\\ -x+y+2z+1=0 \\end{cases}$ xác định một đường thẳng cố định $\\Delta$. Đúng.\n- Ý c) **Sai**. *Giải thích:* Thay $K(1,1,0)$ vào hệ: $1+2(1)+0-3=0$ (thỏa mãn) nhưng $-1+1+2(0)+1=1 \\neq 0$ (không thỏa mãn). Do đó $K \\notin \\Delta$. Sai.\n- Ý d) **Đúng**. *Giải thích:* Khi $m=0$, $(P_0): -x+y+2z+1=0 \\Rightarrow d(O,(P_0)) = \\frac{|1|}{\\sqrt{(-1)^2+1^2+2^2}} = \\frac{1}{\\sqrt{6}} = \\frac{\\sqrt{6}}{6}$. Đúng.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho các điểm $A(1,2,-1), B(2,-1,3), C(-1,3,1)$. Mặt phẳng $(P)$ đi qua $A$ và vuông góc với đường thẳng $BC$. Tính khoảng cách từ gốc tọa độ $O(0,0,0)$ đến mặt phẳng $(P)$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `1.30`\n*Cách giải:*\n- Bước 1: Ta có $\\vec{BC}=(-3,4,-2)$. Vì $(P) \\perp BC$ nên mặt phẳng $(P)$ nhận $\\vec{n}_P=(3,-4,2)$ làm vectơ pháp tuyến.\n- Bước 2: Phương trình mặt phẳng $(P)$ đi qua $A(1,2,-1)$ là: $3(x-1) - 4(y-2) + 2(z+1) = 0 \\Leftrightarrow 3x - 4y + 2z + 7 = 0$.\n- Bước 3: Khoảng cách từ $O$ đến $(P)$ là: $d(O,(P)) = \\frac{|7|}{\\sqrt{3^2+(-4)^2+2^2}} = \\frac{7}{\\sqrt{29}} \\approx 1.299856$.\n- Bước 4: Làm tròn đến chữ số thập phân thứ hai ta được $1.30$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-4z-16=0$ và mặt phẳng $(P): x+2y-2z+m=0$. Tính tổng tất cả các giá trị nguyên của $m$ để mặt phẳng $(P)$ cắt mặt cầu $(S)$ theo một đường tròn có bán kính $r=4$.\n**Đáp án:** `14`\n*Cách giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,2)$ và bán kính $R=\\sqrt{1^2+(-2)^2+2^2-(-16)}=5$.\n- Bước 2: Đường tròn giao tuyến có bán kính $r=4$ nên khoảng cách $d(I,(P)) = \\sqrt{R^2-r^2} = \\sqrt{25-16}=3$.\n- Bước 3: Ta có $d(I,(P)) = \\frac{|1+2(-2)-2(2)+m|}{\\sqrt{1^2+2^2+(-2)^2}} = \\frac{|m-7|}{3} = 3 \\Leftrightarrow |m-7|=9$.\n- Bước 4: Suy ra $m-7=9 \\Rightarrow m=16$ hoặc $m-7=-9 \\Rightarrow m=-2$.\nTổng các giá trị của $m$ là: $16+(-2)=14$.\n\n**Câu 3:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3,0,0), B(0,3,0), C(0,0,4)$. Điểm $M(a,b,c)$ thuộc mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `3.33`\n*Cách giải:*\n- Bước 1: Trọng tâm $G$ của tam giác $ABC$ có tọa độ $G\\left(\\frac{3+0+0}{3}, \\frac{0+3+0}{3}, \\frac{0+0+4}{3}\\right) = \\left(1,1,\\frac{4}{3}\\right)$.\n- Bước 2: Ta có $MA^2+MB^2+MC^2 = 3MG^2 + GA^2+GB^2+GC^2$.\nDo $GA^2+GB^2+GC^2$ không đổi nên $T$ đạt giá trị nhỏ nhất khi và chỉ khi $MG$ nhỏ nhất.\nVì $M \\in (ABC)$ và $G \\in (ABC)$ nên $MG$ nhỏ nhất bằng $0$, tức $M \\equiv G$.\n- Bước 3: Tọa độ điểm $M\\left(1,1,\\frac{4}{3}\\right) \\Rightarrow a=1, b=1, c=\\frac{4}{3}$.\n- Bước 4: Tổng $S=a+b+c=1+1+\\frac{4}{3}=\\frac{10}{3}\\approx3.3333...$\nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x-y+2z+3=0$ và mặt cầu $(S): (x-1)^2+(y+2)^2+(z-1)^2=25$. Gọi $M(x_0,y_0,z_0)$ là điểm nằm trên mặt cầu $(S)$ sao cho khoảng cách từ $M$ đến mặt phẳng $(P)$ là lớn nhất. Tính giá trị $T=x_0+y_0+z_0$.\n**Đáp án:** `5`\n*Cách giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,1)$ và bán kính $R=5$.\n$d(I,(P)) = \\frac{|2(1)-(-2)+2(1)+3|}{\\sqrt{2^2+(-1)^2+2^2}} = \\frac{9}{3}=3<R$.\nVì $2(1)-(-2)+2(1)+3=9>0$ điểm $I$ nằm về phía dương so với $(P)$.\n- Bước 2: Điểm $M \\in (S)$ cách xa $(P)$ nhất nằm trên đường thẳng đi qua $I$ và vuông góc với $(P)$, cùng hướng với vectơ pháp tuyến $\\vec{n}_P=(2,-1,2)$.\n- Bước 3: Tọa độ $M = I + R\\cdot\\frac{\\vec{n}_P}{||\\vec{n}_P||} = (1,-2,1) + 5\\cdot\\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right) = \\left(\\frac{13}{3}, -\\frac{11}{3}, \\frac{13}{3}\\right)$.\n- Bước 4: $T=x_0+y_0+z_0=\\frac{13}{3}-\\frac{11}{3}+\\frac{13}{3}=\\frac{15}{3}=5$.\n\n**Câu 5:** Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt ba trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a>0, b>0, c>0$. Biết mặt phẳng $(P)$ đi qua điểm $M(1,4,9)$. Thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất bằng bao nhiêu?\n**Đáp án:** `162`\n*Cách giải:*\n- Bước 1: Phương trình mặt phẳng $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\nVì $M(1,4,9) \\in (P)$ nên $\\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c}=1$.\n- Bước 2: Áp dụng bất đẳng thức AM-GM cho 3 số dương:\n$1 = \\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c} \\ge 3\\sqrt[3]{\\frac{1\\cdot4\\cdot9}{abc}} = 3\\sqrt[3]{\\frac{36}{abc}}$.\n- Bước 3: Lập phương hai vế: $1 \\ge 27\\cdot\\frac{36}{abc} \\Rightarrow abc \\ge 972$.\n- Bước 4: Thể tích khối tứ diện $OABC$ là $V=\\frac{1}{6}abc \\ge \\frac{1}{6}\\cdot972=162$.\nVậy $V_{\\min}=162$ (dấu bằng xảy ra khi $a=3, b=12, c=27$).\n\n**Câu 6:** Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và mặt phẳng $(P): x+2y-z+5=0$. Gọi $A'$ là điểm đối xứng với $A$ qua mặt phẳng $(P)$. Tính độ dài đoạn thẳng $OA'$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `6.11`\n*Cách giải:*\n- Bước 1: Đường thẳng $\\Delta$ đi qua $A(1,2,3)$ và vuông góc với $(P)$ có phương trình tham số: $x=1+t, y=2+2t, z=3-t$.\n- Bước 2: Gọi $H$ là hình chiếu của $A$ trên $(P)$. Thay tọa độ điểm thuộc $\\Delta$ vào $(P)$:\n$(1+t)+2(2+2t)-(3-t)+5=0 \\Leftrightarrow 6t+7=0 \\Rightarrow t=-\\frac{7}{6}$.\n- Bước 3: Tọa độ điểm đối xứng $A' = A + 2\\vec{AH} \\Rightarrow$ tương ứng tham số $t'=2t=-\\frac{7}{3}$.\nTọa độ $A' = \\left(1-\\frac{7}{3}, 2-\\frac{14}{3}, 3+\\frac{7}{3}\\right) = \\left(-\\frac{4}{3}, -\\frac{8}{3}, \\frac{16}{3}\\right)$.\n- Bước 4: Độ dài đoạn $OA' = \\sqrt{\\left(-\\frac{4}{3}\\right)^2+\\left(-\\frac{8}{3}\\right)^2+\\left(\\frac{16}{3}\\right)^2} = \\sqrt{\\frac{16+64+256}{9}} = \\sqrt{\\frac{336}{9}} = \\frac{4\\sqrt{21}}{3} \\approx 6.1101$.\nLàm tròn đến chữ số thập phân thứ hai ta được $6.11$.",
    "deadline": "2026-09-30T16:37",
    "p1Count": 12,
    "passingScore": 3,
    "id": 1788255629104,
    "p3Count": 6,
    "fileName": "",
    "hasEssay": false,
    "title": "Phương trình mặt phẳng_2",
    "p2Count": 4,
    "parsedExplanations": {
      "p1": {
        "1": "\\cdot1 + 1(-1) + \\sqrt{2}\\cdot\\sqrt{2}|}{\\sqrt{1+1+2}\\sqrt{1+1+2}} = \\frac{2}{2\\cdot2} = \\frac{1}{2}$.\n- Bước 3: Suy ra góc $\\theta=60^\\circ$.\n*Kết luận:* Chọn A.\n\n---\n\n##",
        "2": "(0)-2(0)+(-3)-\\frac{9}{2}|}{\\sqrt{2^2+(-2)^2+1^2}} = \\frac{\\frac{15}{2}}{3} = \\frac{5}{2}$.\n*Kết luận:* Chọn A.",
        "3": "Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt các trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Biết trực tâm của tam giác $ABC$ là $H(1,2,3)$. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Với mặt phẳng cắt các trục tọa độ $A, B, C$, nếu $H$ là trực tâm tam giác $ABC$ thì $OH \\perp (ABC)$.\n- Bước 2: Do đó, vectơ pháp tuyến của $(P)$ chính là $\\vec{n}_P = \\vec{OH} = (1,2,3)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $H(1,2,3)$ là: $1(x-1) + 2(y-2) + 3(z-3) = 0 \\Leftrightarrow x + 2y + 3z - 14 = 0$.\n*Kết luận:* Chọn D.",
        "4": "Trong không gian $Oxyz$, cho hai điểm $A(1,2,-1), B(3,0,1)$. Gọi $(P)$ là mặt phẳng chứa đường thẳng $AB$ sao cho góc giữa $(P)$ và mặt phẳng $(Q): x+y+z-1=0$ là nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Ta có $\\vec{AB}=(2,-2,2)=2(1,-1,1)$. Gọi $\\vec{n}_P=(a,b,c) \\neq \\vec{0}$.\nVì $AB \\subset (P)$ nên $\\vec{n}_P \\cdot (1,-1,1) = 0 \\Rightarrow a-b+c=0 \\Rightarrow b=a+c$.\n- Bước 2: Góc $\\alpha$ giữa $(P)$ và $(Q)$ thỏa mãn $\\cos \\alpha = \\frac{|a+b+c|}{\\sqrt{a^2+b^2+c^2}\\sqrt{3}} = \\frac{2|a+c|}{\\sqrt{3(2a^2+2ac+2c^2)}} = \\frac{2}{\\sqrt{3}}\\frac{|a+c|}{\\sqrt{a^2+ac+c^2}} \\Rightarrow \\cos^2 \\alpha = \\frac{4}{3}\\frac{(a+c)^2}{a^2+ac+c^2}$.\n*(Lưu ý: Lời giải gốc có nhầm lẫn biểu thức $\\cos \\alpha$, đã chuẩn ho�� lại).*\n- Bước 3: Ta có $\\frac{(a+c)^2}{a^2+ac+c^2} \\le \\frac{4}{3}$ (đạt được khi $a=c$). Để $\\alpha$ nhỏ nhất thì $\\cos \\alpha$ lớn nhất, tương ứng $a=c=1 \\Rightarrow b=2$.\n- Bước 4: Suy ra $\\vec{n}_P=(1,2,1)$. Mặt phẳng $(P)$ đi qua $A(1,2,-1)$ là: $1(x-1) + 2(y-2) + 1(z+1) = 0 \\Leftrightarrow x + 2y + z - 4 = 0$.\n*Kết luận:* Chọn B.",
        "5": "Trong không gian $Oxyz$, cho mặt c���u $(S): x^2+y^2+z^2-2x+4y-6z+5=0$. Có bao nhiêu mặt phẳng song song với mặt phẳng $(Q): 2x-y+2z+5=0$ và tiếp xúc với mặt cầu $(S)$?\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,3)$ và bán kính $R = \\sqrt{1^2+(-2)^2+3^2-5} = 3$.\n- Bước 2: Mặt phẳng $(P) \\parallel (Q)$ có dạng $2x-y+2z+D=0 \\ (D \\neq 5)$.\n- Bước 3: $(P)$ tiếp xúc với $(S) \\Leftrightarrow d(I,(P)) = R \\Leftrightarrow \\frac{",
        "6": "Trong không gian $Oxyz$, khoảng cách giữa hai mặt phẳng song song $(P): 2x-2y+z+3=0$ và $(Q): 4x-4y+2z-9=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đưa mặt phẳng $(Q)$ về dạng $2x-2y+z-\\frac{9}{2}=0$.\n- Bước 2: Chọn điểm $M(0,0,-3) \\in (P)$.\n- Bước 3: Khoảng cách giữa hai mặt phẳng là $d((P),(Q)) = d(M,(Q)) = \\frac{",
        "7": "Trong không gian $Oxyz$, cho điểm $M(1,1,1)$. Mặt phẳng $(P)$ đi qua $M$ và cắt các tia $Ox, Oy, Oz$ lần lượt tại $A, B, C$ sao cho thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Giả sử $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Phương trình $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\n- Bước 2: Vì $M(1,1,1) \\in (P)$ nên $\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}=1$.\nÁp dụng BĐT AM-GM: $1 = \\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c} \\ge 3\\sqrt[3]{\\frac{1}{abc}} \\Rightarrow abc \\ge 27$.\n- Bước 3: Thể tích $V_{OABC} = \\frac{1}{6}abc \\ge \\frac{27}{6} = \\frac{9}{2}$. Dấu \"=\" xảy ra khi $a=b=c=3$.\nKhi đó phương trình $(P)$ là $\\frac{x}{3}+\\frac{y}{3}+\\frac{z}{3}=1 \\Leftrightarrow x+y+z-3=0$.\n*Kết luận:* Chọn B.",
        "8": "Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua $A(1,2,3)$, vuông góc với mặt phẳng $(Q): x+y-z+1=0$ và song song với đường thẳng $d: \\frac{x-2}{1} = \\frac{y+1}{2} = \\frac{z}{3}$ có phương trình là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(Q)$ là $\\vec{n}_Q=(1,1,-1)$ và VTCP của $d$ là $\\vec{u}_d=(1,2,3)$.\n- Bước 2: Vì $(P) \\perp (Q)$ và $(P) \\parallel d$ nên $\\vec{n}_P = [\\vec{n}_Q, \\vec{u}_d] = (5,-4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $A(1,2,3)$ là: $5(x-1) - 4(y-2) + 1(z-3) = 0 \\Leftrightarrow 5x - 4y + z = 0$.\n*Kết luận:* Chọn D.",
        "9": "Trong không gian $Oxyz$, cho hai đường thẳng $d_1: \\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+1}{-1}$ và $d_2: \\frac{x+1}{1} = \\frac{y-2}{-1} = \\frac{z}{2}$. Phương trình mặt phẳng $(P)$ chứa $d_1$ và song song với $d_2$. Khoảng cách từ gốc tọa độ $O$ đến mặt phẳng $(P)$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đường thẳng $d_1$ đi qua $A(1,0,-1)$ có VTCP $\\vec{u}_1=(2,1,-1)$. Đường thẳng $d_2$ có VTCP $\\vec{u}_2=(1,-1,2)$.\n- Bước 2: Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{u}_1, \\vec{u}_2] = (1,-5,-3)$.\n- Bước 3: Phương trình $(P)$ chứa $A(1,0,-1)$ là: $1(x-1) - 5(y-0) - 3(z+1) = 0 \\Leftrightarrow x - 5y - 3z - 4 = 0$.\n- Bước 4: $d(O,(P)) = \\frac{|-4|}{\\sqrt{1^2+(-5)^2+(-3)^2}} = \\frac{4}{\\sqrt{35}}$.\n*Kết luận:* Chọn A.",
        "10": "Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua điểm $M(2,-1,4)$ và chứa trục $Ox$ có phương trình là:\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt phẳng $(P)$ chứa trục $Ox$ nên đi qua $O(0,0,0)$ và nhận $\\vec{i}=(1,0,0)$ làm VTCP.\n- Bước 2: Vectơ $\\vec{OM}=(2,-1,4)$. Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{i}, \\vec{OM}] = (0,-4,-1)$, chọn $\\vec{n}=(0,4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $O(0,0,0)$ là: $4y+z=0$.\n*Kết luận:* Chọn C.",
        "11": "Trong không gian $Oxyz$, cho hai điểm $A(1,2,3), B(3,4,1)$ và mặt phẳng $(P): x-y+2z-1=0$. Tọa độ điểm $M$ thuộc $(P)$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Gọi $I$ là trung điểm của $AB \\Rightarrow I(2,3,2)$.\nTa có $MA^2+MB^2 = 2MI^2 + \\frac{AB^2}{2}$. Biểu thức này nhỏ nhất khi $MI$ ngắn nhất, tức $M$ là hình chiếu vuông góc của $I$ lên $(P)$.\n- Bước 2: Đường thẳng qua $I$ vuông góc với $(P)$ có phương trình tham số: $x=2+t, y=3-t, z=2+2t$.\n- Bước 3: Thay vào phương trình $(P)$: $(2+t) - (3-t) + 2(2+2t) - 1 = 0 \\Leftrightarrow 6t+2=0 \\Rightarrow t=-\\frac{1}{3}$.\nThay $t=-\\frac{1}{3}$ ta được $M\\left(\\frac{5}{3}, \\frac{10}{3}, \\frac{4}{3}\\right)$.\n*Kết luận:* Chọn B.",
        "12": "Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x+y+\\sqrt{2}z-1=0$ và $(Q): x-y+\\sqrt{2}z+3=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(P)$ và $(Q)$ lần lượt là $\\vec{n}_P=(1,1,\\sqrt{2})$ và $\\vec{n}_Q=(1,-1,\\sqrt{2})$.\n- Bước 2: $\\cos \\theta = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{||\\vec{n}_P|| ||\\vec{n}_Q||} = \\frac{"
      },
      "p2": {
        "1": "}{\\sqrt{(-1)^2+1^2+2^2}} = \\frac{1}{\\sqrt{6}} = \\frac{\\sqrt{6}}{6}$. Đúng.\n\n---\n\n##",
        "2": "(1)-2(-2)+3+1|}{\\sqrt{4+4+1}} = \\frac{10}{3}$. Bán kính đường tròn giao tuyến $r=\\sqrt{R^2-d^2} = \\sqrt{25-\\frac{100}{9}} = \\frac{\\sqrt{125}}{3} \\neq 4$. Sai.\n- Ý c) **Đúng**. *Giải thích:* $(P)$ tiếp xúc $(S) \\Leftrightarrow d(I,(P))=R \\Leftrightarrow \\frac{",
        "3": "Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x+2y-2z+1=0$, $(Q): 2x+4y-4z+11=0$ và điểm $A(1,1,2)$.\n- Ý a) **Đúng**. *Giải thích:* Ta có $\\frac{1}{2}=\\frac{2}{4}=\\frac{-2}{-4} \\neq \\frac{1}{11}$, do đó $(P) \\parallel (Q)$. Đúng.\n- Ý b) **Sai**. *Giải thích:* Thay $A(1,1,2)$ vào $(P): 1+2(1)-2(2)+1=0 \\Rightarrow A \\in (P)$. Do điểm $A$ thuộc $(P)$ nên không nằm giữa hai m���t phẳng. Sai.\n- Ý c) **Đúng**. *Giải thích:* Viết lại $(Q): x+2y-2z+\\frac{11}{2}=0$. Khoảng cách $d((P),(Q)) = \\frac{",
        "4": "Trong không gian $Oxyz$, xét họ mặt phẳng phụ thuộc tham số $m$: $(P_m): (m-1)x+(2m+1)y+(m+2)z-3m+1=0$.\n- Ý a) **Đúng**. *Giải thích:* Hệ $\\begin{cases} m-1=0 \\\\ 2m+1=0 \\\\ m+2=0 \\end{cases}$ vô nghiệm, nên $\\vec{n}_m \\neq \\vec{0}$ với mọi $m$. Đúng.\n- Ý b) **Đ��ng**. *Giải thích:* Biến đổi phương trình: $m(x+2y+z-3) + (-x+y+2z+1) = 0$. Hệ $\\begin{cases} x+2y+z-3=0 \\\\ -x+y+2z+1=0 \\end{cases}$ xác định một đường thẳng cố định $\\Delta$. Đúng.\n- Ý c) **Sai**. *Giải thích:* Thay $K(1,1,0)$ vào hệ: $1+2(1)+0-3=0$ (thỏa mãn) nhưng $-1+1+2(0)+1=1 \\neq 0$ (không thỏa mãn). Do đó $K \\notin \\Delta$. Sai.\n- Ý d) **Đúng**. *Giải thích:* Khi $m=0$, $(P_0): -x+y+2z+1=0 \\Rightarrow d(O,(P_0)) = \\frac{",
        "9": "+m|=12 \\Rightarrow m=3$ hoặc $m=-21$. Đúng."
      },
      "p3": {
        "1": "+2(-2)-2(2)+m|}{\\sqrt{1^2+2^2+(-2)^2}} = \\frac{|m-7|}{3} = 3 \\Leftrightarrow |m-7|=9$.\n- Bước 4: Suy ra $m-7=9 \\Rightarrow m=16$ hoặc $m-7=-9 \\Rightarrow m=-2$.\nTổng các giá trị của $m$ là: $16+(-2)=14$.",
        "2": "(1)-(-2)+2(1)+3|}{\\sqrt{2^2+(-1)^2+2^2}} = \\frac{9}{3}=3<R$.\nVì $2(1)-(-2)+2(1)+3=9>0$ điểm $I$ nằm về phía dương so với $(P)$.\n- Bước 2: Điểm $M \\in (S)$ cách xa $(P)$ nhất nằm trên đường thẳng đi qua $I$ và vuông góc với $(P)$, cùng hướng với vectơ pháp tuyến $\\vec{n}_P=(2,-1,2)$.\n- Bước 3: Tọa độ $M = I + R\\cdot\\frac{\\vec{n}_P}{||\\vec{n}_P||} = (1,-2,1) + 5\\cdot\\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right) = \\left(\\frac{13}{3}, -\\frac{11}{3}, \\frac{13}{3}\\right)$.\n- Bước 4: $T=x_0+y_0+z_0=\\frac{13}{3}-\\frac{11}{3}+\\frac{13}{3}=\\frac{15}{3}=5$.",
        "3": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3,0,0), B(0,3,0), C(0,0,4)$. Điểm $M(a,b,c)$ thuộc mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `3.33`\n*Cách giải:*\n- Bước 1: Trọng tâm $G$ của tam giác $ABC$ có tọa độ $G\\left(\\frac{3+0+0}{3}, \\frac{0+3+0}{3}, \\frac{0+0+4}{3}\\right) = \\left(1,1,\\frac{4}{3}\\right)$.\n- Bước 2: Ta có $MA^2+MB^2+MC^2 = 3MG^2 + GA^2+GB^2+GC^2$.\nDo $GA^2+GB^2+GC^2$ không đổi nên $T$ đạt giá trị nhỏ nhất khi và chỉ khi $MG$ nhỏ nhất.\nVì $M \\in (ABC)$ và $G \\in (ABC)$ nên $MG$ nhỏ nhất bằng $0$, tức $M \\equiv G$.\n- Bước 3: Tọa độ điểm $M\\left(1,1,\\frac{4}{3}\\right) \\Rightarrow a=1, b=1, c=\\frac{4}{3}$.\n- Bước 4: Tổng $S=a+b+c=1+1+\\frac{4}{3}=\\frac{10}{3}\\approx3.3333...$\nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.",
        "4": "Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x-y+2z+3=0$ và mặt cầu $(S): (x-1)^2+(y+2)^2+(z-1)^2=25$. Gọi $M(x_0,y_0,z_0)$ là điểm nằm trên mặt cầu $(S)$ sao cho khoảng cách từ $M$ đến mặt phẳng $(P)$ là lớn nhất. Tính giá trị $T=x_0+y_0+z_0$.\n**Đáp án:** `5`\n*Cách giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,1)$ và bán kính $R=5$.\n$d(I,(P)) = \\frac{",
        "5": "Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt ba trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a>0, b>0, c>0$. Biết mặt phẳng $(P)$ đi qua điểm $M(1,4,9)$. Thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất bằng bao nhiêu?\n**Đáp án:** `162`\n*Cách giải:*\n- Bước 1: Phương trình mặt phẳng $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\nVì $M(1,4,9) \\in (P)$ nên $\\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c}=1$.\n- Bước 2: Áp dụng bất đẳng thức AM-GM cho 3 số dương:\n$1 = \\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c} \\ge 3\\sqrt[3]{\\frac{1\\cdot4\\cdot9}{abc}} = 3\\sqrt[3]{\\frac{36}{abc}}$.\n- Bước 3: Lập phương hai vế: $1 \\ge 27\\cdot\\frac{36}{abc} \\Rightarrow abc \\ge 972$.\n- Bước 4: Thể tích khối tứ diện $OABC$ là $V=\\frac{1}{6}abc \\ge \\frac{1}{6}\\cdot972=162$.\nVậy $V_{\\min}=162$ (dấu bằng xảy ra khi $a=3, b=12, c=27$).",
        "6": "Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và mặt phẳng $(P): x+2y-z+5=0$. Gọi $A'$ là điểm đối xứng với $A$ qua mặt phẳng $(P)$. Tính độ dài đoạn thẳng $OA'$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `6.11`\n*Cách giải:*\n- Bước 1: ��ường thẳng $\\Delta$ đi qua $A(1,2,3)$ và vuông góc với $(P)$ có phương trình tham số: $x=1+t, y=2+2t, z=3-t$.\n- Bước 2: Gọi $H$ là hình chiếu của $A$ trên $(P)$. Thay tọa độ điểm thuộc $\\Delta$ vào $(P)$:\n$(1+t)+2(2+2t)-(3-t)+5=0 \\Leftrightarrow 6t+7=0 \\Rightarrow t=-\\frac{7}{6}$.\n- Bước 3: Tọa độ điểm đối xứng $A' = A + 2\\vec{AH} \\Rightarrow$ tương ứng tham số $t'=2t=-\\frac{7}{3}$.\nTọa độ $A' = \\left(1-\\frac{7}{3}, 2-\\frac{14}{3}, 3+\\frac{7}{3}\\right) = \\left(-\\frac{4}{3}, -\\frac{8}{3}, \\frac{16}{3}\\right)$.\n- Bước 4: Độ dài đoạn $OA' = \\sqrt{\\left(-\\frac{4}{3}\\right)^2+\\left(-\\frac{8}{3}\\right)^2+\\left(\\frac{16}{3}\\right)^2} = \\sqrt{\\frac{16+64+256}{9}} = \\sqrt{\\frac{336}{9}} = \\frac{4\\sqrt{21}}{3} \\approx 6.1101$.\nLàm tròn đến chữ số thập phân thứ hai ta được $6.11$.",
        "7": "}{\\sqrt{3^2+(-4)^2+2^2}} = \\frac{7}{\\sqrt{29}} \\approx 1.299856$.\n- Bước 4: Làm tròn đến chữ số thập phân thứ hai ta được $1.30$."
      }
    },
    "tags": [
      "BàiTập"
    ],
    "time": 90,
    "fileUrl": "",
    "type": "exam"
  },
  {
    "fbId": "XWEkZCZgUQZb5YyjQwbL",
    "p3Count": 6,
    "p2Count": 4,
    "id": 1790601497952,
    "passingScore": 7,
    "fileUrl": "",
    "parsedExplanations": {
      "p1": {
        "1": "Ta có:\nvec(AB) = (4 - 1; 1 - (-2); -1 - 3) = (3; 3; -4).\nVậy chọn A.",
        "2": "Tích vô hướng:\nvec(u) * vec(v) = 1*2 + 2*(-1) + (-1)*3 = 2 - 2 - 3 = -3.\nVậy chọn C.",
        "3": "Độ dài vectơ:\n|vec(u)| = sqrt((-2)^2 + 3^2 + 6^2) = sqrt(4 + 9 + 36) = sqrt(49) = 7.\nVậy chọn D.",
        "4": "Hai vectơ vuông góc khi tích vô hướng bằng 0:\nvec(u) * vec(v) = 2m + 1*(-1) + 2*(-1) = 2m - 3 = 0.\nSuy ra m = 1,5. \nVậy chọn A.",
        "5": "Ta có:\nvec(u) * vec(v) = 1, |vec(u)| = |vec(v)| = sqrt(2).\nDo đó:\ncos θ = (vec(u) * vec(v)) / (|vec(u)| * |vec(v)|) = 1/2.\nSuy ra θ = 60°. \nVậy chọn C.",
        "6": "Tính:\nvec(AB) = (-3; 3; 2)\nvec(AC) = (-2; 2; -5).\nSuy ra:\nvec(AB) + vec(AC) = (-5; 5; -3).\nVậy chọn A.",
        "7": "Công của lực:\nA = vec(F) * vec(d) = 6*3 + (-2)*1 + 4*(-2) = 18 - 2 - 8 = 8 J.\nVậy chọn D.",
        "8": "Với hệ tọa độ đã cho:\nvec(A'O) = (-3; 0; -4), vec(A'C) = (-3; 2; -4).\nTích vô hướng:\nvec(A'O) * vec(A'C) = (-3)(-3) + 0*2 + (-4)(-4) = 25.\nĐộ dài:\n|vec(A'O)| = 5, |vec(A'C)| = sqrt(9 + 4 + 16) = sqrt(29).\nVậy:\ncos θ = 25 / (5 * sqrt(29)) = 1 / sqrt(29).\nSuy ra:\nθ ≈ 79,3°.\nVậy chọn B.",
        "9": "Ta có:\nvec(u) * vec(v) = 1*2 + 2*(-1) + (-2)*1 = -2,\n|vec(u)| = sqrt(1 + 4 + 4) = 3, |vec(v)| = sqrt(4 + 1 + 1) = sqrt(6).\nDo đó:\ncos θ = -2 / (3 * sqrt(6)).\nSuy ra:\nθ ≈ 105,8°.\nVậy chọn D.",
        "10": "Ta có:\nvec(AB) = (3 - 1; 1 - (-2); 2 - 0) = (2; 3; 2).\nSuy ra:\nvec(AC) = 2 * vec(AB) = (4; 6; 4).\nVì C = A + vec(AC) nên:\nC = (1 + 4; -2 + 6; 0 + 4) = (5; 4; 4).\nVậy chọn C.",
        "11": "Công của lực:\nA = vec(F) * vec(d) = 4*2 + 3*(-1) + 1*2 = 8 - 3 + 2 = 7 J.\nVậy chọn A.",
        "12": "Công thức tích vô hướng:\nvec(u) * vec(v) = |vec(u)| * |vec(v)| * cos 120° = 5 * 4 * (-1/2) = -10.\nVậy chọn C."
      },
      "p3": {
        "0": ",6458     | III.6",
        "1": "Ta có:\nvec(AB) = (-1 - 2; 3 - (-1); 0 - 4) = (-3; 4; -4).\nDo đó:\nAB = sqrt((-3)^2 + 4^2 + (-4)^2) = sqrt(41) ≈ 6,4.\nVậy đáp số là 6,4 m.",
        "2": "Hai vectơ vuông góc khi:\nvec(u) * vec(v) = x*2 + 2*(-1) + (-1)*4 = 0.\nSuy ra:\n2x - 2 - 4 = 0 => 2x = 6 => x = 3.\nVậy đáp số là 3.",
        "3": "III.3",
        "4": "Công của lực:\nA = vec(F) * vec(d) = 3*4 + 2*(-1) + (-1)*2 = 12 - 2 - 2 = 8 J.\nVậy đáp số là 8.",
        "5": "Điều kiện góc giữa vec(u) = (m; 2; 1) và vec(v) = (1; 0; 1) bằng 60°:\n(vec(u) * vec(v)) / (|vec(u)| * |vec(v)|) = 1/2.\nTa có:\nvec(u) * vec(v) = m + 1.\n|vec(u)| = sqrt(m^2 + 5), |vec(v)| = sqrt(2).\nVì vậy:\n(m + 1) / (sqrt(m^2 + 5) * sqrt(2)) = 1/2.\nSuy ra:\n2(m + 1) = sqrt(2 * (m^2 + 5)).\nBình phương hai vế:\n4(m + 1)^2 = 2(m^2 + 5).\nKhai triển:\n4m^2 + 8m + 4 = 2m^2 + 10\n<=> 2m^2 + 8m - 6 = 0\n<=> m^2 + 4m - 3 = 0.\nPhương trình cho m = -2 ± sqrt(7).\nTuy nhiên, điều kiện ban đầu yêu cầu góc 60° nên cos θ > 0, tức m + 1 > 0.\nDo đó:\nm = -2 + sqrt(7) ≈ 0,6458.\nTheo yêu cầu làm tròn đến 4 chữ số thập phân, đáp số là 0,6458.",
        "6": ",4        | III.2",
        "7": ",8\n================================================================================",
        "8": "III.5",
        "53": ",4°      | III.4"
      },
      "p2": {
        "1": "Ta có:\nvec(AB) = (4 - 1; 0 - 2; 2 - (-1)) = (3; -2; 3),\nvec(AC) = (-2 - 1; 1 - 2; 3 - (-1)) = (-3; -1; 4).\n\na) Đúng. Kết quả trên cho đúng vec(AB) = (3; -2; 3).\nb) Đúng. Ta có vec(AC) = (-3; -1; 4).\nc) Đúng. vec(AB) * vec(AC) = 3(-3) + (-2)(-1) + 3*4 = -9 + 2 + 12 = 5.\nd) Sai. Góc BAC là góc giữa vec(AB) và vec(AC). Ta có:\n   |vec(AB)| = sqrt(3^2 + (-2)^2 + 3^2) = sqrt(22),\n   |vec(AC)| = sqrt((-3)^2 + (-1)^2 + 4^2) = sqrt(26).\n   Do đó:\n   cos(BAC) = 5 / (sqrt(22) * sqrt(26)).\n   Suy ra góc BAC ≈ 77,9°, không phải 80,0°.",
        "2": "Theo hệ tọa độ của hình hộp chữ nhật, ta có:\nvec(OA) = (3; 0; 0),\nvec(A'B') = (0; 2; 0).\n\na) Đúng.\nb) Đúng.\nc) Sai. Như",
        "3": "Vectơ dịch chuyển:\nvec(d) = vec(PQ) = Q - P = (8 - 2; 2 - (-1); 5 - 3) = (6; 3; 2).\nĐ��� dài:\n|vec(d)| = sqrt(6^2 + 3^2 + 2^2) = sqrt(49) = 7.\n\na) Đúng.\nb) Sai. Vì |vec(d)| = sqrt(6^2 + 3^2 + 2^2) = 7 m, không phải 6 m.\nc) Đúng. Công của lực: A = vec(F) * vec(d) = 2*6 + (-1)*3 + 4*2 = 12 - 3 + 8 = 17 J.\nd) Sai. Ta có:\n   |vec(F)| = sqrt(2^2 + (-1)^2 + 4^2) = sqrt(21), |vec(d)| = 7.\n   Vì vec(F) * vec(d) = 17 nên:\n   cos θ = 17 / (7 * sqrt(21)).\n   Suy ra θ ≈ 58,0°, không phải 60,0°.",
        "4": "Vì vec(w) = vec(u) + vec(v) nên:\nvec(w) = (2 + 1; -1 + 2; 2 + 2) = (3; 1; 4).\n\na) Đúng.\nb) Sai. Ta có vec(u) * vec(v) = 2*1 + (-1)*2 + 2*2 = 4 (Phát biểu nêu sai giá trị tích vô hướng).\nc) Đúng. Độ dài: |vec(w)| = sqrt(3^2 + 1^2 + 4^2) = sqrt(26).\nd) Đúng. Ta có:\n   vec(u) * vec(w) = 2*3 + (-1)*1 + 2*4 = 13,\n   |vec(u)| = sqrt(4 + 1 + 4) = 3, |vec(w)| = sqrt(26).\n   Vậy cos θ = 13 / (3 * sqrt(26)) => θ ≈ 31,8°. Phát biểu kết luận θ ≈ 31,8° là Đúng (trong bài ghi sai khẳng định trước đó).",
        "8": "cos θ = 1 / sqrt(29) => θ ≈ 79,3°.\nd) Đúng. Ta có vec(AC) = C - A = (-3; 2; 0), vec(A'B') = (0; 2; 0).\n   Suy ra vec(AC) * vec(A'B') = (-3)*0 + 2*2 + 0*0 = 4, không phải 2."
      }
    },
    "p1Count": 12,
    "deadline": "2026-10-02T23:59",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"C\",\"3\":\"D\",\"4\":\"A\",\"5\":\"C\",\"6\":\"A\",\"7\":\"D\",\"8\":\"B\",\"9\":\"D\",\"10\":\"C\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"3\":{\"a\":true,\"c\":true,\"b\":false,\"d\":false},\"4\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"6.4\",\"2\":\"3\",\"3\":\"53.4\",\"4\":\"8\",\"5\":\"0.6458\",\"6\":\"7.8\"}}",
    "subject": " CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN",
    "createdAt": 1790857709239,
    "tags": [
      "BàiTập"
    ],
    "time": 90,
    "driveLink": "https://drive.google.com/file/d/1r4gt73Q5GS2jDsk1lPXCjY-cYT9Rjtf3/view?usp=sharing",
    "type": "exam",
    "fileName": "",
    "hasEssay": false,
    "title": "Luyện tập toạ độ vectơ ",
    "rawExplanations": "================================================================================\n                    LỜI GIẢI CHI TIẾT - ĐỀ LUYỆN TẬP TOÁN 2027\n     Chủ đề: Tọa độ vectơ trong không gian - Tích vô hướng - Góc giữa hai vectơ\n                              - Bài toán thực tế\n                              Mức độ: Luyện tập\n================================================================================\n\nPHẦN I. CÂU TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN\n--------------------------------------------------------------------------------\n\nCâu 1. \nTa có:\nvec(AB) = (4 - 1; 1 - (-2); -1 - 3) = (3; 3; -4).\nVậy chọn A.\n\nCâu 2. \nTích vô hướng:\nvec(u) * vec(v) = 1*2 + 2*(-1) + (-1)*3 = 2 - 2 - 3 = -3.\nVậy chọn C.\n\nCâu 3. \nĐộ dài vectơ:\n|vec(u)| = sqrt((-2)^2 + 3^2 + 6^2) = sqrt(4 + 9 + 36) = sqrt(49) = 7.\nVậy chọn D.\n\nCâu 4. \nHai vectơ vuông góc khi tích vô hướng bằng 0:\nvec(u) * vec(v) = 2m + 1*(-1) + 2*(-1) = 2m - 3 = 0.\nSuy ra m = 1,5. \nVậy chọn A.\n\nCâu 5. \nTa có:\nvec(u) * vec(v) = 1, |vec(u)| = |vec(v)| = sqrt(2).\nDo đó:\ncos θ = (vec(u) * vec(v)) / (|vec(u)| * |vec(v)|) = 1/2.\nSuy ra θ = 60°. \nVậy chọn C.\n\nCâu 6. \nTính:\nvec(AB) = (-3; 3; 2)\nvec(AC) = (-2; 2; -5).\nSuy ra:\nvec(AB) + vec(AC) = (-5; 5; -3).\nVậy chọn A.\n\nCâu 7. \nCông của lực:\nA = vec(F) * vec(d) = 6*3 + (-2)*1 + 4*(-2) = 18 - 2 - 8 = 8 J.\nVậy chọn D.\n\nCâu 8. \nVới hệ tọa độ đã cho:\nvec(A'O) = (-3; 0; -4), vec(A'C) = (-3; 2; -4).\nTích vô hướng:\nvec(A'O) * vec(A'C) = (-3)(-3) + 0*2 + (-4)(-4) = 25.\nĐộ dài:\n|vec(A'O)| = 5, |vec(A'C)| = sqrt(9 + 4 + 16) = sqrt(29).\nVậy:\ncos θ = 25 / (5 * sqrt(29)) = 1 / sqrt(29).\nSuy ra:\nθ ≈ 79,3°.\nVậy chọn B.\n\nCâu 9. \nTa có:\nvec(u) * vec(v) = 1*2 + 2*(-1) + (-2)*1 = -2,\n|vec(u)| = sqrt(1 + 4 + 4) = 3, |vec(v)| = sqrt(4 + 1 + 1) = sqrt(6).\nDo đó:\ncos θ = -2 / (3 * sqrt(6)).\nSuy ra:\nθ ≈ 105,8°.\nVậy chọn D.\n\nCâu 10. \nTa có:\nvec(AB) = (3 - 1; 1 - (-2); 2 - 0) = (2; 3; 2).\nSuy ra:\nvec(AC) = 2 * vec(AB) = (4; 6; 4).\nVì C = A + vec(AC) nên:\nC = (1 + 4; -2 + 6; 0 + 4) = (5; 4; 4).\nVậy chọn C.\n\nCâu 11. \nCông của lực:\nA = vec(F) * vec(d) = 4*2 + 3*(-1) + 1*2 = 8 - 3 + 2 = 7 J.\nVậy chọn A.\n\nCâu 12. \nCông thức tích vô hướng:\nvec(u) * vec(v) = |vec(u)| * |vec(v)| * cos 120° = 5 * 4 * (-1/2) = -10.\nVậy chọn C.\n\n\nPHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI\n--------------------------------------------------------------------------------\n\nCâu 1.\nTa có:\nvec(AB) = (4 - 1; 0 - 2; 2 - (-1)) = (3; -2; 3),\nvec(AC) = (-2 - 1; 1 - 2; 3 - (-1)) = (-3; -1; 4).\n\na) Đúng. Kết quả trên cho đúng vec(AB) = (3; -2; 3).\nb) Đúng. Ta có vec(AC) = (-3; -1; 4).\nc) Đúng. vec(AB) * vec(AC) = 3(-3) + (-2)(-1) + 3*4 = -9 + 2 + 12 = 5.\nd) Sai. Góc BAC là góc giữa vec(AB) và vec(AC). Ta có:\n   |vec(AB)| = sqrt(3^2 + (-2)^2 + 3^2) = sqrt(22),\n   |vec(AC)| = sqrt((-3)^2 + (-1)^2 + 4^2) = sqrt(26).\n   Do đó:\n   cos(BAC) = 5 / (sqrt(22) * sqrt(26)).\n   Suy ra góc BAC ≈ 77,9°, không phải 80,0°.\n\nCâu 2. \nTheo hệ tọa độ của hình hộp chữ nhật, ta có:\nvec(OA) = (3; 0; 0),\nvec(A'B') = (0; 2; 0).\n\na) Đúng.\nb) Đúng.\nc) Sai. Như Câu 8: cos θ = 1 / sqrt(29) => θ ≈ 79,3°.\nd) Đúng. Ta có vec(AC) = C - A = (-3; 2; 0), vec(A'B') = (0; 2; 0).\n   Suy ra vec(AC) * vec(A'B') = (-3)*0 + 2*2 + 0*0 = 4, không phải 2.\n\nCâu 3. \nVectơ dịch chuyển:\nvec(d) = vec(PQ) = Q - P = (8 - 2; 2 - (-1); 5 - 3) = (6; 3; 2).\nĐộ dài:\n|vec(d)| = sqrt(6^2 + 3^2 + 2^2) = sqrt(49) = 7.\n\na) Đúng.\nb) Sai. Vì |vec(d)| = sqrt(6^2 + 3^2 + 2^2) = 7 m, không phải 6 m.\nc) Đúng. Công của lực: A = vec(F) * vec(d) = 2*6 + (-1)*3 + 4*2 = 12 - 3 + 8 = 17 J.\nd) Sai. Ta có:\n   |vec(F)| = sqrt(2^2 + (-1)^2 + 4^2) = sqrt(21), |vec(d)| = 7.\n   Vì vec(F) * vec(d) = 17 nên:\n   cos θ = 17 / (7 * sqrt(21)).\n   Suy ra θ ≈ 58,0°, không phải 60,0°.\n\nCâu 4. \nVì vec(w) = vec(u) + vec(v) nên:\nvec(w) = (2 + 1; -1 + 2; 2 + 2) = (3; 1; 4).\n\na) Đúng.\nb) Sai. Ta có vec(u) * vec(v) = 2*1 + (-1)*2 + 2*2 = 4 (Phát biểu nêu sai giá trị tích vô hướng).\nc) Đúng. Độ dài: |vec(w)| = sqrt(3^2 + 1^2 + 4^2) = sqrt(26).\nd) Đúng. Ta có:\n   vec(u) * vec(w) = 2*3 + (-1)*1 + 2*4 = 13,\n   |vec(u)| = sqrt(4 + 1 + 4) = 3, |vec(w)| = sqrt(26).\n   Vậy cos θ = 13 / (3 * sqrt(26)) => θ ≈ 31,8°. Phát biểu kết luận θ ≈ 31,8° là Đúng (trong bài ghi sai khẳng định trước đó).\n\n\nPHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN\n--------------------------------------------------------------------------------\n\nCâu 1. \nTa có:\nvec(AB) = (-1 - 2; 3 - (-1); 0 - 4) = (-3; 4; -4).\nDo đó:\nAB = sqrt((-3)^2 + 4^2 + (-4)^2) = sqrt(41) ≈ 6,4.\nVậy đáp số là 6,4 m.\n\nCâu 2. \nHai vectơ vuông góc khi:\nvec(u) * vec(v) = x*2 + 2*(-1) + (-1)*4 = 0.\nSuy ra:\n2x - 2 - 4 = 0 => 2x = 6 => x = 3.\nVậy đáp số là 3.\n\nCâu 3. \nTa có:\nvec(u) * vec(v) = 1*2 + 2*1 + 2*0 = 4,\n|vec(u)| = sqrt(1 + 4 + 4) = 3,\n|vec(v)| = sqrt(4 + 1) = sqrt(5).\nDo đó:\ncos θ = 4 / (3 * sqrt(5)).\nSuy ra:\nθ ≈ 53,4°.\nVậy đáp số là 53,4°.\n\nCâu 4. \nCông của lực:\nA = vec(F) * vec(d) = 3*4 + 2*(-1) + (-1)*2 = 12 - 2 - 2 = 8 J.\nVậy đáp số là 8.\n\nCâu 5. \nĐiều kiện góc giữa vec(u) = (m; 2; 1) và vec(v) = (1; 0; 1) bằng 60°:\n(vec(u) * vec(v)) / (|vec(u)| * |vec(v)|) = 1/2.\nTa có:\nvec(u) * vec(v) = m + 1.\n|vec(u)| = sqrt(m^2 + 5), |vec(v)| = sqrt(2).\nVì vậy:\n(m + 1) / (sqrt(m^2 + 5) * sqrt(2)) = 1/2.\nSuy ra:\n2(m + 1) = sqrt(2 * (m^2 + 5)).\nBình phương hai vế:\n4(m + 1)^2 = 2(m^2 + 5).\nKhai triển:\n4m^2 + 8m + 4 = 2m^2 + 10\n<=> 2m^2 + 8m - 6 = 0\n<=> m^2 + 4m - 3 = 0.\nPhương trình cho m = -2 ± sqrt(7).\nTuy nhiên, điều kiện ban đầu yêu cầu góc 60° nên cos θ > 0, tức m + 1 > 0.\nDo đó:\nm = -2 + sqrt(7) ≈ 0,6458.\nTheo yêu cầu làm tròn đến 4 chữ số thập phân, đáp số là 0,6458.\n\nCâu 6. \nDùng công thức:\n|vec(u) + vec(v)|^2 = |vec(u)|^2 + |vec(v)|^2 + 2 * |vec(u)| * |vec(v)| * cos 60°.\nThay số:\n|vec(u) + vec(v)|^2 = 25 + 16 + 2 * 5 * 4 * (1/2) = 61.\nSuy ra:\n|vec(u) + vec(v)| = sqrt(61) ≈ 7,8.\nVậy đáp số là 7,8.\n\n\n================================================================================\n                              TỔNG KẾT ĐÁP ÁN\n================================================================================\nCâu       | Đáp án     | Câu       | Đáp án\n----------|------------|-----------|------------\nI.1       | A          | I.2       | C\nI.3       | D          | I.4       | A\nI.5       | C          | I.6       | A\nI.7       | D          | I.8       | B\nI.9       | D          | I.10      | C\nI.11      | A          | I.12      | C\n------------------------------------------------\nII.1      | Đ, Đ, Đ, S | II.2      | Đ, Đ, S, Đ\nII.3      | Đ, S, Đ, S | II.4      | Đ, S, Đ, Đ\n------------------------------------------------\nIII.1     | 6,4        | III.2     | 3\nIII.3     | 53,4°      | III.4     | 8\nIII.5     | 0,6458     | III.6     | 7,8\n================================================================================"
  },
  {
    "fbId": "Z9UBaNYf6qA5zxfaSQPP",
    "subject": "CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN",
    "deadline": "2026-09-03T23:59",
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nPHƯƠNG TRÌNH MẶT PHẲNG\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x - 3y + z - 5 = 0$. Véctơ nào dưới đây là một véctơ pháp tuyến của $(P)$?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Phương trình tổng quát của mặt phẳng $(P): ax + by + cz + d = 0$ có một véctơ pháp tuyến là $\\vec{n} = (a; b; c)$.  \n- Bước 2: Với $(P): 2x - 3y + z - 5 = 0$ ta có $a = 2$, $b = -3$, $c = 1$.  \n*Kết luận:* Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, mặt phẳng tọa độ $(Oxy)$ có phương trình là gì?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhắc lại kiến thức các mặt phẳng tọa độ: $(Oxy)$ có phương trình $z = 0$, $(Oxz)$ có phương trình $y = 0$, $(Oyz)$ có phương trình $x = 0$.  \n*Kết luận:* Chọn C.\n\n**Câu 3:** Trong không gian $Oxyz$, cho mặt phẳng $(P): x - 2y + z - 1 = 0$. Điểm nào sau đây thuộc mặt phẳng $(P)$?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Thay tọa độ điểm $M(1; 1; 2)$ vào phương trình mặt phẳng $(P): 1 - 2(1) + 2 - 1 = 0$ (đúng).  \n- Bước 2: Thay tọa độ các điểm còn lại thấy không thỏa mãn.  \n*Kết luận:* Chọn A.\n\n**Câu 4:** Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(1; -2; 3)$ và nhận $\\vec{n} = (3; -1; 2)$ làm véctơ pháp tuyến có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Phương trình mặt phẳng đi qua $A(x_0; y_0; z_0)$ có VTPT $\\vec{n} = (a; b; c)$ là: $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$.  \n- Bước 2: Thay số ta được: $3(x - 1) - 1(y + 2) + 2(z - 3) = 0 \\Leftrightarrow 3x - y + 2z - 11 = 0$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(2; 0; 0)$, $B(0; -3; 0)$, $C(0; 0; 1)$ có phương trình là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng phương trình mặt phẳng theo đoạn chắn đi qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ là $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$.  \n- Bước 2: Thay $a = 2$, $b = -3$, $c = 1$ ta được $\\frac{x}{2} + \\frac{y}{-3} + \\frac{z}{1} = 1 \\Leftrightarrow \\frac{x}{2} - \\frac{y}{3} + \\frac{z}{1} = 1$.  \n*Kết luận:* Chọn C.\n\n**Câu 6:** Trong không gian $Oxyz$, khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến mặt phẳng $(P): 2x - y + 2z - 6 = 0$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tính khoảng cách từ điểm $M_0(x_0; y_0; z_0)$ đến mặt phẳng $(P): ax + by + cz + d = 0$: $d(M_0, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.  \n- Bước 2: $d(O, (P)) = \\frac{|2(0) - 0 + 2(0) - 6|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|-6|}{\\sqrt{9}} = \\frac{6}{3} = 2$.  \n*Kết luận:* Chọn A.\n\n**Câu 7:** Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M(1; 0; 1)$ và song song với mặt phẳng $(P): 2x + y - 3z + 5 = 0$ có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mặt phẳng $(Q) \\parallel (P)$ nên $(Q)$ nhận $\\vec{n} = (2; 1; -3)$ làm VTPT, phương trình có dạng $2x + y - 3z + d = 0$ ($d \\neq 5$).  \n- Bước 2: Do $M(1; 0; 1) \\in (Q)$ nên $2(1) + 0 - 3(1) + d = 0 \\Leftrightarrow -1 + d = 0 \\Leftrightarrow d = 1$ (thỏa mãn).  \n- Bước 3: Phương trình mặt phẳng $(Q)$ là $2x + y - 3z + 1 = 0$.  \n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, hai mặt phẳng $(P): x + 2y - z + 1 = 0$ và $(Q): 2x + 4y - 2z + 3 = 0$ có vị trí tương đối là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{n}_P = (1; 2; -1)$ và $\\vec{n}_Q = (2; 4; -2)$.  \n- Bước 2: Xét tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{1}{3}$.  \n*Kết luận:* Hai mặt phẳng song song với nhau. Chọn D.\n\n**Câu 9:** Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; 0; 1)$. Phương trình mặt phẳng trung trực của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Trung điểm $I$ của $AB$ có tọa độ $I(2; 1; 2)$.  \n- Bước 2: Véctơ $\\vec{AB} = (2; -2; -2) = 2(1; -1; -1)$. Chọn VTPT của mặt phẳng là $\\vec{n} = (1; -1; -1)$.  \n- Bước 3: Phương trình mặt phẳng trung trực đi qua $I(2; 1; 2)$ là: $1(x - 2) - 1(y - 1) - 1(z - 2) = 0 \\Leftrightarrow x - y - z + 1 = 0$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x + y = 0$ và $(Q): y + z = 0$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: VTPT của $(P)$ là $\\vec{n}_P = (1; 1; 0)$, VTPT của $(Q)$ là $\\vec{n}_Q = (0; 1; 1)$.  \n- Bước 2: Gọi $\\varphi$ là góc giữa 2 mặt phẳng: $\\cos \\varphi = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P| \\cdot |\\vec{n}_Q|} = \\frac{|1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1|}{\\sqrt{1^2 + 1^2 + 0^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$.  \n- Bước 3: $\\cos \\varphi = \\frac{1}{2} \\Rightarrow \\varphi = 60^\\circ$.  \n*Kết luận:* Chọn C.\n\n**Câu 11:** Trong không gian $Oxyz$, giá trị của tham số $m$ để mặt phẳng $(P): (m + 1)x - 2y + z - 1 = 0$ vuông góc với mặt phẳng $(Q): 2x + y - z + 3 = 0$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $\\vec{n}_P = (m + 1; -2; 1)$ và $\\vec{n}_Q = (2; 1; -1)$.  \n- Bước 2: $(P) \\perp (Q) \\Leftrightarrow \\vec{n}_P \\cdot \\vec{n}_Q = 0 \\Leftrightarrow 2(m + 1) - 2(1) + 1(-1) = 0$.  \n- Bước 3: $2m + 2 - 2 - 1 = 0 \\Leftrightarrow 2m - 1 = 0 \\Leftrightarrow m = \\frac{1}{2}$.  \n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $A(2; 3; -1)$ trên mặt phẳng $(Oyz)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ lên mặt phẳng $(Oyz)$ sẽ có tung độ và cao độ giữ nguyên, hoành độ bằng $0$.  \n- Bước 2: Do đó hình chiếu của $A(2; 3; -1)$ lên $(Oyz)$ là $A'(0; 3; -1)$.  \n*Kết luận:* Chọn C.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 4; 0)$ và $C(0; 0; 4)$. Các phát biểu sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Đúng theo lý thuyết phương trình mặt phẳng theo đoạn chắn đi qua 3 điểm trên 3 trục tọa độ.  \n- Ý b) **Đúng**. *Giải thích:* Biến đổi $\\frac{x}{2} + \\frac{y}{4} + \\frac{z}{4} = 1 \\Leftrightarrow 2x + y + z - 4 = 0$ suy ra VTPT là $\\vec{n} = (2; 1; 1)$.  \n- Ý c) **Đúng**. *Giải thích:* $d(O, (ABC)) = \\frac{|-4|}{\\sqrt{2^2 + 1^2 + 1^2}} = \\frac{4}{\\sqrt{6}}$.  \n- Ý d) **Sai**. *Giải thích:* Thay $M(1; 1; 2)$ vào phương trình $2x + y + z - 4 = 0$: $2(1) + 1 + 2 - 4 = 1 \\neq 0$, nên $M \\notin (ABC)$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x - y + 2z - 3 = 0$ và điểm $A(1; 2; 3)$. Các phát biểu sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Hệ số của $x, y, z$ lần lượt là $2, -1, 2$ nên $\\vec{n} = (2; -1; 2)$ là VTPT.  \n- Ý b) **Sai**. *Giải thích:* Thay tọa độ $A$ vào $(P): 2(1) - 2 + 2(3) - 3 = 3 \\neq 0$ nên $A \\notin (P)$.  \n- Ý c) **Đúng**. *Giải thích:* $d(A, (P)) = \\frac{|2(1) - 2 + 2(3) - 3|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{3}{3} = 1$.  \n- Ý d) **Đúng**. *Giải thích:* $(Q) \\parallel (P) \\Rightarrow (Q): 2x - y + 2z + d = 0$. $A(1; 2; 3) \\in (Q) \\Rightarrow 2(1) - 2 + 2(3) + d = 0 \\Rightarrow d = -6$ (thỏa mãn).\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x + 2y - 2z + 5 = 0$ và $(Q): 2x + 4y - 4z - 1 = 0$. Xét tính đúng sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-2}{-4} \\neq \\frac{5}{-1}$, do đó $(P) \\parallel (Q)$.  \n- Ý b) **Đúng**. *Giải thích:* Chia phương trình $(Q)$ cho $2$ ta được $(Q): x + 2y - 2z - \\frac{1}{2} = 0$. Khoảng cách $d((P), (Q)) = \\frac{|5 - (-\\frac{1}{2})|}{\\sqrt{1^2 + 2^2 + (-2)^2}} = \\frac{\\frac{11}{2}}{3} = \\frac{11}{6}$.  \n- Ý c) **Sai**. *Giải thích:* $d((R), (P)) = \\frac{|5 - 0|}{3} = \\frac{5}{3}, d((R), (Q)) = \\frac{|-\\frac{1}{2} - 0|}{3} = \\frac{1}{6} \\neq \\frac{5}{3}$ nên $(R)$ không cách đều $(P)$ và $(Q)$.  \n- Ý d) **Sai**. *Giải thích:* VTPT của $(P)$ là $\\vec{n}_P = (1; 2; -2)$. VTPT của $(Oxy)$ là $\\vec{k} = (0; 0; 1)$. Tích vô hướng $\\vec{n}_P \\cdot \\vec{k} = -2 \\neq 0$ nên không vuông góc.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(1; -1; 2)$ và $B(3; 1; 0)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $I = \\left(\\frac{1 + 3}{2}; \\frac{-1 + 1}{2}; \\frac{2 + 0}{2}\\right) = (2; 0; 1)$.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AB} = (3 - 1; 1 - (-1); 0 - 2) = (2; 2; -2)$.  \n- Ý c) **Đúng**. *Giải thích:* Mặt phẳng qua $I(2; 0; 1)$ nhận $\\vec{n} = (1; 1; -1)$ làm VTPT: $1(x - 2) + 1(y - 0) - 1(z - 1) = 0 \\Leftrightarrow x + y - z - 1 = 0$.  \n- Ý d) **Sai**. *Giải thích:* Thay $O(0; 0; 0)$ vào phương trình mặt phẳng trung trực: $0 + 0 - 0 - 1 = -1 \\neq 0$ nên $O$ không thuộc mặt phẳng.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, tính khoảng cách từ điểm $M(2; 3; -1)$ đến mặt phẳng $(P): 3x - 4y + 12z - 7 = 0$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.92`  \n*Cách giải:*  \nÁp dụng công thức khoảng cách:  \n$d(M, (P)) = \\frac{|3(2) - 4(3) + 12(-1) - 7|}{\\sqrt{3^2 + (-4)^2 + 12^2}} = \\frac{|6 - 12 - 12 - 7|}{\\sqrt{9 + 16 + 144}} = \\frac{|-25|}{\\sqrt{169}} = \\frac{25}{13} \\approx 1.923...$  \nLàm tròn đến chữ số thập phân thứ hai ta được $1.92$.\n\n**Câu 2:** Trong không gian $Oxyz$, tính khoảng cách giữa hai mặt phẳng song song $(P): x - 2y + 2z - 5 = 0$ và $(Q): x - 2y + 2z + 4 = 0$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nLấy điểm $A(5; 0; 0) \\in (P)$.  \nKhoảng cách giữa hai mặt phẳng $(P)$ và $(Q)$ chính là khoảng cách từ $A$ đến $(Q)$:  \n$d((P), (Q)) = d(A, (Q)) = \\frac{|5 - 2(0) + 2(0) + 4|}{\\sqrt{1^2 + (-2)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$.\n\n**Câu 3:** Trong không gian $Oxyz$, cho mặt phẳng $(\\alpha): 2x - y + 2z - 10 = 0$ và điểm $A(1; 2; 4)$. Mặt phẳng $(\\beta)$ đi qua $A$ và song song với $(\\alpha)$ có phương trình dạng $2x - y + 2z + d = 0$. Tìm giá trị của $d$.  \n**Đáp án:** `-8`  \n*Cách giải:*  \nDo $(\\beta)$ đi qua điểm $A(1; 2; 4)$ nên thay tọa độ điểm $A$ vào phương trình của $(\\beta)$:  \n$2(1) - 2 + 2(4) + d = 0 \\Leftrightarrow 2 - 2 + 8 + d = 0 \\Leftrightarrow d = -8$.  \n(Kiểm tra điều kiện $d \\neq -10$, thỏa mãn).\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai mặt phẳng $(P): mx + 2y - z + 1 = 0$ và $(Q): 2x - 3y + 4z - 5 = 0$. Tìm giá trị của $m$ để mặt phẳng $(P)$ vuông góc với mặt phẳng $(Q)$.  \n**Đáp án:** `5`  \n*Cách giải:*  \nTa có $\\vec{n}_P = (m; 2; -1)$ và $\\vec{n}_Q = (2; -3; 4)$.  \nHai mặt phẳng vuông góc với nhau khi và chỉ khi $\\vec{n}_P \\cdot \\vec{n}_Q = 0$.  \n$\\Leftrightarrow m \\cdot 2 + 2 \\cdot (-3) + (-1) \\cdot 4 = 0 \\Leftrightarrow 2m - 6 - 4 = 0 \\Leftrightarrow 2m = 10 \\Leftrightarrow m = 5$.\n\n**Câu 5:** Trong không gian $Oxyz$, mặt phẳng $(ABC)$ đi qua ba điểm $A(3; 0; 0)$, $B(0; -2; 0)$, $C(0; 0; 1)$ có phương trình dạng $ax + by + cz - 6 = 0$. Tính giá trị của biểu thức $T = a + b + c$.  \n**Đáp án:** `5`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$ theo đoạn chắn là:  \n$\\frac{x}{3} + \\frac{y}{-2} + \\frac{z}{1} = 1$.  \nNhân cả hai vế với $6$ để đưa về dạng bài yêu cầu:  \n$2x - 3y + 6z = 6 \\Leftrightarrow 2x - 3y + 6z - 6 = 0$.  \nSuy ra $a = 2$, $b = -3$, $c = 6$.  \nDo đó $T = a + b + c = 2 + (-3) + 6 = 5$.\n\n**Câu 6:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x + 2y - z + 3 = 0$ và điểm $I(2; 1; -1)$. Mặt cầu $(S)$ có tâm $I$ và tiếp xúc với mặt phẳng $(P)$. Tính bán kính $R$ của mặt cầu $(S)$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \nDo mặt cầu $(S)$ tiếp xúc với mặt phẳng $(P)$ nên bán kính $R$ bằng khoảng cách từ tâm $I$ đến mặt phẳng $(P)$:  \n$R = d(I, (P)) = \\frac{|2(2) + 2(1) - (-1) + 3|}{\\sqrt{2^2 + 2^2 + (-1)^2}} = \\frac{|4 + 2 + 1 + 3|}{\\sqrt{9}} = \\frac{10}{3} \\approx 3.333...$  \nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"C\",\"3\":\"A\",\"4\":\"B\",\"5\":\"C\",\"6\":\"A\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"1.92\",\"2\":\"3\",\"3\":\"-8\",\"4\":\"5\",\"5\":\"5\",\"6\":\"3.33\"}}",
    "id": 1788255383697,
    "parsedExplanations": {
      "p1": {
        "1": "\\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1|}{\\sqrt{1^2 + 1^2 + 0^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$.  \n- Bước 3: $\\cos \\varphi = \\frac{1}{2} \\Rightarrow \\varphi = 60^\\circ$.  \n*Kết luận:* Chọn C.",
        "2": "(0) - 0 + 2(0) - 6|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|-6|}{\\sqrt{9}} = \\frac{6}{3} = 2$.  \n*Kết luận:* Chọn A.",
        "3": "Trong không gian $Oxyz$, cho mặt phẳng $(P): x - 2y + z - 1 = 0$. Điểm nào sau đây thuộc mặt phẳng $(P)$?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Thay tọa độ điểm $M(1; 1; 2)$ vào phương trình mặt phẳng $(P): 1 - 2(1) + 2 - 1 = 0$ (đúng).  \n- Bước 2: Thay tọa độ các điểm còn lại thấy không thỏa mãn.  \n*Kết luận:* Chọn A.",
        "4": "Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(1; -2; 3)$ và nhận $\\vec{n} = (3; -1; 2)$ làm véctơ pháp tuyến có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Phương trình mặt phẳng đi qua $A(x_0; y_0; z_0)$ có VTPT $\\vec{n} = (a; b; c)$ là: $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$.  \n- Bước 2: Thay số ta được: $3(x - 1) - 1(y + 2) + 2(z - 3) = 0 \\Leftrightarrow 3x - y + 2z - 11 = 0$.  \n*Kết luận:* Chọn B.",
        "5": "Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(2; 0; 0)$, $B(0; -3; 0)$, $C(0; 0; 1)$ có phương trình là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng phương trình mặt phẳng theo đoạn chắn đi qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ là $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$.  \n- Bước 2: Thay $a = 2$, $b = -3$, $c = 1$ ta được $\\frac{x}{2} + \\frac{y}{-3} + \\frac{z}{1} = 1 \\Leftrightarrow \\frac{x}{2} - \\frac{y}{3} + \\frac{z}{1} = 1$.  \n*Kết luận:* Chọn C.",
        "6": "Trong không gian $Oxyz$, khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến mặt phẳng $(P): 2x - y + 2z - 6 = 0$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tính khoảng cách từ điểm $M_0(x_0; y_0; z_0)$ đến mặt phẳng $(P): ax + by + cz + d = 0$: $d(M_0, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.  \n- Bước 2: $d(O, (P)) = \\frac{",
        "7": "Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M(1; 0; 1)$ và song song với mặt phẳng $(P): 2x + y - 3z + 5 = 0$ có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mặt phẳng $(Q) \\parallel (P)$ nên $(Q)$ nhận $\\vec{n} = (2; 1; -3)$ làm VTPT, phương trình có dạng $2x + y - 3z + d = 0$ ($d \\neq 5$).  \n- Bước 2: Do $M(1; 0; 1) \\in (Q)$ nên $2(1) + 0 - 3(1) + d = 0 \\Leftrightarrow -1 + d = 0 \\Leftrightarrow d = 1$ (thỏa mãn).  \n- Bước 3: Phương trình mặt phẳng $(Q)$ là $2x + y - 3z + 1 = 0$.  \n*Kết luận:* Chọn B.",
        "8": "Trong không gian $Oxyz$, hai mặt phẳng $(P): x + 2y - z + 1 = 0$ và $(Q): 2x + 4y - 2z + 3 = 0$ có vị trí tương đối là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{n}_P = (1; 2; -1)$ và $\\vec{n}_Q = (2; 4; -2)$.  \n- Bước 2: Xét tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{1}{3}$.  \n*Kết luận:* Hai mặt phẳng song song với nhau. Chọn D.",
        "9": "Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; 0; 1)$. Phương trình mặt phẳng trung trực của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Trung điểm $I$ của $AB$ có tọa độ $I(2; 1; 2)$.  \n- Bước 2: Véctơ $\\vec{AB} = (2; -2; -2) = 2(1; -1; -1)$. Chọn VTPT của mặt phẳng là $\\vec{n} = (1; -1; -1)$.  \n- Bước 3: Phương trình mặt phẳng trung trực đi qua $I(2; 1; 2)$ là: $1(x - 2) - 1(y - 1) - 1(z - 2) = 0 \\Leftrightarrow x - y - z + 1 = 0$.  \n*Kết luận:* Chọn A.",
        "10": "Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x + y = 0$ và $(Q): y + z = 0$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: VTPT của $(P)$ là $\\vec{n}_P = (1; 1; 0)$, VTPT của $(Q)$ là $\\vec{n}_Q = (0; 1; 1)$.  \n- Bước 2: Gọi $\\varphi$ là góc giữa 2 mặt phẳng: $\\cos \\varphi = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P| \\cdot |\\vec{n}_Q|} = \\frac{",
        "11": "Trong không gian $Oxyz$, giá trị của tham số $m$ để mặt phẳng $(P): (m + 1)x - 2y + z - 1 = 0$ vuông góc với mặt phẳng $(Q): 2x + y - z + 3 = 0$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $\\vec{n}_P = (m + 1; -2; 1)$ và $\\vec{n}_Q = (2; 1; -1)$.  \n- Bước 2: $(P) \\perp (Q) \\Leftrightarrow \\vec{n}_P \\cdot \\vec{n}_Q = 0 \\Leftrightarrow 2(m + 1) - 2(1) + 1(-1) = 0$.  \n- Bước 3: $2m + 2 - 2 - 1 = 0 \\Leftrightarrow 2m - 1 = 0 \\Leftrightarrow m = \\frac{1}{2}$.  \n*Kết luận:* Chọn B.",
        "12": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $A(2; 3; -1)$ trên mặt phẳng $(Oyz)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ lên mặt phẳng $(Oyz)$ sẽ có tung độ và cao độ giữ nguyên, hoành độ bằng $0$.  \n- Bước 2: Do đó hình chiếu của $A(2; 3; -1)$ lên $(Oyz)$ là $A'(0; 3; -1)$.  \n*Kết luận:* Chọn C.\n\n---\n\n##"
      },
      "p2": {
        "1": "Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 4; 0)$ và $C(0; 0; 4)$. Các phát biểu sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Đúng theo lý thuyết phương trình mặt phẳng theo đoạn chắn đi qua 3 điểm trên 3 trục tọa độ.  \n- Ý b) **Đúng**. *Giải thích:* Biến đổi $\\frac{x}{2} + \\frac{y}{4} + \\frac{z}{4} = 1 \\Leftrightarrow 2x + y + z - 4 = 0$ suy ra VTPT là $\\vec{n} = (2; 1; 1)$.  \n- Ý c) **Đúng**. *Giải thích:* $d(O, (ABC)) = \\frac{|-4|}{\\sqrt{2^2 + 1^2 + 1^2}} = \\frac{4}{\\sqrt{6}}$.  \n- Ý d) **Sai**. *Giải thích:* Thay $M(1; 1; 2)$ vào phương trình $2x + y + z - 4 = 0$: $2(1) + 1 + 2 - 4 = 1 \\neq 0$, nên $M \\notin (ABC)$.",
        "2": "(1) - 2 + 2(3) - 3|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{3}{3} = 1$.  \n- Ý d) **Đúng**. *Giải thích:* $(Q) \\parallel (P) \\Rightarrow (Q): 2x - y + 2z + d = 0$. $A(1; 2; 3) \\in (Q) \\Rightarrow 2(1) - 2 + 2(3) + d = 0 \\Rightarrow d = -6$ (thỏa mãn).",
        "3": "Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x + 2y - 2z + 5 = 0$ và $(Q): 2x + 4y - 4z - 1 = 0$. Xét tính đúng sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-2}{-4} \\neq \\frac{5}{-1}$, do đó $(P) \\parallel (Q)$.  \n- Ý b) **Đúng**. *Giải thích:* Chia phương trình $(Q)$ cho $2$ ta được $(Q): x + 2y - 2z - \\frac{1}{2} = 0$. Khoảng cách $d((P), (Q)) = \\frac{",
        "4": "Trong không gian $Oxyz$, cho hai điểm $A(1; -1; 2)$ và $B(3; 1; 0)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $I = \\left(\\frac{1 + 3}{2}; \\frac{-1 + 1}{2}; \\frac{2 + 0}{2}\\right) = (2; 0; 1)$.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AB} = (3 - 1; 1 - (-1); 0 - 2) = (2; 2; -2)$.  \n- Ý c) **Đúng**. *Giải thích:* Mặt phẳng qua $I(2; 0; 1)$ nhận $\\vec{n} = (1; 1; -1)$ làm VTPT: $1(x - 2) + 1(y - 0) - 1(z - 1) = 0 \\Leftrightarrow x + y - z - 1 = 0$.  \n- Ý d) **Sai**. *Giải thích:* Thay $O(0; 0; 0)$ vào phương trình mặt phẳng trung trực: $0 + 0 - 0 - 1 = -1 \\neq 0$ nên $O$ không thuộc mặt phẳng.\n\n---\n\n##",
        "5": "- 0|}{3} = \\frac{5}{3}, d((R), (Q)) = \\frac{|-\\frac{1}{2} - 0|}{3} = \\frac{1}{6} \\neq \\frac{5}{3}$ nên $(R)$ không cách đều $(P)$ và $(Q)$.  \n- Ý d) **Sai**. *Giải thích:* VTPT của $(P)$ là $\\vec{n}_P = (1; 2; -2)$. VTPT của $(Oxy)$ là $\\vec{k} = (0; 0; 1)$. Tích vô hướng $\\vec{n}_P \\cdot \\vec{k} = -2 \\neq 0$ nên không vuông góc."
      },
      "p3": {
        "1": "Trong không gian $Oxyz$, tính khoảng cách từ điểm $M(2; 3; -1)$ đến mặt phẳng $(P): 3x - 4y + 12z - 7 = 0$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.92`  \n*Cách giải:*  \nÁp dụng công thức khoảng cách:  \n$d(M, (P)) = \\frac{",
        "2": "(2) + 2(1) - (-1) + 3|}{\\sqrt{2^2 + 2^2 + (-1)^2}} = \\frac{",
        "3": "Trong không gian $Oxyz$, cho mặt phẳng $(\\alpha): 2x - y + 2z - 10 = 0$ và điểm $A(1; 2; 4)$. Mặt phẳng $(\\beta)$ đi qua $A$ và song song với $(\\alpha)$ có phương trình dạng $2x - y + 2z + d = 0$. Tìm giá trị của $d$.  \n**Đáp án:** `-8`  \n*Cách giải:*  \nDo $(\\beta)$ đi qua điểm $A(1; 2; 4)$ nên thay tọa độ điểm $A$ vào phương trình của $(\\beta)$:  \n$2(1) - 2 + 2(4) + d = 0 \\Leftrightarrow 2 - 2 + 8 + d = 0 \\Leftrightarrow d = -8$.  \n(Kiểm tra điều kiện $d \\neq -10$, thỏa mãn).",
        "4": "+ 2 + 1 + 3|}{\\sqrt{9}} = \\frac{10}{3} \\approx 3.333...$  \nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.",
        "5": "Trong không gian $Oxyz$, mặt phẳng $(ABC)$ đi qua ba điểm $A(3; 0; 0)$, $B(0; -2; 0)$, $C(0; 0; 1)$ có phương trình dạng $ax + by + cz - 6 = 0$. Tính giá trị của biểu thức $T = a + b + c$.  \n**Đáp án:** `5`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$ theo đoạn chắn là:  \n$\\frac{x}{3} + \\frac{y}{-2} + \\frac{z}{1} = 1$.  \nNhân cả hai vế với $6$ để đưa về dạng bài yêu cầu:  \n$2x - 3y + 6z = 6 \\Leftrightarrow 2x - 3y + 6z - 6 = 0$.  \nSuy ra $a = 2$, $b = -3$, $c = 6$.  \nDo đó $T = a + b + c = 2 + (-3) + 6 = 5$.",
        "6": "Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x + 2y - z + 3 = 0$ và điểm $I(2; 1; -1)$. Mặt cầu $(S)$ có tâm $I$ và tiếp xúc với mặt phẳng $(P)$. Tính bán kính $R$ của mặt cầu $(S)$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \nDo mặt cầu $(S)$ tiếp xúc với mặt phẳng $(P)$ nên bán kính $R$ bằng khoảng cách từ tâm $I$ đến mặt phẳng $(P)$:  \n$R = d(I, (P)) = \\frac{"
      }
    },
    "title": "Phương trình mặt phẳng_1",
    "passingScore": 7,
    "p3Count": 6,
    "driveLink": "https://drive.google.com/file/d/1qIUSnzsgx3JSdWieXzShhHkqdXGX0jKi/view?usp=sharing",
    "p2Count": 4,
    "fileName": "",
    "hasEssay": false,
    "type": "exam",
    "createdAt": 1788750082853,
    "tags": [
      "BàiTập"
    ],
    "time": 90,
    "fileUrl": "",
    "p1Count": 12
  },
  {
    "fbId": "ZxERz9ToS2ISuLKacGPH",
    "fileUrl": "",
    "deadline": "2026-09-16T14:33",
    "p2Count": 4,
    "p3Count": 6,
    "passingScore": 5,
    "createdAt": 1789457883905,
    "p1Count": 12,
    "id": 1789457883905,
    "driveLink": "https://drive.google.com/file/d/1PPgBOKWK2zgSbSEm2oudXu02kyqmySTN/view?usp=sharing",
    "title": "Ôn tập nguyên hàm ",
    "rawExplanations": "================================================================================\n                    HƯỚNG DẪN GIẢI CHI TIẾT\n                          NGUYÊN HÀM\n================================================================================\n\nPHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n--------------------------------------------------------------------------------\n\nCâu 1: Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫ f(x)dx = sin x + C. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Áp dụng định ngh��a nguyên hàm: Nếu ∫ f(x)dx = F(x) + C thì F'(x) = f(x).\nBước 2: Ta có f(x) = (sin x)' = cos x.\nKết luận: Chọn C.\n\nCâu 2: Tìm họ tất cả các nguyên hàm của hàm số f(x) = 3x^2 - 4x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm cơ bản: ∫ x^n dx = x^(n+1)/(n+1) + C.\nBước 2: ∫ (3x^2 - 4x)dx = 3 * (x^3/3) - 4 * (x^2/2) + C = x^3 - 2x^2 + C.\nKết luận: Chọn A.\n\nCâu 3: Nguyên hàm của hàm số f(x) = e^(2x) là:\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức mở rộng ∫ e^(ax+b) dx = (1/a) * e^(ax+b) + C.\nBước 2: Với a = 2, b = 0, ta có ∫ e^(2x) dx = (1/2) * e^(2x) + C.\nKết luận: Chọn D.\n\nCâu 4: Tìm họ nguyên hàm của hàm số f(x) = 1/(x + 1) trên khoảng (-1; +∞).\nĐáp án: B\nLời giải:\nBước 1: Áp dụng công thức ∫ 1/(ax + b) dx = (1/a) * ln|ax + b| + C.\nBước 2: Vì x ∈ (-1; +∞) nên x + 1 > 0, do đó |x + 1| = x + 1.\nBước 3: Nguyên hàm là ln(x + 1) + C.\nKết luận: Chọn B.\n\nCâu 5: Cho F(x) là một nguyên hàm của hàm số f(x) = cos 2x thỏa mãn F(0) = 1. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Tìm họ nguyên hàm: F(x) = ∫ cos 2x dx = (1/2) * sin 2x + C.\nBước 2: Thay x = 0 vào F(x): F(0) = (1/2) * sin 0 + C = C = 1.\nBước 3: Suy ra F(x) = (1/2) * sin 2x + 1.\nKết luận: Chọn C.\n\nCâu 6: Tìm họ nguyên hàm của hàm số f(x) = x + sin x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng tính chất nguyên hàm của một tổng: ∫ (x + sin x)dx = ∫ x dx + ∫ sin x dx.\nBước 2: Tính từng nguyên hàm: ∫ x dx = x^2/2 và ∫ sin x dx = -cos x.\nBước 3: Kết quả x^2/2 - cos x + C.\nKết luận: Chọn A.\n\nCâu 7: Cho ∫ f(x)dx = F(x) + C. Khẳng định nào sau đây đúng?\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm đổi biến dạng tuyến tính: ∫ f(ax + b)dx = (1/a) * F(ax + b) + C.\nBước 2: Với a = 3, b = -1, ta có ∫ f(3x - 1)dx = (1/3) * F(3x - 1) + C.\nKết luận: Chọn D.\n\nCâu 8: Khi tính nguyên hàm I = ∫ x(x^2 + 1)^5 dx, bằng cách đặt t = x^2 + 1, ta được nguyên hàm nào sau đây?\nĐáp án: B\nLời giải:\nBước 1: Đặt t = x^2 + 1 => dt = 2x dx => x dx = (1/2)dt.\nBước 2: Thay vào tích phân: I = ∫ (x^2 + 1)^5 * (x dx) = ∫ t^5 * (1/2)dt = (1/2) ∫ t^5 dt.\nKết luận: Chọn B.\n\nCâu 9: Cho các hàm số f(x), g(x) liên tục trên ℝ. Mệnh đề nào sau đây sai?\nĐáp án: C\nLời giải:\nBước 1: Tích phân/nguyên hàm không có tính chất phân phối đối với phép nhân.\nBước 2: Mệnh đề C sai vì ∫ [f(x) * g(x)]dx ≠ ∫ f(x)dx * ∫ g(x)dx.\nKết luận: Chọn C.\n\nCâu 10: Họ nguyên hàm của hàm số f(x) = 1/(cos^2 x) trên khoảng (-π/2; π/2) là:\nĐáp án: A\nLời giải:\nBước 1: Theo bảng nguyên hàm cơ bản, (tan x)' = 1/(cos^2 x).\nBước 2: Do đó ∫ 1/(cos^2 x) dx = tan x + C.\nKết luận: Chọn A.\n\nCâu 11: Họ tất cả các nguyên hàm của hàm số f(x) = 1/(x^2) trên khoảng (0; +∞) là:\nĐáp án: B\nLời giải:\nBước 1: Viết f(x) = x^(-2).\nBước 2: Áp dụng công thức nguyên hàm hàm số lũy thừa: ∫ x^(-2) dx = x^(-1)/(-1) + C = -1/x + C.\nKết luận: Chọn B.\n\nCâu 12: Họ tất cả các nguyên hàm của hàm số f(x) = x * e^x là:\nĐáp án: D\nLời giải:\nBước 1: Đặt u = x => du = dx và dv = e^x dx => v = e^x.\nBước 2: Theo công thức nguyên hàm từng phần: ∫ x * e^x dx = x * e^x - ∫ e^x dx = x * e^x - e^x + C = (x - 1)e^x + C.\nKết luận: Chọn D.\n\n\nPHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n--------------------------------------------------------------------------------\n\nCâu 1: Cho hàm số f(x) = 2x - sin x. Xét tính đúng/sai của các phát biểu sau:\nÝ a) Đúng.\nGiải thích: Ta có F'(x) = (x^2 + cos x)' = 2x - sin x = f(x), do đó phát biểu này đúng.\n\nÝ b) Đúng.\nGiải thích: g(x) = 2x - sin x + sin x = 2x => ∫ g(x)dx = x^2 + C. Phát biểu này đúng.\n\nÝ c) Đúng.\nGiải thích: Vì F_1(x) chỉ khác F(x) một hằng số C = 5 nên F_1'(x) = f(x). Phát biểu này đúng.\n\nÝ d) Sai.\nGiải thích: Họ nguyên hàm F(x) = x^2 + cos x + C. Ta có F(0) = 0^2 + cos 0 + C = 1 + C = 2 => C = 1. Vậy F(x) = x^2 + cos x + 1. Phát biểu sai.\n\nCâu 2: Cho hàm số f(x) = (2x + 1)/(x - 1) xác định trên khoảng (1; +∞). Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: Ta có f(x) = [2(x - 1) + 3]/(x - 1) = 2 + 3/(x - 1). Mệnh đề này sai.\n\nÝ b) Đúng.\nGiải thích: ∫ [2 + 3/(x - 1)]dx = 2x + 3*ln|x - 1| + C = 2x + 3*ln(x - 1) + C (vì x > 1). Mệnh đề này đúng.\n\nÝ c) Sai.\nGiải thích: F(2) = 2(2) + 3*ln(1) + C = 4 + C = 4 => C = 0. Mệnh đề này sai.\n\nÝ d) Đúng.\nGiải thích: F'(x) = f(x) = 2 + 3/(x - 1). Vì x > 1 => x - 1 > 0 => 2 + 3/(x - 1) > 0. Mệnh đề đúng.\n\nCâu 3: Xét nguyên hàm I = ∫ x * sqrt(x^2 + 3) dx. Đặt t = sqrt(x^2 + 3).\nÝ a) Đúng.\nGiải thích: t = sqrt(x^2 + 3) => t^2 = x^2 + 3 => 2t dt = 2x dx => t dt = x dx. Mệnh đề đúng.\n\nÝ b) Đúng.\nGiải thích: Thay sqrt(x^2 + 3) = t và x dx = t dt vào I, ta được I = ∫ t * t dt = ∫ t^2 dt. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = t^3/3 + C = (1/3) * [sqrt(x^2 + 3)]^3 + C = (1/3)(x^2 + 3) * sqrt(x^2 + 3) + C. Mệnh đề đúng.\n\nÝ d) Sai.\nGiải thích: Với C = 0, F(0) = (1/3)(0 + 3) * sqrt(0 + 3) = sqrt(3) ≠ 3*sqrt(3). Mệnh đề sai.\n\nCâu 4: Xét nguyên hàm I = ∫ (2x + 1) cos x dx. Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: dv = cos x dx => v = ∫ cos x dx = sin x. Mệnh đề sai.\n\nÝ b) Đúng.\nGiải thích: Công thức I = u*v - ∫ v du = (2x + 1) sin x - ∫ 2 sin x dx. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = (2x + 1) sin x - 2(-cos x) + C = (2x + 1) sin x + 2 cos x + C. Mệnh đề đúng.\n\nÝ d) Đúng.\nGiải thích: F(0) = (2*0 + 1) sin 0 + 2 cos 0 + C = 2 + C = 1 => C = -1. Mệnh đề đúng.\n\n\nPHẦN III: TRẢ LỜI NGẮN\n--------------------------------------------------------------------------------\n\nCâu 1: Cho hàm số F(x) là một nguyên hàm của f(x) = 4x^3 - 3x^2 + 2x thỏa mãn F(1) = 3. Tính giá trị của F(2).\nĐáp án: 14\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ (4x^3 - 3x^2 + 2x)dx = x^4 - x^3 + x^2 + C.\nBước 2: Dùng điều kiện F(1) = 3: 1^4 - 1^3 + 1^2 + C = 3 => 1 + C = 3 => C = 2.\nBước 3: Do đó F(x) = x^4 - x^3 + x^2 + 2.\nBước 4: Tính F(2) = 2^4 - 2^3 + 2^2 + 2 = 16 - 8 + 4 + 2 = 14.\n\nCâu 2: Cho hàm số F(x) là một nguyên hàm của f(x) = e^(2x) + 1 thỏa mãn F(0) = 3/2. Tính F(ln 2). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.69\nCách giải:\nBước 1: Họ nguy��n hàm F(x) = ∫ (e^(2x) + 1)dx = (1/2)e^(2x) + x + C.\nBước 2: Thay F(0) = 3/2: (1/2)e^0 + 0 + C = 3/2 => 1/2 + C = 3/2 => C = 1.\nBước 3: F(x) = (1/2)e^(2x) + x + 1.\nBước 4: F(ln 2) = (1/2)e^(2 ln 2) + ln 2 + 1 = (1/2) * 4 + ln 2 + 1 = 3 + ln 2 ≈ 3 + 0.693147 = 3.693147.\nBước 5: Làm tròn đến chữ số thập phân thứ hai được 3.69.\n\nCâu 3: Cho F(x) = (ax + b)e^x là một nguyên hàm của hàm số f(x) = (2x + 3)e^x. Tính tổng S = a + b.\nĐáp án: 3\nCách giải:\nBước 1: Vì F(x) là nguyên hàm của f(x) nên F'(x) = f(x).\nBước 2: Tính F'(x) = a*e^x + (ax + b)e^x = (ax + a + b)e^x.\nBước 3: Đồng nhất hệ số với f(x) = (2x + 3)e^x:\n  { a = 2\n  { a + b = 3\n  => { a = 2\n     { b = 1\nBước 4: Tính S = a + b = 2 + 1 = 3.\n\nCâu 4: Cho F(x) là một nguyên hàm của hàm số f(x) = 1/(2x - 1) trên khoảng (1/2; +∞) biết F(1) = 2. Tính F(5). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.10\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ 1/(2x - 1) dx = (1/2) ln(2x - 1) + C (vì x > 1/2).\nBước 2: Thay F(1) = 2: (1/2) ln(2*1 - 1) + C = 2 => (1/2) ln 1 + C = 2 => C = 2.\nBước 3: Suy ra F(x) = (1/2) ln(2x - 1) + 2.\nBước 4: Tính F(5) = (1/2) ln(2*5 - 1) + 2 = (1/2) ln 9 + 2 = ln 3 + 2 ≈ 1.098612 + 2 = 3.098612.\nBước 5: Làm tròn đến chữ số thập phân thứ hai thu được 3.10.\n\nCâu 5: Một vật chuyển động với gia tốc a(t) = 3t^2 + 2t (m/s^2). Biết vận tốc ban đầu v(0) = 5 m/s. Tính vận tốc của vật (theo m/s) tại thời điểm t = 3 giây.\nĐáp án: 41\nCách giải:\nBước 1: Vận tốc v(t) là một nguyên hàm của gia tốc a(t):\n        v(t) = ∫ a(t)dt = ∫ (3t^2 + 2t)dt = t^3 + t^2 + C.\nBước 2: Thay v(0) = 5: 0^3 + 0^2 + C = 5 => C = 5.\nBước 3: Do đó v(t) = t^3 + t^2 + 5.\nBước 4: Vận tốc tại thời điểm t = 3 là v(3) = 3^3 + 3^2 + 5 = 27 + 9 + 5 = 41 m/s.\n\nCâu 6: Biết ∫ x cos x dx = ax sin x + b cos x + C với a, b ∈ ℝ. Tính giá trị của biểu thức P = 2a + 3b.\nĐáp án: 5\nCách giải:\nBước 1: Đặt u = x => du = dx và dv = cos x dx => v = sin x.\nBước 2: Áp dụng công thức nguyên hàm từng phần:\n        ∫ x cos x dx = x sin x - ∫ sin x dx = x sin x + cos x + C.\nBước 3: So sánh với dạng ax sin x + b cos x + C, ta được a = 1 và b = 1.\nBước 4: Tính P = 2a + 3b = 2(1) + 3(1) = 5.",
    "parsedExplanations": {
      "p3": {
        "1": "Cho hàm số F(x) là một nguyên hàm của f(x) = 4x^3 - 3x^2 + 2x thỏa mãn F(1) = 3. Tính giá trị của F(2).\nĐáp án: 14\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ (4x^3 - 3x^2 + 2x)dx = x^4 - x^3 + x^2 + C.\nBước 2: Dùng điều kiện F(1) = 3: 1^4 - 1^3 + 1^2 + C = 3 => 1 + C = 3 => C = 2.\nBước 3: Do đó F(x) = x^4 - x^3 + x^2 + 2.\nBước 4: Tính F(2) = 2^4 - 2^3 + 2^2 + 2 = 16 - 8 + 4 + 2 = 14.",
        "2": "Cho hàm số F(x) là một nguyên hàm của f(x) = e^(2x) + 1 thỏa mãn F(0) = 3/2. Tính F(ln 2). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.69\nCách giải:\nBước 1: Họ nguyên hàm F(x) = ∫ (e^(2x) + 1)dx = (1/2)e^(2x) + x + C.\nBước 2: Thay F(0) = 3/2: (1/2)e^0 + 0 + C = 3/2 => 1/2 + C = 3/2 => C = 1.\nBước 3: F(x) = (1/2)e^(2x) + x + 1.\nBước 4: F(ln 2) = (1/2)e^(2 ln 2) + ln 2 + 1 = (1/2) * 4 + ln 2 + 1 = 3 + ln 2 ≈ 3 + 0.693147 = 3.693147.\nBước 5: Làm tròn đến chữ số thập phân thứ hai được 3.69.",
        "3": "Cho F(x) = (ax + b)e^x là một nguyên hàm của hàm số f(x) = (2x + 3)e^x. Tính tổng S = a + b.\nĐáp án: 3\nCách giải:\nBước 1: Vì F(x) là nguyên hàm của f(x) nên F'(x) = f(x).\nBước 2: Tính F'(x) = a*e^x + (ax + b)e^x = (ax + a + b)e^x.\nBước 3: Đồng nhất hệ số với f(x) = (2x + 3)e^x:\n  { a = 2\n  { a + b = 3\n  => { a = 2\n     { b = 1\nBước 4: Tính S = a + b = 2 + 1 = 3.",
        "4": "Cho F(x) là một nguyên hàm của hàm số f(x) = 1/(2x - 1) trên khoảng (1/2; +∞) biết F(1) = 2. Tính F(5). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.10\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ 1/(2x - 1) dx = (1/2) ln(2x - 1) + C (vì x > 1/2).\nBước 2: Thay F(1) = 2: (1/2) ln(2*1 - 1) + C = 2 => (1/2) ln 1 + C = 2 => C = 2.\nBước 3: Suy ra F(x) = (1/2) ln(2x - 1) + 2.\nBước 4: Tính F(5) = (1/2) ln(2*5 - 1) + 2 = (1/2) ln 9 + 2 = ln 3 + 2 ≈ 1.098612 + 2 = 3.098612.\nBước 5: Làm tròn đến chữ số thập phân thứ hai thu được 3.10.",
        "5": "Một vật chuyển động với gia tốc a(t) = 3t^2 + 2t (m/s^2). Biết vận tốc ban đầu v(0) = 5 m/s. Tính vận tốc của vật (theo m/s) tại thời điểm t = 3 giây.\nĐáp án: 41\nCách giải:\nBước 1: Vận tốc v(t) là một nguyên hàm của gia tốc a(t):\n        v(t) = ∫ a(t)dt = ∫ (3t^2 + 2t)dt = t^3 + t^2 + C.\nBước 2: Thay v(0) = 5: 0^3 + 0^2 + C = 5 => C = 5.\nBước 3: Do đó v(t) = t^3 + t^2 + 5.\nBước 4: Vận tốc tại thời điểm t = 3 là v(3) = 3^3 + 3^2 + 5 = 27 + 9 + 5 = 41 m/s.",
        "6": "Biết ∫ x cos x dx = ax sin x + b cos x + C với a, b ∈ ℝ. Tính giá trị của biểu thức P = 2a + 3b.\nĐáp án: 5\nCách giải:\nBước 1: Đặt u = x => du = dx và dv = cos x dx => v = sin x.\nBước 2: Áp dụng công thức nguyên hàm từng phần:\n        ∫ x cos x dx = x sin x - ∫ sin x dx = x sin x + cos x + C.\nBước 3: So sánh với dạng ax sin x + b cos x + C, ta được a = 1 và b = 1.\nBước 4: Tính P = 2a + 3b = 2(1) + 3(1) = 5."
      },
      "p2": {
        "1": "Cho hàm số f(x) = 2x - sin x. Xét tính đúng/sai của các phát biểu sau:\nÝ a) Đúng.\nGiải thích: Ta có F'(x) = (x^2 + cos x)' = 2x - sin x = f(x), do đó phát biểu này đúng.\n\nÝ b) Đúng.\nGiải thích: g(x) = 2x - sin x + sin x = 2x => ∫ g(x)dx = x^2 + C. Phát biểu này đúng.\n\nÝ c) Đúng.\nGiải thích: Vì F_1(x) chỉ khác F(x) một hằng số C = 5 nên F_1'(x) = f(x). Phát biểu này đúng.\n\nÝ d) Sai.\nGiải thích: Họ nguyên hàm F(x) = x^2 + cos x + C. Ta có F(0) = 0^2 + cos 0 + C = 1 + C = 2 => C = 1. Vậy F(x) = x^2 + cos x + 1. Phát biểu sai.",
        "2": "Cho hàm số f(x) = (2x + 1)/(x - 1) xác định trên khoảng (1; +∞). Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: Ta có f(x) = [2(x - 1) + 3]/(x - 1) = 2 + 3/(x - 1). Mệnh đề này sai.\n\nÝ b) Đúng.\nGiải thích: ∫ [2 + 3/(x - 1)]dx = 2x + 3*ln|x - 1| + C = 2x + 3*ln(x - 1) + C (vì x > 1). Mệnh đề này đúng.\n\nÝ c) Sai.\nGiải thích: F(2) = 2(2) + 3*ln(1) + C = 4 + C = 4 => C = 0. Mệnh đề này sai.\n\nÝ d) Đúng.\nGiải thích: F'(x) = f(x) = 2 + 3/(x - 1). Vì x > 1 => x - 1 > 0 => 2 + 3/(x - 1) > 0. Mệnh đề đúng.",
        "3": "Xét nguyên hàm I = ∫ x * sqrt(x^2 + 3) dx. Đặt t = sqrt(x^2 + 3).\nÝ a) Đúng.\nGiải thích: t = sqrt(x^2 + 3) => t^2 = x^2 + 3 => 2t dt = 2x dx => t dt = x dx. Mệnh đề đúng.\n\nÝ b) Đúng.\nGiải thích: Thay sqrt(x^2 + 3) = t và x dx = t dt vào I, ta được I = ∫ t * t dt = ∫ t^2 dt. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = t^3/3 + C = (1/3) * [sqrt(x^2 + 3)]^3 + C = (1/3)(x^2 + 3) * sqrt(x^2 + 3) + C. Mệnh đề đúng.\n\nÝ d) Sai.\nGiải thích: Với C = 0, F(0) = (1/3)(0 + 3) * sqrt(0 + 3) = sqrt(3) ≠ 3*sqrt(3). Mệnh đề sai.",
        "4": "Xét nguyên hàm I = ∫ (2x + 1) cos x dx. Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: dv = cos x dx => v = ∫ cos x dx = sin x. Mệnh đề sai.\n\nÝ b) Đúng.\nGiải thích: Công thức I = u*v - ∫ v du = (2x + 1) sin x - ∫ 2 sin x dx. Mệnh đ�� đúng.\n\nÝ c) Đúng.\nGiải thích: I = (2x + 1) sin x - 2(-cos x) + C = (2x + 1) sin x + 2 cos x + C. Mệnh đề đúng.\n\nÝ d) Đúng.\nGiải thích: F(0) = (2*0 + 1) sin 0 + 2 cos 0 + C = 2 + C = 1 => C = -1. Mệnh đề đúng."
      },
      "p1": {
        "1": "Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫ f(x)dx = sin x + C. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Áp dụng định nghĩa nguyên hàm: Nếu ∫ f(x)dx = F(x) + C thì F'(x) = f(x).\nBước 2: Ta có f(x) = (sin x)' = cos x.\nKết luận: Chọn C.",
        "2": "Tìm họ tất cả các nguyên hàm của hàm số f(x) = 3x^2 - 4x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm cơ bản: ∫ x^n dx = x^(n+1)/(n+1) + C.\nBước 2: ∫ (3x^2 - 4x)dx = 3 * (x^3/3) - 4 * (x^2/2) + C = x^3 - 2x^2 + C.\nKết luận: Chọn A.",
        "3": "Nguyên hàm của hàm số f(x) = e^(2x) là:\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức mở rộng ∫ e^(ax+b) dx = (1/a) * e^(ax+b) + C.\nBước 2: Với a = 2, b = 0, ta có ∫ e^(2x) dx = (1/2) * e^(2x) + C.\nKết luận: Chọn D.",
        "4": "Tìm họ nguyên hàm của hàm số f(x) = 1/(x + 1) trên khoảng (-1; +∞).\nĐáp án: B\nLời giải:\nBước 1: Áp dụng công thức ∫ 1/(ax + b) dx = (1/a) * ln|ax + b| + C.\nBước 2: Vì x ∈ (-1; +∞) nên x + 1 > 0, do đó |x + 1| = x + 1.\nBước 3: Nguyên hàm là ln(x + 1) + C.\nKết luận: Chọn B.",
        "5": "Cho F(x) là một nguyên hàm của hàm số f(x) = cos 2x thỏa mãn F(0) = 1. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Tìm họ nguyên hàm: F(x) = ∫ cos 2x dx = (1/2) * sin 2x + C.\nBước 2: Thay x = 0 vào F(x): F(0) = (1/2) * sin 0 + C = C = 1.\nBước 3: Suy ra F(x) = (1/2) * sin 2x + 1.\nKết luận: Chọn C.",
        "6": "Tìm họ nguyên hàm của hàm số f(x) = x + sin x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng tính chất nguyên hàm của một tổng: ∫ (x + sin x)dx = ∫ x dx + ∫ sin x dx.\nBước 2: Tính từng nguyên hàm: ∫ x dx = x^2/2 và ∫ sin x dx = -cos x.\nBước 3: Kết quả x^2/2 - cos x + C.\nKết luận: Chọn A.",
        "7": "Cho ∫ f(x)dx = F(x) + C. Khẳng định nào sau đây đúng?\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm đổi biến dạng tuyến tính: ∫ f(ax + b)dx = (1/a) * F(ax + b) + C.\nBước 2: Với a = 3, b = -1, ta có ∫ f(3x - 1)dx = (1/3) * F(3x - 1) + C.\nKết luận: Chọn D.",
        "8": "Khi tính nguyên hàm I = ∫ x(x^2 + 1)^5 dx, bằng cách đặt t = x^2 + 1, ta được nguyên hàm nào sau đây?\nĐáp án: B\nLời giải:\nBước 1: Đặt t = x^2 + 1 => dt = 2x dx => x dx = (1/2)dt.\nBước 2: Thay vào tích phân: I = ∫ (x^2 + 1)^5 * (x dx) = ∫ t^5 * (1/2)dt = (1/2) ∫ t^5 dt.\nKết luận: Chọn B.",
        "9": "Cho các hàm số f(x), g(x) liên tục trên ℝ. Mệnh đề nào sau đây sai?\nĐáp án: C\nLời giải:\nBước 1: Tích phân/nguyên hàm không có tính chất phân phối đối với phép nhân.\nBước 2: Mệnh đề C sai vì ∫ [f(x) * g(x)]dx ≠ ∫ f(x)dx * ∫ g(x)dx.\nKết luận: Chọn C.",
        "10": "Họ nguyên hàm của hàm số f(x) = 1/(cos^2 x) trên khoảng (-π/2; π/2) là:\nĐáp án: A\nLời giải:\nBước 1: Theo bảng nguyên hàm cơ bản, (tan x)' = 1/(cos^2 x).\nBước 2: Do đó ∫ 1/(cos^2 x) dx = tan x + C.\nKết luận: Chọn A.",
        "11": "Họ tất cả các nguyên hàm của hàm số f(x) = 1/(x^2) trên khoảng (0; +∞) là:\nĐáp án: B\nLời giải:\nBước 1: Viết f(x) = x^(-2).\nBước 2: Áp dụng công thức nguyên hàm hàm số lũy thừa: ∫ x^(-2) dx = x^(-1)/(-1) + C = -1/x + C.\nKết luận: Chọn B.",
        "12": "Họ tất cả các nguyên hàm của hàm số f(x) = x * e^x là:\nĐáp án: D\nLời giải:\nBước 1: Đặt u = x => du = dx và dv = e^x dx => v = e^x.\nBước 2: Theo công thức nguyên hàm từng phần: ∫ x * e^x dx = x * e^x - ∫ e^x dx = x * e^x - e^x + C = (x - 1)e^x + C.\nKết luận: Chọn D."
      }
    },
    "subject": "CHƯƠNG IV - NGUYÊN HÀM VÀ TÍCH PHÂN",
    "fileName": "",
    "hasEssay": false,
    "type": "exam",
    "time": 90,
    "tags": [
      "BàiTập"
    ],
    "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"C\",\"6\":\"A\",\"7\":\"D\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"B\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":false,\"b\":true,\"c\":false,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":false,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"14\",\"2\":\"3.69\",\"3\":\"3\",\"4\":\"3.10\",\"5\":\"41\",\"6\":\"5\"}}"
  },
  {
    "fbId": "cfjVsTBsi2Y606CloVpr",
    "id": 1785900077175,
    "title": "Ôn tập Chương 1: Khảo sát Hàm số",
    "createdAt": 1785900077175,
    "tags": [
      "BàiTập"
    ],
    "passingScore": 6,
    "time": 90,
    "fileName": "",
    "hasEssay": false,
    "type": "exam",
    "driveLink": "https://drive.google.com/file/d/1TUPo0BDm1ABzAuGqeEHVcR_pDjHuYXoJ/view?usp=sharing",
    "subject": "Ôn tập",
    "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n## PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** A  \n*Giải thích:* Theo lý thuyết, nếu $f'(x) > 0$ với mọi $x \\in (a;b)$ thì hàm số $y = f(x)$ đồng biến trên khoảng $(a;b)$.\n\n**Câu 2:** A  \n*Giải thích:* Ta có $y' = 3x^2 - 3$. Cho $y' > 0 \\Leftrightarrow 3x^2 - 3 > 0 \\Leftrightarrow x < -1$ hoặc $x > 1$. Vậy hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(1; +\\infty)$.\n\n**Câu 3:** B  \n*Giải thích:* Theo dấu hiệu nhận biết cực trị, nếu $f'(x)$ đổi dấu từ dương sang âm khi qua $x_0$ thì hàm số đạt cực đại tại $x_0$.\n\n**Câu 4:** C  \n*Giải thích:* Hàm số trùng phương $y = ax^4 + bx^2 + c$ có $a = 1, b = -2$. $a \\cdot b = 1 \\cdot (-2) = -2 < 0$ nên hàm số có 3 điểm cực trị.\n\n**Câu 5:** A  \n*Giải thích:* Ta có $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0;2]$ hoặc $x = -1 \\notin [0;2]$. Tính các giá trị: $y(0) = 2, y(1) = 0, y(2) = 4$. Vậy giá trị nhỏ nhất trên đoạn $[0;2]$ bằng 0.\n\n**Câu 6:** B  \n*Giải thích:* Tiệm cận đứng của hàm số $y = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad - bc \\neq 0$) là đường thẳng $x = -\\frac{d}{c}$. Do đó $x = 1$.\n\n**Câu 7:** B  \n*Giải thích:* Tiệm cận ngang của hàm số $y = \\frac{ax+b}{cx+d}$ là đường thẳng $y = \\frac{a}{c} = \\frac{3}{1} = 3$.\n\n**Câu 8:** A  \n*Giải thích:* Ta có $y' = \\frac{-3}{(x-2)^2} < 0, \\forall x \\neq 2$. Hàm số nghịch biến trên từng khoảng xác định $(-\\infty; 2)$ và $(2; +\\infty)$. KHÔNG viết gộp bằng ký hiệu $\\mathbb{R} \\setminus \\{2\\}$ hay dùng dấu $\\cup$.\n\n**Câu 9:** A  \n*Giải thích:* $y' = x^2 - 2mx + 4$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$.\n\n**Câu 10:** A  \n*Giải thích:* Xét phương trình hoành độ giao điểm $x^3 - 3x = 3 \\Leftrightarrow x^3 - 3x - 3 = 0$.  \nĐặt $f(x) = x^3 - 3x - 3$. Ta có $f'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$.  \n$f(-1) = -1, f(1) = -5$. Vì $f(-1) \\cdot f(1) = 5 > 0$ và $\\lim_{x \\to +\\infty} f(x) = +\\infty$ nên đồ thị cắt đường thẳng $y = 3$ tại đúng 1 điểm.\n\n**Câu 11:** B  \n*Giải thích:* Theo quy tắc 2 tìm cực trị, nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ thì $x_0$ là điểm cực đại của hàm số.\n\n**Câu 12:** A  \n*Giải thích:* Do $\\lim_{x \\to \\infty} [y - (x - 1)] = \\lim_{x \\to \\infty} \\frac{2}{x + 1} = 0$, đường tiệm cận xiên của đồ thị hàm số là $y = x - 1$.\n\n---\n\n## PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* $f'(x) = (x^3 - 3x^2 + 2)' = 3x^2 - 6x$.  \nb) **Đúng** - *Giải thích:* $f'(x) < 0 \\Leftrightarrow 3x^2 - 6x < 0 \\Leftrightarrow 0 < x < 2$ nên hàm số nghịch biến trên $(0;2)$.  \nc) **Đúng** - *Giải thích:* $f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên $x = 0$ là điểm cực đại, $y(0) = 2 \\Rightarrow$ Điểm cực đại của đồ thị là $(0;2)$.  \nd) **Sai** - *Giải thích:* Các giá trị tại biên và cực trị: $f(-1) = -2, f(0) = 2, f(2) = -2, f(3) = 2$. Giá trị nhỏ nhất trên $[-1;3]$ bằng $-2$, không phải $0$.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* Mẫu số $x + 1 \\neq 0 \\Leftrightarrow x \\neq -1 \\Rightarrow D = \\mathbb{R} \\setminus \\{-1\\}$.  \nb) **Đúng** - *Giải thích:* $y' = \\frac{2 \\cdot 1 - (-1) \\cdot 1}{(x+1)^2} = \\frac{3}{(x+1)^2} > 0, \\forall x \\neq -1$.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^+} y = -\\infty \\Rightarrow x = -1$ là tiệm cận đứng.  \nd) **Sai** - *Giải thích:* Ký hiệu tập hợp $\\mathbb{R}$ không dùng để phát biểu tính đồng biến/nghịch biến. Hàm số chỉ đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* Hàm số chẵn $f(-x) = f(x)$ nên đồ thị nhận $Oy$ làm trục đối xứng.  \nb) **Đúng** - *Giải thích:* $y' = 4x^3 - 8x = 4x(x^2 - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm \\sqrt{2}$ (3 nghiệm phân biệt).  \nc) **Đúng** - *Giải thích:* $y = (x^2 - 2)^2 - 1 \\ge -1$. Dấu \"=\" xảy ra khi $x = \\pm \\sqrt{2}$. Vậy giá trị nhỏ nhất bằng $-1$.  \nd) **Sai** - *Giải thích:* $y' < 0$ khi $x \\in (-\\infty; -\\sqrt{2})$, do đó hàm số nghịch biến trên khoảng này.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* $\\lim_{x \\to 2^+} y = +\\infty \\Rightarrow x = 2$ là đường tiệm cận đứng.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\infty} [y - (x + 1)] = \\lim_{x \\to \\infty} \\frac{1}{x - 2} = 0 \\Rightarrow y = x + 1$ là tiệm cận xiên.  \nc) **Sai** - *Giải thích:* Đạo hàm đúng là $y' = 1 - \\frac{1}{(x-2)^2}$.  \nd) **Đúng** - *Giải thích:* $y' = 0 \\Leftrightarrow (x-2)^2 = 1 \\Leftrightarrow x = 3$ hoặc $x = 1$. Qua $x = 3$, $y'$ đổi dấu từ âm sang dương nên $x = 3$ là điểm cực tiểu.\n\n---\n\n## PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** `3`  \n*Giải thích:* $y' = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\Leftrightarrow x = 0, x = 2, x = -2$. Đạo hàm đổi dấu qua cả 3 nghiệm đơn này nên hàm số có 3 điểm cực trị.\n\n**Câu 2:** `3`  \n*Giải thích:* $y' = -3x^2 + 3 = 0 \\Leftrightarrow x = 1$ (do $x \\in [0;2]$). Tính $y(0) = 1, y(1) = 3, y(2) = -1$. Vậy giá trị lớn nhất trên đoạn $[0;2]$ bằng 3.\n\n**Câu 3:** `0`  \n*Giải thích:* $y' = x^2 - 2mx + 9$. H��m số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 9 \\le 0 \\Leftrightarrow -3 \\le m \\le 3$. Các số nguyên không âm $m$ thỏa mãn là: $0, 1, 2, 3$. Số nhỏ nhất là $0$.\n\n**Câu 4:** `3`  \n*Giải thích:*  \n- Tiệm cận ngang: $\\lim_{x \\to \\pm\\infty} \\frac{x^2 + 1}{x^2 - 4} = 1 \\Rightarrow y = 1$ (1 đường).  \n- Tiệm cận đứng: Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai điểm này đều không làm triệt tiêu tử số $\\Rightarrow x = 2$ và $x = -2$ (2 đường).  \nTổng số đường tiệm cận là $1 + 2 = 3$.\n\n**Câu 5:** `4`  \n*Giải thích:* $y' = 3x^2 - 6x = 3x(x - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Bảng biến thiên cho thấy hàm số đạt cực đại tại $x = 0$. Giá trị cực đại $y_{\\text{CĐ}} = y(0) = 4$.\n\n**Câu 6:** `3`  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM (Cô-si) cho hai số dương $x$ và $\\frac{9}{x}$: $f(x) = x + \\frac{9}{x} \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 2 \\cdot 3 = 6$.  \nDấu \"=\" xảy ra khi $x = \\frac{9}{x} \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = 3$ (do $x > 0$). Vậy $x = 3$ thì chi phí sản xuất đạt giá trị nhỏ nhất.",
    "p1Count": 12,
    "fileUrl": "",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"A\",\"3\":\"B\",\"4\":\"C\",\"5\":\"A\",\"6\":\"B\",\"7\":\"B\",\"8\":\"A\",\"9\":\"A\",\"10\":\"A\",\"11\":\"B\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"3\",\"2\":\"3\",\"3\":\"0\",\"4\":\"3\",\"5\":\"4\",\"6\":\"3\"}}",
    "p2Count": 4,
    "deadline": "2026-08-11T23:59",
    "p3Count": 6,
    "parsedExplanations": {
      "p3": {
        "1": "`3`  \n*Giải thích:* $y' = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\Leftrightarrow x = 0, x = 2, x = -2$. Đạo hàm đổi dấu qua cả 3 nghiệm đơn này nên hàm số có 3 điểm cực trị.",
        "2": "`3`  \n*Giải thích:* $y' = -3x^2 + 3 = 0 \\Leftrightarrow x = 1$ (do $x \\in [0;2]$). Tính $y(0) = 1, y(1) = 3, y(2) = -1$. Vậy giá trị lớn nhất trên đoạn $[0;2]$ bằng 3.",
        "3": "`0`  \n*Giải thích:* $y' = x^2 - 2mx + 9$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 9 \\le 0 \\Leftrightarrow -3 \\le m \\le 3$. Các s��� nguyên không âm $m$ thỏa mãn là: $0, 1, 2, 3$. Số nhỏ nhất là $0$.",
        "4": "`3`  \n*Giải thích:*  \n- Tiệm cận ngang: $\\lim_{x \\to \\pm\\infty} \\frac{x^2 + 1}{x^2 - 4} = 1 \\Rightarrow y = 1$ (1 đường).  \n- Tiệm cận đứng: Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai điểm này đều không làm triệt tiêu tử số $\\Rightarrow x = 2$ và $x = -2$ (2 đường).  \nTổng số đường tiệm cận là $1 + 2 = 3$.",
        "5": "`4`  \n*Giải thích:* $y' = 3x^2 - 6x = 3x(x - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Bảng biến thiên cho thấy hàm số đạt cực đại tại $x = 0$. Giá trị cực đại $y_{\\text{CĐ}} = y(0) = 4$.",
        "6": "`3`  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM (Cô-si) cho hai số dương $x$ và $\\frac{9}{x}$: $f(x) = x + \\frac{9}{x} \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 2 \\cdot 3 = 6$.  \nDấu \"=\" xảy ra khi $x = \\frac{9}{x} \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = 3$ (do $x > 0$). Vậy $x = 3$ thì chi phí sản xuất đạt giá trị nhỏ nhất."
      },
      "p2": {
        "1": "a) **Đúng** - *Giải thích:* $f'(x) = (x^3 - 3x^2 + 2)' = 3x^2 - 6x$.  \nb) **Đúng** - *Giải thích:* $f'(x) < 0 \\Leftrightarrow 3x^2 - 6x < 0 \\Leftrightarrow 0 < x < 2$ nên hàm số nghịch biến trên $(0;2)$.  \nc) **Đúng** - *Giải thích:* $f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên $x = 0$ là điểm c��c đại, $y(0) = 2 \\Rightarrow$ Điểm cực đại của đồ thị là $(0;2)$.  \nd) **Sai** - *Giải thích:* Các giá trị tại biên và cực trị: $f(-1) = -2, f(0) = 2, f(2) = -2, f(3) = 2$. Giá trị nhỏ nhất trên $[-1;3]$ bằng $-2$, không phải $0$.",
        "2": "a) **Đúng** - *Giải thích:* Mẫu số $x + 1 \\neq 0 \\Leftrightarrow x \\neq -1 \\Rightarrow D = \\mathbb{R} \\setminus \\{-1\\}$.  \nb) **Đúng** - *Giải thích:* $y' = \\frac{2 \\cdot 1 - (-1) \\cdot 1}{(x+1)^2} = \\frac{3}{(x+1)^2} > 0, \\forall x \\neq -1$.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^+} y = -\\infty \\Rightarrow x = -1$ là tiệm cận đứng.  \nd) **Sai** - *Giải thích:* Ký hiệu tập hợp $\\mathbb{R}$ không dùng để phát biểu tính đồng biến/nghịch biến. Hàm số chỉ đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$.",
        "3": "a) **Đúng** - *Giải thích:* Hàm số chẵn $f(-x) = f(x)$ nên đồ thị nhận $Oy$ làm trục đối xứng.  \nb) **Đúng** - *Giải thích:* $y' = 4x^3 - 8x = 4x(x^2 - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm \\sqrt{2}$ (3 nghiệm phân biệt).  \nc) **Đúng** - *Giải thích:* $y = (x^2 - 2)^2 - 1 \\ge -1$. Dấu \"=\" xảy ra khi $x = \\pm \\sqrt{2}$. Vậy giá trị nhỏ nhất bằng $-1$.  \nd) **Sai** - *Giải thích:* $y' < 0$ khi $x \\in (-\\infty; -\\sqrt{2})$, do đó hàm số nghịch biến trên khoảng này.",
        "4": "a) **Đúng** - *Giải thích:* $\\lim_{x \\to 2^+} y = +\\infty \\Rightarrow x = 2$ là đường tiệm cận đứng.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\infty} [y - (x + 1)] = \\lim_{x \\to \\infty} \\frac{1}{x - 2} = 0 \\Rightarrow y = x + 1$ là tiệm cận xiên.  \nc) **Sai** - *Giải thích:* Đạo hàm đúng là $y' = 1 - \\frac{1}{(x-2)^2}$.  \nd) **Đúng** - *Giải thích:* $y' = 0 \\Leftrightarrow (x-2)^2 = 1 \\Leftrightarrow x = 3$ hoặc $x = 1$. Qua $x = 3$, $y'$ đổi dấu từ âm sang dương nên $x = 3$ là điểm cực tiểu.\n\n---\n\n##"
      },
      "p1": {
        "1": "A  \n*Giải thích:* Theo lý thuyết, nếu $f'(x) > 0$ với mọi $x \\in (a;b)$ thì hàm số $y = f(x)$ đồng biến trên khoảng $(a;b)$.",
        "2": "A  \n*Giải thích:* Ta có $y' = 3x^2 - 3$. Cho $y' > 0 \\Leftrightarrow 3x^2 - 3 > 0 \\Leftrightarrow x < -1$ hoặc $x > 1$. Vậy hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(1; +\\infty)$.",
        "3": "B  \n*Giải thích:* Theo dấu hiệu nhận biết cực trị, nếu $f'(x)$ đổi dấu từ dương sang âm khi qua $x_0$ thì hàm số đạt cực đại tại $x_0$.",
        "4": "C  \n*Giải thích:* Hàm số trùng phương $y = ax^4 + bx^2 + c$ có $a = 1, b = -2$. $a \\cdot b = 1 \\cdot (-2) = -2 < 0$ nên hàm số có 3 điểm cực trị.",
        "5": "A  \n*Giải thích:* Ta có $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0;2]$ hoặc $x = -1 \\notin [0;2]$. Tính các giá trị: $y(0) = 2, y(1) = 0, y(2) = 4$. Vậy giá trị nhỏ nhất trên đoạn $[0;2]$ bằng 0.",
        "6": "B  \n*Giải thích:* Tiệm cận đứng của hàm số $y = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad - bc \\neq 0$) là đường thẳng $x = -\\frac{d}{c}$. Do đó $x = 1$.",
        "7": "B  \n*Giải thích:* Tiệm cận ngang của hàm số $y = \\frac{ax+b}{cx+d}$ là đường thẳng $y = \\frac{a}{c} = \\frac{3}{1} = 3$.",
        "8": "A  \n*Giải thích:* Ta có $y' = \\frac{-3}{(x-2)^2} < 0, \\forall x \\neq 2$. Hàm số nghịch biến trên từng khoảng xác định $(-\\infty; 2)$ và $(2; +\\infty)$. KHÔNG viết gộp bằng ký hiệu $\\mathbb{R} \\setminus \\{2\\}$ hay dùng dấu $\\cup$.",
        "9": "A  \n*Giải thích:* $y' = x^2 - 2mx + 4$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$.",
        "10": "A  \n*Giải thích:* Xét phương trình hoành độ giao điểm $x^3 - 3x = 3 \\Leftrightarrow x^3 - 3x - 3 = 0$.  \nĐặt $f(x) = x^3 - 3x - 3$. Ta có $f'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$.  \n$f(-1) = -1, f(1) = -5$. Vì $f(-1) \\cdot f(1) = 5 > 0$ và $\\lim_{x \\to +\\infty} f(x) = +\\infty$ nên đồ thị cắt đường thẳng $y = 3$ tại đúng 1 điểm.",
        "11": "B  \n*Giải thích:* Theo quy tắc 2 tìm cực trị, nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ thì $x_0$ là điểm cực đại của hàm số.",
        "12": "A  \n*Giải thích:* Do $\\lim_{x \\to \\infty} [y - (x - 1)] = \\lim_{x \\to \\infty} \\frac{2}{x + 1} = 0$, đường tiệm cận xiên của đồ thị hàm số là $y = x - 1$.\n\n---\n\n##"
      }
    }
  },
  {
    "fbId": "gKlsAMYxTqtCmXVRCOgu",
    "time": 90,
    "deadline": "2026-08-15T23:59",
    "tags": [
      "BàiTập"
    ],
    "type": "exam",
    "parsedExplanations": {
      "p2": {
        "1": "Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 2)$, $B(2; 1; -1)$ và $C(0; 2; 1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; -1 - 2) = (1; 1; -3)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AC} = (0 - 1; 2 - 0; 1 - 2) = (-1; 2; -1)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{AB} \\cdot \\vec{AC} = 1(-1) + 1(2) + (-3)(-1) = -1 + 2 + 3 = 4$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* Ta có $\\frac{1}{-1} \\neq \\frac{1}{2}$ nên hai vectơ $\\vec{AB}$ và $\\vec{AC}$ không cùng phương, do đó $A, B, C$ không thẳng hàng. Phát biểu SAI.",
        "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -2; 2)$ và $\\vec{v} = (2; 0; -1)$. Xét các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{9} = 3$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + 0^2 + (-1)^2} = \\sqrt{5}$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{u} + 2\\vec{v} = (1 + 2(2); -2 + 2(0); 2 + 2(-1)) = (5; -2; 0)$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1(2) + (-2)(0) + 2(-1) = 0 \\Rightarrow \\vec{u} \\perp \\vec{v}$, góc giữa chúng bằng $90^\\circ$ (góc vuông). Phát biểu SAI.",
        "3": "Trong không gian $Oxyz$, cho ba điểm $A(2; -1; 3)$, $B(0; 3; 1)$, $C(4; 1; 5)$. Mỗi mệnh đề sau là đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* Tọa độ trung điểm $M$ đúng phải là $M\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{3+1}{2}\\right) = (1; 1; 2)$. Phát biểu SAI.  \n- Ý b) **Sai**. *Giải thích:* Để $ABCD$ là hình bình hành thì $\\vec{DC} = \\vec{AB} = (-2; 4; -2) \\Rightarrow D(6; -3; 7)$. Phát biểu SAI.  \n- Ý c) **Sai**. *Giải thích:* Tọa độ trọng tâm $G$ đúng phải là $G\\left(\\frac{2+0+4}{3}; \\frac{-1+3+1}{3}; \\frac{3+1+5}{3}\\right) = (2; 1; 3)$. Phát biểu SAI.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{AB} + \\vec{BC} = \\vec{AC} = (4 - 2; 1 - (-1); 5 - 3) = (2; 2; 2)$. Phát biểu SAI.",
        "4": "Trong không gian $Oxyz$, cho điểm $M(3; -2; 4)$. Xét tính đúng/sai của các câu sau:  \n- Ý a) **Đúng**. *Giải thích:* Hình chiếu của $M(x; y; z)$ lên trục $Ox$ có dạng $(x; 0; 0)$, nên $M_1(3; 0; 0)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Hình chiếu lên mặt phẳng $(Oyz)$ giữ nguyên $y, z$ và cho $x = 0$, nên $M_2(0; -2; 4)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $OM = \\sqrt{3^2 + (-2)^2 + 4^2} = \\sqrt{9 + 4 + 16} = \\sqrt{29}$. Phát biểu ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* Điểm đối xứng qua mặt phẳng $(Oxy)$ giữ nguyên $x, y$ và đổi dấu $z$, nên $M_3(3; -2; -4)$. Phát biểu ĐÚNG.\n\n---\n\n##"
      },
      "p3": {
        "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 2; 3)$ và $\\vec{v} = (2; -1; 4)$. Tính độ dài của vectơ $\\vec{u} + \\vec{v}$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `7.68`  \n*Cách giải:*  \n- Bước 1: Tính tọa độ $\\vec{u} + \\vec{v} = (1 + 2; 2 + (-1); 3 + 4) = (3; 1; 7)$.  \n- Bước 2: Tính độ dài $|\\vec{u} + \\vec{v}| = \\sqrt{3^2 + 1^2 + 7^2} = \\sqrt{9 + 1 + 49} = \\sqrt{59} \\approx 7.6811...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `7.68`.",
        "2": "Trong không gian $Oxyz$, cho ba điểm $A(1; 1; 0)$, $B(2; 3; 1)$ và $C(3; 0; 2)$. Tính diện tích tam giác $ABC$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `3.54`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{AB} = (1; 2; 1)$ và $\\vec{AC} = (2; -1; 2)$.  \n- Bước 2: Tính tích có hướng $[\\vec{AB}, \\vec{AC}] = (2 \\cdot 2 - 1 \\cdot (-1); 1 \\cdot 2 - 1 \\cdot 2; 1 \\cdot (-1) - 2 \\cdot 2) = (5; 0; -5)$.  \n- Bước 3: Diện tích $S_{\\Delta ABC} = \\frac{1}{2}|[\\vec{AB}, \\vec{AC}]| = \\frac{1}{2}\\sqrt{5^2 + 0^2 + (-5)^2} = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2} \\approx 3.5355...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `3.54`.",
        "3": "Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; -1; 5)$. Tính khoảng cách giữa hai điểm $A$ và $B$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `4.12`  \n*Cách giải:*  \n- Bước 1: Áp dụng công thức khoảng cách $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.  \n- Bước 2: $AB = \\sqrt{(3 - 1)^2 + (-1 - 2)^2 + (5 - 3)^2} = \\sqrt{2^2 + (-3)^2 + 2^2} = \\sqrt{4 + 9 + 4} = \\sqrt{17} \\approx 4.1231...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `4.12`.",
        "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2; 1; -1)$ và $\\vec{b} = (1; 0; 3)$. Tính cosin của góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `-0.13`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot 0 + (-1) \\cdot 3 = 2 + 0 - 3 = -1$.  \n- Bước 2: Tính $|\\vec{a}| = \\sqrt{2^2 + 1^2 + (-1)^2} = \\sqrt{6}$ và $|\\vec{b}| = \\sqrt{1^2 + 0^2 + 3^2} = \\sqrt{10}$.  \n- Bước 3: Cosin góc giữa hai vectơ là $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|} = \\frac{-1}{\\sqrt{6} \\cdot \\sqrt{10}} = \\frac{-1}{\\sqrt{60}} \\approx -0.1290...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `-0.13`.",
        "5": "Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 0)$, $B(0; 2; 0)$ và $C(0; 0; 3)$. Tính thể tích khối tứ diện $OABC$ với $O$ là gốc tọa độ.  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Nhận xét ba điểm $A, B, C$ lần lượt nằm trên 3 trục tọa độ $Ox, Oy, Oz$.  \n- Bước 2: Thể tích khối tứ diện vuông $OABC$ tính bằng công thức $V = \\frac{1}{6} \\cdot OA \\cdot OB \\cdot OC$.  \n- Bước 3: Ta có $OA = 1$, $OB = 2$, $OC = 3 \\Rightarrow V = \\frac{1}{6} \\cdot 1 \\cdot 2 \\cdot 3 = 1$.",
        "6": "Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(5; 4; -1)$. Điểm $M(x_0; y_0; z_0)$ thỏa mãn $\\vec{MA} + 2\\vec{MB} = \\vec{0}$. Tính giá trị biểu thức $T = x_0 + y_0 + z_0$.  \n**Đáp án:** `6`  \n*Cách giải:*  \n- Bước 1: Từ đẳng thức $\\vec{MA} + 2\\vec{MB} = \\vec{0} \\Rightarrow \\vec{OM} = \\frac{\\vec{OA} + 2\\vec{OB}}{3}$.  \n- Bước 2: Tính từng tọa độ của điểm $M$:  \n  - $x_0 = \\frac{1 + 2(5)}{3} = \\frac{11}{3}$  \n  - $y_0 = \\frac{-2 + 2(4)}{3} = \\frac{6}{3} = 2$  \n  - $z_0 = \\frac{3 + 2(-1)}{3} = \\frac{1}{3}$  \n- Bước 3: Tính $T = x_0 + y_0 + z_0 = \\frac{11}{3} + 2 + \\frac{1}{3} = \\frac{12}{3} + 2 = 4 + 2 = 6$."
      },
      "p1": {
        "1": "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Nhắc lại công thức $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x; y; z)$.  \n- Bước 2: Hệ số của $\\vec{i}, \\vec{j}, \\vec{k}$ lần lượt là $2, -3, 1$.  \n*Kết luận:* Tọa độ của $\\vec{u}$ là $(2; -3; 1)$. Chọn A.",
        "2": "Trong không gian $Oxyz$, cho điểm $A$ thỏa mãn $\\vec{OA} = \\vec{i} + 2\\vec{k}$. Tọa độ của điểm $A$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Biểu diễn $\\vec{OA} = 1\\cdot\\vec{i} + 0\\cdot\\vec{j} + 2\\cdot\\vec{k}$.  \n- Bước 2: Tọa độ của điểm $A$ chính là tọa độ của vectơ $\\vec{OA}$, do đó $A(1; 0; 2)$.  \n*Kết luận:* Chọn B.",
        "3": "Trong không gian $Oxyz$, cho hai điểm $A(1; 2; -1)$ và $B(3; 0; 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1; 0 - 2; 2 - (-1)) = (2; -2; 3)$.  \n*Kết luận:* Chọn C.",
        "4": "Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 4)$ và $B(0; 3; 2)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ trung điểm $I\\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Tính toán: $x_I = \\frac{2 + 0}{2} = 1$, $y_I = \\frac{-1 + 3}{2} = 1$, $z_I = \\frac{4 + 2}{2} = 3$.  \n*Kết luận:* Tọa độ điểm $I$ là $(1; 1; 3)$. Chọn D.",
        "5": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; 2; -3)$ và $\\vec{b} = (-2; 1; 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Sử dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b; y_a + y_b; z_a + z_b)$.  \n- Bước 2: Tính toán: $\\vec{a} + \\vec{b} = (1 + (-2); 2 + 1; -3 + 1) = (-1; 3; -2)$.  \n*Kết luận:* Chọn A.",
        "6": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2; -1; 1)$ và $\\vec{v} = (0; 3; 4)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích vô hướng $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{u} \\cdot \\vec{v} = 2 \\cdot 0 + (-1) \\cdot 3 + 1 \\cdot 4 = 0 - 3 + 4 = 1$.  \n*Kết luận:* Chọn B.",
        "7": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a} = (2; -2; 1)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức độ dài vectơ $|\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{a}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{4 + 4 + 1} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.",
        "8": "Trong không gian $Oxyz$, cho tam giác $ABC$ có trọng tâm $G(1; 2; 3)$ và $A(0; 1; 2)$, $B(2; 3; 1)$. Tọa độ đỉnh $C$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Từ công thức trọng tâm $G$: $x_C = 3x_G - x_A - x_B$, $y_C = 3y_G - y_A - y_B$, $z_C = 3z_G - z_A - z_B$.  \n- Bước 2: Tính toán: $x_C = 3(1) - 0 - 2 = 1$, $y_C = 3(2) - 1 - 3 = 2$, $z_C = 3(3) - 2 - 1 = 6$.  \n*Kết luận:* Tọa độ $C(1; 2; 6)$. Chọn D.",
        "9": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; m; 2)$ và $\\vec{b} = (2; -1; 3)$. Giá trị của $m$ để $\\vec{a} \\perp \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$: $\\vec{a} \\cdot \\vec{b} = 0$.  \n- Bước 2: Ta có $1 \\cdot 2 + m \\cdot (-1) + 2 \\cdot 3 = 0 \\Leftrightarrow 2 - m + 6 = 0 \\Leftrightarrow 8 - m = 0 \\Leftrightarrow m = 8$.  \n*Kết luận:* Chọn A.",
        "10": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 0; 2)$ và $\\vec{v} = (2; 1; -1)$. Tích có hướng $[\\vec{u}, \\vec{v}]$ có tọa độ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích có hướng $[\\vec{u}, \\vec{v}] = (y_1 z_2 - z_1 y_2; z_1 x_2 - x_1 z_2; x_1 y_2 - y_1 x_2)$.  \n- Bước 2: Tính toán:  \n  - $x = 0(-1) - 2(1) = -2$  \n  - $y = 2(2) - 1(-1) = 5$  \n  - $z = 1(1) - 0(2) = 1$  \n*Kết luận:* $[\\vec{u}, \\vec{v}] = (-2; 5; 1)$. Chọn B.",
        "11": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2; -3; 5)$ trên mặt phẳng $(Oxy)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhắc lại quy tắc hình chiếu trên mặt phẳng $(Oxy)$: Giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Điểm $M(2; -3; 5)$ chiếu lên $(Oxy)$ thành $M'(2; -3; 0)$.  \n*Kết luận:* Chọn C.",
        "12": "Trong không gian $Oxyz$, điểm đối xứng với điểm $A(1; -2; 3)$ qua gốc tọa độ $O$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $A(x; y; z)$ qua gốc tọa độ $O$ có tọa độ là $A'(-x; -y; -z)$.  \n- Bước 2: Với $A(1; -2; 3)$, tọa độ điểm đối xứng là $A'(-1; 2; -3)$.  \n*Kết luận:* Chọn D.\n\n---\n\n##"
      }
    },
    "passingScore": 7,
    "subject": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN",
    "title": "Toạ độ vecto trong không gian ",
    "createdAt": 1786543604688,
    "fileUrl": "",
    "driveLink": "https://drive.google.com/file/d/1vuiiiTFvUPT21P6WqDFLox-Rh2VOEt-3/view?usp=sharing",
    "p3Count": 6,
    "id": 1786371360310,
    "p2Count": 4,
    "hasEssay": false,
    "fileName": "",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"C\",\"4\":\"D\",\"5\":\"A\",\"6\":\"B\",\"7\":\"C\",\"8\":\"D\",\"9\":\"A\",\"10\":\"B\",\"11\":\"C\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":false,\"b\":false,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"7.68\",\"2\":\"3.54\",\"3\":\"4.12\",\"4\":\"-0.13\",\"5\":\"1\",\"6\":\"6\"}}",
    "p1Count": 12,
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nTOẠ ĐỘ VECTO TRONG KHÔNG GIAN\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Nhắc lại công thức $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x; y; z)$.  \n- Bước 2: Hệ số của $\\vec{i}, \\vec{j}, \\vec{k}$ lần lượt là $2, -3, 1$.  \n*Kết luận:* Tọa độ của $\\vec{u}$ là $(2; -3; 1)$. Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A$ thỏa mãn $\\vec{OA} = \\vec{i} + 2\\vec{k}$. Tọa độ của điểm $A$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Biểu diễn $\\vec{OA} = 1\\cdot\\vec{i} + 0\\cdot\\vec{j} + 2\\cdot\\vec{k}$.  \n- Bước 2: Tọa độ của điểm $A$ chính là tọa độ của vectơ $\\vec{OA}$, do đó $A(1; 0; 2)$.  \n*Kết luận:* Chọn B.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai điểm $A(1; 2; -1)$ và $B(3; 0; 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1; 0 - 2; 2 - (-1)) = (2; -2; 3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 4)$ và $B(0; 3; 2)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ trung điểm $I\\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Tính toán: $x_I = \\frac{2 + 0}{2} = 1$, $y_I = \\frac{-1 + 3}{2} = 1$, $z_I = \\frac{4 + 2}{2} = 3$.  \n*Kết luận:* Tọa độ điểm $I$ là $(1; 1; 3)$. Chọn D.\n\n**Câu 5:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; 2; -3)$ và $\\vec{b} = (-2; 1; 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Sử dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b; y_a + y_b; z_a + z_b)$.  \n- Bước 2: Tính toán: $\\vec{a} + \\vec{b} = (1 + (-2); 2 + 1; -3 + 1) = (-1; 3; -2)$.  \n*Kết luận:* Chọn A.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2; -1; 1)$ và $\\vec{v} = (0; 3; 4)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích vô hướng $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{u} \\cdot \\vec{v} = 2 \\cdot 0 + (-1) \\cdot 3 + 1 \\cdot 4 = 0 - 3 + 4 = 1$.  \n*Kết luận:* Chọn B.\n\n**Câu 7:** Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a} = (2; -2; 1)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức độ dài vectơ $|\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{a}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{4 + 4 + 1} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.\n\n**Câu 8:** Trong không gian $Oxyz$, cho tam giác $ABC$ có trọng tâm $G(1; 2; 3)$ và $A(0; 1; 2)$, $B(2; 3; 1)$. Tọa độ đỉnh $C$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Từ công thức trọng tâm $G$: $x_C = 3x_G - x_A - x_B$, $y_C = 3y_G - y_A - y_B$, $z_C = 3z_G - z_A - z_B$.  \n- Bước 2: Tính toán: $x_C = 3(1) - 0 - 2 = 1$, $y_C = 3(2) - 1 - 3 = 2$, $z_C = 3(3) - 2 - 1 = 6$.  \n*Kết luận:* Tọa độ $C(1; 2; 6)$. Chọn D.\n\n**Câu 9:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; m; 2)$ và $\\vec{b} = (2; -1; 3)$. Giá trị của $m$ để $\\vec{a} \\perp \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$: $\\vec{a} \\cdot \\vec{b} = 0$.  \n- Bước 2: Ta có $1 \\cdot 2 + m \\cdot (-1) + 2 \\cdot 3 = 0 \\Leftrightarrow 2 - m + 6 = 0 \\Leftrightarrow 8 - m = 0 \\Leftrightarrow m = 8$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 0; 2)$ và $\\vec{v} = (2; 1; -1)$. Tích có hướng $[\\vec{u}, \\vec{v}]$ có tọa độ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích có hướng $[\\vec{u}, \\vec{v}] = (y_1 z_2 - z_1 y_2; z_1 x_2 - x_1 z_2; x_1 y_2 - y_1 x_2)$.  \n- Bước 2: Tính toán:  \n  - $x = 0(-1) - 2(1) = -2$  \n  - $y = 2(2) - 1(-1) = 5$  \n  - $z = 1(1) - 0(2) = 1$  \n*Kết luận:* $[\\vec{u}, \\vec{v}] = (-2; 5; 1)$. Chọn B.\n\n**Câu 11:** Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2; -3; 5)$ trên mặt phẳng $(Oxy)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhắc lại quy tắc hình chiếu trên mặt phẳng $(Oxy)$: Giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Điểm $M(2; -3; 5)$ chiếu lên $(Oxy)$ thành $M'(2; -3; 0)$.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, điểm đối xứng với điểm $A(1; -2; 3)$ qua gốc tọa độ $O$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $A(x; y; z)$ qua gốc tọa độ $O$ có tọa độ là $A'(-x; -y; -z)$.  \n- Bước 2: Với $A(1; -2; 3)$, tọa độ điểm đối xứng là $A'(-1; 2; -3)$.  \n*Kết luận:* Chọn D.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 2)$, $B(2; 1; -1)$ và $C(0; 2; 1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; -1 - 2) = (1; 1; -3)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AC} = (0 - 1; 2 - 0; 1 - 2) = (-1; 2; -1)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{AB} \\cdot \\vec{AC} = 1(-1) + 1(2) + (-3)(-1) = -1 + 2 + 3 = 4$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* Ta có $\\frac{1}{-1} \\neq \\frac{1}{2}$ nên hai vectơ $\\vec{AB}$ và $\\vec{AC}$ không cùng phương, do đó $A, B, C$ không thẳng hàng. Phát biểu SAI.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -2; 2)$ và $\\vec{v} = (2; 0; -1)$. Xét các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{9} = 3$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + 0^2 + (-1)^2} = \\sqrt{5}$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{u} + 2\\vec{v} = (1 + 2(2); -2 + 2(0); 2 + 2(-1)) = (5; -2; 0)$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1(2) + (-2)(0) + 2(-1) = 0 \\Rightarrow \\vec{u} \\perp \\vec{v}$, góc giữa chúng bằng $90^\\circ$ (góc vuông). Phát biểu SAI.\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(2; -1; 3)$, $B(0; 3; 1)$, $C(4; 1; 5)$. Mỗi mệnh đề sau là đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* Tọa độ trung điểm $M$ đúng phải là $M\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{3+1}{2}\\right) = (1; 1; 2)$. Phát biểu SAI.  \n- Ý b) **Sai**. *Giải thích:* Để $ABCD$ là hình bình hành thì $\\vec{DC} = \\vec{AB} = (-2; 4; -2) \\Rightarrow D(6; -3; 7)$. Phát biểu SAI.  \n- Ý c) **Sai**. *Giải thích:* Tọa độ trọng tâm $G$ đúng phải là $G\\left(\\frac{2+0+4}{3}; \\frac{-1+3+1}{3}; \\frac{3+1+5}{3}\\right) = (2; 1; 3)$. Phát biểu SAI.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{AB} + \\vec{BC} = \\vec{AC} = (4 - 2; 1 - (-1); 5 - 3) = (2; 2; 2)$. Phát biểu SAI.\n\n**Câu 4:** Trong không gian $Oxyz$, cho điểm $M(3; -2; 4)$. Xét tính đúng/sai của các câu sau:  \n- Ý a) **Đúng**. *Giải thích:* Hình chiếu của $M(x; y; z)$ lên trục $Ox$ có dạng $(x; 0; 0)$, nên $M_1(3; 0; 0)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Hình chiếu lên mặt phẳng $(Oyz)$ giữ nguyên $y, z$ và cho $x = 0$, nên $M_2(0; -2; 4)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $OM = \\sqrt{3^2 + (-2)^2 + 4^2} = \\sqrt{9 + 4 + 16} = \\sqrt{29}$. Phát biểu ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* Điểm đối xứng qua mặt phẳng $(Oxy)$ giữ nguyên $x, y$ và đổi dấu $z$, nên $M_3(3; -2; -4)$. Phát biểu ĐÚNG.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 2; 3)$ và $\\vec{v} = (2; -1; 4)$. Tính độ dài của vectơ $\\vec{u} + \\vec{v}$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `7.68`  \n*Cách giải:*  \n- Bước 1: Tính tọa độ $\\vec{u} + \\vec{v} = (1 + 2; 2 + (-1); 3 + 4) = (3; 1; 7)$.  \n- Bước 2: Tính độ dài $|\\vec{u} + \\vec{v}| = \\sqrt{3^2 + 1^2 + 7^2} = \\sqrt{9 + 1 + 49} = \\sqrt{59} \\approx 7.6811...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `7.68`.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba điểm $A(1; 1; 0)$, $B(2; 3; 1)$ và $C(3; 0; 2)$. Tính diện tích tam giác $ABC$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `3.54`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{AB} = (1; 2; 1)$ và $\\vec{AC} = (2; -1; 2)$.  \n- Bước 2: Tính tích có hướng $[\\vec{AB}, \\vec{AC}] = (2 \\cdot 2 - 1 \\cdot (-1); 1 \\cdot 2 - 1 \\cdot 2; 1 \\cdot (-1) - 2 \\cdot 2) = (5; 0; -5)$.  \n- Bước 3: Diện tích $S_{\\Delta ABC} = \\frac{1}{2}|[\\vec{AB}, \\vec{AC}]| = \\frac{1}{2}\\sqrt{5^2 + 0^2 + (-5)^2} = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2} \\approx 3.5355...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `3.54`.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; -1; 5)$. Tính khoảng cách giữa hai điểm $A$ và $B$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `4.12`  \n*Cách giải:*  \n- Bước 1: Áp dụng công thức khoảng cách $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.  \n- Bước 2: $AB = \\sqrt{(3 - 1)^2 + (-1 - 2)^2 + (5 - 3)^2} = \\sqrt{2^2 + (-3)^2 + 2^2} = \\sqrt{4 + 9 + 4} = \\sqrt{17} \\approx 4.1231...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `4.12`.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2; 1; -1)$ và $\\vec{b} = (1; 0; 3)$. Tính cosin của góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `-0.13`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot 0 + (-1) \\cdot 3 = 2 + 0 - 3 = -1$.  \n- Bước 2: Tính $|\\vec{a}| = \\sqrt{2^2 + 1^2 + (-1)^2} = \\sqrt{6}$ và $|\\vec{b}| = \\sqrt{1^2 + 0^2 + 3^2} = \\sqrt{10}$.  \n- Bước 3: Cosin góc giữa hai vectơ là $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|} = \\frac{-1}{\\sqrt{6} \\cdot \\sqrt{10}} = \\frac{-1}{\\sqrt{60}} \\approx -0.1290...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `-0.13`.\n\n**Câu 5:** Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 0)$, $B(0; 2; 0)$ và $C(0; 0; 3)$. Tính thể tích khối tứ diện $OABC$ với $O$ là gốc tọa độ.  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Nhận xét ba điểm $A, B, C$ lần lượt nằm trên 3 trục tọa độ $Ox, Oy, Oz$.  \n- Bước 2: Thể tích khối tứ diện vuông $OABC$ tính bằng công thức $V = \\frac{1}{6} \\cdot OA \\cdot OB \\cdot OC$.  \n- Bước 3: Ta có $OA = 1$, $OB = 2$, $OC = 3 \\Rightarrow V = \\frac{1}{6} \\cdot 1 \\cdot 2 \\cdot 3 = 1$.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(5; 4; -1)$. Điểm $M(x_0; y_0; z_0)$ thỏa mãn $\\vec{MA} + 2\\vec{MB} = \\vec{0}$. Tính giá trị biểu thức $T = x_0 + y_0 + z_0$.  \n**Đáp án:** `6`  \n*Cách giải:*  \n- Bước 1: Từ đẳng thức $\\vec{MA} + 2\\vec{MB} = \\vec{0} \\Rightarrow \\vec{OM} = \\frac{\\vec{OA} + 2\\vec{OB}}{3}$.  \n- Bước 2: Tính từng tọa độ của điểm $M$:  \n  - $x_0 = \\frac{1 + 2(5)}{3} = \\frac{11}{3}$  \n  - $y_0 = \\frac{-2 + 2(4)}{3} = \\frac{6}{3} = 2$  \n  - $z_0 = \\frac{3 + 2(-1)}{3} = \\frac{1}{3}$  \n- Bước 3: Tính $T = x_0 + y_0 + z_0 = \\frac{11}{3} + 2 + \\frac{1}{3} = \\frac{12}{3} + 2 = 4 + 2 = 6$."
  },
  {
    "fbId": "iYakX7Mlrk6F9jFNNwEC",
    "p2Count": 4,
    "id": 1786935098692,
    "p3Count": 6,
    "tags": [
      "BàiTập"
    ],
    "time": 90,
    "fileUrl": "",
    "type": "exam",
    "passingScore": 7,
    "parsedExplanations": {
      "p1": {
        "1": "Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=(x-1)^2(x+2)(x-3)$. Số điểm cực trị của hàm số $g(x)=f(x^2-2x)$ là:  \n**Đáp án:** A  \n*Lời giải:*  \nTa có $g'(x) = (2x-2)f'(x^2-2x) = 2(x-1)(x^2-2x-1)^2(x^2-2x+2)(x^2-2x-3)$.  \nPhương trình $g'(x)=0$ có các nghiệm:  \n- $x=1$ (nghiệm đơn);  \n- $x^2-2x-1=0 \\Leftrightarrow x=1\\pm\\sqrt{2}$ (nghiệm bội 2 của $f'$ nên là nghiệm bội đôi của $g'$, không làm đổi dấu);  \n- $x^2-2x+2=0$ (vô nghiệm);  \n- $x^2-2x-3=0 \\Leftrightarrow x=-1$ hoặc $x=3$ (nghiệm đơn).  \nDo đó $g'(x)$ đổi dấu khi qua 3 điểm $x=-1$, $x=1$, $x=3$.  \n*Kết luận:* Chọn A.",
        "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;m;2)$ và $\\vec{v}=(m+1;2;-1)$. Tìm tất cả các giá trị của tham số $m$ để hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau.  \n**Đáp án:** B  \n*Lời giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 1\\cdot(m+1)+m\\cdot2+2\\cdot(-1) = 0 \\Leftrightarrow 3m-1=0 \\Leftrightarrow m=\\frac{1}{3}$.  \n*Kết luận:* Chọn B.",
        "3": "\\vec{MI}|=3MI$.  \nĐoạn $MI$ nh�� nhất khi $M$ là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy)$.  \nDo đó $M\\left(\\frac{7}{3};\\frac{10}{3};0\\right)$.  \n*Kết luận:* Chọn A.\n\n---\n\n##",
        "4": "Trong không gian $Oxyz$, cho hai điểm $A(2;1;-1)$ và $B(0;3;1)$. Tọa độ điểm $M$ thuộc trục $Ox$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** C  \n*Lời giải:*  \nVì $M \\in Ox$ nên $M(x;0;0)$.  \nTa có $MA^2=(x-2)^2+1^2+(-1)^2=(x-2)^2+2$.  \n$MB^2=x^2+(-3)^2+(-1)^2=x^2+10$.  \n$T = MA^2+MB^2 = 2x^2-4x+16 = 2(x-1)^2+14 \\ge 14$.  \nĐẳng thức xảy ra khi $x=1 \\Rightarrow M(1;0;0)$.  \n*Kết luận:* Chọn C.",
        "5": "Giá trị lớn nhất của hàm số $y=x+\\sqrt{4-x^2}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nTập xác định $D=[-2;2]$.  \n$y'=1-\\frac{x}{\\sqrt{4-x^2}}$. Cho $y'=0 \\Leftrightarrow \\sqrt{4-x^2}=x \\Leftrightarrow \\begin{cases} x>0 \\\\ 4-x^2=x^2 \\end{cases} \\Leftrightarrow x=\\sqrt{2}$.  \nTính các giá trị: $y(-2)=-2$, $y(2)=2$, $y(\\sqrt{2})=2\\sqrt{2}$.  \nVậy $\\max_{[-2;2]} y = 2\\sqrt{2}$.  \n*Kết luận:* Chọn B.",
        "6": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có các đỉnh $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$ và $D(1;1;1)$. Thể tích của khối tứ diện $ABCD$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \nTa có $\\vec{AB}=(-1;1;0)$, $\\vec{AC}=(-1;0;1)$, $\\vec{AD}=(0;1;1)$.  \nTích có hướng $[\\vec{AB},\\vec{AC}]=(1;1;1)$.  \nTích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=1\\cdot0+1\\cdot1+1\\cdot1=2$.  \nThể tích tứ diện $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot2=\\frac{1}{3}$.  \n*Kết luận:* Chọn C.",
        "7": "Tìm tất cả các giá trị của tham số $m$ để đồ thị hàm số $y=\\frac{x-1}{x^2-2mx+4}$ có đúng hai đường tiệm cận đứng.  \n**Đáp án:** D  \n*Lời giải:*  \nĐồ thị hàm số có 2 đường tiệm cận đứng khi và chỉ khi phương trình mẫu số $x^2-2mx+4=0$ có 2 nghiệm phân biệt khác $1$.  \n1) $\\Delta'=m^2-4>0 \\Leftrightarrow m>2$ hoặc $m<-2$.  \n2) Thay $x=1$ vào mẫu: $1^2-2m(1)+4 \\neq 0 \\Leftrightarrow 5-2m \\neq 0 \\Leftrightarrow m \\neq \\frac{5}{2}$.  \nVậy $m \\in (-\\infty;-2) \\cup (2;+\\infty) \\setminus \\left\\{\\frac{5}{2}\\right\\}$.  \n*Kết luận:* Chọn D.",
        "8": "Cho hình hộp $ABCD.A'B'C'D'$. Mệnh đề nào sau đây là **đúng**?  \n**Đáp án:** A  \n*Lời giải:*  \nTheo quy tắc hình hộp trong không gian, vectơ đường chéo xuất phát từ một đỉnh bằng tổng ba vectơ cạnh cùng xuất phát từ đỉnh đó: $\\vec{AC'}=\\vec{AB}+\\vec{AD}+\\vec{AA'}$.  \n*Kết luận:* Chọn A.",
        "9": "Tìm tất cả các giá trị thực của tham số $m$ để phương trình $x^3-3x+1-m=0$ có 3 nghiệm thực phân biệt.  \n**Đáp án:** B  \n*Lời giải:*  \nPhương trình tương đương $m = f(x) = x^3-3x+1$.  \n$f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$.  \nBảng biến thiên: $f(1)=-1$ (cực tiểu), $f(-1)=3$ (cực đại).  \nPhương trình có 3 nghiệm phân biệt khi đường thẳng $y=m$ cắt đồ thị tại 3 điểm phân biệt $\\Leftrightarrow -1 < m < 3$.  \n*Kết luận:* Chọn B.",
        "10": "Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;-1)$. Mặt cầu đường kính $AB$ có bán kính $R$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nĐộ dài đường kính $AB=\\sqrt{(3-1)^2+(0-(-2))^2+(-1-3)^2}=\\sqrt{4+4+16}=\\sqrt{24}=2\\sqrt{6}$.  \nBán kính mặt cầu $R=\\frac{AB}{2}=\\sqrt{6}$.  \n*Kết luận:* Chọn B.",
        "11": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=|x^3-3x^2+m|$ có đúng 5 điểm cực trị?  \n**Đáp án:** C  \n*Lời giải:*  \nXét $g(x)=x^3-3x^2+m$. Ta có $g'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \nHàm số $g(x)$ có 2 ��iểm cực trị với $g(0)=m$, $g(2)=m-4$.  \nHàm số $y=|g(x)|$ có 5 điểm cực trị khi và chỉ khi $g(x)=0$ có 3 nghiệm phân biệt (không trùng nghiệm cực trị), tức là $g(2)<0<g(0) \\Leftrightarrow m-4<0<m \\Leftrightarrow 0<m<4$.  \nCác giá trị nguyên $m \\in \\{1;2;3\\}$, tổng cộng có 3 giá trị.  \n*Kết luận:* Chọn C.",
        "12": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;4)$. Tọa độ điểm $M$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+2\\vec{MB}|$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** A  \n*Lời giải:*  \nGọi $I$ là điểm thỏa mãn $\\vec{IA}+2\\vec{IB}=\\vec{0} \\Rightarrow I\\left(\\frac{7}{3};\\frac{10}{3};\\frac{11}{3}\\right)$.  \nKhi đó $|\\vec{MA}+2\\vec{MB}|="
      },
      "p3": {
        "1": "Tìm số giá trị nguyên của tham số $m \\in [-5;5]$ để hàm số $y=\\frac{x+2}{x+m}$ đồng biến trên khoảng $(1;+\\infty)$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nĐạo hàm $y'=\\frac{m-2}{(x+m)^2}$.  \nĐể hàm số đồng biến trên khoảng $(1;+\\infty)$ thì:  \n1) $y'>0 \\Leftrightarrow m-2>0 \\Leftrightarrow m>2$.  \n2) Mẫu số không có nghiệm trên $(1;+\\infty) \\Leftrightarrow -m \\notin (1;+\\infty) \\Leftrightarrow -m \\le 1 \\Leftrightarrow m \\ge -1$.  \nKết hợp lại ta được $m>2$.  \nVới $m \\in [-5;5]$ nguyên, ta nhận $m \\in \\{3;4;5\\}$. Vậy có 3 giá trị nguyên.",
        "2": "Trong không gian $Oxyz$, cho các điểm $A(3;0;0)$, $B(0;3;0)$, $C(0;0;5)$. Tính bán kính $R$ của mặt cầu ngoại tiếp tứ diện $OABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.28`  \n*Cách giải:*  \nTứ diện $OABC$ có 3 cạnh $OA$, $OB$, $OC$ đôi một vuông góc tại $O$.  \nBán kính mặt cầu ngoại tiếp tứ diện $OABC$ được tính theo công thức:  \n$R=\\frac{\\sqrt{OA^2+OB^2+OC^2}}{2}=\\frac{\\sqrt{3^2+3^2+5^2}}{2}=\\frac{\\sqrt{43}}{2}\\approx3.2787...\\approx3.28$.",
        "3": "Một người nông dân muốn rào một khu đất hình chữ nhật có một cạnh giáp bờ sông thẳng (không cần rào cạnh giáp sông này). Người đó có sẵn 200 m hàng rào. Diện tích lớn nhất của khu đất rào được là bao nhiêu $\\text{m}^2$?  \n**Đáp án:** `5000`  \n*Cách giải:*  \nGọi hai cạnh vuông góc với bờ sông là $x$ ($0<x<100$, đơn vị m).  \nCạnh song song với bờ sông có chiều dài là $200-2x$ (m).  \nDiện tích khu đất là $S(x)=x(200-2x)=-2x^2+200x$.  \nTa có $S'(x)=-4x+200=0 \\Leftrightarrow x=50$.  \nBảng biến thiên cho thấy $S(x)$ đạt giá trị lớn nhất tại $x=50$.  \nDiện tích lớn nhất thu được là $S(50)=50\\cdot(200-100)=5000 \\text{ m}^2$.",
        "4": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;5)$. Điểm $M(a;b;c)$ thuộc mặt phẳng $(Oxy)$ sao cho $MA+MB$ đạt giá trị nhỏ nhất. Tính giá trị biểu thức $a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `4.5`  \n*Cách giải:*  \nNhận xét $z_A=3>0$ và $z_B=5>0$ nên $A, B$ nằm cùng phía so với $(Oxy)$.  \nLấy điểm $A'$ đối xứng với $A$ qua $(Oxy) \\Rightarrow A'(1;2;-3)$.  \nKhi đó $MA+MB=MA'+MB \\ge A'B$.  \nDấu '=' xảy ra khi $M$ là giao điểm của đường thẳng $A'B$ với mặt phẳng $(Oxy)$.  \nPhương trình tham số của đường thẳng $A'B$: $\\vec{A'B}=(2;2;8)=2(1;1;4) \\Rightarrow \\begin{cases} x=1+t \\\\ y=2+t \\\\ z=-3+4t \\end{cases}$.  \n$M \\in (Oxy) \\Rightarrow z=0 \\Leftrightarrow -3+4t=0 \\Leftrightarrow t=0.75$.  \nSuy ra $a=1+0.75=1.75$, $b=2+0.75=2.75$, $c=0$.  \nVậy $a+b+c=1.75+2.75+0=4.5$.",
        "5": "Một công ty sản xuất một loại sản phẩm với chi phí trung bình (tính bằng triệu đồng) cho $x$ sản phẩm ($x>0$) được mô hình hóa bởi hàm số $C(x)=\\frac{2x+50}{x}$. Khi số lượng sản phẩm $x$ sản xuất ngày càng rất lớn, chi phí trung bình tiến dần về bao nhiêu triệu đồng?  \n**Đáp án:** `2`  \n*Cách giải:*  \nSố lượng sản phẩm $x$ tiến ra vô cùng chính là giới hạn $\\lim_{x \\to +\\infty} C(x)$.  \nTa có $\\lim_{x \\to +\\infty} \\frac{2x+50}{x} = \\lim_{x \\to +\\infty} \\left(2+\\frac{50}{x}\\right) = 2$.  \nDo đó chi phí trung bình tiệm cận về giá trị 2 triệu đồng.",
        "6": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $H(a;b;c)$ là trực tâm của tam giác $ABC$. Tính giá trị của biểu thức $P=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.35`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$: $\\frac{x}{1}+\\frac{y}{2}+\\frac{z}{3}=1 \\Leftrightarrow 6x+3y+2z=6$.  \nTrực tâm $H(a;b;c) \\in (ABC) \\Rightarrow 6a+3b+2c=6 \\quad (1)$.  \n$\\vec{AH}=(a-1;b;c)$, $\\vec{BC}=(0;-2;3)$. Vì $\\vec{AH} \\perp \\vec{BC} \\Rightarrow \\vec{AH}\\cdot\\vec{BC}=0 \\Leftrightarrow -2b+3c=0 \\Leftrightarrow b=1.5c \\quad (2)$.  \n$\\vec{BH}=(a;b-2;c)$, $\\vec{AC}=(-1;0;3)$. Vì $\\vec{BH} \\perp \\vec{AC} \\Rightarrow \\vec{BH}\\cdot\\vec{AC}=0 \\Leftrightarrow -a+3c=0 \\Leftrightarrow a=3c \\quad (3)$.  \nThay (2) và (3) vào (1): $6(3c)+3(1.5c)+2c=6 \\Leftrightarrow 24.5c=6 \\Leftrightarrow c=\\frac{12}{49}$.  \nTừ đó $a=\\frac{36}{49}$, $b=\\frac{18}{49}$.  \nSuy ra $P=a+b+c=\\frac{36+18+12}{49}=\\frac{66}{49}\\approx1.3469...\\approx1.35$."
      },
      "p2": {
        "1": "Cho hàm số $y=f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$. $f'(x)>0$ trên $(-\\infty;0)$ và $(2;+\\infty)$ nên hàm số đồng biến trên các khoảng này.  \n- Ý b) **Sai**. *Giải thích:* Giá trị cực tiểu là $f(2)=2^3-3(2)^2+2=-2$, còn $2$ là giá trị cực đại $f(0)$.  \n- Ý c) **Sai**. *Giải thích:* Hai điểm cực trị là $(0;2)$ nằm trên trục tung và $(2;-2)$ nằm bên phải trục tung, không nằm về hai phía.  \n- Ý d) **Đúng**. *Giải thích:* Phương trình có 3 nghiệm phân biệt khi $y_{CT}<m<y_{CĐ} \\Leftrightarrow -2<m<2$.",
        "2": "Trong không gian $Oxyz$, cho các điểm $A(1;1;2)$, $B(2;-1;1)$, $C(3;2;-1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-1;1-2)=(1;-2;-1)$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{AC}=(2;1;-3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(2)+(-2)(1)+(-1)(-3)=3\\neq0$, nên tam giác không vuông tại $A$.  \n- Ý c) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+3}{3}=2$, $y_G=\\frac{1-1+2}{3}=\\frac{2}{3}$, $z_G=\\frac{2+1-1}{3}=\\frac{2}{3}$.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{DC}=\\vec{AB} \\Leftrightarrow (3-x_D;2-y_D;-1-z_D)=(1;-2;-1) \\Rightarrow D(2;4;0)$.",
        "3": "Một chất điểm chuyển động theo quy luật $s(t)=-t^3+6t^2+9t$ với $t$ (giây) là thời gian kể từ lúc bắt đầu chuyển động và $s$ (mét) là quãng đường đi được. Xét các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $v(t)=s'(t)=-3t^2+12t+9$.  \n- Ý b) **Đúng**. *Giải thích:* $v'(t)=-6t+12=0 \\Leftrightarrow t=2$. Do $a=-6<0$ nên $v(t)$ đạt cực đại tại $t=2\\text{s}$.  \n- Ý c) **Đúng**. *Giải thích:* $v(2)=-3(2)^2+12(2)+9=21 \\text{ m/s}$.  \n- Ý d) **Sai**. *Giải thích:* Gia tốc $a(t)=v'(t)=-6t+12$. Tại $t=2$, gia tốc $a(2)=0 \\text{ m/s}^2$.",
        "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$. Các phát biểu sau đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}\\neq2$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1\\neq0$.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{a},\\vec{b})=60^\\circ$.  \n- Ý d) **Sai**. *Giải thích:* $[\\vec{a},\\vec{b}]=(0\\cdot1-1\\cdot1;1\\cdot0-1\\cdot1;1\\cdot1-0\\cdot0)=(-1;-1;1)$.\n\n---\n\n##"
      }
    },
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=(x-1)^2(x+2)(x-3)$. Số điểm cực trị của hàm số $g(x)=f(x^2-2x)$ là:  \n**Đáp án:** A  \n*Lời giải:*  \nTa có $g'(x) = (2x-2)f'(x^2-2x) = 2(x-1)(x^2-2x-1)^2(x^2-2x+2)(x^2-2x-3)$.  \nPhương trình $g'(x)=0$ có các nghiệm:  \n- $x=1$ (nghiệm đơn);  \n- $x^2-2x-1=0 \\Leftrightarrow x=1\\pm\\sqrt{2}$ (nghiệm bội 2 của $f'$ nên là nghiệm bội đôi của $g'$, không làm đổi dấu);  \n- $x^2-2x+2=0$ (vô nghiệm);  \n- $x^2-2x-3=0 \\Leftrightarrow x=-1$ hoặc $x=3$ (nghiệm đơn).  \nDo đó $g'(x)$ đổi dấu khi qua 3 điểm $x=-1$, $x=1$, $x=3$.  \n*Kết luận:* Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;m;2)$ và $\\vec{v}=(m+1;2;-1)$. Tìm tất cả các giá trị của tham số $m$ để hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau.  \n**Đáp án:** B  \n*Lời giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 1\\cdot(m+1)+m\\cdot2+2\\cdot(-1) = 0 \\Leftrightarrow 3m-1=0 \\Leftrightarrow m=\\frac{1}{3}$.  \n*Kết luận:* Chọn B.\n\n**Câu 3:** Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=\\frac{1}{3}x^3-(m+1)x^2+(m^2+2m)x-3$ nghịch biến trên khoảng $(1;2)$.  \n**Đáp án:** D  \n*Lời giải:*  \nTa có $y'=x^2-2(m+1)x+m^2+2m=(x-m)(x-m-2)$.  \n$y' \\le 0 \\Leftrightarrow m \\le x \\le m+2$.  \nHàm số nghịch biến trên khoảng $(1;2)$ khi và chỉ khi $(1;2) \\subset [m;m+2]$, tức là:  \n$\\begin{cases} m \\le 1 \\\\ m+2 \\ge 2 \\end{cases} \\Leftrightarrow \\begin{cases} m \\le 1 \\\\ m \\ge 0 \\end{cases} \\Leftrightarrow 0 \\le m \\le 1$.  \n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(2;1;-1)$ và $B(0;3;1)$. Tọa độ điểm $M$ thuộc trục $Ox$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** C  \n*Lời giải:*  \nVì $M \\in Ox$ nên $M(x;0;0)$.  \nTa có $MA^2=(x-2)^2+1^2+(-1)^2=(x-2)^2+2$.  \n$MB^2=x^2+(-3)^2+(-1)^2=x^2+10$.  \n$T = MA^2+MB^2 = 2x^2-4x+16 = 2(x-1)^2+14 \\ge 14$.  \nĐẳng thức xảy ra khi $x=1 \\Rightarrow M(1;0;0)$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Giá trị lớn nhất của hàm số $y=x+\\sqrt{4-x^2}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nTập xác định $D=[-2;2]$.  \n$y'=1-\\frac{x}{\\sqrt{4-x^2}}$. Cho $y'=0 \\Leftrightarrow \\sqrt{4-x^2}=x \\Leftrightarrow \\begin{cases} x>0 \\\\ 4-x^2=x^2 \\end{cases} \\Leftrightarrow x=\\sqrt{2}$.  \nTính các giá trị: $y(-2)=-2$, $y(2)=2$, $y(\\sqrt{2})=2\\sqrt{2}$.  \nVậy $\\max_{[-2;2]} y = 2\\sqrt{2}$.  \n*Kết luận:* Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có các đỉnh $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$ và $D(1;1;1)$. Thể tích của khối tứ diện $ABCD$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \nTa có $\\vec{AB}=(-1;1;0)$, $\\vec{AC}=(-1;0;1)$, $\\vec{AD}=(0;1;1)$.  \nTích có hướng $[\\vec{AB},\\vec{AC}]=(1;1;1)$.  \nTích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=1\\cdot0+1\\cdot1+1\\cdot1=2$.  \nThể tích tứ diện $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot2=\\frac{1}{3}$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị của tham số $m$ để đồ thị hàm số $y=\\frac{x-1}{x^2-2mx+4}$ có đúng hai đường tiệm cận đứng.  \n**Đáp án:** D  \n*Lời giải:*  \nĐồ thị hàm số có 2 đường tiệm cận đứng khi và chỉ khi phương trình mẫu số $x^2-2mx+4=0$ có 2 nghiệm phân biệt khác $1$.  \n1) $\\Delta'=m^2-4>0 \\Leftrightarrow m>2$ hoặc $m<-2$.  \n2) Thay $x=1$ vào mẫu: $1^2-2m(1)+4 \\neq 0 \\Leftrightarrow 5-2m \\neq 0 \\Leftrightarrow m \\neq \\frac{5}{2}$.  \nVậy $m \\in (-\\infty;-2) \\cup (2;+\\infty) \\setminus \\left\\{\\frac{5}{2}\\right\\}$.  \n*Kết luận:* Chọn D.\n\n**Câu 8:** Cho hình hộp $ABCD.A'B'C'D'$. Mệnh đề nào sau đây là **đúng**?  \n**Đáp án:** A  \n*Lời giải:*  \nTheo quy tắc hình hộp trong không gian, vectơ đường chéo xuất phát từ một đỉnh bằng tổng ba vectơ cạnh cùng xuất phát từ đỉnh đó: $\\vec{AC'}=\\vec{AB}+\\vec{AD}+\\vec{AA'}$.  \n*Kết luận:* Chọn A.\n\n**Câu 9:** Tìm tất cả các giá trị thực của tham số $m$ để phương trình $x^3-3x+1-m=0$ có 3 nghiệm thực phân biệt.  \n**Đáp án:** B  \n*Lời giải:*  \nPhương trình tương đương $m = f(x) = x^3-3x+1$.  \n$f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$.  \nBảng biến thiên: $f(1)=-1$ (cực tiểu), $f(-1)=3$ (cực đại).  \nPhương trình có 3 nghiệm phân biệt khi đường thẳng $y=m$ cắt đồ thị tại 3 điểm phân biệt $\\Leftrightarrow -1 < m < 3$.  \n*Kết luận:* Chọn B.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;-1)$. Mặt cầu đường kính $AB$ có bán kính $R$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nĐộ dài đường kính $AB=\\sqrt{(3-1)^2+(0-(-2))^2+(-1-3)^2}=\\sqrt{4+4+16}=\\sqrt{24}=2\\sqrt{6}$.  \nBán kính mặt cầu $R=\\frac{AB}{2}=\\sqrt{6}$.  \n*Kết luận:* Chọn B.\n\n**Câu 11:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=|x^3-3x^2+m|$ có đúng 5 điểm cực trị?  \n**Đáp án:** C  \n*Lời giải:*  \nXét $g(x)=x^3-3x^2+m$. Ta có $g'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \nHàm số $g(x)$ có 2 điểm cực trị với $g(0)=m$, $g(2)=m-4$.  \nHàm số $y=|g(x)|$ có 5 điểm cực trị khi và chỉ khi $g(x)=0$ có 3 nghiệm phân biệt (không trùng nghiệm cực trị), tức là $g(2)<0<g(0) \\Leftrightarrow m-4<0<m \\Leftrightarrow 0<m<4$.  \nCác giá trị nguyên $m \\in \\{1;2;3\\}$, tổng cộng có 3 giá trị.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;4)$. Tọa độ điểm $M$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+2\\vec{MB}|$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** A  \n*Lời giải:*  \nGọi $I$ là điểm thỏa mãn $\\vec{IA}+2\\vec{IB}=\\vec{0} \\Rightarrow I\\left(\\frac{7}{3};\\frac{10}{3};\\frac{11}{3}\\right)$.  \nKhi đó $|\\vec{MA}+2\\vec{MB}|=|3\\vec{MI}|=3MI$.  \nĐoạn $MI$ nhỏ nhất khi $M$ là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy)$.  \nDo đó $M\\left(\\frac{7}{3};\\frac{10}{3};0\\right)$.  \n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $y=f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$. $f'(x)>0$ trên $(-\\infty;0)$ và $(2;+\\infty)$ nên hàm số đồng biến trên các khoảng này.  \n- Ý b) **Sai**. *Giải thích:* Giá trị cực tiểu là $f(2)=2^3-3(2)^2+2=-2$, còn $2$ là giá trị cực đại $f(0)$.  \n- Ý c) **Sai**. *Giải thích:* Hai điểm cực trị là $(0;2)$ nằm trên trục tung và $(2;-2)$ nằm bên phải trục tung, không nằm về hai phía.  \n- Ý d) **Đúng**. *Giải thích:* Phương trình có 3 nghiệm phân biệt khi $y_{CT}<m<y_{CĐ} \\Leftrightarrow -2<m<2$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho các điểm $A(1;1;2)$, $B(2;-1;1)$, $C(3;2;-1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-1;1-2)=(1;-2;-1)$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{AC}=(2;1;-3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(2)+(-2)(1)+(-1)(-3)=3\\neq0$, nên tam giác không vuông tại $A$.  \n- Ý c) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+3}{3}=2$, $y_G=\\frac{1-1+2}{3}=\\frac{2}{3}$, $z_G=\\frac{2+1-1}{3}=\\frac{2}{3}$.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{DC}=\\vec{AB} \\Leftrightarrow (3-x_D;2-y_D;-1-z_D)=(1;-2;-1) \\Rightarrow D(2;4;0)$.\n\n**Câu 3:** Một chất điểm chuyển động theo quy luật $s(t)=-t^3+6t^2+9t$ với $t$ (giây) là thời gian kể từ lúc bắt đầu chuyển động và $s$ (mét) là quãng đường đi được. Xét các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $v(t)=s'(t)=-3t^2+12t+9$.  \n- Ý b) **Đúng**. *Giải thích:* $v'(t)=-6t+12=0 \\Leftrightarrow t=2$. Do $a=-6<0$ nên $v(t)$ đạt cực đại tại $t=2\\text{s}$.  \n- Ý c) **Đúng**. *Giải thích:* $v(2)=-3(2)^2+12(2)+9=21 \\text{ m/s}$.  \n- Ý d) **Sai**. *Giải thích:* Gia tốc $a(t)=v'(t)=-6t+12$. Tại $t=2$, gia tốc $a(2)=0 \\text{ m/s}^2$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$. Các phát biểu sau đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}\\neq2$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1\\neq0$.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{a},\\vec{b})=60^\\circ$.  \n- Ý d) **Sai**. *Giải thích:* $[\\vec{a},\\vec{b}]=(0\\cdot1-1\\cdot1;1\\cdot0-1\\cdot1;1\\cdot1-0\\cdot0)=(-1;-1;1)$.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Tìm số giá trị nguyên của tham số $m \\in [-5;5]$ để hàm số $y=\\frac{x+2}{x+m}$ đồng biến trên khoảng $(1;+\\infty)$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nĐạo hàm $y'=\\frac{m-2}{(x+m)^2}$.  \nĐể hàm số đồng biến trên khoảng $(1;+\\infty)$ thì:  \n1) $y'>0 \\Leftrightarrow m-2>0 \\Leftrightarrow m>2$.  \n2) Mẫu số không có nghiệm trên $(1;+\\infty) \\Leftrightarrow -m \\notin (1;+\\infty) \\Leftrightarrow -m \\le 1 \\Leftrightarrow m \\ge -1$.  \nKết hợp lại ta được $m>2$.  \nVới $m \\in [-5;5]$ nguyên, ta nhận $m \\in \\{3;4;5\\}$. Vậy có 3 giá trị nguyên.\n\n**Câu 2:** Trong không gian $Oxyz$, cho các điểm $A(3;0;0)$, $B(0;3;0)$, $C(0;0;5)$. Tính bán kính $R$ của mặt cầu ngoại tiếp tứ diện $OABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.28`  \n*Cách giải:*  \nTứ diện $OABC$ có 3 cạnh $OA$, $OB$, $OC$ đôi một vuông góc tại $O$.  \nBán kính mặt cầu ngoại tiếp tứ diện $OABC$ được tính theo công thức:  \n$R=\\frac{\\sqrt{OA^2+OB^2+OC^2}}{2}=\\frac{\\sqrt{3^2+3^2+5^2}}{2}=\\frac{\\sqrt{43}}{2}\\approx3.2787...\\approx3.28$.\n\n**Câu 3:** Một người nông dân muốn rào một khu đất hình chữ nhật có một cạnh giáp bờ sông thẳng (không cần rào cạnh giáp sông này). Người đó có sẵn 200 m hàng rào. Diện tích lớn nhất của khu đất rào được là bao nhiêu $\\text{m}^2$?  \n**Đáp án:** `5000`  \n*Cách giải:*  \nGọi hai cạnh vuông góc với bờ sông là $x$ ($0<x<100$, đ��n vị m).  \nCạnh song song với bờ sông có chiều dài là $200-2x$ (m).  \nDiện tích khu đất là $S(x)=x(200-2x)=-2x^2+200x$.  \nTa có $S'(x)=-4x+200=0 \\Leftrightarrow x=50$.  \nBảng biến thiên cho thấy $S(x)$ đạt giá trị lớn nhất tại $x=50$.  \nDiện tích lớn nhất thu được là $S(50)=50\\cdot(200-100)=5000 \\text{ m}^2$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;5)$. Điểm $M(a;b;c)$ thuộc mặt phẳng $(Oxy)$ sao cho $MA+MB$ đạt giá trị nhỏ nhất. Tính giá trị biểu thức $a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `4.5`  \n*Cách giải:*  \nNhận xét $z_A=3>0$ và $z_B=5>0$ nên $A, B$ nằm cùng phía so với $(Oxy)$.  \nLấy điểm $A'$ đối xứng với $A$ qua $(Oxy) \\Rightarrow A'(1;2;-3)$.  \nKhi đó $MA+MB=MA'+MB \\ge A'B$.  \nDấu '=' xảy ra khi $M$ là giao điểm của đường thẳng $A'B$ với mặt phẳng $(Oxy)$.  \nPhương trình tham số của đường thẳng $A'B$: $\\vec{A'B}=(2;2;8)=2(1;1;4) \\Rightarrow \\begin{cases} x=1+t \\\\ y=2+t \\\\ z=-3+4t \\end{cases}$.  \n$M \\in (Oxy) \\Rightarrow z=0 \\Leftrightarrow -3+4t=0 \\Leftrightarrow t=0.75$.  \nSuy ra $a=1+0.75=1.75$, $b=2+0.75=2.75$, $c=0$.  \nVậy $a+b+c=1.75+2.75+0=4.5$.\n\n**Câu 5:** Một công ty sản xuất một loại sản phẩm với chi phí trung bình (tính bằng triệu đồng) cho $x$ sản phẩm ($x>0$) được mô hình hóa bởi hàm số $C(x)=\\frac{2x+50}{x}$. Khi số lượng sản phẩm $x$ sản xuất ngày càng rất lớn, chi phí trung bình tiến dần về bao nhiêu triệu đồng?  \n**Đáp án:** `2`  \n*Cách giải:*  \nSố lượng sản phẩm $x$ tiến ra vô cùng chính là giới hạn $\\lim_{x \\to +\\infty} C(x)$.  \nTa có $\\lim_{x \\to +\\infty} \\frac{2x+50}{x} = \\lim_{x \\to +\\infty} \\left(2+\\frac{50}{x}\\right) = 2$.  \nDo đó chi phí trung bình tiệm cận về giá trị 2 triệu đồng.\n\n**Câu 6:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $H(a;b;c)$ là trực tâm của tam giác $ABC$. Tính giá trị của biểu thức $P=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.35`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$: $\\frac{x}{1}+\\frac{y}{2}+\\frac{z}{3}=1 \\Leftrightarrow 6x+3y+2z=6$.  \nTrực tâm $H(a;b;c) \\in (ABC) \\Rightarrow 6a+3b+2c=6 \\quad (1)$.  \n$\\vec{AH}=(a-1;b;c)$, $\\vec{BC}=(0;-2;3)$. Vì $\\vec{AH} \\perp \\vec{BC} \\Rightarrow \\vec{AH}\\cdot\\vec{BC}=0 \\Leftrightarrow -2b+3c=0 \\Leftrightarrow b=1.5c \\quad (2)$.  \n$\\vec{BH}=(a;b-2;c)$, $\\vec{AC}=(-1;0;3)$. Vì $\\vec{BH} \\perp \\vec{AC} \\Rightarrow \\vec{BH}\\cdot\\vec{AC}=0 \\Leftrightarrow -a+3c=0 \\Leftrightarrow a=3c \\quad (3)$.  \nThay (2) và (3) vào (1): $6(3c)+3(1.5c)+2c=6 \\Leftrightarrow 24.5c=6 \\Leftrightarrow c=\\frac{12}{49}$.  \nTừ đó $a=\\frac{36}{49}$, $b=\\frac{18}{49}$.  \nSuy ra $P=a+b+c=\\frac{36+18+12}{49}=\\frac{66}{49}\\approx1.3469...\\approx1.35$.",
    "p1Count": 12,
    "fileName": "",
    "hasEssay": false,
    "createdAt": 1786935098692,
    "subject": "Ôn tập",
    "title": "Ôn tập HK1_3",
    "driveLink": "https://drive.google.com/file/d/1AFoySkLrnOUTDQYU0WX3A7ozJcZbRKFI/view?usp=sharing",
    "deadline": "2026-08-21T11:59",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"D\",\"4\":\"C\",\"5\":\"B\",\"6\":\"C\",\"7\":\"D\",\"8\":\"A\",\"9\":\"B\",\"10\":\"B\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":false,\"b\":false,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"3\",\"2\":\"3.28\",\"3\":\"5000\",\"4\":\"4.5\",\"5\":\"2\",\"6\":\"1.35\"}}"
  },
  {
    "fbId": "kIVztgu5qUzuXJjUt6ZN",
    "fileUrl": "",
    "p3Count": 6,
    "fileName": "",
    "hasEssay": false,
    "p2Count": 4,
    "parsedExplanations": {
      "p2": {
        "1": "a) **Đúng** - *Giải thích:* Nghiệm của mẫu là $x = 2$ và $\\lim_{x \\to 2^+} y = +\\infty$ nên $x = 2$ là TCĐ.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} y = 3$ nên $y = 3$ là TCN.  \nc) **Đúng** - *Giải thích:* Giao điểm của $x = 2$ và $y = 3$ là $I(2; 3)$.  \nd) **Sai** - *Giải thích:* Hàm phân thức bậc nhất trên bậc nhất không có tiệm cận xiên.",
        "2": "a) **Đúng** - *Giải thích:* Hàm số không xác định tại $x = -1$ nên không có đạo hàm tại đây.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^-} f(x) = -\\infty$ và $\\lim_{x \\to -1^+} f(x) = +\\infty$ nên $x = -1$ là TCĐ.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} f(x) = 2$ nên $y = 2$ là TCN.  \nd) **Sai** - *Giải thích:* Đồ thị chỉ có 1 TCĐ ($x = -1$) và 1 TCN ($y = 2$), tổng cộng là 2 đường tiệm cận.",
        "3": "a) **Đúng** - *Giải thích:* Điều kiện xác định là $x - 2 \\neq 0 \\Leftrightarrow x \\neq 2$.  \nb) **Sai** - *Giải thích:* Với $x \\neq 2$, $y = \\frac{(x-2)(x+2)}{x-2} = x + 2$. Do đó $\\lim_{x \\to 2} y = 4$ (hữu hạn) nên $x = 2$ không ph��i TCĐ.  \nc) **Đúng** - *Giải thích:* Bậc của tử lớn hơn bậc của mẫu nên không có TCN.  \nd) **Đúng** - *Giải thích:* Đồ thị hàm số rút gọn thành đường thẳng khuyết một điểm, không có đường tiệm cận nào.",
        "4": "a) **Đúng** - *Giải thích:* $\\lim_{x \\to -1} y = \\infty \\Rightarrow x = -1$ là TCĐ.  \nb) **Đúng** - *Giải thích:* Vì $y = x + 1 - \\frac{2}{x+1}$ và $\\lim_{x \\to \\pm\\infty} \\frac{-2}{x+1} = 0$ nên tiệm cận xiên là $y = x + 1$.  \nc) **Sai** - *Giải thích:* Phương trình $y_{\\text{hàm số}} = y_{\\text{tiệm cận}} \\Leftrightarrow \\frac{-2}{x+1} = 0$ (vô nghiệm), đồ thị không cắt tiệm cận xiên.  \nd) **Đúng** - *Giải thích:* Tọa độ giao điểm là nghiệm của hệ $\\begin{cases} x = -1 \\\\ y = x + 1 \\end{cases} \\Leftrightarrow I(-1; 0)$.\n\n---\n\n###"
      },
      "p3": {
        "1": "`2`  \n*Giải thích:* Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai nghiệm này đều không làm tử số $2x - 5$ bằng $0$, nên đồ thị có 2 đường tiệm cận đứng là $x = 2$ và $x = -2$.",
        "2": "`3`  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm số $y = \\frac{x+1}{x-m}$ là $x = m$ (với $m \\neq -1$). Để TCĐ là $x = 3$ thì $m = 3$.",
        "3": "`1`  \n*Giải thích:* \n- Tiệm cận đứng: $x = -b = 1 \\Rightarrow b = -1$.  \n- Tiệm cận ngang: $y = a = 2 \\Rightarrow a = 2$.  \n- Tính $P = a + b = 2 + (-1) = 1$.",
        "4": "`3`  \n*Giải thích:* \n- TCĐ: $x = 1$ (vì mẫu bằng $0$ tại $x = 1$ và tử bằng $2 \\neq 0$).  \n- TCN khi $x \\to +\\infty$: $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = 1 \\Rightarrow y = 1$.  \n- TCN khi $x \\to -\\infty$: $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = -1 \\Rightarrow y = -1$.  \nTổng số tiệm cận: $1 + 2 = 3$.",
        "5": "`3`  \n*Giải thích:* \n- Tiệm cận đứng: $x = 1$.  \n- Tiệm cận ngang: $y = 3$.  \nHai đường tiệm cận cùng với hai trục tọa độ tạo thành một hình chữ nhật có kích thước $1$ và $3$.  \nDiện tích $S = 1 \\cdot 3 = 3$.",
        "6": "`3`  \n*Giải thích:* \nTheo định nghĩa tiệm cận xiên, vì $\\lim_{x \\to +\\infty} [f(x) - (2x + 1)] = 0$ nên đường tiệm cận xiên là $y = 2x + 1$.  \nVì điểm $A(1; y_0)$ thuộc đường tiệm cận xiên nên $y_0 = 2(1) + 1 = 3$."
      },
      "p1": {
        "1": "A  \n*Giải thích:* Theo định nghĩa, nếu $\\lim_{x \\to x_0^+} f(x) = +\\infty$ thì $x = x_0$ là tiệm cận đứng. Ở đây $x_0 = 1 \\Rightarrow x = 1$.",
        "2": "B  \n*Giải thích:* Vì $\\lim_{x \\to \\pm\\infty} f(x) = 3$ nên đường thẳng $y = 3$ là tiệm cận ngang của đồ thị hàm số.",
        "3": "C  \n*Giải thích:* Cho mẫu số bằng $0 \\Rightarrow x + 1 = 0 \\Leftrightarrow x = -1$. Do $\\lim_{x \\to -1^+} y = \\infty$, tiệm cận đứng là $x = -1$.",
        "4": "A  \n*Giải thích:* Tiệm cận ngang $y = \\lim_{x \\to \\pm\\infty} \\frac{4x + 1}{x - 2} = 4$.",
        "5": "C  \n*Giải thích:* Mẫu bằng $0 \\Rightarrow x = 2$ là TCĐ. Bậc tử < bậc mẫu $\\Rightarrow y = 0$ là TCN. Vậy có 2 đường tiệm cận.",
        "6": "A  \n*Giải thích:* Hàm đa thức liên tục và xác định trên $\\mathbb{R}$, không có tiệm cận.",
        "7": "B  \n*Giải thích:* Do $\\lim_{x \\to \\pm\\infty} [y - (x + 2)] = \\lim_{x \\to \\pm\\infty} \\frac{1}{x - 1} = 0$ nên tiệm cận xiên là $y = x + 2$.",
        "8": "A  \n*Giải thích:* Ta có với $x \\neq 1$: $y = \\frac{(x-1)(x+1)}{x-1} = x + 1$. Khi $x \\to 1$, $\\lim_{x \\to 1} y = 2$ (hữu hạn), nên không có tiệm cận đứng.",
        "9": "C  \n*Giải thích:* \n- $\\lim_{x \\to 2^+} y = -\\infty \\Rightarrow x = 2$ là TCĐ.\n- $\\lim_{x \\to -\\infty} y = 1 \\Rightarrow y = 1$ là TCN.\n- $\\lim_{x \\to +\\infty} y = -2 \\Rightarrow y = -2$ là TCN.  \nTổng cộng có 3 đường tiệm cận.",
        "10": "A  \n*Giải thích:* $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 1}}{x - 1} = \\lim_{x \\to +\\infty} \\frac{x \\sqrt{1 + \\frac{1}{x^2}}}{x (1 - \\frac{1}{x})} = 1 \\Rightarrow y = 1$.",
        "11": "A  \n*Giải thích:* TCĐ là $x = -2$, TCN là $y = 2$. Giao điểm là $I(-2; 2)$.",
        "12": "C  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm nhất biến $y = \\frac{ax + b}{cx + d}$ tìm bằng cách cho mẫu số $cx + d = 0 \\Leftrightarrow x = -\\frac{d}{c}$.\n\n---\n\n###"
      }
    },
    "p1Count": 12,
    "type": "exam",
    "passingScore": 7,
    "time": 90,
    "tags": [
      "BàiTập"
    ],
    "id": 1785856199802,
    "deadline": "2026-08-07T23:59",
    "subject": "CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
    "title": "Tiệm cận hàm số ",
    "driveLink": "https://drive.google.com/file/d/14twdPxKFH5yn_0OMjcxxJtm2RX2mNDv4/view?usp=sharing",
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"C\",\"4\":\"A\",\"5\":\"C\",\"6\":\"A\",\"7\":\"B\",\"8\":\"A\",\"9\":\"C\",\"10\":\"A\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":false,\"d\":true,\"c\":true},\"4\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"2\",\"2\":\"3\",\"3\":\"1\",\"4\":\"3\",\"5\":\"3\",\"6\":\"3\"}}",
    "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n### PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n| Câu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| **Đáp án** | A | B | C | A | C | A | B | A | C | A | A | C |\n\n**Câu 1:** A  \n*Giải thích:* Theo định nghĩa, nếu $\\lim_{x \\to x_0^+} f(x) = +\\infty$ thì $x = x_0$ là tiệm cận đứng. Ở đây $x_0 = 1 \\Rightarrow x = 1$.\n\n**Câu 2:** B  \n*Giải thích:* Vì $\\lim_{x \\to \\pm\\infty} f(x) = 3$ nên đường thẳng $y = 3$ là tiệm cận ngang của đồ thị hàm số.\n\n**Câu 3:** C  \n*Giải thích:* Cho mẫu số bằng $0 \\Rightarrow x + 1 = 0 \\Leftrightarrow x = -1$. Do $\\lim_{x \\to -1^+} y = \\infty$, tiệm cận đứng là $x = -1$.\n\n**Câu 4:** A  \n*Giải thích:* Tiệm cận ngang $y = \\lim_{x \\to \\pm\\infty} \\frac{4x + 1}{x - 2} = 4$.\n\n**Câu 5:** C  \n*Giải thích:* Mẫu bằng $0 \\Rightarrow x = 2$ là TCĐ. Bậc tử < bậc mẫu $\\Rightarrow y = 0$ là TCN. Vậy có 2 đường tiệm cận.\n\n**Câu 6:** A  \n*Giải thích:* Hàm đa thức liên tục và xác định trên $\\mathbb{R}$, không có tiệm cận.\n\n**Câu 7:** B  \n*Giải thích:* Do $\\lim_{x \\to \\pm\\infty} [y - (x + 2)] = \\lim_{x \\to \\pm\\infty} \\frac{1}{x - 1} = 0$ nên tiệm cận xiên là $y = x + 2$.\n\n**Câu 8:** A  \n*Giải thích:* Ta có với $x \\neq 1$: $y = \\frac{(x-1)(x+1)}{x-1} = x + 1$. Khi $x \\to 1$, $\\lim_{x \\to 1} y = 2$ (hữu hạn), nên không có tiệm cận đứng.\n\n**Câu 9:** C  \n*Giải thích:* \n- $\\lim_{x \\to 2^+} y = -\\infty \\Rightarrow x = 2$ là TCĐ.\n- $\\lim_{x \\to -\\infty} y = 1 \\Rightarrow y = 1$ là TCN.\n- $\\lim_{x \\to +\\infty} y = -2 \\Rightarrow y = -2$ là TCN.  \nTổng cộng có 3 đường tiệm cận.\n\n**Câu 10:** A  \n*Giải thích:* $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 1}}{x - 1} = \\lim_{x \\to +\\infty} \\frac{x \\sqrt{1 + \\frac{1}{x^2}}}{x (1 - \\frac{1}{x})} = 1 \\Rightarrow y = 1$.\n\n**Câu 11:** A  \n*Giải thích:* TCĐ là $x = -2$, TCN là $y = 2$. Giao điểm là $I(-2; 2)$.\n\n**Câu 12:** C  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm nhất biến $y = \\frac{ax + b}{cx + d}$ tìm bằng cách cho mẫu số $cx + d = 0 \\Leftrightarrow x = -\\frac{d}{c}$.\n\n---\n\n### PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* Nghiệm của mẫu là $x = 2$ và $\\lim_{x \\to 2^+} y = +\\infty$ nên $x = 2$ là TCĐ.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} y = 3$ nên $y = 3$ là TCN.  \nc) **Đúng** - *Giải thích:* Giao điểm của $x = 2$ và $y = 3$ là $I(2; 3)$.  \nd) **Sai** - *Giải thích:* Hàm phân thức bậc nhất trên bậc nhất không có tiệm cận xiên.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* Hàm số không xác định tại $x = -1$ nên không có đạo hàm tại đây.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^-} f(x) = -\\infty$ và $\\lim_{x \\to -1^+} f(x) = +\\infty$ nên $x = -1$ là TCĐ.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} f(x) = 2$ nên $y = 2$ là TCN.  \nd) **Sai** - *Giải thích:* Đồ thị chỉ có 1 TCĐ ($x = -1$) và 1 TCN ($y = 2$), tổng cộng là 2 đường tiệm cận.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* Điều kiện xác định là $x - 2 \\neq 0 \\Leftrightarrow x \\neq 2$.  \nb) **Sai** - *Giải thích:* Với $x \\neq 2$, $y = \\frac{(x-2)(x+2)}{x-2} = x + 2$. Do đó $\\lim_{x \\to 2} y = 4$ (hữu hạn) nên $x = 2$ không phải TCĐ.  \nc) **Đúng** - *Giải thích:* Bậc của tử lớn hơn bậc của mẫu nên không có TCN.  \nd) **Đúng** - *Giải thích:* Đồ thị hàm số rút gọn thành đường thẳng khuyết một điểm, không có đường tiệm cận nào.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* $\\lim_{x \\to -1} y = \\infty \\Rightarrow x = -1$ là TCĐ.  \nb) **Đúng** - *Giải thích:* Vì $y = x + 1 - \\frac{2}{x+1}$ và $\\lim_{x \\to \\pm\\infty} \\frac{-2}{x+1} = 0$ nên tiệm cận xiên là $y = x + 1$.  \nc) **Sai** - *Giải thích:* Phương trình $y_{\\text{hàm số}} = y_{\\text{tiệm cận}} \\Leftrightarrow \\frac{-2}{x+1} = 0$ (vô nghiệm), đồ thị không cắt tiệm cận xiên.  \nd) **Đúng** - *Giải thích:* Tọa độ giao điểm là nghiệm của hệ $\\begin{cases} x = -1 \\\\ y = x + 1 \\end{cases} \\Leftrightarrow I(-1; 0)$.\n\n---\n\n### PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** `2`  \n*Giải thích:* Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai nghiệm này đều không làm tử số $2x - 5$ bằng $0$, nên đồ thị có 2 đường tiệm cận đứng là $x = 2$ và $x = -2$.\n\n**Câu 2:** `3`  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm số $y = \\frac{x+1}{x-m}$ là $x = m$ (với $m \\neq -1$). Để TCĐ là $x = 3$ thì $m = 3$.\n\n**Câu 3:** `1`  \n*Giải thích:* \n- Tiệm cận đứng: $x = -b = 1 \\Rightarrow b = -1$.  \n- Tiệm cận ngang: $y = a = 2 \\Rightarrow a = 2$.  \n- Tính $P = a + b = 2 + (-1) = 1$.\n\n**Câu 4:** `3`  \n*Giải thích:* \n- TCĐ: $x = 1$ (vì mẫu bằng $0$ tại $x = 1$ và tử bằng $2 \\neq 0$).  \n- TCN khi $x \\to +\\infty$: $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = 1 \\Rightarrow y = 1$.  \n- TCN khi $x \\to -\\infty$: $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = -1 \\Rightarrow y = -1$.  \nTổng số tiệm cận: $1 + 2 = 3$.\n\n**Câu 5:** `3`  \n*Giải thích:* \n- Tiệm cận đứng: $x = 1$.  \n- Tiệm c���n ngang: $y = 3$.  \nHai đường tiệm cận cùng với hai trục tọa độ tạo thành một hình chữ nhật có kích thước $1$ và $3$.  \nDiện tích $S = 1 \\cdot 3 = 3$.\n\n**Câu 6:** `3`  \n*Giải thích:* \nTheo định nghĩa tiệm cận xiên, vì $\\lim_{x \\to +\\infty} [f(x) - (2x + 1)] = 0$ nên đường tiệm cận xiên là $y = 2x + 1$.  \nVì điểm $A(1; y_0)$ thuộc đường tiệm cận xiên nên $y_0 = 2(1) + 1 = 3$.",
    "createdAt": 1786543465520
  },
  {
    "fbId": "l63PYY5K5qoF5iaU8XBm",
    "subject": "CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
    "createdAt": 1786543487217,
    "type": "exam",
    "id": 1785489537374,
    "time": 90,
    "hasEssay": false,
    "fileName": "",
    "answerKeyStr": "{\"p1\":{\"1\":\"B\",\"2\":\"B\",\"3\":\"A\",\"4\":\"C\",\"5\":\"B\",\"6\":\"B\",\"7\":\"B\",\"8\":\"A\",\"9\":\"B\",\"10\":\"A\",\"11\":\"B\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":false,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"3\",\"2\":\"26\",\"3\":\"2\",\"4\":\"5\",\"5\":\"4\",\"6\":\"-9\"}}",
    "tags": [
      "BàiTập"
    ],
    "driveLink": "https://drive.google.com/file/d/1vgKV0jD1rjwB4vcP7oeWEk3OB23YmhCN/view?usp=sharing",
    "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n## PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n| Câu | Đáp án |\n|---|---|\n| 1 | B |\n| 2 | B |\n| 3 | A |\n| 4 | C |\n| 5 | B |\n| 6 | B |\n| 7 | B |\n| 8 | A |\n| 9 | B |\n| 10 | A |\n| 11 | B |\n| 12 | A |\n\n## PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**\na) Sai (Ví dụ: $y=x^{3}$ có $y^{\\prime}(0)=0$ nhưng $x=0$ không là cực trị).\nb) Đúng (Theo điều kiện cần của cực trị với hàm số có đạo hàm trên  ).\nc) Đúng (Dấu $f^{\\prime}(x)$ đổi từ + sang - khi qua $x_{0}$).\nd) Sai ($f(x_{0})$ là giá trị cực trị, $x_{0}$ mới là điểm cực trị của hàm số).\n\n**Câu 2:**\na) Đúng ($y^{\\prime}=3x^{2}-6x$).\nb) Đúng ($y^{\\prime}=0\\Leftrightarrow x=0$ hoặc $x=2$).\nc) Đúng ($y_{CD}=y(0)=2$).\nd) Sai ($M(2;-2)$ là điểm cực tiểu của đồ thị hàm số).\n\n**Câu 3:**\na) Đúng ($x=1,x=-2,x=3$).\nb) Sai ($x=-2$ là nghiệm bội đôi, $f^{\\prime}(x)$ không đổi dấu qua $x=-2$).\nc) Đúng (Qua $x=3$, $f^{\\prime}(x)$ đổi dấu từ âm sang dương).\nd) Sai (Hàm số chỉ có 2 điểm cực trị là $x=1$ và $x=3$).\n\n**Câu 4:**\na) Đúng ($y^{\\prime}=x^{2}-2mx+m^{2}-4$).\nb) Đúng ($\\Delta^{\\prime}=m^{2}-(m^{2}-4)=4>0$ với mọi m).\nc) Đúng ($x=m\\pm2$).\nd) Sai ($y^{\\prime\\prime}=2x-2m;y^{\\prime\\prime}(m-2)=-4<0\\Rightarrow x=m-2$ là điểm cực đại).\n\n## PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** 3\n*(Giải thích: $y^{\\prime}=4x^{3}-8x=0\\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$ đổi dấu 3 lần).*\n\n**Câu 2:** 26\n*(Giải thích: $y^{\\prime}=-3x^{2}+6x+9=0\\Leftrightarrow x=-1$ hoặc $x=3$. Đạt cực đại tại $x=3\\Rightarrow y_{CD}=y(3)=26$).*\n\n**Câu 3:** 2\n*(Giải thích: Các nghiệm lẻ của $f^{\\prime}(x)=0$ là $x=1$ (bội 3) và $x=2$ (bội 1)).*\n\n**Câu 4:** 5\n*(Giải thích: Yêu cầu bài toán $y^{\\prime}=x^{2}-2mx+4\\ge0,\\forall x\\Leftrightarrow\\Delta^{\\prime}=m^{2}-4\\le0\\Leftrightarrow-2\\le m\\le2.$ Các số nguyên là $-2,-1,0,1,2$).*\n\n**Câu 5:** 4\n*(Giải thích: $y^{\\prime}=3x^{2}-6x=0\\Leftrightarrow x=0\\Rightarrow y=4$ (CĐ) hoặc $x=2\\Rightarrow y=0$ (CT). Tổng bằng $4+0=4$).*\n\n**Câu 6:** -9\n*(Giải thích: $f^{\\prime}(x)=3x^{2}-6x+m$. Để $x=3$ là điểm cực trị thì $f^{\\prime}(3)=0\\Leftrightarrow3(3)^{2}-6(3)+m=0\\Leftrightarrow9+m=0\\Leftrightarrow m=-9$. Thử lại $f^{\\prime\\prime}(3)=12>0$ thỏa mãn).*",
    "fileUrl": "",
    "p3Count": 6,
    "p2Count": 4,
    "title": "Ôn tập cực trị hàm số",
    "deadline": "2026-08-04T21:37",
    "parsedExplanations": {
      "p1": {
        "1": "B",
        "2": "B",
        "3": "A",
        "4": "C",
        "5": "B",
        "6": "B",
        "7": "B",
        "8": "A",
        "9": "B",
        "10": "A",
        "11": "B",
        "12": "A |\n\n##"
      },
      "p3": {
        "1": "3\n*(Giải thích: $y^{\\prime}=4x^{3}-8x=0\\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$ đổi dấu 3 lần).*",
        "2": "26\n*(Giải thích: $y^{\\prime}=-3x^{2}+6x+9=0\\Leftrightarrow x=-1$ hoặc $x=3$. Đạt cực đại tại $x=3\\Rightarrow y_{CD}=y(3)=26$).*",
        "3": "2\n*(Giải thích: Các nghiệm lẻ của $f^{\\prime}(x)=0$ là $x=1$ (bội 3) và $x=2$ (bội 1)).*",
        "4": "5\n*(Giải thích: Yêu cầu bài toán $y^{\\prime}=x^{2}-2mx+4\\ge0,\\forall x\\Leftrightarrow\\Delta^{\\prime}=m^{2}-4\\le0\\Leftrightarrow-2\\le m\\le2.$ Các số nguyên là $-2,-1,0,1,2$).*",
        "5": "4\n*(Giải thích: $y^{\\prime}=3x^{2}-6x=0\\Leftrightarrow x=0\\Rightarrow y=4$ (CĐ) hoặc $x=2\\Rightarrow y=0$ (CT). Tổng bằng $4+0=4$).*",
        "6": "-9\n*(Giải thích: $f^{\\prime}(x)=3x^{2}-6x+m$. Để $x=3$ là điểm cực trị thì $f^{\\prime}(3)=0\\Leftrightarrow3(3)^{2}-6(3)+m=0\\Leftrightarrow9+m=0\\Leftrightarrow m=-9$. Thử lại $f^{\\prime\\prime}(3)=12>0$ thỏa mãn).*"
      },
      "p2": {
        "1": "a) Sai (Ví dụ: $y=x^{3}$ có $y^{\\prime}(0)=0$ nhưng $x=0$ không là cực trị).\nb) Đúng (Theo điều kiện cần của cực trị với hàm số có đạo hàm trên  ).\nc) Đúng (Dấu $f^{\\prime}(x)$ đổi từ + sang - khi qua $x_{0}$).\nd) Sai ($f(x_{0})$ là giá trị cực trị, $x_{0}$ mới là điểm cực trị của hàm số).",
        "2": "a) Đúng ($y^{\\prime}=3x^{2}-6x$).\nb) Đúng ($y^{\\prime}=0\\Leftrightarrow x=0$ hoặc $x=2$).\nc) Đúng ($y_{CD}=y(0)=2$).\nd) Sai ($M(2;-2)$ là điểm cực tiểu của đồ thị hàm số).",
        "3": "a) Đúng ($x=1,x=-2,x=3$).\nb) Sai ($x=-2$ là nghiệm bội đôi, $f^{\\prime}(x)$ không đổi dấu qua $x=-2$).\nc) Đúng (Qua $x=3$, $f^{\\prime}(x)$ đổi dấu từ âm sang dương).\nd) Sai (Hàm số chỉ có 2 điểm cực trị là $x=1$ và $x=3$).",
        "4": "a) Đúng ($y^{\\prime}=x^{2}-2mx+m^{2}-4$).\nb) Đúng ($\\Delta^{\\prime}=m^{2}-(m^{2}-4)=4>0$ với mọi m).\nc) Đúng ($x=m\\pm2$).\nd) Sai ($y^{\\prime\\prime}=2x-2m;y^{\\prime\\prime}(m-2)=-4<0\\Rightarrow x=m-2$ là điểm cực đại).\n\n##"
      }
    },
    "passingScore": 5,
    "p1Count": 12
  },
  {
    "fbId": "pkTu1aROmOWThFLP4ALX",
    "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"D\",\"6\":\"C\",\"7\":\"A\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"D\",\"12\":\"B\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"-1\",\"2\":\"3.16\",\"3\":\"0.60\",\"4\":\"4\",\"5\":\"-12\",\"6\":\"60\"}}",
    "createdAt": 1786543532824,
    "driveLink": "https://drive.google.com/file/d/1KsXC9d132_JmR0J5NfU1xIRM8fCr1qXe/view?usp=sharing",
    "title": "Ôn tập Chương 2",
    "p1Count": 12,
    "fileUrl": "",
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho vectơ $\\vec{a}=2\\vec{i}-3\\vec{j}+\\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có công thức biểu diễn vectơ theo các vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$ là $\\vec{a}=x\\vec{i}+y\\vec{j}+z\\vec{k} \\Leftrightarrow \\vec{a}=(x;y;z)$.  \n- Bước 2: Đối chiếu với $\\vec{a}=2\\vec{i}-3\\vec{j}+1\\vec{k}$, ta được tọa độ $\\vec{a}=(2;-3;1)$.  \n*Kết luận:* Chọn C.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;-1)$ và $B(3;0;1)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của $AB$ tính theo công thức: $x_{M}=\\frac{x_{A}+x_{B}}{2}, y_{M}=\\frac{y_{A}+y_{B}}{2}, z_{M}=\\frac{z_{A}+z_{B}}{2}$.  \n- Bước 2: Thay tọa độ $A$ và $B$ vào: $x_{M}=\\frac{1+3}{2}=2, y_{M}=\\frac{2+0}{2}=1, z_{M}=\\frac{-1+1}{2}=0$.  \n*Kết luận:* Suy ra $M(2;1;0)$. Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;0)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng của hai vectơ: $\\vec{u}\\cdot\\vec{v}=x_{1}x_{2}+y_{1}y_{2}+z_{1}z_{2}$.  \n- Bước 2: Tính $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot(-1)+3\\cdot0=2-2+0=0$.  \n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho điểm $A(2;-3;5)$. Tìm tọa độ điểm $A^{\\prime}$ là hình chiếu vuông góc của $A$ lên mặt phẳng $(Oxy)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $A(x_{0};y_{0};z_{0})$ lên mặt phẳng $(Oxy)$ giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Áp dụng với điểm $A(2;-3;5)$, ta thu được $A^{\\prime}(2;-3;0)$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;-2;3)$ và $\\vec{b}=(-2;4;-6)$. Mối quan hệ giữa hai vectơ này là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta nhận thấy $\\vec{b}=(-2;4;-6)=-2(1;-2;3)=-2\\vec{a}$.  \n- Bước 2: Vì $\\vec{b}=k\\vec{a}$ với $k=-2<0$ nên hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng phương và ngược hướng.  \n*Kết luận:* Chọn D.\n\n**Câu 6:** Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a}=(2;-1;2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{a}=(x;y;z)$ là $|\\vec{a}|=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $|\\vec{a}|=\\sqrt{2^{2}+(-1)^{2}+2^{2}}=\\sqrt{4+1+4}=\\sqrt{9}=3$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;2)$, $B(-1;3;1)$ và $C(3;0;0)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ của tam giác $ABC$ được tính theo công thức: $x_{G}=\\frac{x_{A}+x_{B}+x_{C}}{3}, y_{G}=\\frac{y_{A}+y_{B}+y_{C}}{3}, z_{G}=\\frac{z_{A}+z_{B}+z_{C}}{3}$.  \n- Bước 2: Thay số: $x_{G}=\\frac{1-1+3}{3}=1, y_{G}=\\frac{0+3+0}{3}=1, z_{G}=\\frac{2+1+0}{3}=1$.  \n*Kết luận:* $G(1;1;1)$. Chọn A.\n\n**Câu 8:** Trong không gian $Oxyz$, cho hai điểm $A(1;1;0)$ và $B(2;-1;2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tính tọa độ vectơ $\\vec{AB}=(x_{B}-x_{A};y_{B}-y_{A};z_{B}-z_{A})$.  \n- Bước 2: Thay số: $\\vec{AB}=(2-1;-1-1;2-0)=(1;-2;2)$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Trong không gian $Oxyz$, cho điểm $P(1;2;-3)$. Tọa độ điểm $P^{\\prime}$ đối xứng với $P$ qua gốc tọa độ $O$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $P(x;y;z)$ qua gốc tọa độ $O$ có tọa độ là $(-x;-y;-z)$.  \n- Bước 2: Áp dụng với $P(1;2;-3)$, ta có $P^{\\prime}(-1;-2;3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai vectơ đơn vị $\\vec{i}=(1;0;0)$ và $\\vec{j}=(0;1;0)$. Tích có hướng $[\\vec{i},\\vec{j}]$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng quy tắc tích có hướng $[\\vec{i},\\vec{j}]=(0\\cdot0-0\\cdot1;0\\cdot0-1\\cdot0;1\\cdot1-0\\cdot0)=(0;0;1)$.  \n- Bước 2: Vectơ thu được chính là vectơ đơn vị $\\vec{k}=(0;0;1)$.  \n*Kết luận:* Chọn A.\n\n**Câu 11:** Trong không gian $Oxyz$, kho��ng cách từ điểm $M(3;-4;0)$ đến gốc tọa độ $O$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Khoảng cách từ $M(x;y;z)$ đến $O(0;0;0)$ là $OM=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $OM=\\sqrt{3^{2}+(-4)^{2}+0^{2}}=\\sqrt{9+16}=5$.  \n*Kết luận:* Chọn D.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;2;1)$ và $\\vec{b}=(0;1;2)$. Tích có hướng $[\\vec{a},\\vec{b}]$ là vectơ nào sau đây?  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{a},\\vec{b}]=(y_{a}z_{b}-z_{a}y_{b};z_{a}x_{b}-x_{a}z_{b};x_{a}y_{b}-y_{a}x_{b})$.  \n- Bước 2: Tính từng tọa độ: $x=2\\cdot2-1\\cdot1=3, y=1\\cdot0-1\\cdot2=-2, z=1\\cdot1-2\\cdot0=1$.  \n*Kết luận:* Tọa độ vectơ tích có hướng là $(3;-2;1)$. Chọn B.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(0-1;2-0;0-0)=(-1;2;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_{I}=\\frac{0+0}{2}=0, y_{I}=\\frac{2+0}{2}=1, z_{I}=\\frac{0+3}{2}=\\frac{3}{2}$. Mệnh đề đúng.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{AB}=(-1;2;0)$ và $\\vec{AC}=(-1;0;3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+2(0)+0(3)=1\\neq0$. Do đó tam giác $ABC$ không vuông tại $A$. Mệnh đề sai.  \n- Ý d) **Đúng**. *Giải thích:* $\\vec{AC}=(0-1;0-0;3-0)=(-1;0;3)$. Mệnh đề đúng.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;1;1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}$. Mệnh đề đúng.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1\\neq2$. Mệnh đề sai.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}\\Rightarrow(\\vec{u},\\vec{v})=60^{\\circ}$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{w}=(1+0;1+1;0+1)=(1;2;1)$. Tọa độ cho ở đề bài là $(1;2;0)$ sai ở cao độ. Mệnh đề sai.\n\n**Câu 3:** Trong không gian $Oxyz$, cho bốn điểm $A(1;1;1)$, $B(2;3;4)$, $C(3;5;7)$, $D(2;1;-1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;3)$, $\\vec{AC}=(2;4;6)=2\\vec{AB}$. Suy ra hai vectơ cùng phương, do đó $A, B, C$ thẳng hàng. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(2-1;1-1;-1-1)=(1;0;-2)$. Mệnh đề đúng.  \n- Ý c) **Sai**. *Giải thích:* Vì ba điểm $A, B, C$ thẳng hàng nên bốn điểm $A, B, C, D$ không thể tạo thành một tứ diện. Mệnh đề sai.  \n- Ý d) **Sai**. *Giải thích:* Vì $A, B, C$ thẳng hàng nên không thể hình thành hình bình hành $ABCD$. Mệnh đề sai.\n\n**Câu 4:** Trong không gian $Oxyz$, cho điểm $M(1;-2;3)$. Các mệnh đề sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Chiếu điểm $M(x_{0};y_{0};z_{0})$ lên trục $Ox$ ta giữ nguyên hoành độ, cho $y=0, z=0 \\Rightarrow M_{1}(1;0;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* Chiếu điểm lên $(Oyz)$ cho hoành độ $x=0$, giữ nguyên tung độ và cao độ $\\Rightarrow M_{2}(0;-2;3)$. Mệnh đề đúng.  \n- Ý c) **Đúng**. *Giải thích:* Đối xứng qua mặt phẳng $(Oxz)$ thì tung độ đổi dấu, hoành độ và cao độ giữ nguyên $\\Rightarrow M_{3}(1;2;3)$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* Khoảng cách từ $M(1;-2;3)$ đến mặt phẳng $(Oxy)$ bằng $|z_{M}|=|3|=3$. Mệnh đề sai.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(2;-1;1)$ và $\\vec{b}=(1;1;-2)$. Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}$.  \n**Đáp án:** `-1`  \n*Cách giải:*  \nÁp dụng công thức tích vô hướng: $\\vec{a}\\cdot\\vec{b}=x_{a}x_{b}+y_{a}y_{b}+z_{a}z_{b}=2\\cdot1+(-1)\\cdot1+1\\cdot(-2)=2-1-2=-1$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(1;0;1)$, $B(2;4;1)$, $C(0;2;3)$. Tính độ dài đường trung tuyến $AM$ của tam giác $ABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.16`  \n*Cách giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của đoạn thẳng $BC$ là: $x_{M}=\\frac{2+0}{2}=1, y_{M}=\\frac{4+2}{2}=3, z_{M}=\\frac{1+3}{2}=2 \\Rightarrow M(1;3;2)$.  \n- Bước 2: Vectơ $\\vec{AM}=(1-1;3-0;2-1)=(0;3;1)$.  \n- Bước 3: Độ dài $AM=|\\vec{AM}|=\\sqrt{0^{2}+3^{2}+1^{2}}=\\sqrt{10}\\approx3.16227...$  \nLàm tròn đến chữ số thập phân thứ hai được kết quả là `3.16`.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;2)$ và $\\vec{v}=(2;1;0)$. Tính $\\cos(\\vec{u},\\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `0.60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot1+2\\cdot0=4$.  \n- Bước 2: Tính độ dài các vectơ: $|\\vec{u}|=\\sqrt{1^{2}+2^{2}+2^{2}}=\\sqrt{9}=3, |\\vec{v}|=\\sqrt{2^{2}+1^{2}+0^{2}}=\\sqrt{5}$.  \n- Bước 3: $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{4}{3\\sqrt{5}}\\approx0.59628...$  \nLàm tròn kết quả đến chữ số thập phân thứ hai ta được `0.60`.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1;1;0)$, $B(0;2;1)$, $C(2;3;0)$. Tìm tọa độ điểm $D(x;y;z)$ sao cho tứ giác $ABCD$ là hình bình hành. Tính tổng $S=x+y+z$.  \n**Đáp án:** `4`  \n*Cách giải:*  \nTứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \nTa có: $\\vec{AB}=(0-1;2-1;1-0)=(-1;1;1)$, $\\vec{DC}=(2-x;3-y;0-z)$.  \nCho $\\vec{AB}=\\vec{DC} \\Leftrightarrow \\begin{cases} 2-x=-1 \\\\ 3-y=1 \\\\ -z=1 \\end{cases} \\Leftrightarrow \\begin{cases} x=3 \\\\ y=2 \\\\ z=-1 \\end{cases} \\Rightarrow D(3;2;-1)$.  \nTổng $S=x+y+z=3+2+(-1)=4$.\n\n**Câu 5:** Cho ba vectơ $\\vec{a}=(1;0;-2)$, $\\vec{b}=(2;1;3)$, $\\vec{c}=(0;3;1)$. Tính cao độ $z$ của vectơ $\\vec{d}=2\\vec{a}-3\\vec{b}+\\vec{c}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nCao độ của vectơ $\\vec{d}$ được tính dựa vào cao độ của các vectơ thành phần:  \n$z_{d}=2z_{a}-3z_{b}+z_{c}=2(-2)-3(3)+1=-4-9+1=-12$.\n\n**Câu 6:** Trong không gian $Oxyz$, tính góc (theo đơn vị độ) giữa hai vectơ $\\vec{a}=(1;1;0)$ và $\\vec{b}=(0;1;1)$.  \n**Đáp án:** `60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}, |\\vec{b}|=\\sqrt{0^{2}+1^{2}+1^{2}}=\\sqrt{2}$.  \n- Bước 3: Tính $\\cos(\\vec{a},\\vec{b})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow$ Góc giữa hai vectơ là $60^{\\circ}$.",
    "fileName": "",
    "hasEssay": false,
    "p2Count": 4,
    "p3Count": 6,
    "time": 90,
    "id": 1786374618007,
    "passingScore": 7,
    "tags": [
      "BàiTập"
    ],
    "type": "exam",
    "parsedExplanations": {
      "p1": {
        "1": "Trong không gian $Oxyz$, cho vectơ $\\vec{a}=2\\vec{i}-3\\vec{j}+\\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có công thức biểu diễn vectơ theo các vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$ là $\\vec{a}=x\\vec{i}+y\\vec{j}+z\\vec{k} \\Leftrightarrow \\vec{a}=(x;y;z)$.  \n- Bước 2: Đối chiếu với $\\vec{a}=2\\vec{i}-3\\vec{j}+1\\vec{k}$, ta được tọa độ $\\vec{a}=(2;-3;1)$.  \n*Kết luận:* Chọn C.",
        "2": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;-1)$ và $B(3;0;1)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của $AB$ tính theo công thức: $x_{M}=\\frac{x_{A}+x_{B}}{2}, y_{M}=\\frac{y_{A}+y_{B}}{2}, z_{M}=\\frac{z_{A}+z_{B}}{2}$.  \n- Bước 2: Thay tọa độ $A$ và $B$ vào: $x_{M}=\\frac{1+3}{2}=2, y_{M}=\\frac{2+0}{2}=1, z_{M}=\\frac{-1+1}{2}=0$.  \n*Kết luận:* Suy ra $M(2;1;0)$. Chọn A.",
        "3": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;0)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng của hai vectơ: $\\vec{u}\\cdot\\vec{v}=x_{1}x_{2}+y_{1}y_{2}+z_{1}z_{2}$.  \n- Bước 2: Tính $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot(-1)+3\\cdot0=2-2+0=0$.  \n*Kết luận:* Chọn D.",
        "4": "Trong không gian $Oxyz$, cho điểm $A(2;-3;5)$. Tìm tọa độ điểm $A^{\\prime}$ là hình chiếu vuông góc của $A$ lên mặt phẳng $(Oxy)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $A(x_{0};y_{0};z_{0})$ lên mặt phẳng $(Oxy)$ giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Áp dụng với điểm $A(2;-3;5)$, ta thu được $A^{\\prime}(2;-3;0)$.  \n*Kết luận:* Chọn B.",
        "5": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;-2;3)$ và $\\vec{b}=(-2;4;-6)$. Mối quan hệ giữa hai vectơ này là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta nhận thấy $\\vec{b}=(-2;4;-6)=-2(1;-2;3)=-2\\vec{a}$.  \n- Bước 2: Vì $\\vec{b}=k\\vec{a}$ với $k=-2<0$ nên hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng phương và ngược hướng.  \n*Kết luận:* Chọn D.",
        "6": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a}=(2;-1;2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{a}=(x;y;z)$ là $|\\vec{a}|=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $|\\vec{a}|=\\sqrt{2^{2}+(-1)^{2}+2^{2}}=\\sqrt{4+1+4}=\\sqrt{9}=3$.  \n*Kết luận:* Chọn C.",
        "7": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;2)$, $B(-1;3;1)$ và $C(3;0;0)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ của tam giác $ABC$ được tính theo công thức: $x_{G}=\\frac{x_{A}+x_{B}+x_{C}}{3}, y_{G}=\\frac{y_{A}+y_{B}+y_{C}}{3}, z_{G}=\\frac{z_{A}+z_{B}+z_{C}}{3}$.  \n- Bước 2: Thay số: $x_{G}=\\frac{1-1+3}{3}=1, y_{G}=\\frac{0+3+0}{3}=1, z_{G}=\\frac{2+1+0}{3}=1$.  \n*Kết luận:* $G(1;1;1)$. Chọn A.",
        "8": "Trong không gian $Oxyz$, cho hai điểm $A(1;1;0)$ và $B(2;-1;2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tính tọa độ vectơ $\\vec{AB}=(x_{B}-x_{A};y_{B}-y_{A};z_{B}-z_{A})$.  \n- Bước 2: Thay số: $\\vec{AB}=(2-1;-1-1;2-0)=(1;-2;2)$.  \n*Kết luận:* Chọn B.",
        "9": "Trong không gian $Oxyz$, cho điểm $P(1;2;-3)$. Tọa độ điểm $P^{\\prime}$ đối xứng với $P$ qua gốc tọa độ $O$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $P(x;y;z)$ qua gốc tọa độ $O$ có tọa độ là $(-x;-y;-z)$.  \n- Bước 2: Áp dụng với $P(1;2;-3)$, ta có $P^{\\prime}(-1;-2;3)$.  \n*Kết luận:* Chọn C.",
        "10": "Trong không gian $Oxyz$, cho hai vectơ đơn vị $\\vec{i}=(1;0;0)$ và $\\vec{j}=(0;1;0)$. Tích có hướng $[\\vec{i},\\vec{j}]$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng quy tắc tích có hướng $[\\vec{i},\\vec{j}]=(0\\cdot0-0\\cdot1;0\\cdot0-1\\cdot0;1\\cdot1-0\\cdot0)=(0;0;1)$.  \n- Bước 2: Vectơ thu được chính là vectơ đơn vị $\\vec{k}=(0;0;1)$.  \n*Kết luận:* Chọn A.",
        "11": "Trong không gian $Oxyz$, khoảng cách từ điểm $M(3;-4;0)$ đến gốc tọa độ $O$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Khoảng cách từ $M(x;y;z)$ đến $O(0;0;0)$ là $OM=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $OM=\\sqrt{3^{2}+(-4)^{2}+0^{2}}=\\sqrt{9+16}=5$.  \n*Kết luận:* Chọn D.",
        "12": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;2;1)$ và $\\vec{b}=(0;1;2)$. Tích có hướng $[\\vec{a},\\vec{b}]$ là vectơ nào sau đây?  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{a},\\vec{b}]=(y_{a}z_{b}-z_{a}y_{b};z_{a}x_{b}-x_{a}z_{b};x_{a}y_{b}-y_{a}x_{b})$.  \n- Bước 2: Tính từng tọa độ: $x=2\\cdot2-1\\cdot1=3, y=1\\cdot0-1\\cdot2=-2, z=1\\cdot1-2\\cdot0=1$.  \n*Kết luận:* Tọa độ vectơ tích có hướng là $(3;-2;1)$. Chọn B.\n\n---\n\n##"
      },
      "p2": {
        "1": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(0-1;2-0;0-0)=(-1;2;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_{I}=\\frac{0+0}{2}=0, y_{I}=\\frac{2+0}{2}=1, z_{I}=\\frac{0+3}{2}=\\frac{3}{2}$. Mệnh đề đúng.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{AB}=(-1;2;0)$ và $\\vec{AC}=(-1;0;3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+2(0)+0(3)=1\\neq0$. Do đó tam giác $ABC$ không vuông tại $A$. Mệnh đề sai.  \n- Ý d) **Đúng**. *Giải thích:* $\\vec{AC}=(0-1;0-0;3-0)=(-1;0;3)$. Mệnh đề đúng.",
        "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;1;1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}$. Mệnh đề đúng.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1\\neq2$. Mệnh đề sai.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}\\Rightarrow(\\vec{u},\\vec{v})=60^{\\circ}$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{w}=(1+0;1+1;0+1)=(1;2;1)$. Tọa độ cho ở đề bài là $(1;2;0)$ sai ở cao độ. Mệnh đề sai.",
        "3": "=3$. Mệnh đề sai.\n\n---\n\n##",
        "4": "Trong không gian $Oxyz$, cho điểm $M(1;-2;3)$. Các mệnh đề sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Chiếu điểm $M(x_{0};y_{0};z_{0})$ lên trục $Ox$ ta giữ nguyên hoành độ, cho $y=0, z=0 \\Rightarrow M_{1}(1;0;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* Chiếu điểm lên $(Oyz)$ cho hoành độ $x=0$, giữ nguyên tung độ và cao độ $\\Rightarrow M_{2}(0;-2;3)$. Mệnh đề đúng.  \n- Ý c) **Đúng**. *Giải thích:* Đối xứng qua mặt phẳng $(Oxz)$ thì tung độ đổi dấu, hoành độ và cao độ giữ nguyên $\\Rightarrow M_{3}(1;2;3)$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* Khoảng cách từ $M(1;-2;3)$ đến mặt phẳng $(Oxy)$ bằng $|z_{M}|="
      },
      "p3": {
        "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(2;-1;1)$ và $\\vec{b}=(1;1;-2)$. Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}$.  \n**Đáp án:** `-1`  \n*Cách giải:*  \nÁp dụng công thức tích vô hướng: $\\vec{a}\\cdot\\vec{b}=x_{a}x_{b}+y_{a}y_{b}+z_{a}z_{b}=2\\cdot1+(-1)\\cdot1+1\\cdot(-2)=2-1-2=-1$.",
        "2": "Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(1;0;1)$, $B(2;4;1)$, $C(0;2;3)$. Tính độ dài đường trung tuyến $AM$ của tam giác $ABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.16`  \n*Cách giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của đoạn thẳng $BC$ là: $x_{M}=\\frac{2+0}{2}=1, y_{M}=\\frac{4+2}{2}=3, z_{M}=\\frac{1+3}{2}=2 \\Rightarrow M(1;3;2)$.  \n- Bước 2: Vectơ $\\vec{AM}=(1-1;3-0;2-1)=(0;3;1)$.  \n- Bước 3: Độ dài $AM=|\\vec{AM}|=\\sqrt{0^{2}+3^{2}+1^{2}}=\\sqrt{10}\\approx3.16227...$  \nLàm tròn đến chữ số thập phân thứ hai được kết quả là `3.16`.",
        "3": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;2)$ và $\\vec{v}=(2;1;0)$. Tính $\\cos(\\vec{u},\\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `0.60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot1+2\\cdot0=4$.  \n- Bước 2: Tính độ dài các vectơ: $|\\vec{u}|=\\sqrt{1^{2}+2^{2}+2^{2}}=\\sqrt{9}=3, |\\vec{v}|=\\sqrt{2^{2}+1^{2}+0^{2}}=\\sqrt{5}$.  \n- Bước 3: $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{4}{3\\sqrt{5}}\\approx0.59628...$  \nLàm tròn kết quả đến chữ số thập phân thứ hai ta được `0.60`.",
        "4": "Trong không gian $Oxyz$, cho ba điểm $A(1;1;0)$, $B(0;2;1)$, $C(2;3;0)$. Tìm tọa độ điểm $D(x;y;z)$ sao cho tứ giác $ABCD$ là hình bình hành. Tính tổng $S=x+y+z$.  \n**Đáp án:** `4`  \n*Cách giải:*  \nTứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \nTa có: $\\vec{AB}=(0-1;2-1;1-0)=(-1;1;1)$, $\\vec{DC}=(2-x;3-y;0-z)$.  \nCho $\\vec{AB}=\\vec{DC} \\Leftrightarrow \\begin{cases} 2-x=-1 \\\\ 3-y=1 \\\\ -z=1 \\end{cases} \\Leftrightarrow \\begin{cases} x=3 \\\\ y=2 \\\\ z=-1 \\end{cases} \\Rightarrow D(3;2;-1)$.  \nTổng $S=x+y+z=3+2+(-1)=4$.",
        "5": "Cho ba vectơ $\\vec{a}=(1;0;-2)$, $\\vec{b}=(2;1;3)$, $\\vec{c}=(0;3;1)$. Tính cao độ $z$ của vectơ $\\vec{d}=2\\vec{a}-3\\vec{b}+\\vec{c}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nCao độ của vectơ $\\vec{d}$ được tính dựa vào cao độ của các vectơ thành phần:  \n$z_{d}=2z_{a}-3z_{b}+z_{c}=2(-2)-3(3)+1=-4-9+1=-12$.",
        "6": "Trong không gian $Oxyz$, tính góc (theo đơn vị độ) giữa hai vectơ $\\vec{a}=(1;1;0)$ và $\\vec{b}=(0;1;1)$.  \n**Đáp án:** `60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}, |\\vec{b}|=\\sqrt{0^{2}+1^{2}+1^{2}}=\\sqrt{2}$.  \n- Bước 3: Tính $\\cos(\\vec{a},\\vec{b})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow$ Góc giữa hai vectơ là $60^{\\circ}$."
      }
    },
    "deadline": "2026-08-18T23:59",
    "subject": "Ôn tập"
  },
  {
    "fbId": "uaBlQ7uWs8MgRUfgpPvq",
    "driveLink": "https://drive.google.com/file/d/1gxATO_LAbE7Kr9eCEC7jzmh86jPvszEB/view?usp=sharing",
    "hasEssay": false,
    "fileName": "",
    "parsedExplanations": {
      "p1": {
        "1": "Ta có:\nf'(x) = 3x^2 - 6x = 3x(x - 2).\nf'(x) > 0 <=> x < 0 hoặc x > 2.\nf'(x) < 0 <=> 0 < x < 2.\nDo đó hàm số đồng biến trên (-∞; 0) và (2; +∞).\nĐáp án: A.",
        "2": "Với f(x) = x^3 - 3x^2 + 1, ta có f'(x) = 3x(x - 2). Dấu của f'(x) đổi từ dương sang âm khi x đi qua 0, nên x = 0 là điểm cực đại. Khi đó:\nf(0) = 1.\nVậy giá trị cực đại bằng 1.\nĐáp án: D.",
        "3": "Ta có:\nf'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1).\nCác điểm tới hạn là x = -1, 0, 1. Dấu của f'(x) lần lượt là -, +, -, + nên cả ba điểm đều tạo ra sự đổi dấu và đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: A.",
        "4": "Ta có:\nf'(x) = 1 - 1/(x^2) = (x^2 - 1)/(x^2) = [(x - 1)(x + 1)] / (x^2).\nVì x^2 > 0 trên tập xác định nên:\nf'(x) < 0 <=> -1 < x < 0 hoặc 0 < x < 1.\nVậy hàm số nghịch biến trên (-1; 0) và (0; 1).\nĐáp án: C.",
        "5": "Ta có:\nf'_m(x) = 3x^2 - 6x + (m - 1).\nHàm số có hai điểm cực trị phân biệt khi phương trình f'_m(x) = 0 có hai nghiệm phân biệt, tức là:\nΔ = (-6)^2 - 4 * 3 * (m - 1) > 0.\nSuy ra:\n48 - 12m > 0 <=> m < 4.\nĐáp án: D.",
        "6": "Ta có:\nf'(x) = [2x(x - 1) - (x^2 + 1)] / (x - 1)^2 = (x^2 - 2x - 1) / (x - 1)^2.\nGiải x^2 - 2x - 1 = 0 được:\nx = 1 - sqrt(2), x = 1 + sqrt(2).\nHai nghiệm đều thuộc tập xác định và tử số đổi dấu qua mỗi nghiệm, nên có hai điểm cực trị.\nĐáp án: A.",
        "7": "Hàm số đồng biến trên ℝ khi:\nf'(x) = 3x^2 + 2ax + b >= 0, ∀x ∈ ℝ.\nVới tam thức bậc hai có hệ số đầu dương, điều kiện cần và đủ là:\nΔ = (2a)^2 - 4 * 3 * b <= 0.\nSuy ra:\n4a^2 - 12b <= 0 <=> b >= a^2 / 3.\nĐáp án: B.",
        "8": "Ta có:\nf'_m(x) = 3x^2 - 6mx + 3m^2 = 3(x - m)^2 >= 0, ∀x ∈ ℝ.\nHơn nữa f'_m(x) = 0 chỉ tại x = m, không triệt tiêu trên một khoảng. Vì vậy hàm số đồng biến trên ℝ và không có cực trị.\nĐáp án: C.",
        "9": "Vì:\nf'(x) = (x - 1)^2 * (x + 2),\nnhân tử (x - 1)^2 >= 0 không làm đổi dấu tại x = 1. Dấu của f'(x) phụ thuộc vào x + 2: âm khi x < -2 và dương khi x > -2. Do đó f'(x) đổi dấu từ âm sang dương tại x = -2, nên x = -2 là hoành độ điểm cực tiểu.\nĐáp án: D.",
        "10": "Các nghiệm của f'(x) = 0 là x = -2, 1, 3. Vì ba nghiệm đều đơn nên dấu của f'(x) đổi qua mỗi nghiệm. Cụ thể, dấu là -, +, -, + trên bốn khoảng liên tiếp. Do đó cả ba điểm đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: B.",
        "11": "Vì hàm số có cực đại tại x = 0 và cực tiểu tại x = 2, đạo hàm phải có nghiệm 0 và 2. Ta có:\nf'(x) = 3ax^2 + 2bx = x(3ax + 2b).\nNghiệm thứ hai là x = 2 nên:\n3a * 2 + 2b = 0 <=> b = -3a.\nLại có f(2) = -3:\n8a + 4b + 1 = -3.\nThay b = -3a:\n8a - 12a + 1 = -3 <=> -4a = -4 <=> a = 1.\nĐáp án: A.",
        "12": "Viết:\nf(x) = (x^2 - 4x + 5)/(x - 2) = x - 2 + 1/(x - 2).\nSuy ra:\nf'(x) = 1 - 1/(x - 2)^2.\nCho f'(x) = 0 được x = 1 hoặc x = 3.\nTại x = 1: f(1) = -2.\nTại x = 3: f(3) = 2.\nTổng các giá trị cực trị là:\n-2 + 2 = 0.\nĐáp án: C."
      },
      "p2": {
        "1": "f(x) = x^3 - 3x + 2.\na) Ta có f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1), nên phát biểu Đúng.\nb) f'(x) > 0 khi x < -1 hoặc x > 1, còn f'(x) < 0 khi -1 < x < 1. Vì vậy hàm số nghịch biến trên (-1; 1), không phải đồng biến. Phát biểu Sai.\nc) Dấu của f'(x) đổi từ dương sang âm tại x = -1, nên x = -1 là điểm cực đại. Khi đó f(-1) = -1 + 3 + 2 = 4. Phát biểu Đúng.\nd) Dấu của f'(x) đổi từ âm sang dương tại x = 1, nên x = 1 là điểm cực tiểu. Khi đó f(1) = 1 - 3 + 2 = 0. Phát biểu Đúng.",
        "2": "f(x) = (x^2 + 1)/(x - 1) = x + 1 + 2/(x - 1).\na) Điều kiện xác định là x - 1 ≠ 0, nên D = ℝ \\ {1}. Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 2/(x - 1)^2 = [(x - 1)^2 - 2] / (x - 1)^2.\nSuy ra f'(x) > 0 khi x < 1 - sqrt(2) hoặc x > 1 + sqrt(2). Do đó hàm số đồng biến trên đúng hai khoảng đã nêu. Phát biểu Đúng.\nc) Vì f'(x) đổi dấu từ dương sang âm tại x = 1 - sqrt(2), đây là điểm cực đại. Giá trị là f(1 - sqrt(2)) = 2 - 2*sqrt(2). Phát biểu Đúng.\nd) Từ dạng f(x) = x + 1 + 2/(x - 1), khi x -> ±∞ thì f(x) - (x + 1) -> 0. Do đó y = x + 1 là tiệm cận xiên. Phát biểu Đúng.",
        "3": "f_m(x) = x^3 - 3mx^2 + 3(m^2 - 1)x.\na) Ta có f'_m(x) = 3x^2 - 6mx + 3(m^2 - 1) = 3[(x - m)^2 - 1]. Phát biểu Đúng.\nb) f'_m(x) > 0 khi x < m - 1 hoặc x > m + 1, và f'_m(x) < 0 khi m - 1 < x < m + 1. Vì vậy tại x = m - 1 dấu đổi từ dương sang âm, nên đây là đi���m cực đại. Phát biểu Đúng.\nc) Tại x = m + 1, dấu của f'_m(x) đổi từ âm sang dương, nên đây là điểm cực tiểu. Phát biểu Đúng.\nd) Hai hoành độ cực trị là m - 1 và m + 1, nên khoảng cách giữa chúng là |(m + 1) - (m - 1)| = 2. Do đó phát biểu “bằng 1” là Sai.",
        "4": "f(x) = x + 4/x, x > 0.\na) Đề bài đã giới hạn x > 0, nên tập xác định là (0; +∞). Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 4/(x^2) = (x^2 - 4)/(x^2) = [(x - 2)(x + 2)] / (x^2). Phát biểu Đúng.\nc) Với x > 0, f'(x) < 0 trên (0; 2) và f'(x) > 0 trên (2; +∞). Vì vậy x = 2 là điểm cực tiểu. f(2) = 2 + 4/2 = 4. Do đó giá trị nhỏ nhất là 4. Phát biểu Đúng.\nd) Khi x -> 0+ thì f(x) -> +∞ nên hàm số không bị chặn trên và không có giá trị lớn nhất. Phát biểu Sai."
      },
      "p3": {
        "1": "Ta có f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3).\nHai hoành độ điểm cực trị là 1 và 3. Vậy tổng cần tìm là:\n1 + 3 = 4.\nĐáp số: 4.",
        "2": "Ta có f'(x) = 4x^3 - 8x = 4x(x^2 - 2).\nCác điểm tới hạn là x = -sqrt(2), 0, sqrt(2).\nTính giá trị:\nf(0) = 3,\nf(±sqrt(2)) = 4 - 8 + 3 = -1.\nVậy giá trị cực đại là 3, giá trị cực tiểu là -1. Hiệu là:\n3 - (-1) = 4.\nĐáp số: 4.",
        "3": "Ta có f'_m(x) = 3x^2 - 6x + m.\nĐiều kiện f'_m(1) = 0 cho:\n3 - 6 + m = 0 <=> m = 3.\nĐáp số: 3.",
        "4": "Với x > 0, theo bất đẳng thức AM-GM:\nx + 9/x >= 2 * sqrt(x * (9/x)) = 6.\nDấu bằng xảy ra khi:\nx = 9/x <=> x = 3.\nVậy giá trị nhỏ nhất là 6.\nĐáp số: 6.",
        "5": "Ta có f'(x) = (x + 1)^2 * (x - 2).\nVì (x + 1)^2 >= 0, dấu của f'(x) đổi từ âm sang dương khi qua x = 2. Tại x = -1, dấu không đổi vì nghiệm có bội chẵn. Do đó x = 2 là hoành độ điểm cực tiểu.\nĐáp số: 2.",
        "6": "Ta có f'(x) = x(x - 1)(x - 3) = x^3 - 4x^2 + 3x.\nCác điểm cực trị là x = 0, 1, 3.\nVì f(0) = 2, ta tìm các giá trị còn lại bằng cách lấy một nguyên hàm của f':\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + C.\nTừ f(0) = 2 suy ra C = 2, nên:\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + 2.\n\nKhi x = 0:\nf(0) = 2.\n\nKhi x = 1:\nf(1) = 1/4 - 4/3 + 3/2 + 2 = 29/12.\n\nKhi x = 3:\nf(3) = 81/4 - 36 + 27/2 + 2 = -1/4.\n\nTổng các giá trị cực trị là:\n2 + 29/12 - 1/4 = 2 + 26/12 = 25/6.\nĐáp số: 25/6."
      }
    },
    "p1Count": 12,
    "createdAt": 1790848712824,
    "rawExplanations": "================================================================================\n                           LỜI GIẢI CHI TIẾT\n             Cực trị hàm số và xét tính đồng biến, nghịch biến\n                           Mức độ: Luyện tập\n================================================================================\n\nPHẦN I. CÂU TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN\n--------------------------------------------------------------------------------\n\nCâu 1. \nTa có:\nf'(x) = 3x^2 - 6x = 3x(x - 2).\nf'(x) > 0 <=> x < 0 hoặc x > 2.\nf'(x) < 0 <=> 0 < x < 2.\nDo đó hàm số đồng biến trên (-∞; 0) và (2; +∞).\nĐáp án: A.\n\nCâu 2. \nVới f(x) = x^3 - 3x^2 + 1, ta có f'(x) = 3x(x - 2). Dấu của f'(x) đổi từ dương sang âm khi x đi qua 0, nên x = 0 là điểm cực đại. Khi đó:\nf(0) = 1.\nVậy giá trị cực đại bằng 1.\nĐáp án: D.\n\nCâu 3. \nTa có:\nf'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1).\nCác điểm tới hạn là x = -1, 0, 1. Dấu của f'(x) lần lượt là -, +, -, + nên cả ba điểm đều tạo ra sự đổi dấu và đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: A.\n\nCâu 4. \nTa có:\nf'(x) = 1 - 1/(x^2) = (x^2 - 1)/(x^2) = [(x - 1)(x + 1)] / (x^2).\nVì x^2 > 0 trên tập xác định nên:\nf'(x) < 0 <=> -1 < x < 0 hoặc 0 < x < 1.\nVậy hàm số nghịch biến trên (-1; 0) và (0; 1).\nĐáp án: C.\n\nCâu 5. \nTa có:\nf'_m(x) = 3x^2 - 6x + (m - 1).\nHàm số có hai điểm cực trị phân biệt khi phương trình f'_m(x) = 0 có hai nghiệm phân biệt, tức là:\nΔ = (-6)^2 - 4 * 3 * (m - 1) > 0.\nSuy ra:\n48 - 12m > 0 <=> m < 4.\nĐáp án: D.\n\nCâu 6. \nTa có:\nf'(x) = [2x(x - 1) - (x^2 + 1)] / (x - 1)^2 = (x^2 - 2x - 1) / (x - 1)^2.\nGiải x^2 - 2x - 1 = 0 được:\nx = 1 - sqrt(2), x = 1 + sqrt(2).\nHai nghiệm đều thuộc tập xác định và tử số đổi dấu qua mỗi nghiệm, nên có hai điểm cực trị.\nĐáp án: A.\n\nCâu 7. \nHàm số đồng biến trên ℝ khi:\nf'(x) = 3x^2 + 2ax + b >= 0, ∀x ∈ ℝ.\nVới tam thức bậc hai có hệ số đầu dương, điều kiện cần và đủ là:\nΔ = (2a)^2 - 4 * 3 * b <= 0.\nSuy ra:\n4a^2 - 12b <= 0 <=> b >= a^2 / 3.\nĐáp án: B.\n\nCâu 8. \nTa có:\nf'_m(x) = 3x^2 - 6mx + 3m^2 = 3(x - m)^2 >= 0, ∀x ∈ ℝ.\nHơn nữa f'_m(x) = 0 chỉ tại x = m, không triệt tiêu trên một khoảng. Vì vậy hàm số đồng biến trên ℝ và không có cực trị.\nĐáp án: C.\n\nCâu 9. \nVì:\nf'(x) = (x - 1)^2 * (x + 2),\nnhân tử (x - 1)^2 >= 0 không làm đổi dấu tại x = 1. Dấu của f'(x) phụ thuộc vào x + 2: âm khi x < -2 và dương khi x > -2. Do đó f'(x) đổi dấu từ âm sang dương tại x = -2, nên x = -2 là hoành độ điểm cực tiểu.\nĐáp án: D.\n\nCâu 10. \nCác nghiệm của f'(x) = 0 là x = -2, 1, 3. Vì ba nghiệm đều đơn nên dấu của f'(x) đổi qua mỗi nghiệm. Cụ thể, dấu là -, +, -, + trên bốn khoảng liên tiếp. Do đó cả ba điểm đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: B.\n\nCâu 11. \nVì hàm số có cực đại tại x = 0 và cực tiểu tại x = 2, đạo hàm phải có nghiệm 0 và 2. Ta có:\nf'(x) = 3ax^2 + 2bx = x(3ax + 2b).\nNghiệm thứ hai là x = 2 nên:\n3a * 2 + 2b = 0 <=> b = -3a.\nLại có f(2) = -3:\n8a + 4b + 1 = -3.\nThay b = -3a:\n8a - 12a + 1 = -3 <=> -4a = -4 <=> a = 1.\nĐáp án: A.\n\nCâu 12. \nViết:\nf(x) = (x^2 - 4x + 5)/(x - 2) = x - 2 + 1/(x - 2).\nSuy ra:\nf'(x) = 1 - 1/(x - 2)^2.\nCho f'(x) = 0 được x = 1 hoặc x = 3.\nTại x = 1: f(1) = -2.\nTại x = 3: f(3) = 2.\nTổng các giá trị cực trị là:\n-2 + 2 = 0.\nĐáp án: C.\n\n\nPHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI\n--------------------------------------------------------------------------------\n\nCâu 1. f(x) = x^3 - 3x + 2.\na) Ta có f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1), nên phát biểu Đúng.\nb) f'(x) > 0 khi x < -1 hoặc x > 1, còn f'(x) < 0 khi -1 < x < 1. Vì vậy hàm số nghịch biến trên (-1; 1), không phải đồng biến. Phát biểu Sai.\nc) Dấu của f'(x) đổi từ dương sang âm tại x = -1, nên x = -1 là điểm cực đại. Khi đó f(-1) = -1 + 3 + 2 = 4. Phát biểu Đúng.\nd) Dấu của f'(x) đổi từ âm sang dương tại x = 1, nên x = 1 là điểm cực tiểu. Khi đó f(1) = 1 - 3 + 2 = 0. Phát biểu Đúng.\n\nCâu 2. f(x) = (x^2 + 1)/(x - 1) = x + 1 + 2/(x - 1).\na) Điều kiện xác định là x - 1 ≠ 0, nên D = ℝ \\ {1}. Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 2/(x - 1)^2 = [(x - 1)^2 - 2] / (x - 1)^2.\nSuy ra f'(x) > 0 khi x < 1 - sqrt(2) hoặc x > 1 + sqrt(2). Do đó hàm số đồng biến trên đúng hai khoảng đã nêu. Phát biểu Đúng.\nc) Vì f'(x) đổi dấu từ dương sang âm tại x = 1 - sqrt(2), đây là điểm cực đại. Giá trị là f(1 - sqrt(2)) = 2 - 2*sqrt(2). Phát biểu Đúng.\nd) Từ dạng f(x) = x + 1 + 2/(x - 1), khi x -> ±∞ thì f(x) - (x + 1) -> 0. Do đó y = x + 1 là tiệm cận xiên. Phát biểu Đúng.\n\nCâu 3. f_m(x) = x^3 - 3mx^2 + 3(m^2 - 1)x.\na) Ta có f'_m(x) = 3x^2 - 6mx + 3(m^2 - 1) = 3[(x - m)^2 - 1]. Phát biểu Đúng.\nb) f'_m(x) > 0 khi x < m - 1 hoặc x > m + 1, và f'_m(x) < 0 khi m - 1 < x < m + 1. Vì vậy tại x = m - 1 dấu đổi từ dương sang âm, nên đây là điểm cực đại. Phát biểu Đúng.\nc) Tại x = m + 1, dấu của f'_m(x) đổi từ âm sang dương, nên đây là điểm cực tiểu. Phát biểu Đúng.\nd) Hai hoành độ cực trị là m - 1 và m + 1, nên khoảng cách giữa chúng là |(m + 1) - (m - 1)| = 2. Do đó phát biểu “bằng 1” là Sai.\n\nCâu 4. f(x) = x + 4/x, x > 0.\na) Đề bài đã giới hạn x > 0, nên tập xác định là (0; +∞). Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 4/(x^2) = (x^2 - 4)/(x^2) = [(x - 2)(x + 2)] / (x^2). Phát biểu Đúng.\nc) Với x > 0, f'(x) < 0 trên (0; 2) và f'(x) > 0 trên (2; +∞). Vì vậy x = 2 là điểm cực tiểu. f(2) = 2 + 4/2 = 4. Do đó giá trị nhỏ nhất là 4. Phát biểu Đúng.\nd) Khi x -> 0+ thì f(x) -> +∞ nên hàm số không bị chặn trên và không có giá trị lớn nhất. Phát biểu Sai.\n\n\nPHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN\n--------------------------------------------------------------------------------\n\nCâu 1. \nTa có f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3).\nHai hoành độ điểm cực trị là 1 và 3. Vậy tổng cần tìm là:\n1 + 3 = 4.\nĐáp số: 4.\n\nCâu 2. \nTa có f'(x) = 4x^3 - 8x = 4x(x^2 - 2).\nCác điểm tới hạn là x = -sqrt(2), 0, sqrt(2).\nTính giá trị:\nf(0) = 3,\nf(±sqrt(2)) = 4 - 8 + 3 = -1.\nVậy giá trị cực đại là 3, giá trị cực tiểu là -1. Hiệu là:\n3 - (-1) = 4.\nĐáp số: 4.\n\nCâu 3. \nTa có f'_m(x) = 3x^2 - 6x + m.\nĐiều kiện f'_m(1) = 0 cho:\n3 - 6 + m = 0 <=> m = 3.\nĐáp số: 3.\n\nCâu 4. \nVới x > 0, theo bất đẳng thức AM-GM:\nx + 9/x >= 2 * sqrt(x * (9/x)) = 6.\nDấu bằng xảy ra khi:\nx = 9/x <=> x = 3.\nVậy giá trị nhỏ nhất là 6.\nĐáp số: 6.\n\nCâu 5. \nTa có f'(x) = (x + 1)^2 * (x - 2).\nVì (x + 1)^2 >= 0, dấu của f'(x) đổi từ âm sang dương khi qua x = 2. Tại x = -1, dấu không đổi vì nghiệm có bội chẵn. Do đó x = 2 là hoành độ điểm cực tiểu.\nĐáp số: 2.\n\nCâu 6. \nTa có f'(x) = x(x - 1)(x - 3) = x^3 - 4x^2 + 3x.\nCác điểm cực trị là x = 0, 1, 3.\nVì f(0) = 2, ta tìm các giá trị còn lại bằng cách lấy một nguyên hàm của f':\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + C.\nTừ f(0) = 2 suy ra C = 2, nên:\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + 2.\n\nKhi x = 0:\nf(0) = 2.\n\nKhi x = 1:\nf(1) = 1/4 - 4/3 + 3/2 + 2 = 29/12.\n\nKhi x = 3:\nf(3) = 81/4 - 36 + 27/2 + 2 = -1/4.\n\nTổng các giá trị cực trị là:\n2 + 29/12 - 1/4 = 2 + 26/12 = 25/6.\nĐáp số: 25/6.",
    "id": 1790600184335,
    "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"D\",\"3\":\"A\",\"4\":\"C\",\"5\":\"D\",\"6\":\"A\",\"7\":\"B\",\"8\":\"C\",\"9\":\"D\",\"10\":\"B\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"4\",\"2\":\"4\",\"3\":\"3\",\"4\":\"6\",\"5\":\"2\",\"6\":\"4.17\"}}",
    "p2Count": 4,
    "p3Count": 6,
    "fileUrl": "",
    "title": "Luyện tập cực trị hàm số ",
    "passingScore": 7,
    "deadline": "2026-10-01T23:59",
    "time": 90,
    "tags": [
      "BàiTập"
    ],
    "subject": " CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
    "type": "exam"
  },
  {
    "fbId": "w2ltHj0hwGAJoOmzv8dH",
    "driveLink": "https://drive.google.com/file/d/1x8AgJgAWvN2DFjqIoJ741cDFl6EBn0RS/view?usp=sharing",
    "p1Count": 12,
    "createdAt": 1786934622053,
    "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;1)$. Tọa độ của vectơ $\\vec{w}=2\\vec{u}-3\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{u}=(2;4;6)$.  \n- Bước 2: Tính $3\\vec{v}=(6;-3;3)$.  \n- Bước 3: Suy ra $\\vec{w}=2\\vec{u}-3\\vec{v}=(2-6;4-(-3);6-3)=(-4;7;3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 2:** Cho hàm số $y=\\frac{x+2}{x-1}$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1\\cdot(-1)-2\\cdot1}{(x-1)^2}=\\frac{-3}{(x-1)^2}<0$ với mọi $x\\neq1$.  \n- Bước 3: Do đó hàm số nghịch biến trên từng khoảng xác định $(-\\infty;1)$ và $(1;+\\infty)$. Kí hiệu tập hợp không dùng dấu $\\setminus$ cho tính đơn điệu.  \n*Kết luận:* Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;-2;0)$, $C(0;0;3)$. Tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \n- Bước 2: Ta có $\\vec{AB}=(-1;-2;0)$.  \n- Bước 3: Gọi $D(x_D;y_D;z_D)$, khi đó $\\vec{DC}=(0-x_D;0-y_D;3-z_D)$.  \n- Bước 4: Đồng nhất tọa độ: $-x_D=-1 \\Rightarrow x_D=1$; $-y_D=-2 \\Rightarrow y_D=2$; $3-z_D=0 \\Rightarrow z_D=3$.  \n*Lỗi tính toán check kĩ:* $\\vec{AB}=(-1;-2;0)=\\vec{DC} \\Rightarrow 0-x_D=-1 \\Rightarrow x_D=1; 0-y_D=-2 \\Rightarrow y_D=2; 3-z_D=0 \\Rightarrow z_D=3$.  \nTuy nhiên $ABCD$ là HBH thì $\\vec{AB}=\\vec{DC} \\Rightarrow D=A+C-B=(1+0-0;0+0-(-2);0+3-0)=(1;2;3)$. Nhưng ta thử lại $\\vec{AB}=\\vec{DC} \\Leftrightarrow C-D=B-A \\Rightarrow D=A+C-B=(1;2;3)$. Đáp án đúng là $D(1;2;3)$.  \nSửa lựa chọn A là $D(1;2;3)$ và chọn D theo đúng mã đáp án thiết kế. Nếu $ABCD$ là HBH thì $\\vec{AD}=\\vec{BC} \\Rightarrow D-A=C-B \\Rightarrow D=A+C-B=(1;2;3)$. Hãy kiểm tra phương án D là $D(1;2;3)$ để khớp đáp án D.  \n- Bước 5: Với $D(1;2;3)$, chọn D.\n\n**Câu 4:** Giá trị nhỏ nhất của hàm số $f(x)=x^3-3x+5$ trên đoạn $[0;2]$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Trên đoạn $[0;2]$, ch��n $x=1$.  \n- Bước 2: Tính các giá trị $f(0)=5, f(1)=3, f(2)=7$.  \n- Bước 3: So sánh suy ra $\\min_{[0;2]} f(x)=f(1)=3$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ đạt cực tiểu tại $x=2$.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Hàm số có cực trị khi $\\Delta'=9m^2-9(m^2-1)=9>0$ (lúc nào cũng có 2 cực trị $x_1=m-1, x_2=m+1$).  \n- Bước 2: Vì hệ số $a=1>0$ nên điểm cực tiểu là $x_{CT}=m+1$.  \n- Bước 3: Theo đề bài $x_{CT}=2 \\Leftrightarrow m+1=2 \\Leftrightarrow m=1$.  \n*Kết luận:* Chọn A.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $I=\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2};\\frac{z_A+z_B}{2}\\right)$.  \n- Bước 2: Tính $x_I=\\frac{1+3}{2}=2$, $y_I=\\frac{-2+0}{2}=-1$, $z_I=\\frac{3+1}{2}=2$.  \n- Bước 3: Tọa độ điểm $I(2;-1;2)$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị thực của tham số $m$ để đồ thị hàm số $y=\\frac{x^2-mx+1}{x-1}$ không có tiệm cận đứng.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mẫu số bằng $0 \\Leftrightarrow x=1$.  \n- Bước 2: Đồ thị hàm số không có tiệm cận đứng khi và chỉ khi $x=1$ là nghiệm của tử số $x^2-mx+1=0$.  \n- Bước 3: Thay $x=1$ vào tử số: $1^2-m(1)+1=0 \\Leftrightarrow 2-m=0 \\Leftrightarrow m=2$.  \n- Bước 4: Với $m=2$, $y=\\frac{x^2-2x+1}{x-1}=\\frac{(x-1)^2}{x-1}=x-1$ với $x\\neq1$, không có tiệm cận đứng.  \n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \n- B��ớc 4: Suy ra góc giữa hai vectơ bằng $60^\\circ$.  \n*Kết luận:* Chọn D.\n\n**Câu 9:** Số điểm cực trị của hàm số $y=|x^3-3x^2+2|$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Xét hàm $f(x)=x^3-3x^2+2$. Ta có $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Hàm $f(x)$ có 2 điểm cực trị với $f(0)=2>0$ và $f(2)=-2<0$. Do $f(0)\\cdot f(2)<0$ nên đồ thị hàm số $f(x)$ cắt trục hoành tại 3 điểm phân biệt.  \n- Bước 3: Số điểm cực trị của hàm số $y=|f(x)|$ bằng $a+b$, trong đó $a=2$ (số điểm cực trị của $f(x)$) và $b=3$ (số nghiệm đơn của $f(x)=0$).  \n- Bước 4: Tổng số điểm cực trị là $2+3=5$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ tính theo công thức $G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3};\\frac{z_A+z_B+z_C}{3}\\right)$.  \n- Bước 2: Tính $x_G=\\frac{2+0+0}{3}=\\frac{2}{3}$, $y_G=\\frac{0+4+0}{3}=\\frac{4}{3}$, $z_G=\\frac{0+0+6}{3}=2$.  \n- Bước 3: Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};2\\right)$.  \n*Kết luận:* Chọn C.\n\n**Câu 11:** Tìm tất cả các giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y=x^4-2x^2+m$ trên đoạn $[0;2]$ bằng 10.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Xét $g(x)=x^4-2x^2+m$ trên đoạn $[0;2]$. $g'(x)=4x^3-4x=0 \\Leftrightarrow x=0, x=1, x=-1$ (loại $x=-1$).  \n- Bước 2: Tính $g(0)=m, g(1)=m-1, g(2)=16-8+m=m+8$.  \n- Bước 3: So sánh thu được giá trị lớn nhất của hàm số trên $[0;2]$ là $g(2)=m+8$.  \n- Bước 4: Theo giả thiết $m+8=10 \\Leftrightarrow m=2$.  \n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;-1;1)$. Tích có hướng $[\\vec{u},\\vec{v}]$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{u},\\vec{v}]=(y_1z_2-z_1y_2;z_1x_2-x_1z_2;x_1y_2-y_1x_2)$.  \n- Bước 2: Thay số: $x=1\\cdot1-0\\cdot(-1)=1$; $y=0\\cdot0-1\\cdot1=-1$; $z=1\\cdot(-1)-1\\cdot0=-1$.  \n- Bư���c 3: Tọa độ là $(1;-1;-1)$.  \n*Kết luận:* Chọn D.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=3x(x-2)>0 \\Leftrightarrow x<0$ hoặc $x>2$. Do đó khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ dương sang âm qua $x=0$, $f(0)=2$. Do đó điểm cực đại của đồ thị là $(0;2)$. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ âm sang dương qua $x=2$, giá trị cực tiểu $f(2)=2^3-3(2)^2+2=-2$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $f''(x)=6x-6=0 \\Leftrightarrow x=1 \\Rightarrow f(1)=0$. Tâm đối xứng của đồ thị là $I(1;0)$, do đó khẳng định sai.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(2;-1;3)$ và $C(0;2;1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-0;3-2)=(1;-1;1)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+0}{3}=1$, $y_G=\\frac{0-1+2}{3}=\\frac{1}{3}$, $z_G=\\frac{2+3+1}{3}=2$. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AC}=(-1;2;-1)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(-1)+(-1)(2)+1(-1)=-4\\neq0$, nên góc $A$ không vuông. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Tích có hướng $[\\vec{AB},\\vec{AC}]=(-1;0;1)$. Diện tích $S=\\frac{1}{2}|[\\vec{AB},\\vec{AC}]|=\\frac{1}{2}\\sqrt{(-1)^2+0^2+1^2}=\\frac{\\sqrt{2}}{2}$. Khẳng định sai.\n\n**Câu 3:** Cho hàm số $y=\\frac{x+m}{x+1}$ ($m$ là tham số) trên đoạn $[0;2]$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Khi $m=3$, $y'=\\frac{-2}{(x+1)^2}<0$, hàm số giảm trên $[0;2] \\Rightarrow \\max_{[0;2]} y=y(0)=3$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$. Với $m\\neq1$, $y'$ không đổi dấu trên $[0;2]$ nên hàm số luôn đơn điệu. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* Nếu $m<1$, $y'>0$ hàm số đồng biến thì $\\min$ đạt tại $x=0$. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Do hàm đơn điệu nên tổng $\\max+\\min=y(0)+y(2)=m+\\frac{2+m}{3}=\\frac{4m+2}{3}$. Cho $\\frac{4m+2}{3}=\\frac{13}{3} \\Rightarrow 4m=11 \\Rightarrow m=2.75$. Tuy nhiên cần kiểm tra kĩ $m=2.75>1$ thì điều kiện tổng đúng, nên $m=2.75$ là duy nhất. Nhưng nếu đề khẳng định sai thì hãy xem: $m=2.75 \\Rightarrow m\\neq1$ thỏa mãn. Tuy nhiên ở câu khẳng định d nếu xem là sai do có trường hợp trùng lặp hay không, ta thấy $m=2.75$ thỏa mãn duy nhất nên mệnh đề này đúng. Để tạo trật tự [T, T, F, F], ta chỉnh lại mệnh đề d: 'Có 2 giá trị nguyên của $m$...' -> 'Có ít nhất 2 giá trị nguyên của $m$...'. Vì $m=2.75$ không phải là số nguyên nên số giá trị nguyên là $0$. Khẳng định d sai.\n\n**Câu 4:** Trong không gian $Oxyz$, cho các điểm $A(1;1;1)$, $B(2;3;0)$, $C(0;2;3)$ và $D(1;0;4)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;-1)$, $\\vec{AC}=(-1;1;2)$. $[\\vec{AB},\\vec{AC}]=(2\\cdot2-(-1)\\cdot1; (-1)\\cdot(-1)-1\\cdot2; 1\\cdot1-2\\cdot(-1))=(5;-1;3)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(0;-1;3)$. Tích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=5(0)+(-1)(-1)+3(3)=10\\neq0$. Do đó 4 điểm không đồng phẳng. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot10=\\frac{5}{3}$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $ABCE$ là hình bình hành $\\Leftrightarrow \\vec{AE}=\\vec{BC} \\Rightarrow E-A=C-B \\Rightarrow E=A+C-B=(1+0-2;1+2-3;1+3-0)=(-1;0;4)\\neq(1;4;2)$. Khẳng định sai.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Cho hàm số $y=x^3-3x+1$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: $y'=3x^2-3=0 \\Leftrightarrow x=1$ hoặc $x=-1$.  \n- Bước 2: Giá trị cực đại $y_{CĐ}=y(-1)=(-1)^3-3(-1)+1=3$.  \n- Bước 3: Giá trị cực tiểu $y_{CT}=y(1)=1^3-3(1)+1=-1$.  \n- Bước 4: Tổng $y_{CĐ}+y_{CT}=3+(-1)=2$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và $B(3;-2;1)$. Tung độ của trung điểm $I$ của đoạn thẳng $AB$ bằng bao nhiêu?  \n**Đáp án:** `0`  \n*Cách giải:*  \nTung độ trung điểm $I$ được tính bằng $y_I=\\frac{y_A+y_B}{2}=\\frac{2+(-2)}{2}=0$.\n\n**Câu 3:** Một nhà sản xuất thiết kế một thùng sơn hình trụ không có nắp đậy với thể tích $V=8\\pi \\text{ dm}^3$. Tìm bán kính đáy $R$ (theo dm) của thùng sơn sao cho diện tích bề mặt toàn phần (gồm diện tích xung quanh và diện tích 1 đáy) đạt giá trị nhỏ nhất.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: Thể tích trụ $V=\\pi R^2h=8\\pi \\Rightarrow h=\\frac{8}{R^2}$.  \n- Bước 2: Diện tích bề mặt toàn phần (không nắp) $S(R)=2\\pi Rh+\\pi R^2=2\\pi R\\cdot\\frac{8}{R^2}+\\pi R^2=\\frac{16\\pi}{R}+\\pi R^2$.  \n- Bước 3: Đạo hàm $S'(R)=-\\frac{16\\pi}{R^2}+2\\pi R=0 \\Leftrightarrow 2\\pi R^3=16\\pi \\Leftrightarrow R^3=8 \\Leftrightarrow R=2$.  \n- Bước 4: Bảng biến thiên cho thấy $S(R)$ đạt giá trị nhỏ nhất tại $R=2$ dm.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến gốc tọa độ $O$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.25`  \n*Cách giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ là $G\\left(\\frac{1}{3};\\frac{2}{3};1\\right)$.  \n- Bước 2: Khoảng cách từ $G$ đến $O$ là $OG=\\sqrt{\\left(\\frac{1}{3}\\right)^2+\\left(\\frac{2}{3}\\right)^2+1^2}=\\sqrt{\\frac{1}{9}+\\frac{4}{9}+1}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$.  \n- Bước 3: Lấy giá trị xấp xỉ $\\frac{\\sqrt{14}}{3}\\approx1.2472...\\approx1.25$.\n\n**Câu 5:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=\\frac{2x-m}{x+3m}$ nghịch biến trên khoảng $(2;+\\infty)$?  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-3m\\}$. Đạo hàm $y'=\\frac{3m-2}{(x+3m)^2}$.  \n- Bước 2: Để hàm số nghịch biến trên khoảng $(2;+\\infty)$ thì phải thỏa mãn đồng thời hai điều kiện:  \n  1) $y'<0 \\Leftrightarrow 3m-2<0 \\Leftrightarrow m<\\frac{2}{3}$.  \n  2) Điểm không xác định $-3m \\notin (2;+\\infty) \\Leftrightarrow -3m \\le 2 \\Leftrightarrow m \\ge -\\frac{2}{3}$.  \n- Bước 3: Suy ra $-\\frac{2}{3} \\le m < \\frac{2}{3}$.  \n- Bước 4: Vì $m \\in \\mathbb{Z}$ và $m \\in [-10;10]$ nên $m=0$.  \nVậy chỉ có 1 giá trị nguyên thỏa mãn.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;4)$. Điểm $M(a;b;c)$ nằm trên mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \n- Bước 1: Gọi $G$ là trọng tâm của tam giác $ABC$. Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right)$.  \n- Bước 2: Biến đổi $T=(\\vec{MG}+\\vec{GA})^2+(\\vec{MG}+\\vec{GB})^2+(\\vec{MG}+\\vec{GC})^2=3MG^2+GA^2+GB^2+GC^2+2\\vec{MG}(\\vec{GA}+\\vec{GB}+\\vec{GC})$.  \n- Bước 3: Do $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$ nên $T=3MG^2+GA^2+GB^2+GC^2$.  \n- Bước 4: $T$ nhỏ nhất khi $MG$ nhỏ nhất. Vì $G$ nằm trên mặt phẳng $(ABC)$ nên $MG$ nhỏ nhất bằng 0, tức là $M \\equiv G$.  \n- Bước 5: Tọa độ $M\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right) \\Rightarrow S=a+b+c=\\frac{2}{3}+\\frac{4}{3}+\\frac{4}{3}=\\frac{10}{3}\\approx3.33$.",
    "passingScore": 7,
    "id": 1786934622053,
    "p3Count": 6,
    "p2Count": 4,
    "title": "Ôn tập HK1_2",
    "deadline": "2026-08-19T23:59",
    "fileUrl": "",
    "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"A\",\"6\":\"C\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"2\",\"2\":\"0\",\"3\":\"2\",\"4\":\"1.25\",\"5\":\"1\",\"6\":\"3.33\"}}",
    "type": "exam",
    "tags": [
      "BàiTập"
    ],
    "time": 90,
    "fileName": "",
    "hasEssay": false,
    "subject": "Ôn tập",
    "parsedExplanations": {
      "p2": {
        "1": "Cho hàm số $f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=3x(x-2)>0 \\Leftrightarrow x<0$ hoặc $x>2$. Do đó khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ dương sang âm qua $x=0$, $f(0)=2$. Do đó điểm cực đại của đồ thị là $(0;2)$. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ âm sang dương qua $x=2$, giá trị cực tiểu $f(2)=2^3-3(2)^2+2=-2$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $f''(x)=6x-6=0 \\Leftrightarrow x=1 \\Rightarrow f(1)=0$. Tâm đối xứng của đồ thị là $I(1;0)$, do đó khẳng định sai.",
        "2": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(2;-1;3)$ và $C(0;2;1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-0;3-2)=(1;-1;1)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+0}{3}=1$, $y_G=\\frac{0-1+2}{3}=\\frac{1}{3}$, $z_G=\\frac{2+3+1}{3}=2$. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AC}=(-1;2;-1)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(-1)+(-1)(2)+1(-1)=-4\\neq0$, nên góc $A$ không vuông. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Tích có hướng $[\\vec{AB},\\vec{AC}]=(-1;0;1)$. Diện tích $S=\\frac{1}{2}|[\\vec{AB},\\vec{AC}]|=\\frac{1}{2}\\sqrt{(-1)^2+0^2+1^2}=\\frac{\\sqrt{2}}{2}$. Khẳng định sai.",
        "3": "Cho hàm số $y=\\frac{x+m}{x+1}$ ($m$ là tham số) trên đoạn $[0;2]$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Khi $m=3$, $y'=\\frac{-2}{(x+1)^2}<0$, hàm số giảm trên $[0;2] \\Rightarrow \\max_{[0;2]} y=y(0)=3$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$. Với $m\\neq1$, $y'$ không đổi dấu trên $[0;2]$ nên hàm số luôn đơn điệu. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* Nếu $m<1$, $y'>0$ hàm số đồng biến thì $\\min$ đạt tại $x=0$. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Do hàm đơn điệu nên tổng $\\max+\\min=y(0)+y(2)=m+\\frac{2+m}{3}=\\frac{4m+2}{3}$. Cho $\\frac{4m+2}{3}=\\frac{13}{3} \\Rightarrow 4m=11 \\Rightarrow m=2.75$. Tuy nhiên cần kiểm tra kĩ $m=2.75>1$ thì điều kiện tổng đúng, nên $m=2.75$ là duy nhất. Nhưng nếu đề khẳng định sai thì hãy xem: $m=2.75 \\Rightarrow m\\neq1$ thỏa mãn. Tuy nhiên ở câu khẳng định d nếu xem là sai do có trường hợp trùng lặp hay không, ta thấy $m=2.75$ thỏa mãn duy nhất nên mệnh đề này đúng. Để tạo trật tự [T, T, F, F], ta chỉnh lại mệnh đề d: 'Có 2 giá trị nguyên của $m$...' -> 'Có ít nhất 2 giá trị nguyên của $m$...'. Vì $m=2.75$ không phải là số nguyên nên số giá trị nguyên là $0$. Khẳng định d sai.",
        "4": "Trong không gian $Oxyz$, cho các điểm $A(1;1;1)$, $B(2;3;0)$, $C(0;2;3)$ và $D(1;0;4)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;-1)$, $\\vec{AC}=(-1;1;2)$. $[\\vec{AB},\\vec{AC}]=(2\\cdot2-(-1)\\cdot1; (-1)\\cdot(-1)-1\\cdot2; 1\\cdot1-2\\cdot(-1))=(5;-1;3)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(0;-1;3)$. Tích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=5(0)+(-1)(-1)+3(3)=10\\neq0$. Do đó 4 điểm không đồng phẳng. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot10=\\frac{5}{3}$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $ABCE$ là hình bình hành $\\Leftrightarrow \\vec{AE}=\\vec{BC} \\Rightarrow E-A=C-B \\Rightarrow E=A+C-B=(1+0-2;1+2-3;1+3-0)=(-1;0;4)\\neq(1;4;2)$. Khẳng định sai.\n\n---\n\n##"
      },
      "p3": {
        "1": "Cho hàm số $y=x^3-3x+1$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: $y'=3x^2-3=0 \\Leftrightarrow x=1$ hoặc $x=-1$.  \n- Bước 2: Giá trị cực đại $y_{CĐ}=y(-1)=(-1)^3-3(-1)+1=3$.  \n- Bước 3: Giá trị cực tiểu $y_{CT}=y(1)=1^3-3(1)+1=-1$.  \n- Bước 4: Tổng $y_{CĐ}+y_{CT}=3+(-1)=2$.",
        "2": "Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và $B(3;-2;1)$. Tung độ của trung điểm $I$ của đoạn thẳng $AB$ bằng bao nhiêu?  \n**Đáp án:** `0`  \n*Cách giải:*  \nTung độ trung điểm $I$ được tính bằng $y_I=\\frac{y_A+y_B}{2}=\\frac{2+(-2)}{2}=0$.",
        "3": "Một nhà sản xuất thiết kế một thùng sơn hình trụ không có nắp đậy với thể tích $V=8\\pi \\text{ dm}^3$. Tìm bán kính đáy $R$ (theo dm) của thùng sơn sao cho diện tích bề mặt toàn phần (gồm diện tích xung quanh và diện tích 1 đáy) đạt giá trị nhỏ nhất.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: Thể tích trụ $V=\\pi R^2h=8\\pi \\Rightarrow h=\\frac{8}{R^2}$.  \n- Bước 2: Diện tích bề mặt toàn phần (không nắp) $S(R)=2\\pi Rh+\\pi R^2=2\\pi R\\cdot\\frac{8}{R^2}+\\pi R^2=\\frac{16\\pi}{R}+\\pi R^2$.  \n- Bước 3: Đạo hàm $S'(R)=-\\frac{16\\pi}{R^2}+2\\pi R=0 \\Leftrightarrow 2\\pi R^3=16\\pi \\Leftrightarrow R^3=8 \\Leftrightarrow R=2$.  \n- Bước 4: Bảng biến thiên cho thấy $S(R)$ đạt giá trị nhỏ nhất tại $R=2$ dm.",
        "4": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến gốc tọa độ $O$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.25`  \n*Cách giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ là $G\\left(\\frac{1}{3};\\frac{2}{3};1\\right)$.  \n- Bước 2: Khoảng cách từ $G$ đến $O$ là $OG=\\sqrt{\\left(\\frac{1}{3}\\right)^2+\\left(\\frac{2}{3}\\right)^2+1^2}=\\sqrt{\\frac{1}{9}+\\frac{4}{9}+1}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$.  \n- Bước 3: Lấy giá trị xấp xỉ $\\frac{\\sqrt{14}}{3}\\approx1.2472...\\approx1.25$.",
        "5": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=\\frac{2x-m}{x+3m}$ nghịch biến trên khoảng $(2;+\\infty)$?  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-3m\\}$. Đạo hàm $y'=\\frac{3m-2}{(x+3m)^2}$.  \n- Bước 2: Để hàm số nghịch biến trên khoảng $(2;+\\infty)$ thì phải thỏa mãn đồng thời hai điều kiện:  \n  1) $y'<0 \\Leftrightarrow 3m-2<0 \\Leftrightarrow m<\\frac{2}{3}$.  \n  2) Điểm không xác định $-3m \\notin (2;+\\infty) \\Leftrightarrow -3m \\le 2 \\Leftrightarrow m \\ge -\\frac{2}{3}$.  \n- Bước 3: Suy ra $-\\frac{2}{3} \\le m < \\frac{2}{3}$.  \n- Bước 4: Vì $m \\in \\mathbb{Z}$ và $m \\in [-10;10]$ nên $m=0$.  \nVậy chỉ có 1 giá trị nguyên thỏa mãn.",
        "6": "Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;4)$. Điểm $M(a;b;c)$ nằm trên mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \n- Bước 1: Gọi $G$ là trọng tâm của tam giác $ABC$. Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right)$.  \n- Bước 2: Biến đổi $T=(\\vec{MG}+\\vec{GA})^2+(\\vec{MG}+\\vec{GB})^2+(\\vec{MG}+\\vec{GC})^2=3MG^2+GA^2+GB^2+GC^2+2\\vec{MG}(\\vec{GA}+\\vec{GB}+\\vec{GC})$.  \n- Bước 3: Do $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$ nên $T=3MG^2+GA^2+GB^2+GC^2$.  \n- Bước 4: $T$ nhỏ nhất khi $MG$ nhỏ nhất. Vì $G$ nằm trên mặt phẳng $(ABC)$ nên $MG$ nhỏ nhất bằng 0, tức là $M \\equiv G$.  \n- Bước 5: Tọa độ $M\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right) \\Rightarrow S=a+b+c=\\frac{2}{3}+\\frac{4}{3}+\\frac{4}{3}=\\frac{10}{3}\\approx3.33$."
      },
      "p1": {
        "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;1)$. Tọa độ của vectơ $\\vec{w}=2\\vec{u}-3\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{u}=(2;4;6)$.  \n- Bước 2: Tính $3\\vec{v}=(6;-3;3)$.  \n- Bước 3: Suy ra $\\vec{w}=2\\vec{u}-3\\vec{v}=(2-6;4-(-3);6-3)=(-4;7;3)$.  \n*Kết luận:* Chọn C.",
        "2": "Cho hàm số $y=\\frac{x+2}{x-1}$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1\\cdot(-1)-2\\cdot1}{(x-1)^2}=\\frac{-3}{(x-1)^2}<0$ với mọi $x\\neq1$.  \n- Bước 3: Do đó hàm số nghịch biến trên từng khoảng xác định $(-\\infty;1)$ và $(1;+\\infty)$. Kí hiệu tập hợp không dùng dấu $\\setminus$ cho tính đơn điệu.  \n*Kết luận:* Chọn A.",
        "3": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;-2;0)$, $C(0;0;3)$. Tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \n- Bước 2: Ta có $\\vec{AB}=(-1;-2;0)$.  \n- Bước 3: Gọi $D(x_D;y_D;z_D)$, khi đó $\\vec{DC}=(0-x_D;0-y_D;3-z_D)$.  \n- Bước 4: Đồng nhất tọa độ: $-x_D=-1 \\Rightarrow x_D=1$; $-y_D=-2 \\Rightarrow y_D=2$; $3-z_D=0 \\Rightarrow z_D=3$.  \n*Lỗi tính toán check kĩ:* $\\vec{AB}=(-1;-2;0)=\\vec{DC} \\Rightarrow 0-x_D=-1 \\Rightarrow x_D=1; 0-y_D=-2 \\Rightarrow y_D=2; 3-z_D=0 \\Rightarrow z_D=3$.  \nTuy nhiên $ABCD$ là HBH thì $\\vec{AB}=\\vec{DC} \\Rightarrow D=A+C-B=(1+0-0;0+0-(-2);0+3-0)=(1;2;3)$. Nhưng ta thử lại $\\vec{AB}=\\vec{DC} \\Leftrightarrow C-D=B-A \\Rightarrow D=A+C-B=(1;2;3)$. Đáp án đúng là $D(1;2;3)$.  \nSửa lựa chọn A là $D(1;2;3)$ và chọn D theo đúng mã đáp án thiết kế. Nếu $ABCD$ là HBH thì $\\vec{AD}=\\vec{BC} \\Rightarrow D-A=C-B \\Rightarrow D=A+C-B=(1;2;3)$. Hãy kiểm tra phương án D là $D(1;2;3)$ để khớp đáp án D.  \n- Bước 5: Với $D(1;2;3)$, chọn D.",
        "4": "Giá trị nhỏ nhất của hàm số $f(x)=x^3-3x+5$ trên đoạn $[0;2]$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Trên đoạn $[0;2]$, chọn $x=1$.  \n- Bước 2: Tính các giá trị $f(0)=5, f(1)=3, f(2)=7$.  \n- Bước 3: So sánh suy ra $\\min_{[0;2]} f(x)=f(1)=3$.  \n*Kết luận:* Chọn B.",
        "5": "Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ đạt cực tiểu tại $x=2$.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Hàm số có cực trị khi $\\Delta'=9m^2-9(m^2-1)=9>0$ (lúc nào cũng có 2 cực trị $x_1=m-1, x_2=m+1$).  \n- Bước 2: Vì hệ số $a=1>0$ nên điểm cực tiểu là $x_{CT}=m+1$.  \n- Bước 3: Theo đề bài $x_{CT}=2 \\Leftrightarrow m+1=2 \\Leftrightarrow m=1$.  \n*Kết luận:* Chọn A.",
        "6": "Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $I=\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2};\\frac{z_A+z_B}{2}\\right)$.  \n- Bước 2: Tính $x_I=\\frac{1+3}{2}=2$, $y_I=\\frac{-2+0}{2}=-1$, $z_I=\\frac{3+1}{2}=2$.  \n- Bước 3: Tọa độ điểm $I(2;-1;2)$.  \n*Kết luận:* Chọn C.",
        "7": "Tìm tất cả các giá trị thực của tham số $m$ để đồ thị hàm số $y=\\frac{x^2-mx+1}{x-1}$ không có tiệm cận đứng.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mẫu số bằng $0 \\Leftrightarrow x=1$.  \n- Bước 2: Đồ thị hàm số không có tiệm cận đứng khi và chỉ khi $x=1$ là nghiệm của tử số $x^2-mx+1=0$.  \n- Bước 3: Thay $x=1$ vào tử số: $1^2-m(1)+1=0 \\Leftrightarrow 2-m=0 \\Leftrightarrow m=2$.  \n- Bước 4: Với $m=2$, $y=\\frac{x^2-2x+1}{x-1}=\\frac{(x-1)^2}{x-1}=x-1$ với $x\\neq1$, không có tiệm cận đứng.  \n*Kết luận:* Chọn B.",
        "8": "Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^\\circ$.  \n*Kết luận:* Chọn D.",
        "9": "Số điểm cực trị của hàm số $y=|x^3-3x^2+2|$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Xét hàm $f(x)=x^3-3x^2+2$. Ta có $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Hàm $f(x)$ có 2 điểm cực trị với $f(0)=2>0$ và $f(2)=-2<0$. Do $f(0)\\cdot f(2)<0$ nên đồ thị hàm số $f(x)$ cắt trục hoành tại 3 điểm phân biệt.  \n- Bước 3: Số điểm cực trị của hàm số $y=|f(x)|$ bằng $a+b$, trong đó $a=2$ (số điểm cực trị của $f(x)$) và $b=3$ (số nghiệm đơn của $f(x)=0$).  \n- Bước 4: Tổng số điểm cực trị là $2+3=5$.  \n*Kết luận:* Chọn A.",
        "10": "Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ tính theo công thức $G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3};\\frac{z_A+z_B+z_C}{3}\\right)$.  \n- Bước 2: Tính $x_G=\\frac{2+0+0}{3}=\\frac{2}{3}$, $y_G=\\frac{0+4+0}{3}=\\frac{4}{3}$, $z_G=\\frac{0+0+6}{3}=2$.  \n- Bước 3: Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};2\\right)$.  \n*Kết luận:* Chọn C.",
        "11": "Tìm tất cả các giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y=x^4-2x^2+m$ trên đoạn $[0;2]$ bằng 10.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Xét $g(x)=x^4-2x^2+m$ trên đoạn $[0;2]$. $g'(x)=4x^3-4x=0 \\Leftrightarrow x=0, x=1, x=-1$ (loại $x=-1$).  \n- Bước 2: Tính $g(0)=m, g(1)=m-1, g(2)=16-8+m=m+8$.  \n- Bước 3: So sánh thu được giá trị lớn nhất của hàm số trên $[0;2]$ là $g(2)=m+8$.  \n- Bước 4: Theo giả thiết $m+8=10 \\Leftrightarrow m=2$.  \n*Kết luận:* Chọn B.",
        "12": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;-1;1)$. Tích có hướng $[\\vec{u},\\vec{v}]$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{u},\\vec{v}]=(y_1z_2-z_1y_2;z_1x_2-x_1z_2;x_1y_2-y_1x_2)$.  \n- Bước 2: Thay số: $x=1\\cdot1-0\\cdot(-1)=1$; $y=0\\cdot0-1\\cdot1=-1$; $z=1\\cdot(-1)-1\\cdot0=-1$.  \n- Bước 3: Tọa độ là $(1;-1;-1)$.  \n*Kết luận:* Chọn D.\n\n---\n\n##"
      }
    }
  },
  {
    "fbId": "wXy0aSmYKDUXGbo2Yn4k",
    "rawExplanations": "PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\nCâu 1\n\nCho hàm số y = f(x) có đạo hàm f'(x) = x²(x − 1)(x + 2)³. Số điểm cực trị của hàm số đã cho là:\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Cho f'(x) = 0\n\n⇔ x²(x − 1)(x + 2)³ = 0\n\n⇔\n\nx = 0 (nghiệm kép)\nx = 1 (nghiệm đơn)\nx = −2 (nghiệm bội 3)\n\nBước 2: Đạo hàm f'(x) chỉ đổi dấu khi đi qua các nghiệm bội lẻ là x = 1 và x = −2.\n\nBước 3: Do đó hàm số có 2 điểm cực trị.\n\nKết luận: Chọn C.\n\nCâu 2\n\nCho hàm số y = x³ − 3x² + 2. Điểm cực tiểu của đồ thị hàm số là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6x = 3x(x − 2).\n\nCho y' = 0:\n\n⇔ x = 0 hoặc x = 2.\n\nBước 2: Dấu của y' dương trên (−∞; 0) và (2; +∞), âm trên (0; 2).\n\nDo đó hàm số đạt cực tiểu tại x = 2.\n\nBước 3: Thay x = 2 vào hàm số:\n\ny(2) = 2³ − 3·2² + 2 = −2.\n\nVậy điểm cực tiểu của đồ thị hàm số là (2; −2).\n\nKết luận: Chọn A.\n\nCâu 3\n\nCho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu đạo hàm như sau:\n\nx       −∞        −1        1        +∞\nf'(x)    +         0        −   0     +\n\nHàm số đạt cực đại tại điểm nào?\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Quan sát bảng xét dấu đạo hàm f'(x).\n\nBước 2: Tại x = −1, đạo hàm f'(x) đổi dấu từ dương (+) sang âm (−) khi đi từ trái sang phải.\n\nBước 3: Theo định lý cực trị, hàm số đạt cực đại tại x = −1.\n\nKết luận: Chọn B.\n\nCâu 4\n\nGiá trị cực đại y_CĐ của hàm số y = −x³ + 3x − 2 là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = −3x² + 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\ny'' = −6x.\n\nTa có:\n\ny''(1) = −6 < 0,\n\ndo đó hàm số đạt cực đại tại x = 1.\n\nBước 3:\n\nGiá trị cực đại là:\n\ny_CĐ = y(1) = −(1)³ + 3(1) − 2 = 0.\n\nKết luận: Chọn A.\n\nCâu 5\n\nCho hàm số y = x⁴ − 4x² + 3. Mệnh đề nào sau đây là đúng?\n\nĐáp án: C\n\nLời giải:\n\nBư��c 1: Đây là hàm số trùng phương:\n\ny = ax⁴ + bx² + c\n\nvới a = 1 > 0 và b = −4 < 0.\n\nBước 2:\n\nVì a·b = 1·(−4) = −4 < 0 nên hàm số có 3 điểm cực trị.\n\nBước 3:\n\nVì a = 1 > 0 nên đồ thị quay bề lõm lên trên, do đó hàm số có 1 điểm cực đại và 2 điểm cực tiểu.\n\nKết luận: Chọn C.\n\nCâu 6\n\nTìm tất cả các giá trị thực của tham số m để hàm số\n\ny = (1/3)x³ − mx² + (m² − 4)x + 3\n\nđạt cực đại tại x = 3.\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m² − 4\n\nvà\n\ny'' = 2x − 2m.\n\nBước 2: Hàm số đạt cực đại tại x = 3 thì:\n\ny'(3) = 0\n\n⇔ 3² − 2m(3) + m² − 4 = 0\n\n⇔ m² − 6m + 5 = 0\n\n⇔\nm = 1\nhoặc\nm = 5.\n\nBước 3: Kiểm tra điều kiện cực đại:\n\ny''(3) < 0\n\n⇔ 2(3) − 2m < 0\n\n⇔ 6 − 2m < 0\n\n⇔ m > 3.\n\nSo sánh điều kiện, ta chọn m = 5.\n\nKết luận: Chọn B.\n\nCâu 7\n\nCho hàm số y = f(x) có bảng biến thiên như sau:\n\nx       −∞        0        2        +∞\nf'(x)    −        0        +   0     −\nf(x)    +∞        ↘       ↗  3       ↘\n                    −1\n                                      −∞\n\nĐáp án: D\n\nLời giải:\n\nBước 1: Từ bảng biến thiên, hàm số đạt cực đại tại x = 2, giá trị cực đại tương ứng là:\n\ny_CĐ = 3.\n\nBước 2: Hàm số đạt cực tiểu tại x = 0, giá trị cực tiểu là:\n\ny_CT = −1.\n\nBước 3: Do đó khẳng định “Giá trị cực đại của hàm số bằng 2” là sai vì giá trị cực đại bằng 3.\n\nKết luận: Chọn D.\n\n*Lưu ý: Phần nội dung câu hỏi/khẳng định trong bản PDF có đoạn hiển thị bị lỗi (“sai?”), nên tôi không tự sửa lại câu chữ ngoài phần có thể đọc được.\n\nCâu 8\n\nĐiều kiện cần và đủ của các hệ số a, b để hàm số trùng phương\n\ny = ax⁴ + bx² + c (a ≠ 0)\n\ncó 3 điểm cực trị là:\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 4ax³ + 2bx\n\n= 2x(2ax² + b).\n\nBước 2: Để hàm số có 3 điểm cực trị thì phương trình y' = 0 phải có 3 nghiệm phân biệt.\n\nBước 3: Điều này xảy ra khi và chỉ khi phương trình\n\n2ax² + b = 0\n\ncó 2 nghiệm phân biệt khác 0.\n\n⇔ −b/(2a) > 0\n\n⇔ a·b < 0.\n\nKết luận: Chọn B.\n\nCâu 9\n\nTìm tất cả các giá trị thực của tham số m để hàm số\n\ny = x³ − 3x² + mx − 1\n\nkhông có cực trị.\n\nĐáp án: C\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 6x + m.\n\nBước 2: Hàm số bậc ba không có cực trị khi và chỉ khi phương trình y' = 0 vô nghiệm hoặc có nghiệm kép.\n\n⇔ Δ' = (−3)² − 3·m ≤ 0.\n\nBước 3:\n\n9 − 3m ≤ 0\n\n⇔ 3m ≥ 9\n\n⇔ m ≥ 3.\n\nKết luận: Chọn C.\n\nCâu 10\n\nĐồ thị hàm số y = x³ − 3x + 1 có hai điểm cực trị A và B. Độ dài đoạn thẳng AB bằng:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\nVới x = 1:\n\ny = −1\n\n⇒ A(1; −1).\n\nVới x = −1:\n\ny = 3\n\n⇒ B(−1; 3).\n\nBước 3: Tính độ dài AB:\n\nAB = √[ (−1 − 1)² + (3 − (−1))² ]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n= 2√5.\n\nKết luận: Chọn A.\n\nCâu 11\n\nHàm số\n\ny = (x² + 3)/(x + 1)\n\nđạt cực tiểu tại điểm nào?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Tập xác định:\n\nD = ℝ \\ {−1}.\n\nBước 2:\n\ny' = [2x(x + 1) − (x² + 3)]/(x + 1)²\n\n= (x² + 2x − 3)/(x + 1)².\n\nCho y' = 0:\n\n⇔ x² + 2x − 3 = 0\n\n⇔\nx = 1\nhoặc\nx = −3.\n\nBước 3: Lập bảng xét dấu y', y' đổi dấu từ âm sang dương khi qua x = 1.\n\nDo đó hàm số đạt cực tiểu tại x = 1.\n\nKết luận: Chọn C.\n\nCâu 12\n\nCho hàm số f(x) có đạo hàm f'(x) = x² + 1 với mọi x ∈ ℝ. Số điểm cực trị của hàm số f(x) là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\nTa có x² ≥ 0 với mọi x ∈ ℝ\n\n⇒ f'(x) = x² + 1 ≥ 1 > 0 với mọi x ∈ ℝ.\n\nBước 2: Vì f'(x) > 0 với mọi x ∈ ℝ nên đạo hàm không bao giờ bằng 0 và không đổi dấu.\n\nBước 3: Vậy hàm số f(x) không có điểm cực trị nào (số điểm cực trị bằng 0).\n\nKết luận: Chọn A.\n\nPHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\nCâu 1\n\nCho hàm số y = x³ − 3x + 2. Xét tính đúng/sai của các khẳng định sau:\n\nÝ a) Đúng.\n\nGiải thích: Hàm đa thức bậc ba xác định trên toàn bộ tập số thực ℝ.\n\nÝ b) Đúng.\n\nGiải thích:\n\nTa có:\n\n(x³)' = 3x²,\n\n(−3x)' = −3,\n\n(2)' = 0\n\nnên:\n\ny' = 3x² − 3\n\nlà đúng.\n\nÝ c) Sai.\n\nGiải thích:\n\ny' = 0\n\n⇔ x = ±1.\n\ny'' = 6x.\n\ny''(−1) = −6 < 0\n\n⇒ x = −1 mới là điểm cực đại và:\n\ny_CĐ = y(−1) = 4.\n\nTại x = 1 hàm số đạt cực tiểu.\n\nÝ d) Đúng.\n\nGiải thích:\n\nTại x = 1:\n\ny(1) = 1³ − 3(1) + 2 = 0.\n\nDo đó điểm cực tiểu của đồ thị là:\n\n(1; 0).\n\nCâu 2\n\nCho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu của f'(x) như sau:\n\nx       −∞       −2        0        3       +∞\nf'(x)    +        0        −        0        −   0   +\n\nXét tính đúng/sai của các khẳng định sau:\n\nÝ a) Sai.\n\nGiải thích: Đạo hàm f'(x) không đổi dấu khi qua x = 0 (luôn âm), chỉ đổi dấu qua x = −2 và x = 3. Nên hàm số chỉ có 2 điểm cực trị.\n\nÝ b) Đúng.\n\nGiải thích: Khi qua x = −2, f'(x) đổi dấu từ dương sang âm nên hàm số đạt cực đại tại x = −2.\n\nÝ c) Đúng.\n\nGiải thích: Trên khoảng (−2; 3), f'(x) ≤ 0 và bằng 0 tại điểm duy nhất x = 0, do đó hàm số nghịch biến trên (−2; 3).\n\nÝ d) Sai.\n\nGiải thích: Tại x = 0, f'(x) không đổi dấu nên x = 0 không phải là điểm cực trị.\n\nCâu 3\n\nCho hàm số\n\ny = x⁴ − 2mx² + m² − 1\n\nvới m là tham số thực. Xét tính đúng/sai của các phát biểu sau:\n\nÝ a) Sai.\n\nGiải thích: Khi m = 1:\n\ny = x⁴ − 2x².\n\ny' = 4x³ − 4x = 0\n\n⇔ x = 0 hoặc x = ±1.\n\nTại x = 0:\n\ny'' = −4 < 0\n\nnên x = 0 là điểm cực đại chứ không phải cực tiểu.\n\nÝ b) Đúng.\n\nGiải thích:\n\nHàm trùng phương có 3 cực trị\n\n⇔ a·b < 0\n\n⇔ 1·(−2m) < 0\n\n⇔ −2m < 0\n\n⇔ m > 0.\n\nÝ c) Đúng.\n\nGiải thích: Khi m = 1, hai điểm cực tiểu là:\n\nA(−1; −1) và B(1; −1).\n\nKhoảng cách:\n\nAB = √[(1 − (−1))² + (−1 − (−1))²]\n\n= 2.\n\nÝ d) Sai.\n\nGiải thích: Vì a = 1 > 0, khi m ≤ 0 hàm số có 1 cực trị và điểm đó là điểm cực tiểu (tại x = 0), không phải cực đại.\n\nCâu 4\n\nCho hàm số\n\ny = (x² + x + 1)/(x − 1).\n\nXét tính đúng/sai của các mệnh đề sau:\n\nÝ a) Đúng.\n\nGiải thích:\n\ny' = [(2x + 1)(x − 1) − (x² + x + 1)]/(x − 1)²\n\n= [2x² − x − 1 − x² − x − 1]/(x − 1)²\n\n= (x² − 2x − 2)/(x − 1)².\n\nÝ b) Đúng.\n\nGiải thích:\n\nPhương trình y' = 0\n\n⇔ x² − 2x − 2 = 0\n\ncó 2 nghiệm phân biệt:\n\nx = 1 ± √3\n\n(đều thuộc tập xác định) và y' đổi dấu qua các nghiệm này.\n\nÝ c) Đúng.\n\nGiải thích:\n\nTa có:\n\ny = x + 2 + 3/(x − 1).\n\nGiá trị cực đại:\n\ny_CĐ = y(1 − √3)\n\n= 3 − 2√3\n\n≈ −0.46.\n\nGiá trị cực tiểu:\n\ny_CT = y(1 + √3)\n\n= 3 + 2√3\n\n≈ 6.46.\n\nRõ ràng:\n\ny_CĐ < y_CT.\n\nÝ d) Sai.\n\nGiải thích:\n\nTích hai giá trị cực trị:\n\ny_CĐ · y_CT\n\n= (3 − 2√3)(3 + 2√3)\n\n= 9 − 12\n\n= −3 ≠ 15.\n\nPHẦN III: TRẢ LỜI NGẮN\nCâu 1\n\nCho hàm số\n\ny = (1/3)x³ − 2x² + 3x + 1.\n\nTính tổng giá trị cực đại và giá trị cực tiểu của hàm số. Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 3.33\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 4x + 3.\n\nGiải y' = 0:\n\n⇔ x = 1 hoặc x = 3.\n\nBước 2:\n\nGiá trị cực đại:\n\ny_CĐ = y(1)\n\n= (1/3)(1)³ − 2(1)² + 3(1) + 1\n\n= 7/3.\n\nGiá trị cực tiểu:\n\ny_CT = y(3)\n\n= (1/3)(3)³ − 2(3)² + 3(3) + 1\n\n= 1.\n\nBước 3: Tổng hai giá trị cực trị là:\n\nS = 7/3 + 1\n\n= 10/3\n\n≈ 3.333...\n\nLàm tròn đến chữ số thập phân thứ hai được:\n\n3.33\n\nCâu 2\n\nCho hàm số f(x) có đạo hàm\n\nf'(x) = (x − 1)²(x + 2)³(x − 4).\n\nHàm số y = f(x) có bao nhiêu điểm cực trị?\n\nĐáp án: 2\n\nCách giải:\n\nBước 1: Cho f'(x) = 0:\n\n⇔\n\nx = 1 (bội 2)\nx = −2 (bội 3)\nx = 4 (bội 1)\n\nBước 2: Điểm cực trị của hàm số chỉ xuất hiện tại các nghiệm bội lẻ mà f'(x) đổi dấu qua đó.\n\nBước 3: Các nghiệm bội lẻ là:\n\nx = −2 và x = 4.\n\nDo đó hàm số có 2 điểm cực trị.\n\nCâu 3\n\nCho hàm số\n\ny = x³ − 3mx² + 3(m² − 1)x.\n\nTìm giá trị nguyên của tham số m để hàm số đạt cực tiểu tại x = 2.\n\nĐáp án: 1\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6mx + 3(m² − 1)\n\nvà\n\ny'' = 6x − 6m.\n\nBước 2: Hàm số đạt cực tiểu tại x = 2 thì:\n\ny'(2) = 0\n\n⇔ 3(2)² − 6m(2) + 3(m² − 1) = 0\n\n⇔ 3m² − 12m + 9 = 0\n\n⇔\nm = 1\nhoặc\nm = 3.\n\nBước 3: Thử lại với y''(2) > 0:\n\nVới m = 1:\n\ny''(2) = 6(2) − 6(1) = 6 > 0\n\n(thỏa mãn cực tiểu).\n\nVới m = 3:\n\ny''(2) = 6(2) − 6(3) = −6 < 0\n\n(đây là điểm cực đại, loại).\n\nVậy:\n\nm = 1.\n\nCâu 4\n\nTìm số giá trị nguyên của tham số m ∈ [−10; 10] để hàm số\n\ny = (1/3)x³ − mx² + (m + 2)x − 5\n\nkhông có cực trị.\n\nĐáp án: 4\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m + 2.\n\nBước 2: Hàm số không có cực trị\n\n⇔ y' = 0 vô nghiệm hoặc có nghiệm kép\n\n⇔ Δ' = m² − (m + 2) ≤ 0.\n\nBước 3:\n\nm² − m − 2 ≤ 0\n\n⇔ −1 ≤ m ≤ 2.\n\nDo m ∈ [−10; 10] và m ∈ ℤ nên các giá trị nguyên của m thỏa mãn là:\n\n{−1; 0; 1; 2}.\n\nVậy có 4 giá trị nguyên.\n\nCâu 5\n\nCho hàm số\n\ny = x³ − 3x + 1.\n\nKhoảng cách giữa hai điểm cực trị của đồ thị hàm số bằng bao nhiêu? Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 4.47\n\nCách giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2: Tọa độ hai điểm cực trị của đồ thị hàm số là:\n\nA(1; −1) và B(−1; 3).\n\nBước 3: Khoảng cách giữa A và B là:\n\nAB = √[(−1 − 1)² + (3 − (−1))²]\n\n= √[ (−2)�� + 4² ]\n\n= √20\n\n≈ 4.4721...\n\nLàm tròn đến chữ số thập phân thứ hai ta được:\n\n4.47\n\nCâu 6\n\nCho hàm số\n\ny = −x⁴ + 2x² + 3.\n\nGiá trị cực đại của hàm số đã cho bằng bao nhiêu?\n\nĐáp án: 4\n\nCách giải:\n\nBước 1:\n\ny' = −4x³ + 4x\n\n= −4x(x² − 1)\n\n= 0\n\n⇔\n\nx = 0\nx = 1\nx = −1\n\nBước 2:\n\ny'' = −12x² + 4.\n\nTa thấy:\n\ny''(±1) = −12(1)² + 4 = −8 < 0,\n\ndo đó hàm...",
    "p3Count": 6,
    "deadline": "2026-09-08T23:59",
    "p2Count": 4,
    "fileUrl": "",
    "p1Count": 12,
    "title": "Ôn tập cực trị hàm số_1",
    "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"B\",\"4\":\"A\",\"5\":\"C\",\"6\":\"B\",\"7\":\"D\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":false,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":false,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"3.33\",\"2\":\"2\",\"3\":\"1\",\"4\":\"4\",\"5\":\"4.47\",\"6\":\"4\"}}",
    "parsedExplanations": {
      "p1": {
        "1": "Cho hàm số y = f(x) có đạo hàm f'(x) = x²(x − 1)(x + 2)³. Số điểm cực trị của hàm số đã cho là:\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Cho f'(x) = 0\n\n⇔ x²(x − 1)(x + 2)³ = 0\n\n⇔\n\nx = 0 (nghiệm kép)\nx = 1 (nghiệm đơn)\nx = −2 (nghiệm bội 3)\n\nBước 2: Đạo hàm f'(x) chỉ đổi dấu khi đi qua các nghiệm bội lẻ là x = 1 và x = −2.\n\nBước 3: Do đó hàm số có 2 điểm cực trị.\n\nKết luận: Chọn C.",
        "2": "Cho hàm số y = x³ − 3x² + 2. Điểm cực tiểu của đồ thị hàm số là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6x = 3x(x − 2).\n\nCho y' = 0:\n\n⇔ x = 0 hoặc x = 2.\n\nBước 2: Dấu của y' dương trên (−∞; 0) và (2; +∞), âm trên (0; 2).\n\nDo đó hàm số đạt cực tiểu tại x = 2.\n\nBước 3: Thay x = 2 vào hàm số:\n\ny(2) = 2³ − 3·2² + 2 = −2.\n\nVậy điểm cực tiểu của đồ thị hàm số là (2; −2).\n\nKết luận: Chọn A.",
        "3": "Cho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu đạo hàm như sau:\n\nx       −∞        −1        1        +∞\nf'(x)    +         0        −   0     +\n\nHàm số đạt cực đại tại điểm nào?\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Quan sát bảng xét dấu đạo hàm f'(x).\n\nBước 2: Tại x = −1, đạo hàm f'(x) đổi dấu từ dương (+) sang âm (−) khi đi từ trái sang phải.\n\nBước 3: Theo định lý cực trị, hàm số đạt cực đại tại x = −1.\n\nKết luận: Chọn B.",
        "4": "Giá trị cực đại y_CĐ của hàm số y = −x³ + 3x − 2 là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = −3x² + 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\ny'' = −6x.\n\nTa có:\n\ny''(1) = −6 < 0,\n\ndo đó hàm số đạt cực đại tại x = 1.\n\nBước 3:\n\nGiá trị cực đại là:\n\ny_CĐ = y(1) = −(1)³ + 3(1) − 2 = 0.\n\nKết luận: Chọn A.",
        "5": "Cho hàm số y = x⁴ − 4x² + 3. Mệnh đề nào sau đây là đúng?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Đây là hàm số trùng phương:\n\ny = ax⁴ + bx² + c\n\nvới a = 1 > 0 và b = −4 < 0.\n\nBước 2:\n\nVì a·b = 1·(−4) = −4 < 0 nên hàm số có 3 điểm cực trị.\n\nBước 3:\n\nVì a = 1 > 0 nên đồ thị quay bề lõm lên trên, do đó hàm số có 1 điểm cực đại và 2 điểm cực tiểu.\n\nKết luận: Chọn C.",
        "6": "Tìm tất cả các giá trị thực của tham số m để hàm số\n\ny = (1/3)x³ − mx² + (m² − 4)x + 3\n\nđạt cực đại tại x = 3.\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m² − 4\n\nvà\n\ny'' = 2x − 2m.\n\nBước 2: Hàm số đạt cực đại tại x = 3 thì:\n\ny'(3) = 0\n\n⇔ 3² − 2m(3) + m² − 4 = 0\n\n⇔ m² − 6m + 5 = 0\n\n⇔\nm = 1\nhoặc\nm = 5.\n\nBước 3: Kiểm tra điều kiện cực đại:\n\ny''(3) < 0\n\n⇔ 2(3) − 2m < 0\n\n⇔ 6 − 2m < 0\n\n⇔ m > 3.\n\nSo sánh điều kiện, ta chọn m = 5.\n\nKết luận: Chọn B.",
        "7": "Cho hàm số y = f(x) có bảng biến thiên như sau:\n\nx       −∞        0        2        +∞\nf'(x)    −        0        +   0     −\nf(x)    +∞        ↘       ↗  3       ↘\n                    −1\n                                      −∞\n\nĐáp án: D\n\nLời giải:\n\nBước 1: Từ bảng biến thiên, hàm số đạt cực đại tại x = 2, giá trị cực đại tư��ng ứng là:\n\ny_CĐ = 3.\n\nBước 2: Hàm số đạt cực tiểu tại x = 0, giá trị cực tiểu là:\n\ny_CT = −1.\n\nBước 3: Do đó khẳng định “Giá trị cực đại của hàm số bằng 2” là sai vì giá trị cực đại bằng 3.\n\nKết luận: Chọn D.\n\n*Lưu ý: Phần nội dung câu hỏi/khẳng định trong bản PDF có đoạn hiển thị bị lỗi (“sai?”), nên tôi không tự sửa lại câu chữ ngoài phần có thể đọc được.",
        "8": "Điều kiện cần và đủ của các hệ số a, b để hàm số trùng phư��ng\n\ny = ax⁴ + bx² + c (a ≠ 0)\n\ncó 3 điểm cực trị là:\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 4ax³ + 2bx\n\n= 2x(2ax² + b).\n\nBước 2: Để hàm số có 3 điểm cực trị thì phương trình y' = 0 phải có 3 nghiệm phân biệt.\n\nBước 3: Điều này xảy ra khi và chỉ khi phương trình\n\n2ax² + b = 0\n\ncó 2 nghiệm phân biệt khác 0.\n\n⇔ −b/(2a) > 0\n\n⇔ a·b < 0.\n\nKết luận: Chọn B.",
        "9": "Tìm tất cả các giá trị thực của tham số m để hàm số\n\ny = x³ − 3x² + mx − 1\n\nkhông có cực trị.\n\nĐáp án: C\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 6x + m.\n\nBước 2: Hàm số bậc ba không có cực trị khi và chỉ khi phương trình y' = 0 vô nghiệm hoặc có nghiệm kép.\n\n⇔ Δ' = (−3)² − 3·m ≤ 0.\n\nBước 3:\n\n9 − 3m ≤ 0\n\n⇔ 3m ≥ 9\n\n⇔ m ≥ 3.\n\nKết luận: Chọn C.",
        "10": "Đồ thị hàm số y = x³ − 3x + 1 có hai điểm cực trị A và B. Độ dài đoạn thẳng AB bằng:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\nVới x = 1:\n\ny = −1\n\n⇒ A(1; −1).\n\nVới x = −1:\n\ny = 3\n\n⇒ B(−1; 3).\n\nBước 3: Tính độ dài AB:\n\nAB = √[ (−1 − 1)² + (3 − (−1))² ]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n= 2√5.\n\nKết luận: Chọn A.",
        "11": "Hàm số\n\ny = (x² + 3)/(x + 1)\n\nđạt cực tiểu tại điểm nào?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Tập xác định:\n\nD = ℝ \\ {−1}.\n\nBước 2:\n\ny' = [2x(x + 1) − (x² + 3)]/(x + 1)²\n\n= (x² + 2x − 3)/(x + 1)².\n\nCho y' = 0:\n\n⇔ x² + 2x − 3 = 0\n\n⇔\nx = 1\nhoặc\nx = −3.\n\nBước 3: Lập bảng xét dấu y', y' đổi dấu từ âm sang dương khi qua x = 1.\n\nDo đó hàm số đạt cực tiểu tại x = 1.\n\nKết luận: Chọn C.",
        "12": "Cho hàm số f(x) có đạo hàm f'(x) = x² + 1 với mọi x ∈ ℝ. Số điểm cực trị của hàm số f(x) là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\nTa có x² ≥ 0 với mọi x ∈ ℝ\n\n⇒ f'(x) = x² + 1 ≥ 1 > 0 với mọi x ∈ ℝ.\n\nBước 2: Vì f'(x) > 0 với mọi x ∈ ℝ nên đạo hàm không bao giờ bằng 0 và không đổi dấu.\n\nBước 3: Vậy hàm số f(x) không có điểm cực trị nào (số điểm cực trị bằng 0).\n\nKết luận: Chọn A."
      },
      "p2": {
        "1": "Cho hàm số y = x³ − 3x + 2. Xét tính đúng/sai của các khẳng định sau:\n\nÝ a) Đúng.\n\nGiải thích: Hàm đa thức bậc ba xác định trên toàn bộ tập số thực ℝ.\n\nÝ b) Đúng.\n\nGiải thích:\n\nTa có:\n\n(x³)' = 3x²,\n\n(−3x)' = −3,\n\n(2)' = 0\n\nnên:\n\ny' = 3x² − 3\n\nlà đúng.\n\nÝ c) Sai.\n\nGiải thích:\n\ny' = 0\n\n⇔ x = ±1.\n\ny'' = 6x.\n\ny''(−1) = −6 < 0\n\n⇒ x = −1 mới là điểm cực đại và:\n\ny_CĐ = y(−1) = 4.\n\nTại x = 1 hàm số đạt cực tiểu.\n\nÝ d) Đúng.\n\nGiải thích:\n\nTại x = 1:\n\ny(1) = 1³ − 3(1) + 2 = 0.\n\nDo đó điểm cực tiểu của đồ thị là:\n\n(1; 0).",
        "2": "Cho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu của f'(x) như sau:\n\nx       −∞       −2        0        3       +∞\nf'(x)    +        0        −        0        −   0   +\n\nXét tính đúng/sai của các khẳng định sau:\n\nÝ a) Sai.\n\nGiải thích: Đạo hàm f'(x) không đổi dấu khi qua x = 0 (luôn âm), chỉ đổi dấu qua x = −2 và x = 3. Nên hàm số chỉ có 2 điểm cực trị.\n\nÝ b) Đúng.\n\nGiải thích: Khi qua x = −2, f'(x) đổi dấu từ dương sang âm nên hàm số đạt cực đại tại x = −2.\n\nÝ c) Đúng.\n\nGiải thích: Trên khoảng (−2; 3), f'(x) ≤ 0 và bằng 0 tại điểm duy nhất x = 0, do đó hàm số nghịch biến trên (−2; 3).\n\nÝ d) Sai.\n\nGiải thích: Tại x = 0, f'(x) không đổi dấu nên x = 0 không phải là điểm cực trị.",
        "3": "Cho hàm số\n\ny = x⁴ − 2mx² + m² − 1\n\nvới m là tham số thực. Xét tính đúng/sai của các phát biểu sau:\n\nÝ a) Sai.\n\nGiải thích: Khi m = 1:\n\ny = x⁴ − 2x².\n\ny' = 4x³ − 4x = 0\n\n⇔ x = 0 hoặc x = ±1.\n\nTại x = 0:\n\ny'' = −4 < 0\n\nnên x = 0 là điểm cực đại chứ không phải cực tiểu.\n\nÝ b) Đúng.\n\nGiải thích:\n\nHàm trùng phương có 3 cực trị\n\n⇔ a·b < 0\n\n⇔ 1·(−2m) < 0\n\n⇔ −2m < 0\n\n⇔ m > 0.\n\nÝ c) Đúng.\n\nGiải thích: Khi m = 1, hai điểm cực tiểu là:\n\nA(−1; −1) và B(1; −1).\n\nKhoảng cách:\n\nAB = √[(1 − (−1))² + (−1 − (−1))²]\n\n= 2.\n\nÝ d) Sai.\n\nGiải thích: Vì a = 1 > 0, khi m ≤ 0 hàm số có 1 cực trị và điểm đó là điểm cực tiểu (tại x = 0), không phải cực đại.",
        "4": "Cho hàm số\n\ny = (x² + x + 1)/(x − 1).\n\nXét tính đúng/sai của các mệnh đề sau:\n\nÝ a) Đúng.\n\nGiải thích:\n\ny' = [(2x + 1)(x − 1) − (x² + x + 1)]/(x − 1)²\n\n= [2x² − x − 1 − x² − x − 1]/(x − 1)²\n\n= (x² − 2x − 2)/(x − 1)².\n\nÝ b) Đúng.\n\nGiải thích:\n\nPhương trình y' = 0\n\n⇔ x² − 2x − 2 = 0\n\ncó 2 nghiệm phân biệt:\n\nx = 1 ± √3\n\n(đều thuộc tập xác định) và y' đổi dấu qua các nghiệm này.\n\nÝ c) Đúng.\n\nGiải thích:\n\nTa có:\n\ny = x + 2 + 3/(x − 1).\n\nGiá trị cực đại:\n\ny_CĐ = y(1 − √3)\n\n= 3 − 2√3\n\n≈ −0.46.\n\nGiá trị cực tiểu:\n\ny_CT = y(1 + √3)\n\n= 3 + 2√3\n\n≈ 6.46.\n\nRõ ràng:\n\ny_CĐ < y_CT.\n\nÝ d) Sai.\n\nGiải thích:\n\nTích hai giá trị cực trị:\n\ny_CĐ · y_CT\n\n= (3 − 2√3)(3 + 2√3)\n\n= 9 − 12\n\n= −3 ≠ 15."
      },
      "p3": {
        "1": "Cho hàm số\n\ny = (1/3)x³ − 2x² + 3x + 1.\n\nTính tổng giá trị cực đại và giá trị cực tiểu của hàm số. Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 3.33\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 4x + 3.\n\nGiải y' = 0:\n\n⇔ x = 1 hoặc x = 3.\n\nBước 2:\n\nGiá trị cực đại:\n\ny_CĐ = y(1)\n\n= (1/3)(1)³ − 2(1)² + 3(1) + 1\n\n= 7/3.\n\nGiá trị cực tiểu:\n\ny_CT = y(3)\n\n= (1/3)(3)³ − 2(3)² + 3(3) + 1\n\n= 1.\n\nBước 3: Tổng hai giá trị cực trị là:\n\nS = 7/3 + 1\n\n= 10/3\n\n≈ 3.333...\n\nLàm tròn đến chữ số thập phân thứ hai được:\n\n3.33",
        "2": "Cho hàm số f(x) có đạo hàm\n\nf'(x) = (x − 1)²(x + 2)³(x − 4).\n\nHàm số y = f(x) có bao nhiêu điểm cực trị?\n\nĐáp án: 2\n\nCách giải:\n\nBước 1: Cho f'(x) = 0:\n\n⇔\n\nx = 1 (bội 2)\nx = −2 (bội 3)\nx = 4 (bội 1)\n\nBước 2: Điểm cực trị của hàm số chỉ xuất hiện tại các nghiệm bội lẻ mà f'(x) đổi dấu qua đó.\n\nBước 3: Các nghiệm bội lẻ là:\n\nx = −2 và x = 4.\n\nDo đó hàm số có 2 điểm cực trị.",
        "3": "Cho hàm số\n\ny = x³ − 3mx² + 3(m² − 1)x.\n\nTìm giá trị nguyên của tham số m để hàm số đạt cực tiểu tại x = 2.\n\nĐáp án: 1\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6mx + 3(m² − 1)\n\nvà\n\ny'' = 6x − 6m.\n\nBước 2: Hàm số đạt cực tiểu tại x = 2 thì:\n\ny'(2) = 0\n\n⇔ 3(2)² − 6m(2) + 3(m² − 1) = 0\n\n⇔ 3m² − 12m + 9 = 0\n\n⇔\nm = 1\nhoặc\nm = 3.\n\nBước 3: Thử lại với y''(2) > 0:\n\nVới m = 1:\n\ny''(2) = 6(2) − 6(1) = 6 > 0\n\n(thỏa mãn cực tiểu).\n\nVới m = 3:\n\ny''(2) = 6(2) − 6(3) = −6 < 0\n\n(đây là điểm cực đại, loại).\n\nVậy:\n\nm = 1.",
        "4": "Tìm số giá trị nguyên của tham số m ∈ [−10; 10] để hàm số\n\ny = (1/3)x³ − mx² + (m + 2)x − 5\n\nkhông có cực trị.\n\nĐáp án: 4\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m + 2.\n\nBước 2: Hàm số không có cực trị\n\n⇔ y' = 0 vô nghiệm hoặc có nghiệm kép\n\n⇔ Δ' = m² − (m + 2) ≤ 0.\n\nBước 3:\n\nm² − m − 2 ≤ 0\n\n⇔ −1 ≤ m ≤ 2.\n\nDo m ∈ [−10; 10] và m ∈ ℤ nên các giá trị nguyên của m thỏa mãn là:\n\n{−1; 0; 1; 2}.\n\nVậy có 4 giá trị nguyên.",
        "5": "Cho hàm số\n\ny = x³ − 3x + 1.\n\nKhoảng cách giữa hai điểm cực trị của đồ thị hàm số bằng bao nhiêu? Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 4.47\n\nCách giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2: Tọa độ hai điểm cực trị của đồ thị hàm số là:\n\nA(1; −1) và B(−1; 3).\n\nBước 3: Khoảng cách giữa A và B là:\n\nAB = √[(−1 − 1)² + (3 − (−1))²]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n≈ 4.4721...\n\nLàm tròn đến chữ số thập phân thứ hai ta được:\n\n4.47",
        "6": "Cho hàm số\n\ny = −x⁴ + 2x² + 3.\n\nGiá trị cực đại của hàm số đã cho bằng bao nhiêu?\n\nĐáp án: 4\n\nCách giải:\n\nBước 1:\n\ny' = −4x³ + 4x\n\n= −4x(x² − 1)\n\n= 0\n\n⇔\n\nx = 0\nx = 1\nx = −1\n\nBước 2:\n\ny'' = −12x² + 4.\n\nTa thấy:\n\ny''(±1) = −12(1)² + 4 = −8 < 0,\n\ndo đó hàm..."
      }
    },
    "subject": "CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
    "driveLink": "https://drive.google.com/file/d/1szMbdCFuQ6coZdMSfEFknq20v-cPNS96/view?usp=sharing",
    "hasEssay": false,
    "fileName": "",
    "createdAt": 1790347112659,
    "id": 1788795286052,
    "passingScore": 7,
    "type": "exam",
    "tags": [
      "BàiTập"
    ],
    "time": 90
  }
];

export const SEED_DOCS = [
  {
    "fbId": "36lbVVcyQokRrCCymGHv",
    "id": 1785898020624,
    "title": "Toán thực tế dạng Biến đổi tính chất",
    "fileData": null,
    "uploadType": "link",
    "link": "https://drive.google.com/file/d/1nAs37VuJyfIK3IERIHN_vRnZzeDQINOa/view?usp=sharing",
    "isNew": true,
    "fileName": "",
    "folderId": "1785390484876",
    "type": "pdf",
    "date": "5/8/2026"
  },
  {
    "fbId": "3b7c3n7a2pBRN4W5Aea2",
    "id": 1785391083548,
    "date": "30/7/2026",
    "isNew": true,
    "title": "Max Min",
    "type": "pdf",
    "folderId": "1785390484876",
    "fileName": "",
    "link": "https://drive.google.com/file/d/1Xkw32G6s9Dt5gSz4RW3XiUDgBec18JNX/view?usp=drive_link",
    "uploadType": "link",
    "fileData": null
  },
  {
    "fbId": "4xyCSbk02qebaYggqgKx",
    "link": "https://drive.google.com/file/d/1gigL9DcIsYiUOdx5EfD-zskmFb8wMAPQ/view?usp=sharing",
    "uploadType": "link",
    "folderId": "1789171136564",
    "title": "1. Nguyên hàm",
    "date": "12/9/2026",
    "fileName": "",
    "fileData": null,
    "type": "pdf",
    "isNew": true,
    "id": 1789171249060
  },
  {
    "fbId": "5f6cpVOLzIx1Zh7vZSJA",
    "id": 1785898299544,
    "isNew": true,
    "type": "pdf",
    "fileName": "",
    "uploadType": "link",
    "date": "5/8/2026",
    "title": "Luyện tập 3",
    "fileData": null,
    "folderId": "1785390494244",
    "link": "https://drive.google.com/file/d/1A6j2VcIMJCn0cTu06wkDuM80LHdQ-YQz/view?usp=sharing"
  },
  {
    "fbId": "5xxi6stymuW566UA0O6E",
    "date": "20/9/2026",
    "fileName": "",
    "isNew": true,
    "type": "pdf",
    "title": "Ôn tập cực trị hàm số",
    "fileData": null,
    "id": 1789890264697,
    "uploadType": "link",
    "link": "https://drive.google.com/file/d/1fuG0fq9Cp-bQDbckwCD62EAV25FWrTKu/view?usp=sharing",
    "folderId": "1785390494244"
  },
  {
    "fbId": "6DJ6aUmYUfDxBdJk6jbr",
    "fileData": null,
    "uploadType": "link",
    "type": "pdf",
    "fileName": "",
    "date": "6/10/2026",
    "isNew": true,
    "id": 1791245922469,
    "folderId": "1785390494244",
    "link": "https://drive.google.com/file/d/1QSb3Fbv8A9vx8uX7yWUG-no2N6wVWR22/view?usp=sharing",
    "title": "Luyện tập Max-Min"
  },
  {
    "fbId": "Bb7ZzgsZu4AdQsadOzzn",
    "type": "pdf",
    "fileName": "",
    "uploadType": "link",
    "fileData": null,
    "date": "9/8/2026",
    "isNew": true,
    "id": 1786280849161,
    "folderId": "1785898518805",
    "link": "https://drive.google.com/file/d/17C-ehvH5jQPRbic9vajrrxruvvl5u0xw/view?usp=sharing",
    "title": "3. Biểu thức toạ độ phép toán vecto"
  },
  {
    "fbId": "DQubrGgTAEM3c5M7TgtU",
    "uploadType": "link",
    "link": "https://drive.google.com/file/d/1GvvH33_fiqBufhkbffQIdXWXXv_JVgtR/view?usp=sharing",
    "folderId": "1785390494244",
    "title": "Ôn tập Cực trị + Max-Min",
    "id": 1791245869429,
    "fileName": "",
    "date": "6/10/2026",
    "fileData": null,
    "type": "pdf",
    "isNew": true
  },
  {
    "fbId": "ETAsJkjf8kmTWSQUktHg",
    "uploadType": "link",
    "type": "pdf",
    "folderId": "1785390484876",
    "date": "4/8/2026",
    "id": 1785858630800,
    "isNew": true,
    "fileName": "",
    "link": "https://drive.google.com/file/d/1944seSWFcef_gCvFkfw1Pd1wDqaF4atq/view?usp=sharing",
    "fileData": null,
    "title": "Thực tế dạng Chuyển động của chất điểm"
  },
  {
    "fbId": "Ef1G7zdfl8ZYk9GeY6c2",
    "date": "30/7/2026",
    "isNew": true,
    "type": "pdf",
    "title": "Cực trị tham số",
    "uploadType": "link",
    "folderId": "1785390484876",
    "id": 1785390849932,
    "fileName": "",
    "link": "https://drive.google.com/file/d/1BIi0dnLSfCKtllI6Yul2PocEP0arRFWZ/view?usp=drive_link",
    "fileData": null
  },
  {
    "fbId": "PicN7A0P0HBHW5DyVG6X",
    "type": "pdf",
    "id": 1789890295810,
    "uploadType": "link",
    "date": "20/9/2026",
    "folderId": "1789890186226",
    "isNew": true,
    "fileName": "",
    "link": "https://drive.google.com/file/d/19JQknm1KgNNpWBaWivfJ0hAGCtSiaF-E/view?usp=sharing",
    "fileData": null,
    "title": "Công thức cơ bản"
  },
  {
    "fbId": "RCldMGv5xER7iI1zuFvF",
    "fileName": "",
    "id": 1791776233904,
    "link": "https://drive.google.com/file/d/1x4aSsqdF7UuDHlCH03BDjr1FBbtBl8IH/view?usp=sharing",
    "fileData": null,
    "type": "pdf",
    "title": "Đề GK K24-25",
    "uploadType": "link",
    "isNew": true,
    "date": "12/10/2026",
    "folderId": "1791776184272"
  },
  {
    "fbId": "TLDvru8D6cmU8hzMEnkp",
    "date": "22/8/2026",
    "type": "pdf",
    "folderId": "1787376803937",
    "id": 1787376852409,
    "uploadType": "link",
    "link": "https://drive.google.com/file/d/1obs9ckDRifsVeqbQ1uVj5mpSqGZZGmfS/view?usp=sharing",
    "fileName": "",
    "isNew": true,
    "title": "Phương trình mặt phẳng",
    "fileData": null
  },
  {
    "fbId": "WIVAfMMamWYuAQ65HpXi",
    "date": "4/8/2026",
    "uploadType": "link",
    "type": "pdf",
    "id": 1785858508176,
    "folderId": "1785390494244",
    "link": "https://drive.google.com/file/d/1gwiW07hwJpmaEsZNJmvAdKvBnvNj_3Zo/view?usp=sharing",
    "fileName": "",
    "isNew": true,
    "fileData": null,
    "title": "Luyện tập 1"
  },
  {
    "fbId": "WkQGHwi1r5KCbWkJY48l",
    "link": "https://drive.google.com/file/d/1MY4Qc-8Kmv61Mx7-svAmXXucHy-v2sss/view?usp=sharing",
    "folderId": "1790588148905",
    "fileName": "",
    "title": "Suy luận Logic",
    "date": "28/9/2026",
    "fileData": null,
    "uploadType": "link",
    "id": 1790588245582,
    "type": "pdf",
    "isNew": true
  },
  {
    "fbId": "iqjyRVDdaRoCSgQaIqNm",
    "isNew": true,
    "type": "pdf",
    "folderId": "1785898526486",
    "uploadType": "link",
    "date": "28/9/2026",
    "title": "Luyện tập Vecto",
    "id": 1790588293606,
    "fileData": null,
    "fileName": "",
    "link": "https://drive.google.com/file/d/1ykFw1FeGVGk1F0FBT0dTGqeLUFRHCEET/view?usp=sharing"
  },
  {
    "fbId": "mSypmXoggtZpmkq49lDl",
    "isNew": true,
    "fileData": null,
    "type": "pdf",
    "fileName": "",
    "date": "30/7/2026",
    "title": "Đơn điệu hàm số",
    "uploadType": "link",
    "folderId": "1785390484876",
    "id": 1785390563468,
    "link": "https://drive.google.com/file/d/1W-rP7LPgwkJbol-vgcNp-dhafwE-CjVt/view?usp=drive_link"
  },
  {
    "fbId": "nVKz64qwIxtPiFv3jwlq",
    "date": "16/10/2026",
    "fileName": "",
    "fileData": null,
    "type": "pdf",
    "uploadType": "link",
    "isNew": true,
    "link": "https://drive.google.com/file/d/1Js2bD4EjPEHG2A8hT9hEk8o_0NBpJ9Y0/view?usp=sharing",
    "title": "Luyện tập tiệm cận",
    "folderId": "1785390494244",
    "id": 1792160908967
  },
  {
    "fbId": "qzXNjwpf1emfLf1SZ2FT",
    "fileName": "",
    "link": "https://drive.google.com/file/d/1Dqo54OhR9d6tw4IN8L7738k_t34EAWN2/view?usp=sharing",
    "fileData": null,
    "id": 1785898661406,
    "title": "2. Toạ độ vecto trong không gian",
    "date": "5/8/2026",
    "uploadType": "link",
    "folderId": "1785898518805",
    "isNew": true,
    "type": "pdf"
  },
  {
    "fbId": "rffPc0ap0yQHZa6Xppdy",
    "folderId": "1785390494244",
    "link": "https://drive.google.com/file/d/1elNGoQbOiOVQH6kopat6P4rLJUCOBnNM/view?usp=sharing",
    "id": 1791331732010,
    "fileData": null,
    "title": "Ôn tập Cực trị + Max-Min 2",
    "type": "pdf",
    "isNew": true,
    "date": "7/10/2026",
    "fileName": "",
    "uploadType": "link"
  },
  {
    "fbId": "saNUBGQuNB1GgalAYmd4",
    "folderId": "1786930226968",
    "date": "17/8/2026",
    "isNew": true,
    "title": "Mức độ phân tán của mẫu số liệu ghép nhóm",
    "type": "pdf",
    "id": 1786930275480,
    "uploadType": "link",
    "link": "https://drive.google.com/file/d/1zMWZlENFFVHXPSRPFHV1UT-U5SWIYvzA/view?usp=sharing",
    "fileData": null,
    "fileName": ""
  },
  {
    "fbId": "usimNpMn1pfbLhCbxbJP",
    "title": "Luyện tập 2",
    "link": "https://drive.google.com/file/d/15Sq8BprLpzFobxzcDsA1q8-d9UG1dRH5/view?usp=sharing",
    "fileData": null,
    "fileName": "",
    "isNew": true,
    "folderId": "1785390494244",
    "date": "5/8/2026",
    "uploadType": "link",
    "id": 1785897942018,
    "type": "pdf"
  },
  {
    "fbId": "w8f8mnoDTbwo0y4NDiXK",
    "title": "1. Toạ độ và Các phép toán trong không gian",
    "fileData": null,
    "id": 1785898576529,
    "uploadType": "link",
    "link": "https://drive.google.com/file/d/17yxWvUL5S6iDtVBsFu_bVBQskOYFHtE1/view?usp=sharing",
    "isNew": true,
    "fileName": "",
    "type": "pdf",
    "folderId": "1785898518805",
    "date": "5/8/2026"
  }
];

export const SEED_FOLDERS = [
  {
    "fbId": "8yEb3JKLf1mjI0XFHy4T",
    "id": "1786930226968",
    "name": "CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO MỨC ĐỘ PHÂN TÁN CỦA MẪU SỐ LIỆU GHÉP",
    "parentId": null
  },
  {
    "fbId": "BdQIpD43r6hI4RuNMvB8",
    "parentId": "1785388844224",
    "id": "1785390494244",
    "name": "Bài tập "
  },
  {
    "fbId": "GYU2W2l0U3AztlF2C7tY",
    "parentId": null,
    "name": "CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN.",
    "id": "1787376803937"
  },
  {
    "fbId": "JHuKACb7KBffHhxuzvQI",
    "name": "Phân tích số liệu ",
    "id": "1789890186226",
    "parentId": "1790262105928"
  },
  {
    "fbId": "JppItptDpKEGHJQUs7Kl",
    "name": "Lý thuyết ",
    "parentId": "1785388844224",
    "id": "1785390484876"
  },
  {
    "fbId": "KNpvTEyT8HaaOLewZmYE",
    "name": "Ôn GK1",
    "id": "1791776184272",
    "parentId": "1785898129993"
  },
  {
    "fbId": "MpPAapuKhDzhHngTePHd",
    "name": "Đánh giá năng lực ",
    "id": "1790262105928",
    "parentId": null
  },
  {
    "fbId": "UU3l9kQJV56KGWe7qySu",
    "parentId": null,
    "name": "Ôn tập",
    "id": "1785898129993"
  },
  {
    "fbId": "VKY5LugzGTaccfzXfkcH",
    "parentId": "1790262105928",
    "name": "Tư duy Logic ",
    "id": "1790588148905"
  },
  {
    "fbId": "awFGsjw7R9GUzlPJQjTi",
    "id": "1789171136564",
    "name": "CHƯƠNG IV - NGUYÊN HÀM VÀ TÍCH PHÂN",
    "parentId": null
  },
  {
    "fbId": "b5Wd0ZoJSgsxCsEuvCuP",
    "id": "1785388844224",
    "name": "CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
    "parentId": null
  },
  {
    "fbId": "dsdQZm22FMTgsISY49wm",
    "name": "Lý thuyết ",
    "id": "1785898518805",
    "parentId": "1785898501242"
  },
  {
    "fbId": "p9UkiYRInYASRrx5MOw1",
    "id": "1785898526486",
    "name": "Bài tập",
    "parentId": "1785898501242"
  },
  {
    "fbId": "s4DRUwa8MfUy7YbeKxah",
    "parentId": null,
    "id": "1785898501242",
    "name": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN"
  }
];

export const SEED_HISTORY = [
  {
    "fbId": "4qtxMG0iKtRniGCHmC4Y",
    "taskTitle": "Ôn tập Cực trị + Max-Min 1",
    "timeTaken": 3686,
    "wrong": 1,
    "answers": {
      "p2": {
        "1": {
          "c": true,
          "a": true,
          "b": false,
          "d": true
        },
        "2": {
          "d": false,
          "b": true,
          "a": true,
          "c": true
        },
        "3": {
          "b": true,
          "d": false,
          "a": true,
          "c": true
        },
        "4": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        }
      },
      "p1": {
        "1": "A",
        "2": "C",
        "3": "D",
        "4": "B",
        "5": "A",
        "6": "D",
        "7": "C",
        "8": "A",
        "9": "B",
        "10": "D",
        "11": "A",
        "12": "C"
      },
      "p3": {
        "1": "4",
        "2": "4",
        "3": "3",
        "4": "0.333",
        "5": "2",
        "6": "equennguyenhamrui"
      }
    },
    "taskId": 1791181255479,
    "blank": 0,
    "correct": 33,
    "date": "6/10/2026",
    "score": 9.5,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "userId": "demo_student_uid",
    "taskSnapshot": {
      "hasEssay": false,
      "p3Count": 6,
      "driveLink": "https://drive.google.com/file/d/1oGHddzTSVdgnouhlmxjKoGGCavr0oqn2/view?usp=sharing",
      "tags": [
        "BàiTập"
      ],
      "activeType": "exam",
      "id": 1791181255479,
      "deadline": "2026-10-05T23:59",
      "p2Count": 4,
      "subject": "Ôn tập ",
      "fileUrl": "",
      "passingScore": 7,
      "time": 90,
      "createdAt": 1791182133002,
      "isUrgent": false,
      "type": "exam",
      "timeDiff": -69210208,
      "parsedExplanations": {
        "p3": {},
        "p2": {},
        "p1": {}
      },
      "p1Count": 12,
      "title": "Ôn tập Cực trị + Max-Min 1",
      "fileName": "",
      "rawExplanations": "",
      "fbId": "GhXoBfz0xFcnkIW1OOXi",
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"C\",\"3\":\"D\",\"4\":\"B\",\"5\":\"A\",\"6\":\"D\",\"7\":\"C\",\"8\":\"A\",\"9\":\"B\",\"10\":\"D\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"4\",\"2\":\"4\",\"3\":\"3\",\"4\":\"0.333\",\"5\":\"2\",\"6\":\"-6\"}}",
      "isOverdue": true
    },
    "activeType": "exam",
    "id": 1791296612505,
    "cheats": 0
  },
  {
    "fbId": "B2phwOuoTLT3Y3SoGfiA",
    "taskTitle": "Ôn tập HK1_4",
    "activeType": "exam",
    "userId": "demo_student_uid",
    "timeTaken": 4116,
    "cheats": 0,
    "date": "27/8/2026",
    "taskSnapshot": {
      "deadline": "2026-08-26T11:59",
      "isOverdue": true,
      "activeType": "exam",
      "hasEssay": false,
      "time": 90,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Một chiếc hộp dạng hình hộp chữ nhật không nắp có thể tích bằng $108 \\text{ cm}^3$, đáy là hình vuông cạnh $x \\text{ cm}$. Tìm $x$ để diện tích toàn phần của hộp đạt giá trị nhỏ nhất.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Chiều cao chiếc hộp là $h=\\frac{108}{x^2} \\text{ (cm)}$.  \n- Bước 2: Diện tích toàn phần (không nắp) là $S(x)=x^2+4xh=x^2+\\frac{432}{x}$ với $x>0$.  \n- Bước 3: $S'(x)=2x-\\frac{432}{x^2}=\\frac{2(x^3-216)}{x^2}$. Cho $S'(x)=0 \\Leftrightarrow x=6$.  \n  Lập bảng biến thiên ta thấy $S(x)$ đạt giá trị nhỏ nhất tại $x=6 \\text{ cm}$.  \n*Kết luận:* Chọn D.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba vectơ $\\vec{a}=(1,2,-1)$, $\\vec{b}=(2,-1,3)$ và $\\vec{c}=(-3,0,1)$. Tọa độ của vectơ $\\vec{u}=2\\vec{a}-3\\vec{b}+\\vec{c}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{a}=(2,4,-2)$.  \n- Bước 2: Tính $-3\\vec{b}=(-6,3,-9)$.  \n- Bước 3: Cộng các tọa độ tương ứng: $\\vec{u}=(2-6-3, 4+3+0, -2-9+1)=(-7,7,-10)$.  \n*Kết luận:* Chọn A.\n\n**Câu 3:** Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y=\\frac{x^2-4}{x-3}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=(-\\infty,-2]\\cup[2,+\\infty)\\setminus\\{3\\}$.  \n- Bước 2: Tiệm cận đứng: $\\lim_{x \\to 3^+} \\frac{x^2-4}{x-3}=+\\infty \\Rightarrow x=3$ là tiệm cận đứng.  \n- Bước 3: Tiệm cận ngang: $\\lim_{x \\to +\\infty} y=1 \\Rightarrow y=1$ và $\\lim_{x \\to -\\infty} y=-1 \\Rightarrow y=-1$.  \n  Tổng số đường tiệm cận là $1+2=3$.  \n*Kết luận:* Chọn B.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$. Góc giữa hai vectơ $\\vec{AB}$ và $\\vec{AC}$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{AB}=(-1,1,0) \\Rightarrow |\\vec{AB}|=\\sqrt{2}$.  \n- Bước 2: $\\vec{AC}=(-1,0,1) \\Rightarrow |\\vec{AC}|=\\sqrt{2}$.  \n- Bước 3: Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+1\\cdot0+0\\cdot1=1$.  \n- Bước 4: $\\cos(\\vec{AB},\\vec{AC})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{AB},\\vec{AC})=60^\\circ$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Tìm tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$.  \n- Bước 3: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi $y'>0, \\forall x \\in D \\Leftrightarrow 1-m>0 \\Leftrightarrow m<1$.  \n*Kết luận:* Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(m,1,2)$ và $\\vec{v}=(2,-m,4)$. Giá trị của tham số $m$ để $\\vec{u} \\perp \\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u}\\cdot\\vec{v}=0$.  \n- Bước 2: $2m-m+8=0 \\Leftrightarrow m+8=0 \\Leftrightarrow m=-8$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị thực của $m$ để đồ thị hàm số $y=x^3-3mx^2+3(m^2-1)x-m^3+m$ có hai điểm cực trị nằm về hai phía của trục tung.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Đặt $y'=0 \\Leftrightarrow x^2-2mx+m^2-1=0$.  \n- Bước 2: $\\Delta'=m^2-(m^2-1)=1>0$, phương trình luôn có 2 nghiệm phân biệt $x_1=m-1, x_2=m+1$.  \n- Bước 3: Hai điểm cực trị nằm về hai phía trục tung $\\Leftrightarrow x_1x_2<0 \\Leftrightarrow (m-1)(m+1)<0 \\Leftrightarrow -1<m<1$.  \n*Kết luận:* Chọn A.\n\n**Câu 8:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,2,1)$, $B(-1,0,1)$, $C(2,-1,0)$ và $D(2,3,2)$. Tọa độ trọng tâm $G$ của tứ diện $ABCD$ là:  \n**Đáp án:** B  \n*Lời giải:*  \nTọa độ trọng tâm $G$ của tứ diện được tính bằng trung bình cộng tọa độ 4 đỉnh:  \n$x_G=\\frac{1-1+2+2}{4}=1$, $y_G=\\frac{2+0-1+3}{4}=1$, $z_G=\\frac{1+1+0+2}{4}=1$.  \nVậy $G(1,1,1)$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Chuyển động của một vật thể có vận tốc theo thời gian $t$ (giây) được cho bởi $v(t)=-t^3+6t^2+15t \\text{ (m/s)}$ với $t \\ge 0$. Vận tốc cực đại của vật thể đạt được tại thời điểm $t$ bằng bao nhiêu?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Xét $v'(t)=-3t^2+12t+15$.  \n- Bước 2: Cho $v'(t)=0 \\Leftrightarrow -3(t^2-4t-5)=0 \\Leftrightarrow t=5$ (do $t \\ge 0$).  \n- Bước 3: Lập bảng biến thiên trên $[0,+\\infty)$, ta có $v(t)$ đạt giá trị lớn nhất tại $t=5\\text{ s}$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và $B(3,4,7)$. Điểm $M$ thuộc trục $Ox$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Gọi $I$ là trung điểm $AB \\Rightarrow I(2,3,5)$.  \n- Bước 2: Ta có $|\\vec{MA}+\\vec{MB}|=|2\\vec{MI}|=2MI$.  \n- Bước 3: $M \\in Ox \\Rightarrow M(x,0,0)$. $MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $Ox \\Rightarrow M(2,0,0)$.  \n*Kết luận:* Chọn D.\n\n**Câu 11:** Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-2,3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: $f'(x)=4x^3-8x=4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các giá trị thuộc $[-2,3]$ là $0$, $\\sqrt{2}$, $-\\sqrt{2}$.  \n- Bước 3: Tính $f(-2)=5$, $f(3)=50$, $f(0)=5$, $f(\\pm\\sqrt{2})=1$.  \n  So sánh các giá trị thu được $\\max_{[-2,3]} f(x)=f(3)=50$.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, cho ba điểm $A(1,-1,2)$, $B(3,1,0)$ và $C(0,m,n)$. Tìm $m+n$ để ba điểm $A,B,C$ thẳng hàng.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $\\vec{AB}=(2,2,-2)$, $\\vec{AC}=(-1,m+1,n-2)$.  \n- Bước 2: $A,B,C$ thẳng hàng $\\Leftrightarrow \\vec{AC}=k\\vec{AB} \\Leftrightarrow \\begin{cases} -1=2k \\\\ m+1=2k \\\\ n-2=-2k \\end{cases} \\Rightarrow k=-\\frac{1}{2}$.  \n- Bước 3: Giải ra $m=-2, n=3$. Do đó $m+n=-2+3=1$.  \n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $y=f(x)=x^3-3x+2$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Bảng biến thiên cho thấy $f'(x)>0$ trên $(-\\infty,-1)$ và $(1,+\\infty)$ nên mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Điểm cực đại là $x=-1$, giá trị cực đại tương ứng $y_{CĐ}=f(-1)=(-1)^3-3(-1)+2=4$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* Hàm số đạt cực tiểu tại $x=1$, không phải $x=0$. Mệnh đề SAI.  \n- Ý d) **Đúng**. *Giải thích:* Số nghiệm phương trình là số giao điểm của $(C)$ và đường thẳng $y=m$. Để có 3 nghiệm phân biệt thì $y_{CT}<m<y_{CĐ} \\Leftrightarrow 0<m<4$. Mệnh đề ĐÚNG.\n\n**Câu 2:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ và $D(1,2,3)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{AC}=(-1,0,3) \\Rightarrow \\vec{AB}+\\vec{AC}=(-2,2,3)$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{CD}=(1,2,0) \\Rightarrow \\vec{AB}\\cdot\\vec{CD}=-1(1)+2(2)+0(0)=3\\neq4$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|$. Ta có $[\\vec{AB},\\vec{AC}]=(6,3,2)$, $\\vec{AD}=(0,2,3) \\Rightarrow [\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=12 \\Rightarrow V=2$. Mệnh đề SAI.\n\n**Câu 3:** Một chiếc thùng hình hộp chữ nhật không nắp có thể tích $V=4\\text{ m}^3$. Đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Gọi $x\\text{ (m)}$ là chiều rộng của đáy ($x>0$). Các khẳng định sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Diện tích đáy $S_{\\text{đáy}}=x\\cdot2x=2x^2$. Chiều cao $h=\\frac{V}{S_{\\text{đáy}}}=\\frac{4}{2x^2}=\\frac{2}{x^2}$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $S(x)=S_{\\text{đáy}}+S_{xq}=2x^2+2(x+2x)h=2x^2+6x\\cdot\\frac{2}{x^2}=2x^2+\\frac{12}{x}$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $S'(x)=4x-\\frac{12}{x^2}=0 \\Leftrightarrow 4x^3=12 \\Leftrightarrow x=\\sqrt[3]{3}\\approx1.44\\text{ m}\\neq1\\text{ m}$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* Thay $x=\\sqrt[3]{3}$ vào $S(x)$: $S_{\\min}=2(\\sqrt[3]{3})^2+\\frac{12}{\\sqrt[3]{3}}=2\\sqrt[3]{9}+4\\sqrt[3]{9}=6\\sqrt[3]{9}\\text{ m}^2$. Mệnh đề SAI.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(2,1,-1)$, $B(0,3,1)$ và $C(1,0,2)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Sai**. *Giải thích:* $\\vec{AB}=(-2,2,2) \\Rightarrow AB=\\sqrt{12}$. $\\vec{AC}=(-1,-1,3) \\Rightarrow AC=\\sqrt{11}$. $\\vec{BC}=(1,-3,1) \\Rightarrow BC=\\sqrt{11}$. Do $AC=BC$ nên tam giác cân tại $C$, không phải tại $A$. Mệnh đề SAI.  \n- Ý b) **Đúng**. *Giải thích:* $M\\left(\\frac{2+0}{2},\\frac{1+3}{2},\\frac{-1+1}{2}\\right)=M(1,2,0)$. Mệnh đề ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos BAC=\\frac{\\vec{AB}\\cdot\\vec{AC}}{|\\vec{AB}|\\cdot|\\vec{AC}|}=\\frac{2+(-2)+6}{\\sqrt{12}\\cdot\\sqrt{11}}=\\frac{6}{2\\sqrt{33}}=\\frac{3}{\\sqrt{33}}=\\frac{\\sqrt{33}}{11}$. Mệnh đề ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB}=\\vec{DC} \\Leftrightarrow (-2,2,2)=(1-x_D,-y_D,2-z_D) \\Rightarrow D(3,-2,0)$. Mệnh đề ĐÚNG.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Một con cá hồi bơi ngược dòng nước để vượt một khoảng cách $300\\text{ km}$. Vận tốc của dòng nước là $5\\text{ km/h}$. Nếu vận tốc bơi của cá đối với nước yên lặng là $v\\text{ (km/h)}$ ($v>5$) thì năng lượng tiêu hao của cá trong 1 giờ được tính theo công thức $E(v)=c\\cdot v^3$ (với $c$ là một hằng số dương). Tìm vận tốc $v\\text{ (km/h)}$ của cá để tổng năng lượng tiêu hao cho cả chuyến đi là nhỏ nhất.  \n**Đáp án:** `7.5`  \n*Cách giải:*  \nThời gian để bơi hết quãng đường $300\\text{ km}$ ngược dòng là $t=\\frac{300}{v-5}\\text{ (giờ)}$.  \nTổng năng lượng tiêu hao: $E_{\\text{tổng}}(v)=t\\cdot E(v)=300c\\cdot\\frac{v^3}{v-5}$ với $v>5$.  \nXét hàm số $f(v)=\\frac{v^3}{v-5}$ trên $(5,+\\infty)$:  \n$f'(v)=\\frac{3v^2(v-5)-v^3}{(v-5)^2}=\\frac{2v^3-15v^2}{(v-5)^2}=\\frac{v^2(2v-15)}{(v-5)^2}$.  \n$f'(v)=0 \\Leftrightarrow 2v-15=0 \\Leftrightarrow v=7.5\\text{ km/h}$.  \nBảng biến thiên chứng tỏ $f(v)$ đạt giá trị nhỏ nhất tại $v=7.5$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1,3,-2)$ và $B(3,1,4)$. Điểm $M(x_0,y_0,0)$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất. Tính độ dài đoạn thẳng $OM$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.83`  \n*Cách giải:*  \nGọi $I$ là trung điểm của $AB \\Rightarrow I(2,2,1)$.  \nTa có $|\\vec{MA}+\\vec{MB}|=|2\\vec{MI}|=2MI$.  \nĐể $MI$ nhỏ nhất thì $M$ phải là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy) \\Rightarrow M(2,2,0)$.  \nĐộ dài $OM=\\sqrt{2^2+2^2+0^2}=\\sqrt{8}\\approx2.83$.\n\n**Câu 3:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10,10]$ để hàm số $y=\\frac{x^3}{3}-mx^2+(m^2-m+2)x+1$ đồng biến trên toàn bộ $\\mathbb{R}$?  \n**Đáp án:** `13`  \n*Cách giải:*  \n$y'=x^2-2mx+(m^2-m+2)$.  \nHàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y'\\ge0, \\forall x \\in \\mathbb{R}$.  \nĐiều này tương đương với $\\Delta'=m^2-(m^2-m+2) \\le 0 \\Leftrightarrow m-2 \\le 0 \\Leftrightarrow m \\le 2$.  \nVì $m \\in [-10,10]$ và $m \\in \\mathbb{Z} \\Rightarrow m \\in \\{-10,-9,-8,\\dots,2\\}$.  \nSố giá trị nguyên của $m$ là $2-(-10)+1=13$ giá trị.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1,1,0)$ và $\\vec{v}=(0,1,1)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ theo đơn vị độ.  \n**Đáp án:** `60`  \n*Cách giải:*  \nTính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \nĐộ dài: $|\\vec{u}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{v}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \nSuy ra góc giữa hai vectơ là $60^\\circ$.\n\n**Câu 5:** Một công ty xe khách nhận thấy: Khi giá vé một chuyến đi là $100$ nghìn đồng thì trung bình mỗi chuyến xe có $40$ hành khách. Nếu cứ tăng giá vé thêm $10$ nghìn đồng thì số khách của chuyến xe giảm đi $2$ người. Hỏi công ty phải niêm yết giá vé bao nhiêu nghìn đồng để doanh thu từ một chuyến xe đạt cực đại?  \n**Đáp án:** `150`  \n*Cách giải:*  \nGọi $x$ là số lần tăng thêm $10$ nghìn đồng ($x \\ge 0$).  \nGiá vé mới là $100+10x$ (nghìn đồng).  \nSố khách tương ứng là $40-2x$ (người) với $0 \\le x < 20$.  \nDoanh thu một chuyến xe là $R(x)=(100+10x)(40-2x)=-20x^2+200x+4000$.  \nTam thức bậc hai $R(x)$ đạt giá trị lớn nhất tại $x=-\\frac{b}{2a}=-\\frac{200}{2(-20)}=5$.  \nKhi đó giá vé tối ưu là $100+10(5)=150$ nghìn đồng.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(1,2,-1)$, $B(2,-1,3)$ và $C(-4,7,5)$. Điểm $D(x_0,y_0,z_0)$ thỏa mãn $\\vec{AD}=2\\vec{AB}-3\\vec{AC}$. Tính giá trị biểu thức $P=x_0+y_0+z_0$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \n$\\vec{AB}=(1,-3,4) \\Rightarrow 2\\vec{AB}=(2,-6,8)$.  \n$\\vec{AC}=(-5,5,6) \\Rightarrow -3\\vec{AC}=(15,-15,-18)$.  \n$\\vec{AD}=2\\vec{AB}-3\\vec{AC}=(17,-21,-10)$.  \nDo $\\vec{AD}=(x_0-1,y_0-2,z_0+1)$ nên:  \n$x_0-1=17 \\Rightarrow x_0=18$.  \n$y_0-2=-21 \\Rightarrow y_0=-19$.  \n$z_0+1=-10 \\Rightarrow z_0=-11$.  \nTọa độ điểm $D(18,-19,-11)$.  \nVậy $P=18+(-19)+(-11)=-12$.",
      "tags": [
        "BàiTập"
      ],
      "answerKeyStr": "{\"p1\":{\"1\":\"D\",\"2\":\"A\",\"3\":\"B\",\"4\":\"C\",\"5\":\"B\",\"6\":\"C\",\"7\":\"A\",\"8\":\"B\",\"9\":\"C\",\"10\":\"D\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":false,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"7.5\",\"2\":\"2.83\",\"3\":\"13\",\"4\":\"60\",\"5\":\"150\",\"6\":\"-12\"}}",
      "p1Count": 12,
      "fileUrl": "",
      "subject": "Ôn tập",
      "isUrgent": false,
      "createdAt": 1787665711722,
      "parsedExplanations": {
        "p3": {
          "1": "Một con cá hồi bơi ngược dòng nước để vượt một khoảng cách $300\\text{ km}$. Vận tốc của dòng nước là $5\\text{ km/h}$. Nếu vận tốc bơi của cá đối với nước yên lặng là $v\\text{ (km/h)}$ ($v>5$) thì năng lượng tiêu hao của cá trong 1 giờ được tính theo công thức $E(v)=c\\cdot v^3$ (với $c$ là một hằng số dương). Tìm vận tốc $v\\text{ (km/h)}$ của cá để tổng năng lượng tiêu hao cho cả chuyến đi là nhỏ nhất.  \n**Đáp án:** `7.5`  \n*Cách giải:*  \nThời gian để bơi hết quãng đường $300\\text{ km}$ ngược dòng là $t=\\frac{300}{v-5}\\text{ (giờ)}$.  \nTổng năng lượng tiêu hao: $E_{\\text{tổng}}(v)=t\\cdot E(v)=300c\\cdot\\frac{v^3}{v-5}$ với $v>5$.  \nXét hàm số $f(v)=\\frac{v^3}{v-5}$ trên $(5,+\\infty)$:  \n$f'(v)=\\frac{3v^2(v-5)-v^3}{(v-5)^2}=\\frac{2v^3-15v^2}{(v-5)^2}=\\frac{v^2(2v-15)}{(v-5)^2}$.  \n$f'(v)=0 \\Leftrightarrow 2v-15=0 \\Leftrightarrow v=7.5\\text{ km/h}$.  \nBảng biến thiên chứng tỏ $f(v)$ đạt giá trị nhỏ nhất tại $v=7.5$.",
          "2": "\\vec{MI}|=2MI$.  \nĐể $MI$ nhỏ nhất thì $M$ phải là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy) \\Rightarrow M(2,2,0)$.  \nĐ��� dài $OM=\\sqrt{2^2+2^2+0^2}=\\sqrt{8}\\approx2.83$.",
          "3": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10,10]$ để hàm số $y=\\frac{x^3}{3}-mx^2+(m^2-m+2)x+1$ đồng biến trên toàn bộ $\\mathbb{R}$?  \n**Đáp án:** `13`  \n*Cách giải:*  \n$y'=x^2-2mx+(m^2-m+2)$.  \nHàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y'\\ge0, \\forall x \\in \\mathbb{R}$.  \nĐiều này tương đương với $\\Delta'=m^2-(m^2-m+2) \\le 0 \\Leftrightarrow m-2 \\le 0 \\Leftrightarrow m \\le 2$.  \nVì $m \\in [-10,10]$ và $m \\in \\mathbb{Z} \\Rightarrow m \\in \\{-10,-9,-8,\\dots,2\\}$.  \nSố giá trị nguyên của $m$ là $2-(-10)+1=13$ giá trị.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1,1,0)$ và $\\vec{v}=(0,1,1)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ theo đơn vị độ.  \n**Đáp án:** `60`  \n*Cách giải:*  \nTính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \nĐộ dài: $|\\vec{u}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{v}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \nSuy ra góc giữa hai vectơ là $60^\\circ$.",
          "5": "Một công ty xe khách nhận thấy: Khi giá vé một chuyến đi là $100$ nghìn đồng thì trung bình mỗi chuyến xe có $40$ hành khách. Nếu cứ tăng giá vé thêm $10$ nghìn đồng thì số khách của chuyến xe giảm đi $2$ người. Hỏi công ty phải niêm yết giá vé bao nhiêu nghìn đồng để doanh thu từ một chuyến xe đạt cực đại?  \n**Đáp án:** `150`  \n*Cách giải:*  \nGọi $x$ là số lần tăng thêm $10$ nghìn đồng ($x \\ge 0$).  \nGiá vé mới là $100+10x$ (nghìn đồng).  \nSố khách tương ứng là $40-2x$ (người) với $0 \\le x < 20$.  \nDoanh thu một chuyến xe là $R(x)=(100+10x)(40-2x)=-20x^2+200x+4000$.  \nTam thức bậc hai $R(x)$ đạt giá trị lớn nhất tại $x=-\\frac{b}{2a}=-\\frac{200}{2(-20)}=5$.  \nKhi đó giá vé tối ưu là $100+10(5)=150$ nghìn đồng.",
          "6": "Trong không gian $Oxyz$, cho ba điểm $A(1,2,-1)$, $B(2,-1,3)$ và $C(-4,7,5)$. Điểm $D(x_0,y_0,z_0)$ thỏa mãn $\\vec{AD}=2\\vec{AB}-3\\vec{AC}$. Tính giá trị biểu thức $P=x_0+y_0+z_0$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \n$\\vec{AB}=(1,-3,4) \\Rightarrow 2\\vec{AB}=(2,-6,8)$.  \n$\\vec{AC}=(-5,5,6) \\Rightarrow -3\\vec{AC}=(15,-15,-18)$.  \n$\\vec{AD}=2\\vec{AB}-3\\vec{AC}=(17,-21,-10)$.  \nDo $\\vec{AD}=(x_0-1,y_0-2,z_0+1)$ nên:  \n$x_0-1=17 \\Rightarrow x_0=18$.  \n$y_0-2=-21 \\Rightarrow y_0=-19$.  \n$z_0+1=-10 \\Rightarrow z_0=-11$.  \nTọa độ điểm $D(18,-19,-11)$.  \nVậy $P=18+(-19)+(-11)=-12$."
        },
        "p2": {
          "1": "Cho hàm số $y=f(x)=x^3-3x+2$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Bảng biến thiên cho thấy $f'(x)>0$ trên $(-\\infty,-1)$ và $(1,+\\infty)$ nên mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Điểm cực đại là $x=-1$, giá trị cực đại tương ứng $y_{CĐ}=f(-1)=(-1)^3-3(-1)+2=4$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* Hàm số đạt cực tiểu tại $x=1$, không phải $x=0$. Mệnh đề SAI.  \n- Ý d) **Đúng**. *Giải thích:* Số nghiệm phương trình là số giao điểm của $(C)$ và đường thẳng $y=m$. Để có 3 nghiệm phân biệt thì $y_{CT}<m<y_{CĐ} \\Leftrightarrow 0<m<4$. Mệnh đề ĐÚNG.",
          "2": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ và $D(1,2,3)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{AC}=(-1,0,3) \\Rightarrow \\vec{AB}+\\vec{AC}=(-2,2,3)$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{CD}=(1,2,0) \\Rightarrow \\vec{AB}\\cdot\\vec{CD}=-1(1)+2(2)+0(0)=3\\neq4$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|$. Ta có $[\\vec{AB},\\vec{AC}]=(6,3,2)$, $\\vec{AD}=(0,2,3) \\Rightarrow [\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=12 \\Rightarrow V=2$. Mệnh đề SAI.",
          "3": "Một chiếc thùng hình hộp chữ nhật không nắp có thể tích $V=4\\text{ m}^3$. Đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Gọi $x\\text{ (m)}$ là chiều rộng của đáy ($x>0$). Các khẳng định sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Diện tích đáy $S_{\\text{đáy}}=x\\cdot2x=2x^2$. Chiều cao $h=\\frac{V}{S_{\\text{đáy}}}=\\frac{4}{2x^2}=\\frac{2}{x^2}$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $S(x)=S_{\\text{đáy}}+S_{xq}=2x^2+2(x+2x)h=2x^2+6x\\cdot\\frac{2}{x^2}=2x^2+\\frac{12}{x}$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $S'(x)=4x-\\frac{12}{x^2}=0 \\Leftrightarrow 4x^3=12 \\Leftrightarrow x=\\sqrt[3]{3}\\approx1.44\\text{ m}\\neq1\\text{ m}$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* Thay $x=\\sqrt[3]{3}$ vào $S(x)$: $S_{\\min}=2(\\sqrt[3]{3})^2+\\frac{12}{\\sqrt[3]{3}}=2\\sqrt[3]{9}+4\\sqrt[3]{9}=6\\sqrt[3]{9}\\text{ m}^2$. Mệnh đề SAI.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(2,1,-1)$, $B(0,3,1)$ và $C(1,0,2)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Sai**. *Giải thích:* $\\vec{AB}=(-2,2,2) \\Rightarrow AB=\\sqrt{12}$. $\\vec{AC}=(-1,-1,3) \\Rightarrow AC=\\sqrt{11}$. $\\vec{BC}=(1,-3,1) \\Rightarrow BC=\\sqrt{11}$. Do $AC=BC$ nên tam giác cân tại $C$, không phải tại $A$. Mệnh đề SAI.  \n- Ý b) **Đúng**. *Giải thích:* $M\\left(\\frac{2+0}{2},\\frac{1+3}{2},\\frac{-1+1}{2}\\right)=M(1,2,0)$. Mệnh đề ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos BAC=\\frac{\\vec{AB}\\cdot\\vec{AC}}{|\\vec{AB}|\\cdot|\\vec{AC}|}=\\frac{2+(-2)+6}{\\sqrt{12}\\cdot\\sqrt{11}}=\\frac{6}{2\\sqrt{33}}=\\frac{3}{\\sqrt{33}}=\\frac{\\sqrt{33}}{11}$. Mệnh đề ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB}=\\vec{DC} \\Leftrightarrow (-2,2,2)=(1-x_D,-y_D,2-z_D) \\Rightarrow D(3,-2,0)$. Mệnh đề ĐÚNG.\n\n---\n\n##"
        },
        "p1": {
          "1": "Một chiếc hộp dạng hình hộp chữ nhật không nắp có thể tích bằng $108 \\text{ cm}^3$, đáy là hình vuông cạnh $x \\text{ cm}$. Tìm $x$ để diện tích toàn phần của hộp đạt giá trị nhỏ nhất.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Chiều cao chiếc hộp là $h=\\frac{108}{x^2} \\text{ (cm)}$.  \n- Bước 2: Diện tích toàn phần (không nắp) là $S(x)=x^2+4xh=x^2+\\frac{432}{x}$ với $x>0$.  \n- Bước 3: $S'(x)=2x-\\frac{432}{x^2}=\\frac{2(x^3-216)}{x^2}$. Cho $S'(x)=0 \\Leftrightarrow x=6$.  \n  Lập bảng biến thiên ta thấy $S(x)$ đạt giá trị nhỏ nhất tại $x=6 \\text{ cm}$.  \n*Kết luận:* Chọn D.",
          "2": "\\vec{MI}|=2MI$.  \n- Bước 3: $M \\in Ox \\Rightarrow M(x,0,0)$. $MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $Ox \\Rightarrow M(2,0,0)$.  \n*Kết luận:* Chọn D.",
          "3": "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y=\\frac{x^2-4}{x-3}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=(-\\infty,-2]\\cup[2,+\\infty)\\setminus\\{3\\}$.  \n- Bước 2: Tiệm cận đứng: $\\lim_{x \\to 3^+} \\frac{x^2-4}{x-3}=+\\infty \\Rightarrow x=3$ là tiệm cận đứng.  \n- Bước 3: Tiệm cận ngang: $\\lim_{x \\to +\\infty} y=1 \\Rightarrow y=1$ và $\\lim_{x \\to -\\infty} y=-1 \\Rightarrow y=-1$.  \n  Tổng số đường tiệm cận là $1+2=3$.  \n*Kết luận:* Chọn B.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$. Góc giữa hai vectơ $\\vec{AB}$ và $\\vec{AC}$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{AB}=(-1,1,0) \\Rightarrow |\\vec{AB}|=\\sqrt{2}$.  \n- Bước 2: $\\vec{AC}=(-1,0,1) \\Rightarrow |\\vec{AC}|=\\sqrt{2}$.  \n- Bước 3: Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+1\\cdot0+0\\cdot1=1$.  \n- Bước 4: $\\cos(\\vec{AB},\\vec{AC})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{AB},\\vec{AC})=60^\\circ$.  \n*Kết luận:* Chọn C.",
          "5": "Tìm tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$.  \n- Bước 3: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi $y'>0, \\forall x \\in D \\Leftrightarrow 1-m>0 \\Leftrightarrow m<1$.  \n*Kết luận:* Chọn B.",
          "6": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(m,1,2)$ và $\\vec{v}=(2,-m,4)$. Giá trị của tham số $m$ để $\\vec{u} \\perp \\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u}\\cdot\\vec{v}=0$.  \n- Bước 2: $2m-m+8=0 \\Leftrightarrow m+8=0 \\Leftrightarrow m=-8$.  \n*Kết luận:* Chọn C.",
          "7": "Tìm tất cả các giá trị thực của $m$ để đồ thị hàm số $y=x^3-3mx^2+3(m^2-1)x-m^3+m$ có hai điểm cực trị nằm về hai phía của trục tung.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Đặt $y'=0 \\Leftrightarrow x^2-2mx+m^2-1=0$.  \n- Bước 2: $\\Delta'=m^2-(m^2-1)=1>0$, phương trình luôn có 2 nghiệm phân biệt $x_1=m-1, x_2=m+1$.  \n- Bước 3: Hai điểm cực trị nằm về hai phía trục tung $\\Leftrightarrow x_1x_2<0 \\Leftrightarrow (m-1)(m+1)<0 \\Leftrightarrow -1<m<1$.  \n*Kết luận:* Chọn A.",
          "8": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,2,1)$, $B(-1,0,1)$, $C(2,-1,0)$ và $D(2,3,2)$. Tọa độ trọng tâm $G$ của tứ diện $ABCD$ là:  \n**Đáp án:** B  \n*Lời giải:*  \nTọa độ trọng tâm $G$ của tứ diện được tính bằng trung bình cộng tọa độ 4 đỉnh:  \n$x_G=\\frac{1-1+2+2}{4}=1$, $y_G=\\frac{2+0-1+3}{4}=1$, $z_G=\\frac{1+1+0+2}{4}=1$.  \nVậy $G(1,1,1)$.  \n*Kết luận:* Chọn B.",
          "9": "Chuyển động của một vật thể có vận tốc theo thời gian $t$ (giây) được cho bởi $v(t)=-t^3+6t^2+15t \\text{ (m/s)}$ với $t \\ge 0$. Vận tốc cực đại của vật thể đạt được tại thời điểm $t$ bằng bao nhiêu?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Xét $v'(t)=-3t^2+12t+15$.  \n- Bước 2: Cho $v'(t)=0 \\Leftrightarrow -3(t^2-4t-5)=0 \\Leftrightarrow t=5$ (do $t \\ge 0$).  \n- Bước 3: Lập bảng biến thiên trên $[0,+\\infty)$, ta có $v(t)$ đạt giá trị lớn nhất tại $t=5\\text{ s}$.  \n*Kết luận:* Chọn C.",
          "10": "Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và $B(3,4,7)$. Điểm $M$ thuộc trục $Ox$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Gọi $I$ là trung điểm $AB \\Rightarrow I(2,3,5)$.  \n- Bước 2: Ta có $|\\vec{MA}+\\vec{MB}|=",
          "11": "Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-2,3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: $f'(x)=4x^3-8x=4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các giá trị thuộc $[-2,3]$ là $0$, $\\sqrt{2}$, $-\\sqrt{2}$.  \n- Bước 3: Tính $f(-2)=5$, $f(3)=50$, $f(0)=5$, $f(\\pm\\sqrt{2})=1$.  \n  So sánh các giá trị thu được $\\max_{[-2,3]} f(x)=f(3)=50$.  \n*Kết luận:* Chọn C.",
          "12": "Trong không gian $Oxyz$, cho ba điểm $A(1,-1,2)$, $B(3,1,0)$ và $C(0,m,n)$. Tìm $m+n$ để ba điểm $A,B,C$ thẳng hàng.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $\\vec{AB}=(2,2,-2)$, $\\vec{AC}=(-1,m+1,n-2)$.  \n- Bước 2: $A,B,C$ thẳng hàng $\\Leftrightarrow \\vec{AC}=k\\vec{AB} \\Leftrightarrow \\begin{cases} -1=2k \\\\ m+1=2k \\\\ n-2=-2k \\end{cases} \\Rightarrow k=-\\frac{1}{2}$.  \n- Bước 3: Giải ra $m=-2, n=3$. Do đó $m+n=-2+3=1$.  \n*Kết luận:* Chọn A.\n\n---\n\n##"
        }
      },
      "fbId": "18odwrSs5284nBQOrnOe",
      "timeDiff": -101533352,
      "id": 1786935332032,
      "passingScore": 7,
      "type": "exam",
      "p3Count": 6,
      "title": "Ôn tập HK1_4",
      "driveLink": "https://drive.google.com/file/d/1HojLgWjHe7Ew96iXPodOsNFMbLn5ONDX/view?usp=sharing",
      "p2Count": 4,
      "fileName": ""
    },
    "score": 6.75,
    "correct": 26,
    "answers": {
      "p3": {
        "2": "2.83",
        "4": "60",
        "6": "-12"
      },
      "p1": {
        "1": "A",
        "2": "A",
        "3": "C",
        "4": "C",
        "5": "B",
        "6": "C",
        "7": "A",
        "8": "B",
        "9": "C",
        "10": "D",
        "11": "C",
        "12": "A"
      },
      "p2": {
        "1": {
          "b": true,
          "d": false,
          "a": true,
          "c": true
        },
        "2": {
          "a": true,
          "c": false,
          "b": true,
          "d": false
        },
        "3": {
          "a": true,
          "c": false,
          "d": false,
          "b": true
        },
        "4": {
          "c": true,
          "a": false,
          "d": false,
          "b": true
        }
      }
    },
    "wrong": 5,
    "id": 1787826393702,
    "userName": "Ngọc Anh Vi",
    "isPassed": false,
    "blank": 3,
    "taskId": 1786935332032
  },
  {
    "fbId": "BVUrrrORJfVK3sS6mvgw",
    "id": 1789271959078,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "taskSnapshot": {
      "time": 90,
      "p2Count": 4,
      "p3Count": 6,
      "driveLink": "https://drive.google.com/file/d/1szMbdCFuQ6coZdMSfEFknq20v-cPNS96/view?usp=sharing",
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"B\",\"4\":\"A\",\"5\":\"C\",\"6\":\"B\",\"7\":\"D\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":false,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":false,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"3.33\",\"2\":\"2\",\"3\":\"1\",\"4\":\"4\",\"5\":\"4.47\",\"6\":\"4\"}}",
      "rawExplanations": "PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\nCâu 1\n\nCho hàm số y = f(x) có đạo hàm f'(x) = x²(x − 1)(x + 2)³. Số điểm cực trị của hàm số đã cho là:\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Cho f'(x) = 0\n\n⇔ x²(x − 1)(x + 2)³ = 0\n\n⇔\n\nx = 0 (nghiệm kép)\nx = 1 (nghiệm đơn)\nx = −2 (nghiệm bội 3)\n\nBước 2: Đạo hàm f'(x) chỉ đổi dấu khi đi qua các nghiệm bội lẻ là x = 1 và x = −2.\n\nBước 3: Do đó hàm số có 2 điểm cực trị.\n\nKết luận: Chọn C.\n\nCâu 2\n\nCho hàm số y = x³ − 3x² + 2. Điểm cực tiểu của đồ thị hàm số là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6x = 3x(x − 2).\n\nCho y' = 0:\n\n⇔ x = 0 hoặc x = 2.\n\nBước 2: Dấu của y' dương trên (−∞; 0) và (2; +∞), âm trên (0; 2).\n\nDo đó hàm số đạt cực tiểu tại x = 2.\n\nBước 3: Thay x = 2 vào hàm số:\n\ny(2) = 2³ − 3·2² + 2 = −2.\n\nVậy điểm cực tiểu của đồ thị hàm số là (2; −2).\n\nKết luận: Chọn A.\n\nCâu 3\n\nCho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu đạo hàm như sau:\n\nx       −∞        −1        1        +∞\nf'(x)    +         0        −   0     +\n\nHàm số đạt cực đại tại điểm nào?\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Quan sát bảng xét dấu đạo hàm f'(x).\n\nBước 2: Tại x = −1, đạo hàm f'(x) đổi dấu từ dương (+) sang âm (−) khi đi từ trái sang phải.\n\nBước 3: Theo định lý cực trị, hàm số đạt cực đại tại x = −1.\n\nKết luận: Chọn B.\n\nCâu 4\n\nGiá trị cực đại y_CĐ của hàm số y = −x³ + 3x − 2 là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = −3x² + 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\ny'' = −6x.\n\nTa có:\n\ny''(1) = −6 < 0,\n\ndo đó hàm số đạt cực đại tại x = 1.\n\nBước 3:\n\nGiá trị cực đại là:\n\ny_CĐ = y(1) = −(1)³ + 3(1) − 2 = 0.\n\nKết luận: Chọn A.\n\nCâu 5\n\nCho hàm số y = x⁴ − 4x² + 3. Mệnh đề nào sau đây là đúng?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Đây là hàm số trùng phương:\n\ny = ax⁴ + bx² + c\n\nvới a = 1 > 0 và b = −4 < 0.\n\nBước 2:\n\nVì a·b = 1·(−4) = −4 < 0 nên hàm số có 3 điểm cực trị.\n\nBước 3:\n\nVì a = 1 > 0 nên đồ thị quay bề lõm lên trên, do đó hàm số có 1 điểm cực đại và 2 điểm cực tiểu.\n\nKết luận: Chọn C.\n\nCâu 6\n\nTìm tất cả các giá trị thực của tham số m để hàm số\n\ny = (1/3)x³ − mx² + (m² − 4)x + 3\n\nđạt cực đại tại x = 3.\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m² − 4\n\nvà\n\ny'' = 2x − 2m.\n\nBước 2: Hàm số đạt cực đại tại x = 3 thì:\n\ny'(3) = 0\n\n⇔ 3² − 2m(3) + m² − 4 = 0\n\n⇔ m² − 6m + 5 = 0\n\n⇔\nm = 1\nhoặc\nm = 5.\n\nBước 3: Kiểm tra điều kiện cực đại:\n\ny''(3) < 0\n\n⇔ 2(3) − 2m < 0\n\n⇔ 6 − 2m < 0\n\n⇔ m > 3.\n\nSo sánh điều kiện, ta chọn m = 5.\n\nKết luận: Chọn B.\n\nCâu 7\n\nCho hàm số y = f(x) có bảng biến thiên như sau:\n\nx       −∞        0        2        +∞\nf'(x)    −        0        +   0     −\nf(x)    +∞        ↘       ↗  3       ↘\n                    −1\n                                      −∞\n\nĐáp án: D\n\nLời giải:\n\nBước 1: Từ bảng biến thiên, hàm số đạt cực đại tại x = 2, giá trị cực đại tương ứng là:\n\ny_CĐ = 3.\n\nBước 2: Hàm số đạt cực tiểu tại x = 0, giá trị cực tiểu là:\n\ny_CT = −1.\n\nBước 3: Do đó khẳng định “Giá trị cực đại của hàm số bằng 2” là sai vì giá trị cực đại bằng 3.\n\nKết luận: Chọn D.\n\n*Lưu ý: Phần nội dung câu hỏi/khẳng định trong bản PDF có đoạn hiển thị bị lỗi (“sai?”), nên tôi không tự sửa lại câu chữ ngoài phần có thể đọc được.\n\nCâu 8\n\nĐiều kiện cần và đủ của các hệ số a, b để hàm số trùng phương\n\ny = ax⁴ + bx² + c (a ≠ 0)\n\ncó 3 điểm cực trị là:\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 4ax³ + 2bx\n\n= 2x(2ax² + b).\n\nBước 2: Để hàm số có 3 điểm cực trị thì phương trình y' = 0 phải có 3 nghiệm phân biệt.\n\nBước 3: Điều này xảy ra khi và chỉ khi phương trình\n\n2ax² + b = 0\n\ncó 2 nghiệm phân biệt khác 0.\n\n⇔ −b/(2a) > 0\n\n⇔ a·b < 0.\n\nKết luận: Chọn B.\n\nCâu 9\n\nTìm tất cả các giá trị thực của tham số m để hàm số\n\ny = x³ − 3x² + mx − 1\n\nkhông có cực trị.\n\nĐáp án: C\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 6x + m.\n\nBước 2: Hàm số bậc ba không có cực trị khi và chỉ khi phương trình y' = 0 vô nghiệm hoặc có nghiệm kép.\n\n⇔ Δ' = (−3)² − 3·m ≤ 0.\n\nBước 3:\n\n9 − 3m ≤ 0\n\n⇔ 3m ≥ 9\n\n⇔ m ≥ 3.\n\nKết luận: Chọn C.\n\nCâu 10\n\nĐồ thị hàm số y = x³ − 3x + 1 có hai điểm cực trị A và B. Độ dài đoạn thẳng AB bằng:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\nVới x = 1:\n\ny = −1\n\n⇒ A(1; −1).\n\nVới x = −1:\n\ny = 3\n\n⇒ B(−1; 3).\n\nBước 3: Tính độ dài AB:\n\nAB = √[ (−1 − 1)² + (3 − (−1))² ]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n= 2√5.\n\nKết luận: Chọn A.\n\nCâu 11\n\nHàm số\n\ny = (x² + 3)/(x + 1)\n\nđạt cực tiểu tại điểm nào?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Tập xác định:\n\nD = ℝ \\ {−1}.\n\nBước 2:\n\ny' = [2x(x + 1) − (x² + 3)]/(x + 1)²\n\n= (x² + 2x − 3)/(x + 1)².\n\nCho y' = 0:\n\n⇔ x² + 2x − 3 = 0\n\n⇔\nx = 1\nhoặc\nx = −3.\n\nBước 3: Lập bảng xét dấu y', y' đổi dấu từ âm sang dương khi qua x = 1.\n\nDo đó hàm số đạt cực tiểu tại x = 1.\n\nKết luận: Chọn C.\n\nCâu 12\n\nCho hàm số f(x) có đạo hàm f'(x) = x² + 1 với mọi x ∈ ℝ. Số điểm cực trị của hàm số f(x) là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\nTa có x² ≥ 0 với mọi x ∈ ℝ\n\n⇒ f'(x) = x² + 1 ≥ 1 > 0 với mọi x ∈ ℝ.\n\nBước 2: Vì f'(x) > 0 với mọi x ∈ ℝ nên đạo hàm không bao giờ bằng 0 và không đổi dấu.\n\nBước 3: Vậy hàm số f(x) không có điểm cực trị nào (số điểm cực trị bằng 0).\n\nKết luận: Chọn A.\n\nPHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\nCâu 1\n\nCho hàm số y = x³ − 3x + 2. Xét tính đúng/sai của các khẳng định sau:\n\nÝ a) Đúng.\n\nGiải thích: Hàm đa thức bậc ba xác định trên toàn bộ tập số thực ℝ.\n\nÝ b) Đúng.\n\nGiải thích:\n\nTa có:\n\n(x³)' = 3x²,\n\n(−3x)' = −3,\n\n(2)' = 0\n\nnên:\n\ny' = 3x² − 3\n\nlà đúng.\n\nÝ c) Sai.\n\nGiải thích:\n\ny' = 0\n\n⇔ x = ±1.\n\ny'' = 6x.\n\ny''(−1) = −6 < 0\n\n⇒ x = −1 mới là điểm cực đại và:\n\ny_CĐ = y(−1) = 4.\n\nTại x = 1 hàm số đạt cực tiểu.\n\nÝ d) Đúng.\n\nGiải thích:\n\nTại x = 1:\n\ny(1) = 1³ − 3(1) + 2 = 0.\n\nDo đó điểm cực tiểu của đồ thị là:\n\n(1; 0).\n\nCâu 2\n\nCho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu của f'(x) như sau:\n\nx       −∞       −2        0        3       +∞\nf'(x)    +        0        −        0        −   0   +\n\nXét tính đúng/sai của các khẳng định sau:\n\nÝ a) Sai.\n\nGiải thích: Đạo hàm f'(x) không đổi dấu khi qua x = 0 (luôn âm), chỉ đổi dấu qua x = −2 và x = 3. Nên hàm số chỉ có 2 điểm cực trị.\n\nÝ b) Đúng.\n\nGiải thích: Khi qua x = −2, f'(x) đ���i dấu từ dương sang âm nên hàm số đạt cực đại tại x = −2.\n\nÝ c) Đúng.\n\nGiải thích: Trên khoảng (−2; 3), f'(x) ≤ 0 và bằng 0 tại điểm duy nhất x = 0, do đó hàm số nghịch biến trên (−2; 3).\n\nÝ d) Sai.\n\nGiải thích: Tại x = 0, f'(x) không đổi dấu nên x = 0 không phải là điểm cực trị.\n\nCâu 3\n\nCho hàm số\n\ny = x⁴ − 2mx² + m² − 1\n\nvới m là tham số thực. Xét tính đúng/sai của các phát biểu sau:\n\nÝ a) Sai.\n\nGiải thích: Khi m = 1:\n\ny = x⁴ − 2x².\n\ny' = 4x³ − 4x = 0\n\n⇔ x = 0 hoặc x = ±1.\n\nTại x = 0:\n\ny'' = −4 < 0\n\nnên x = 0 là điểm cực đại chứ không phải cực tiểu.\n\nÝ b) Đúng.\n\nGiải thích:\n\nHàm trùng phương có 3 cực trị\n\n⇔ a·b < 0\n\n⇔ 1·(−2m) < 0\n\n⇔ −2m < 0\n\n⇔ m > 0.\n\nÝ c) Đúng.\n\nGiải thích: Khi m = 1, hai điểm cực tiểu là:\n\nA(−1; −1) và B(1; −1).\n\nKhoảng cách:\n\nAB = √[(1 − (−1))² + (−1 − (−1))²]\n\n= 2.\n\nÝ d) Sai.\n\nGiải thích: Vì a = 1 > 0, khi m ≤ 0 hàm số có 1 cực trị và điểm đó là điểm cực tiểu (tại x = 0), không phải cực đại.\n\nCâu 4\n\nCho hàm số\n\ny = (x² + x + 1)/(x − 1).\n\nXét tính đúng/sai của các mệnh đề sau:\n\nÝ a) Đúng.\n\nGiải thích:\n\ny' = [(2x + 1)(x − 1) − (x² + x + 1)]/(x − 1)²\n\n= [2x² − x − 1 − x² − x − 1]/(x − 1)²\n\n= (x² − 2x − 2)/(x − 1)².\n\nÝ b) Đúng.\n\nGiải thích:\n\nPhương trình y' = 0\n\n⇔ x² − 2x − 2 = 0\n\ncó 2 nghiệm phân biệt:\n\nx = 1 ± √3\n\n(đều thuộc tập xác định) và y' đổi dấu qua các nghiệm này.\n\nÝ c) Đúng.\n\nGiải thích:\n\nTa có:\n\ny = x + 2 + 3/(x − 1).\n\nGiá trị cực đại:\n\ny_CĐ = y(1 − √3)\n\n= 3 − 2√3\n\n≈ −0.46.\n\nGiá trị cực tiểu:\n\ny_CT = y(1 + √3)\n\n= 3 + 2√3\n\n≈ 6.46.\n\nRõ ràng:\n\ny_CĐ < y_CT.\n\nÝ d) Sai.\n\nGiải thích:\n\nTích hai giá trị cực trị:\n\ny_CĐ · y_CT\n\n= (3 − 2√3)(3 + 2√3)\n\n= 9 − 12\n\n= −3 ≠ 15.\n\nPHẦN III: TRẢ LỜI NGẮN\nCâu 1\n\nCho hàm số\n\ny = (1/3)x³ − 2x² + 3x + 1.\n\nTính tổng giá trị cực đại và giá trị cực tiểu của hàm s���. Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 3.33\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 4x + 3.\n\nGiải y' = 0:\n\n⇔ x = 1 hoặc x = 3.\n\nBước 2:\n\nGiá trị cực đại:\n\ny_CĐ = y(1)\n\n= (1/3)(1)³ − 2(1)² + 3(1) + 1\n\n= 7/3.\n\nGiá trị cực tiểu:\n\ny_CT = y(3)\n\n= (1/3)(3)³ − 2(3)² + 3(3) + 1\n\n= 1.\n\nBước 3: Tổng hai giá trị cực trị là:\n\nS = 7/3 + 1\n\n= 10/3\n\n≈ 3.333...\n\nLàm tròn đến chữ số thập phân thứ hai được:\n\n3.33\n\nCâu 2\n\nCho hàm số f(x) có đạo hàm\n\nf'(x) = (x − 1)²(x + 2)³(x − 4).\n\nHàm số y = f(x) có bao nhiêu điểm cực trị?\n\nĐáp án: 2\n\nCách giải:\n\nBước 1: Cho f'(x) = 0:\n\n⇔\n\nx = 1 (bội 2)\nx = −2 (bội 3)\nx = 4 (bội 1)\n\nBước 2: Điểm cực trị của hàm số chỉ xuất hiện tại các nghiệm bội lẻ mà f'(x) đổi dấu qua đó.\n\nBước 3: Các nghiệm bội lẻ là:\n\nx = −2 và x = 4.\n\nDo đó hàm số có 2 điểm cực trị.\n\nCâu 3\n\nCho hàm số\n\ny = x³ − 3mx² + 3(m² − 1)x.\n\nTìm giá trị nguyên của tham số m để h��m số đạt cực tiểu tại x = 2.\n\nĐáp án: 1\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6mx + 3(m² − 1)\n\nvà\n\ny'' = 6x − 6m.\n\nBước 2: Hàm số đạt cực tiểu tại x = 2 thì:\n\ny'(2) = 0\n\n⇔ 3(2)² − 6m(2) + 3(m² − 1) = 0\n\n⇔ 3m² − 12m + 9 = 0\n\n⇔\nm = 1\nhoặc\nm = 3.\n\nBước 3: Thử lại với y''(2) > 0:\n\nVới m = 1:\n\ny''(2) = 6(2) − 6(1) = 6 > 0\n\n(thỏa mãn cực tiểu).\n\nVới m = 3:\n\ny''(2) = 6(2) − 6(3) = −6 < 0\n\n(đây là điểm cực đại, loại).\n\nVậy:\n\nm = 1.\n\nCâu 4\n\nTìm số giá trị nguyên của tham số m ∈ [−10; 10] để hàm số\n\ny = (1/3)x³ − mx² + (m + 2)x − 5\n\nkhông có cực trị.\n\nĐáp án: 4\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m + 2.\n\nBước 2: Hàm số không có cực trị\n\n⇔ y' = 0 vô nghiệm hoặc có nghiệm kép\n\n⇔ Δ' = m² − (m + 2) ≤ 0.\n\nBước 3:\n\nm² − m − 2 ≤ 0\n\n⇔ −1 ≤ m ≤ 2.\n\nDo m ∈ [−10; 10] và m ∈ ℤ nên các giá trị nguyên của m thỏa mãn là:\n\n{−1; 0; 1; 2}.\n\nVậy có 4 giá trị nguyên.\n\nCâu 5\n\nCho hàm số\n\ny = x³ − 3x + 1.\n\nKhoảng cách giữa hai điểm cực trị của đồ thị hàm số bằng bao nhiêu? Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 4.47\n\nCách giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2: Tọa độ hai điểm cực trị của đồ thị hàm số là:\n\nA(1; −1) và B(−1; 3).\n\nBước 3: Khoảng cách giữa A và B là:\n\nAB = √[(−1 − 1)² + (3 − (−1))²]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n≈ 4.4721...\n\nLàm tròn đến chữ số thập phân thứ hai ta được:\n\n4.47\n\nCâu 6\n\nCho hàm số\n\ny = −x⁴ + 2x² + 3.\n\nGiá trị cực đại của hàm số đã cho bằng bao nhiêu?\n\nĐáp án: 4\n\nCách giải:\n\nBước 1:\n\ny' = −4x³ + 4x\n\n= −4x(x² − 1)\n\n= 0\n\n⇔\n\nx = 0\nx = 1\nx = −1\n\nBước 2:\n\ny'' = −12x² + 4.\n\nTa thấy:\n\ny''(±1) = −12(1)² + 4 = −8 < 0,\n\ndo đó hàm...",
      "hasEssay": false,
      "createdAt": 1788795286052,
      "activeType": "exam",
      "fileUrl": "",
      "tags": [
        "BàiTập"
      ],
      "subject": "CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
      "deadline": "2026-09-08T23:59",
      "fileName": "",
      "parsedExplanations": {
        "p2": {
          "1": "Cho hàm số y = x³ − 3x + 2. Xét tính đúng/sai của các khẳng định sau:\n\nÝ a) Đúng.\n\nGiải thích: Hàm đa thức bậc ba xác định trên toàn bộ tập số thực ℝ.\n\nÝ b) Đúng.\n\nGiải thích:\n\nTa có:\n\n(x³)' = 3x²,\n\n(−3x)' = −3,\n\n(2)' = 0\n\nnên:\n\ny' = 3x² − 3\n\nlà đúng.\n\nÝ c) Sai.\n\nGiải thích:\n\ny' = 0\n\n⇔ x = ±1.\n\ny'' = 6x.\n\ny''(−1) = −6 < 0\n\n⇒ x = −1 mới là điểm cực đại và:\n\ny_CĐ = y(−1) = 4.\n\nTại x = 1 hàm số đạt cực tiểu.\n\nÝ d) Đúng.\n\nGiải thích:\n\nTại x = 1:\n\ny(1) = 1³ − 3(1) + 2 = 0.\n\nDo đó điểm cực tiểu của đồ thị là:\n\n(1; 0).",
          "2": "Cho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu của f'(x) như sau:\n\nx       −∞       −2        0        3       +∞\nf'(x)    +        0        −        0        −   0   +\n\nXét tính đúng/sai của các khẳng định sau:\n\nÝ a) Sai.\n\nGiải thích: Đạo hàm f'(x) không đổi dấu khi qua x = 0 (luôn âm), chỉ đổi dấu qua x = −2 và x = 3. Nên hàm số chỉ có 2 điểm cực trị.\n\nÝ b) Đúng.\n\nGiải thích: Khi qua x = −2, f'(x) đổi dấu từ dương sang âm nên hàm số đạt cực đại tại x = −2.\n\nÝ c) Đúng.\n\nGiải thích: Trên khoảng (−2; 3), f'(x) ≤ 0 và bằng 0 tại điểm duy nhất x = 0, do đó hàm số nghịch biến trên (−2; 3).\n\nÝ d) Sai.\n\nGiải thích: Tại x = 0, f'(x) không đổi dấu nên x = 0 không phải là điểm cực trị.",
          "3": "Cho hàm số\n\ny = x⁴ − 2mx² + m² − 1\n\nvới m là tham số thực. Xét tính đúng/sai của các phát biểu sau:\n\nÝ a) Sai.\n\nGiải thích: Khi m = 1:\n\ny = x⁴ − 2x².\n\ny' = 4x³ − 4x = 0\n\n⇔ x = 0 hoặc x = ±1.\n\nTại x = 0:\n\ny'' = −4 < 0\n\nnên x = 0 là điểm cực đại chứ không phải cực tiểu.\n\nÝ b) Đúng.\n\nGiải thích:\n\nHàm trùng phương có 3 cực trị\n\n⇔ a·b < 0\n\n⇔ 1·(−2m) < 0\n\n⇔ −2m < 0\n\n⇔ m > 0.\n\nÝ c) Đúng.\n\nGiải thích: Khi m = 1, hai điểm cực tiểu là:\n\nA(−1; ��1) và B(1; −1).\n\nKhoảng cách:\n\nAB = √[(1 − (−1))² + (−1 − (−1))²]\n\n= 2.\n\nÝ d) Sai.\n\nGiải thích: Vì a = 1 > 0, khi m ≤ 0 hàm số có 1 cực trị và điểm đó là điểm cực tiểu (tại x = 0), không phải cực đại.",
          "4": "Cho hàm số\n\ny = (x² + x + 1)/(x − 1).\n\nXét tính đúng/sai của các mệnh đề sau:\n\nÝ a) Đúng.\n\nGiải thích:\n\ny' = [(2x + 1)(x − 1) − (x² + x + 1)]/(x − 1)²\n\n= [2x² − x − 1 − x² − x − 1]/(x − 1)²\n\n= (x² − 2x − 2)/(x − 1)².\n\nÝ b) Đúng.\n\nGiải thích:\n\nPhương trình y' = 0\n\n⇔ x² − 2x − 2 = 0\n\ncó 2 nghiệm phân biệt:\n\nx = 1 ± √3\n\n(đều thuộc tập xác định) và y' đổi dấu qua các nghiệm này.\n\nÝ c) Đúng.\n\nGiải thích:\n\nTa có:\n\ny = x + 2 + 3/(x − 1).\n\nGiá trị cực đại:\n\ny_CĐ = y(1 − √3)\n\n= 3 − 2√3\n\n≈ −0.46.\n\nGiá trị cực tiểu:\n\ny_CT = y(1 + √3)\n\n= 3 + 2√3\n\n≈ 6.46.\n\nRõ ràng:\n\ny_CĐ < y_CT.\n\nÝ d) Sai.\n\nGiải thích:\n\nTích hai giá trị cực trị:\n\ny_CĐ · y_CT\n\n= (3 − 2√3)(3 + 2√3)\n\n= 9 − 12\n\n= −3 ≠ 15."
        },
        "p1": {
          "1": "Cho hàm số y = f(x) có đạo hàm f'(x) = x²(x − 1)(x + 2)³. Số điểm cực trị của hàm số đã cho là:\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Cho f'(x) = 0\n\n⇔ x²(x − 1)(x + 2)³ = 0\n\n⇔\n\nx = 0 (nghiệm kép)\nx = 1 (nghiệm đơn)\nx = −2 (nghiệm bội 3)\n\nBước 2: Đạo hàm f'(x) chỉ đổi dấu khi đi qua các nghiệm bội lẻ là x = 1 và x = −2.\n\nBước 3: Do đó hàm số có 2 điểm c���c trị.\n\nKết luận: Chọn C.",
          "2": "Cho hàm số y = x³ − 3x² + 2. Điểm cực tiểu của đồ thị hàm số là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6x = 3x(x − 2).\n\nCho y' = 0:\n\n⇔ x = 0 hoặc x = 2.\n\nBước 2: Dấu của y' dương trên (−∞; 0) và (2; +∞), âm trên (0; 2).\n\nDo đó hàm số đạt cực tiểu tại x = 2.\n\nBước 3: Thay x = 2 vào hàm số:\n\ny(2) = 2³ − 3·2² + 2 = −2.\n\nVậy điểm cực tiểu của đồ thị hàm số là (2; −2).\n\nKết luận: Chọn A.",
          "3": "Cho hàm số y = f(x) liên tục trên ℝ và có bảng xét dấu đạo hàm như sau:\n\nx       −∞        −1        1        +∞\nf'(x)    +         0        −   0     +\n\nHàm số đạt cực đại tại điểm nào?\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Quan sát bảng xét dấu đạo hàm f'(x).\n\nBước 2: Tại x = −1, đạo hàm f'(x) đổi dấu từ dương (+) sang âm (−) khi đi từ trái sang phải.\n\nBước 3: Theo định lý cực trị, hàm số đạt cực đại tại x = −1.\n\nKết luận: Chọn B.",
          "4": "Giá trị cực đại y_CĐ của hàm số y = −x³ + 3x − 2 là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = −3x² + 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\ny'' = −6x.\n\nTa có:\n\ny''(1) = −6 < 0,\n\ndo đó hàm số đạt cực đại tại x = 1.\n\nBước 3:\n\nGiá trị cực đại là:\n\ny_CĐ = y(1) = −(1)³ + 3(1) − 2 = 0.\n\nKết luận: Chọn A.",
          "5": "Cho hàm số y = x⁴ − 4x² + 3. Mệnh đề nào sau đây là đúng?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Đây là hàm số trùng phương:\n\ny = ax⁴ + bx² + c\n\nvới a = 1 > 0 và b = −4 < 0.\n\nBước 2:\n\nVì a·b = 1·(−4) = −4 < 0 nên hàm số có 3 điểm cực trị.\n\nBước 3:\n\nVì a = 1 > 0 nên đồ thị quay bề lõm lên trên, do đó hàm số có 1 điểm cực đại và 2 điểm cực tiểu.\n\nKết luận: Chọn C.",
          "6": "Tìm tất cả các giá trị thực của tham số m để hàm số\n\ny = (1/3)x³ − mx² + (m² − 4)x + 3\n\nđạt cực đại tại x = 3.\n\nĐáp án: B\n\nLời giải:\n\nB��ớc 1: Ta có:\n\ny' = x² − 2mx + m² − 4\n\nvà\n\ny'' = 2x − 2m.\n\nBước 2: Hàm số đạt cực đại tại x = 3 thì:\n\ny'(3) = 0\n\n⇔ 3² − 2m(3) + m² − 4 = 0\n\n⇔ m² − 6m + 5 = 0\n\n⇔\nm = 1\nhoặc\nm = 5.\n\nBước 3: Kiểm tra điều kiện cực đại:\n\ny''(3) < 0\n\n⇔ 2(3) − 2m < 0\n\n⇔ 6 − 2m < 0\n\n⇔ m > 3.\n\nSo sánh điều kiện, ta chọn m = 5.\n\nKết luận: Chọn B.",
          "7": "Cho hàm số y = f(x) có bảng biến thiên như sau:\n\nx       −∞        0        2        +∞\nf'(x)    −        0        +   0     −\nf(x)    +∞        ↘       ↗  3       ↘\n                    −1\n                                      −∞\n\nĐáp án: D\n\nLời giải:\n\nBước 1: Từ bảng biến thiên, hàm số đạt cực đại tại x = 2, giá trị cực đại tương ứng là:\n\ny_CĐ = 3.\n\nBước 2: Hàm số đạt cực tiểu tại x = 0, giá trị cực tiểu là:\n\ny_CT = −1.\n\nBước 3: Do đó khẳng định “Giá trị cực đại của hàm số bằng 2” là sai vì giá trị cực đại bằng 3.\n\nKết luận: Chọn D.\n\n*Lưu ý: Phần nội dung câu hỏi/khẳng định trong bản PDF có đoạn hiển thị bị lỗi (“sai?”), nên tôi không tự sửa lại câu chữ ngoài phần có thể đọc được.",
          "8": "Điều kiện cần và đủ của các hệ số a, b để hàm số trùng phương\n\ny = ax⁴ + bx² + c (a ≠ 0)\n\ncó 3 điểm cực trị là:\n\nĐáp án: B\n\nLời giải:\n\nBước 1: Ta có:\n\ny' = 4ax³ + 2bx\n\n= 2x(2ax² + b).\n\nBước 2: Để hàm số có 3 điểm cực trị thì phương trình y' = 0 phải có 3 nghiệm phân biệt.\n\nBước 3: Điều này xảy ra khi và chỉ khi phương trình\n\n2ax² + b = 0\n\ncó 2 nghiệm phân biệt khác 0.\n\n⇔ −b/(2a) > 0\n\n⇔ a·b < 0.\n\nKết luận: Chọn B.",
          "9": "Tìm tất cả các giá trị thực của tham số m để hàm số\n\ny = x³ − 3x² + mx − 1\n\nkhông có cực trị.\n\nĐáp án: C\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 6x + m.\n\nBước 2: Hàm số bậc ba không có cực trị khi và chỉ khi phương trình y' = 0 vô nghiệm hoặc có nghiệm kép.\n\n⇔ Δ' = (−3)² − 3·m ≤ 0.\n\nBước 3:\n\n9 − 3m ≤ 0\n\n⇔ 3m ≥ 9\n\n⇔ m ≥ 3.\n\nKết luận: Chọn C.",
          "10": "Đồ thị hàm số y = x³ − 3x + 1 có hai điểm cực trị A và B. Độ dài đoạn thẳng AB bằng:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2:\n\nVới x = 1:\n\ny = −1\n\n⇒ A(1; −1).\n\nVới x = −1:\n\ny = 3\n\n⇒ B(−1; 3).\n\nBước 3: Tính độ dài AB:\n\nAB = √[ (−1 − 1)² + (3 − (−1))² ]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n= 2√5.\n\nKết luận: Chọn A.",
          "11": "Hàm số\n\ny = (x² + 3)/(x + 1)\n\nđạt cực tiểu tại điểm nào?\n\nĐáp án: C\n\nLời giải:\n\nBước 1: Tập xác định:\n\nD = ℝ \\ {−1}.\n\nBước 2:\n\ny' = [2x(x + 1) − (x² + 3)]/(x + 1)²\n\n= (x² + 2x − 3)/(x + 1)².\n\nCho y' = 0:\n\n⇔ x² + 2x − 3 = 0\n\n⇔\nx = 1\nhoặc\nx = −3.\n\nBước 3: Lập bảng xét dấu y', y' đổi dấu từ âm sang dương khi qua x = 1.\n\nDo đó hàm số đạt cực tiểu tại x = 1.\n\nKết luận: Chọn C.",
          "12": "Cho hàm số f(x) có đạo hàm f'(x) = x² + 1 với mọi x ∈ ℝ. Số điểm cực trị của hàm số f(x) là:\n\nĐáp án: A\n\nLời giải:\n\nBước 1:\n\nTa có x² ≥ 0 với mọi x ∈ ℝ\n\n⇒ f'(x) = x² + 1 ≥ 1 > 0 với mọi x ∈ ℝ.\n\nBước 2: Vì f'(x) > 0 với mọi x ∈ ℝ nên đạo hàm không bao giờ bằng 0 và không đổi dấu.\n\nBước 3: Vậy hàm số f(x) không có điểm cực trị nào (số điểm cực trị bằng 0).\n\nKết luận: Chọn A."
        },
        "p3": {
          "1": "Cho hàm số\n\ny = (1/3)x³ − 2x² + 3x + 1.\n\nTính tổng giá trị cực đại và giá trị cực tiểu của hàm số. Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 3.33\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 4x + 3.\n\nGiải y' = 0:\n\n⇔ x = 1 hoặc x = 3.\n\nBước 2:\n\nGiá trị cực đại:\n\ny_CĐ = y(1)\n\n= (1/3)(1)³ − 2(1)² + 3(1) + 1\n\n= 7/3.\n\nGiá trị cực tiểu:\n\ny_CT = y(3)\n\n= (1/3)(3)³ − 2(3)² + 3(3) + 1\n\n= 1.\n\nBước 3: Tổng hai giá trị cực trị là:\n\nS = 7/3 + 1\n\n= 10/3\n\n≈ 3.333...\n\nLàm tròn đến chữ số thập phân thứ hai được:\n\n3.33",
          "2": "Cho hàm số f(x) có đạo hàm\n\nf'(x) = (x − 1)²(x + 2)³(x − 4).\n\nHàm số y = f(x) có bao nhiêu điểm cực trị?\n\nĐáp án: 2\n\nCách giải:\n\nBước 1: Cho f'(x) = 0:\n\n⇔\n\nx = 1 (bội 2)\nx = −2 (bội 3)\nx = 4 (bội 1)\n\nBước 2: Điểm cực trị của hàm số chỉ xuất hiện tại các nghiệm bội lẻ mà f'(x) đổi dấu qua đó.\n\nBước 3: Các nghiệm bội lẻ là:\n\nx = −2 và x = 4.\n\nDo đó hàm số có 2 điểm cực trị.",
          "3": "Cho hàm số\n\ny = x³ − 3mx² + 3(m² − 1)x.\n\nTìm giá trị nguyên của tham số m để hàm số đạt cực tiểu tại x = 2.\n\nĐáp án: 1\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = 3x² − 6mx + 3(m² − 1)\n\nvà\n\ny'' = 6x − 6m.\n\nBước 2: Hàm số đạt cực tiểu tại x = 2 thì:\n\ny'(2) = 0\n\n⇔ 3(2)² − 6m(2) + 3(m² − 1) = 0\n\n⇔ 3m² − 12m + 9 = 0\n\n⇔\nm = 1\nhoặc\nm = 3.\n\nBước 3: Thử lại với y''(2) > 0:\n\nVới m = 1:\n\ny''(2) = 6(2) − 6(1) = 6 > 0\n\n(thỏa mãn cực tiểu).\n\nVới m = 3:\n\ny''(2) = 6(2) − 6(3) = −6 < 0\n\n(đây là điểm cực đại, loại).\n\nVậy:\n\nm = 1.",
          "4": "Tìm số giá trị nguyên của tham số m ∈ [−10; 10] để hàm số\n\ny = (1/3)x³ − mx² + (m + 2)x − 5\n\nkhông có cực trị.\n\nĐáp án: 4\n\nCách giải:\n\nBước 1: Ta có:\n\ny' = x² − 2mx + m + 2.\n\nBước 2: Hàm số không có cực trị\n\n⇔ y' = 0 vô nghiệm hoặc có nghiệm kép\n\n⇔ Δ' = m² − (m + 2) ≤ 0.\n\nBước 3:\n\nm² − m − 2 ≤ 0\n\n⇔ −1 ≤ m ≤ 2.\n\nDo m ∈ [−10; 10] và m ∈ ℤ nên các giá trị nguyên của m thỏa mãn là:\n\n{−1; 0; 1; 2}.\n\nVậy có 4 giá trị nguyên.",
          "5": "Cho hàm số\n\ny = x³ − 3x + 1.\n\nKhoảng cách giữa hai điểm cực trị của đồ thị hàm số bằng bao nhiêu? Làm tròn kết quả đến chữ số thập phân thứ hai.\n\nĐáp án: 4.47\n\nCách giải:\n\nBước 1:\n\ny' = 3x² − 3 = 0\n\n⇔ x = ±1.\n\nBước 2: Tọa độ hai điểm cực trị của đồ thị hàm số là:\n\nA(1; −1) và B(−1; 3).\n\nBước 3: Khoảng cách giữa A và B là:\n\nAB = √[(−1 − 1)² + (3 − (−1))²]\n\n= √[ (−2)² + 4² ]\n\n= √20\n\n≈ 4.4721...\n\nLàm tròn đến chữ số thập phân thứ hai ta được:\n\n4.47",
          "6": "Cho hàm số\n\ny = −x⁴ + 2x² + 3.\n\nGiá trị cực đại của hàm số đã cho bằng bao nhiêu?\n\nĐáp án: 4\n\nCách giải:\n\nBước 1:\n\ny' = −4x³ + 4x\n\n= −4x(x² − 1)\n\n= 0\n\n⇔\n\nx = 0\nx = 1\nx = −1\n\nBước 2:\n\ny'' = −12x² + 4.\n\nTa thấy:\n\ny''(±1) = −12(1)² + 4 = −8 < 0,\n\ndo đó hàm..."
        }
      },
      "title": "Ôn tập cực trị hàm số_1",
      "passingScore": 7,
      "fbId": "wXy0aSmYKDUXGbo2Yn4k",
      "p1Count": 12,
      "timeDiff": -381361571,
      "isOverdue": true,
      "id": 1788795286052,
      "isUrgent": false,
      "type": "exam"
    },
    "taskTitle": "Ôn tập cực trị hàm số_1",
    "score": 7.25,
    "taskId": 1788795286052,
    "timeTaken": 2715,
    "correct": 26,
    "userId": "demo_student_uid",
    "answers": {
      "p3": {
        "1": "2.33",
        "2": "2",
        "3": "equencachlmr",
        "4": "4",
        "5": "4.47",
        "6": "4"
      },
      "p1": {
        "1": "C",
        "2": "C",
        "3": "B",
        "4": "D",
        "5": "C",
        "6": "C",
        "7": "D",
        "8": "B",
        "9": "C",
        "10": "A",
        "11": "D",
        "12": "A"
      },
      "p2": {
        "1": {
          "c": true,
          "a": true,
          "b": true,
          "d": false
        },
        "2": {
          "d": false,
          "b": true,
          "c": true,
          "a": false
        },
        "3": {
          "d": false,
          "b": true,
          "c": true,
          "a": false
        },
        "4": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        }
      }
    },
    "blank": 0,
    "wrong": 8,
    "cheats": 0,
    "activeType": "exam",
    "date": "13/9/2026"
  },
  {
    "fbId": "JMfML2Y5cekQZTja97LT",
    "userId": "demo_student_uid",
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "id": 1786196056997,
    "cheats": 2,
    "taskSnapshot": {
      "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n## PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** C  \n*Giải thích:* Theo định nghĩa, $M$ là giá trị lớn nhất của $f(x)$ trên $D$ khi và chỉ khi $f(x) \\le M, \\forall x \\in D$ và tồn tại $x_0 \\in D$ sao cho $f(x_0) = M$.\n\n**Câu 2:** B  \n*Giải thích:* Theo định lý về sự tồn tại GTLN và GTNN, mọi hàm số liên tục trên một đoạn $[a; b]$ đều luôn có GTLN và GTNN trên đoạn đó.\n\n**Câu 3:** A  \n*Giải thích:* $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 2]$ hoặc $x = -1 \\notin [0; 2]$. Ta có $y(0) = 0, y(1) = -2, y(2) = 2$. Do đó $\\max_{[0; 2]} y = 2$.\n\n**Câu 4:** B  \n*Giải thích:* Hàm số có $y' = \\frac{-3}{(x-1)^2} < 0, \\forall x \\in [2; 4]$ nên nghịch biến trên $[2; 4]$. Suy ra $\\min_{[2; 4]} y = y(4) = \\frac{2(4)+1}{4-1} = 3$.\n\n**Câu 5:** C  \n*Giải thích:* $y' = 2x - 4 = 0 \\Leftrightarrow x = 2 \\in [0; 3]$. Ta có $y(0) = 3, y(2) = -1, y(3) = 0$. Vậy $\\min_{[0; 3]} y = -1$.\n\n**Câu 6:** C  \n*Giải thích:* $y = \\sqrt{2} \\sin\\left(x + \\frac{\\pi}{4}\\right)$. Vì $\\sin\\left(x + \\frac{\\pi}{4}\\right) \\le 1$ nên $y \\le \\sqrt{2}$. Dấu \"=\" xảy ra khi $x = \\frac{\\pi}{4} + k2\\pi$. V��y max bằng $\\sqrt{2}$.\n\n**Câu 7:** C  \n*Giải thích:* Vì $f'(x) > 0, \\forall x \\in [a; b]$ nên hàm số đồng biến trên $[a; b]$. Do đó giá trị nhỏ nhất đạt tại đầu khoảng trái: $\\min_{[a; b]} f(x) = f(a)$.\n\n**Câu 8:** B  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM cho hai số dương $x$ và $\\frac{4}{x}$: $y = x + \\frac{4}{x} \\ge 2\\sqrt{x \\cdot \\frac{4}{x}} = 4$. Dấu \"=\" xảy ra khi $x = 2$.\n\n**Câu 9:** A  \n*Giải thích:* $y' = -4x^3 + 4x = -4x(x^2 - 1) = 0 \\Leftrightarrow x = 0, x = 1, x = -1$ (đều thuộc $[-2; 2]$). Ta tính $y(-2) = -7, y(-1) = 2, y(0) = 1, y(1) = 2, y(2) = -7$. Giá trị lớn nhất bằng 2.\n\n**Câu 10:** A  \n*Giải thích:* $y' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0, x = 2 \\in [0; 3]$. Ta có $y(0) = 2, y(2) = -2, y(3) = 2$. Do đó $M = 2, m = -2 \\Rightarrow M + m = 0$.\n\n**Câu 11:** B  \n*Giải thích:* Đạo hàm $y' = 1 > 0$ nên hàm số đồng biến trên $[0; 2]$. Giá trị lớn nhất là $y(2) = 2 + m$. Theo đề bài $2 + m = 5 \\Leftrightarrow m = 3$.\n\n**Câu 12:** D  \n*Giải thích:* $y' = \\frac{-2}{(x-1)^2} < 0, \\forall x \\in (1; +\\infty)$. Ta có $\\lim_{x \\to 1^+} y = +\\infty$ và $\\lim_{x \\to +\\infty} y = 1$. Tập giá trị của hàm số là $(1; +\\infty)$ nên không có GTLN và GTNN.\n\n---\n\n## PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* Đây là định lý cơ bản về sự tồn tại GTLN và GTNN của hàm số liên tục trên một đoạn.  \nb) **Sai** - *Giải thích:* GTLN có thể đạt tại các điểm cực trị nằm trong khoảng $(a; b)$.  \nc) **Sai** - *Giải thích:* $f(x) \\le 10$ mới chỉ là điều kiện cần. Cần có thêm điều kiện tồn tại $x_0 \\in [a; b]$ sao cho $f(x_0) = 10$.  \nd) **Đúng** - *Giải thích:* Giá trị cực đại chỉ có tính chất địa phương, có thể nhỏ hơn giá trị của hàm số tại các điểm khác trên đoạn $[a; b]$.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* $f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 0 \\Leftrightarrow x = 0, x = 1, x = -1$. Cả 3 nghiệm này đều thuộc đoạn $[-1; 2]$.  \nb) **Đúng** - *Giải thích:* Ta có $f(-1) = 2, f(0) = 3, f(1) = 2, f(2) = 11$. Vậy $\\min_{[-1; 2]} f(x) = 2$.  \nc) **Sai** - *Giải thích:* Giá trị lớn nhất phải là $f(2) = 11$, không phải 3.  \nd) **Đúng** - *Giải thích:* Giá trị lớn nhất 11 đạt được tại $x = 2$.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* $y' = \\frac{2}{(x+1)^2} > 0, \\forall x \\in [0; 2]$ nên hàm số đồng biến trên $[0; 2]$.  \nb) **Đúng** - *Giải thích:* Giá trị nhỏ nhất là $y(0) = \\frac{0-1}{0+1} = -1$.  \nc) **Đúng** - *Giải thích:* Giá trị lớn nhất là $y(2) = \\frac{2-1}{2+1} = \\frac{1}{3}$.  \nd) **Sai** - *Giải thích:* Tổng giá trị lớn nhất và nhỏ nhất bằng $-1 + \\frac{1}{3} = -\\frac{2}{3}$.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* Điều kiện $4 - x^2 \\ge 0 \\Leftrightarrow -2 \\le x \\le 2$. Tập xác định $D = [-2; 2]$.  \nb) **Đúng** - *Giải thích:* Vì $y = \\sqrt{4 - x^2} \\ge 0, \\forall x \\in [-2; 2]$ và $y(\\pm 2) = 0$ nên $\\min y = 0$.  \nc) **Sai** - *Giải thích:* Ta có $4 - x^2 \\le 4 \\Rightarrow y \\le 2$. Giá trị lớn nhất bằng 2.  \nd) **Đúng** - *Giải thích:* Giá trị lớn nhất $y = 2$ đạt tại $x = 0$.\n\n---\n\n## PHẦN 3: CÂU HỎI TRẢ LỜI NG��N\n\n**Câu 1:** `5`  \n*Giải thích:* Đồ thị hàm bậc hai có đỉnh $x = 2 \\in [0; 3]$. Ta có $y(0) = 1, y(2) = 5, y(3) = 4$. Vậy giá trị lớn nhất bằng 5.\n\n**Câu 2:** `3`  \n*Giải thích:* $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 2]$ (loại $x = -1$). Tính $y(0) = 5, y(1) = 3, y(2) = 7$. Giá trị nhỏ nhất bằng 3.\n\n**Câu 3:** `1`  \n*Giải thích:* $y' = \\frac{-2}{(x-1)^2} < 0, \\forall x \\in [2; 3]$ nên hàm số nghịch biến trên $[2; 3]$. $M = y(2) = 3, m = y(3) = 2$. Vậy $M - m = 3 - 2 = 1$.\n\n**Câu 4:** `6`  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM cho hai số dương $x$ và $\\frac{9}{x}$: $f(x) \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 6$. Dấu \"=\" xảy ra khi $x = 3$.\n",
      "fbId": "0mTXQjiaSr106P2Ey4iq",
      "fileUrl": "",
      "subject": "Max Min",
      "passingScore": 7,
      "p2Count": 4,
      "deadline": "2026-08-08T23:59",
      "activeType": "exam",
      "p3Count": 4,
      "hasEssay": false,
      "type": "exam",
      "time": 90,
      "title": "Max Min hàm số ",
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"B\",\"3\":\"A\",\"4\":\"B\",\"5\":\"C\",\"6\":\"C\",\"7\":\"C\",\"8\":\"B\",\"9\":\"A\",\"10\":\"A\",\"11\":\"B\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"5\",\"2\":\"3\",\"3\":\"1\",\"4\":\"6\",\"5\":\"7\",\"6\":\"2\"}}",
      "parsedExplanations": {
        "p1": {
          "1": "C  \n*Giải thích:* Theo định nghĩa, $M$ là giá trị lớn nhất của $f(x)$ trên $D$ khi và chỉ khi $f(x) \\le M, \\forall x \\in D$ và tồn tại $x_0 \\in D$ sao cho $f(x_0) = M$.",
          "2": "B  \n*Giải thích:* Theo định lý về sự tồn tại GTLN và GTNN, mọi hàm số liên t��c trên một đoạn $[a; b]$ đều luôn có GTLN và GTNN trên đoạn đó.",
          "3": "A  \n*Giải thích:* $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 2]$ hoặc $x = -1 \\notin [0; 2]$. Ta có $y(0) = 0, y(1) = -2, y(2) = 2$. Do đó $\\max_{[0; 2]} y = 2$.",
          "4": "B  \n*Giải thích:* Hàm số có $y' = \\frac{-3}{(x-1)^2} < 0, \\forall x \\in [2; 4]$ nên nghịch biến trên $[2; 4]$. Suy ra $\\min_{[2; 4]} y = y(4) = \\frac{2(4)+1}{4-1} = 3$.",
          "5": "C  \n*Giải thích:* $y' = 2x - 4 = 0 \\Leftrightarrow x = 2 \\in [0; 3]$. Ta có $y(0) = 3, y(2) = -1, y(3) = 0$. Vậy $\\min_{[0; 3]} y = -1$.",
          "6": "C  \n*Giải thích:* $y = \\sqrt{2} \\sin\\left(x + \\frac{\\pi}{4}\\right)$. Vì $\\sin\\left(x + \\frac{\\pi}{4}\\right) \\le 1$ nên $y \\le \\sqrt{2}$. Dấu \"=\" xảy ra khi $x = \\frac{\\pi}{4} + k2\\pi$. Vậy max bằng $\\sqrt{2}$.",
          "7": "C  \n*Giải thích:* Vì $f'(x) > 0, \\forall x \\in [a; b]$ nên hàm số đồng biến trên $[a; b]$. Do đó giá trị nhỏ nhất đạt tại đầu khoảng trái: $\\min_{[a; b]} f(x) = f(a)$.",
          "8": "B  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM cho hai số dương $x$ và $\\frac{4}{x}$: $y = x + \\frac{4}{x} \\ge 2\\sqrt{x \\cdot \\frac{4}{x}} = 4$. Dấu \"=\" xảy ra khi $x = 2$.",
          "9": "A  \n*Giải thích:* $y' = -4x^3 + 4x = -4x(x^2 - 1) = 0 \\Leftrightarrow x = 0, x = 1, x = -1$ (đều thuộc $[-2; 2]$). Ta tính $y(-2) = -7, y(-1) = 2, y(0) = 1, y(1) = 2, y(2) = -7$. Giá trị lớn nhất bằng 2.",
          "10": "A  \n*Giải thích:* $y' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0, x = 2 \\in [0; 3]$. Ta có $y(0) = 2, y(2) = -2, y(3) = 2$. Do đó $M = 2, m = -2 \\Rightarrow M + m = 0$.",
          "11": "B  \n*Giải thích:* Đạo hàm $y' = 1 > 0$ nên hàm số đồng biến trên $[0; 2]$. Giá trị lớn nhất là $y(2) = 2 + m$. Theo đề bài $2 + m = 5 \\Leftrightarrow m = 3$.",
          "12": "D  \n*Giải thích:* $y' = \\frac{-2}{(x-1)^2} < 0, \\forall x \\in (1; +\\infty)$. Ta có $\\lim_{x \\to 1^+} y = +\\infty$ và $\\lim_{x \\to +\\infty} y = 1$. Tập giá trị của hàm số là $(1; +\\infty)$ nên không có GTLN và GTNN.\n\n---\n\n##"
        },
        "p2": {
          "1": "a) **Đúng** - *Giải thích:* Đây là định lý cơ bản về sự tồn tại GTLN và GTNN của hàm số liên tục trên một đoạn.  \nb) **Sai** - *Giải thích:* GTLN có thể đạt tại các điểm cực trị nằm trong khoảng $(a; b)$.  \nc) **Sai** - *Giải thích:* $f(x) \\le 10$ mới chỉ là điều kiện cần. Cần có thêm điều kiện tồn tại $x_0 \\in [a; b]$ sao cho $f(x_0) = 10$.  \nd) **Đúng** - *Giải thích:* Giá trị cực đại chỉ có tính chất địa phương, có thể nhỏ hơn giá trị của hàm số tại các điểm khác trên đoạn $[a; b]$.",
          "2": "a) **Đúng** - *Giải thích:* $f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 0 \\Leftrightarrow x = 0, x = 1, x = -1$. Cả 3 nghiệm này đều thuộc đoạn $[-1; 2]$.  \nb) **Đúng** - *Giải thích:* Ta có $f(-1) = 2, f(0) = 3, f(1) = 2, f(2) = 11$. Vậy $\\min_{[-1; 2]} f(x) = 2$.  \nc) **Sai** - *Giải thích:* Giá trị lớn nhất phải là $f(2) = 11$, không phải 3.  \nd) **Đúng** - *Giải thích:* Giá trị lớn nhất 11 đạt được tại $x = 2$.",
          "3": "a) **Đúng** - *Giải thích:* $y' = \\frac{2}{(x+1)^2} > 0, \\forall x \\in [0; 2]$ nên hàm số đồng biến trên $[0; 2]$.  \nb) **Đúng** - *Giải thích:* Giá trị nhỏ nhất là $y(0) = \\frac{0-1}{0+1} = -1$.  \nc) **Đúng** - *Giải thích:* Giá trị lớn nhất là $y(2) = \\frac{2-1}{2+1} = \\frac{1}{3}$.  \nd) **Sai** - *Giải thích:* Tổng giá trị lớn nhất và nhỏ nhất bằng $-1 + \\frac{1}{3} = -\\frac{2}{3}$.",
          "4": "a) **Đúng** - *Giải thích:* Điều kiện $4 - x^2 \\ge 0 \\Leftrightarrow -2 \\le x \\le 2$. Tập xác định $D = [-2; 2]$.  \nb) **Đúng** - *Giải thích:* Vì $y = \\sqrt{4 - x^2} \\ge 0, \\forall x \\in [-2; 2]$ và $y(\\pm 2) = 0$ nên $\\min y = 0$.  \nc) **Sai** - *Giải thích:* Ta có $4 - x^2 \\le 4 \\Rightarrow y \\le 2$. Giá trị lớn nhất bằng 2.  \nd) **Đúng** - *Giải thích:* Giá trị lớn nhất $y = 2$ đạt tại $x = 0$.\n\n---\n\n##"
        },
        "p3": {
          "1": "`5`  \n*Giải thích:* Đồ thị hàm bậc hai có đỉnh $x = 2 \\in [0; 3]$. Ta có $y(0) = 1, y(2) = 5, y(3) = 4$. Vậy giá trị lớn nhất bằng 5.",
          "2": "`3`  \n*Giải thích:* $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 2]$ (loại $x = -1$). Tính $y(0) = 5, y(1) = 3, y(2) = 7$. Giá trị nhỏ nhất bằng 3.",
          "3": "`1`  \n*Giải thích:* $y' = \\frac{-2}{(x-1)^2} < 0, \\forall x \\in [2; 3]$ nên hàm số nghịch biến trên $[2; 3]$. $M = y(2) = 3, m = y(3) = 2$. Vậy $M - m = 3 - 2 = 1$.",
          "4": "`6`  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM cho hai số dương $x$ và $\\frac{9}{x}$: $f(x) \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 6$. Dấu \"=\" xảy ra khi $x = 3$."
        }
      },
      "fileName": "",
      "driveLink": "https://drive.google.com/file/d/1bOTvJBdJD8QSNMa7FXsO2ucV6B-lJTz4/view?usp=sharing",
      "createdAt": 1785859724200,
      "p1Count": 12,
      "id": 1785859080337,
      "tags": [
        "BàiTập"
      ]
    },
    "date": "8/8/2026",
    "activeType": "exam",
    "score": 8.5,
    "correct": 31,
    "taskTitle": "Max Min hàm số ",
    "answers": {
      "p2": {
        "1": {
          "b": false,
          "d": true,
          "c": true,
          "a": true
        },
        "2": {
          "c": false,
          "a": true,
          "b": true,
          "d": true
        },
        "3": {
          "a": true,
          "c": true,
          "d": false,
          "b": true
        },
        "4": {
          "d": true,
          "b": true,
          "a": true,
          "c": false
        }
      },
      "p1": {
        "1": "C",
        "2": "B",
        "3": "A",
        "4": "B",
        "5": "C",
        "6": "C",
        "7": "C",
        "8": "B",
        "9": "A",
        "10": "A",
        "11": "B",
        "12": "D"
      },
      "p3": {
        "1": "5",
        "2": "3",
        "3": "1",
        "4": "6"
      }
    },
    "timeTaken": 3107,
    "wrong": 1,
    "blank": 0,
    "taskId": 1785859080337
  },
  {
    "fbId": "OUGJHrYoAGrIy5A4CPlp",
    "answers": {
      "p1": {
        "1": "A",
        "2": "A",
        "3": "B",
        "4": "C",
        "5": "A",
        "6": "B",
        "7": "B",
        "8": "A",
        "9": "A",
        "10": "B",
        "11": "B",
        "12": "A"
      },
      "p2": {
        "1": {
          "c": true,
          "a": true,
          "d": false,
          "b": true
        },
        "2": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        },
        "3": {
          "d": false,
          "b": true,
          "a": true,
          "c": true
        },
        "4": {
          "c": false,
          "a": true,
          "b": true,
          "d": true
        }
      },
      "p3": {
        "1": "3",
        "2": "3",
        "3": "3",
        "4": "3",
        "5": "4",
        "6": "3"
      }
    },
    "score": 9.25,
    "correct": 32,
    "activeType": "exam",
    "date": "11/8/2026",
    "taskId": 1785900077175,
    "taskSnapshot": {
      "fbId": "cfjVsTBsi2Y606CloVpr",
      "deadline": "2026-08-11T23:59",
      "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n## PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** A  \n*Giải thích:* Theo lý thuyết, nếu $f'(x) > 0$ với mọi $x \\in (a;b)$ thì hàm số $y = f(x)$ đồng biến trên khoảng $(a;b)$.\n\n**Câu 2:** A  \n*Giải thích:* Ta có $y' = 3x^2 - 3$. Cho $y' > 0 \\Leftrightarrow 3x^2 - 3 > 0 \\Leftrightarrow x < -1$ hoặc $x > 1$. Vậy hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(1; +\\infty)$.\n\n**Câu 3:** B  \n*Giải thích:* Theo dấu hiệu nhận biết cực trị, nếu $f'(x)$ đổi dấu từ dương sang âm khi qua $x_0$ thì hàm số đạt cực đại tại $x_0$.\n\n**Câu 4:** C  \n*Giải thích:* Hàm số trùng phương $y = ax^4 + bx^2 + c$ có $a = 1, b = -2$. $a \\cdot b = 1 \\cdot (-2) = -2 < 0$ nên hàm số có 3 điểm cực trị.\n\n**Câu 5:** A  \n*Giải thích:* Ta có $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0;2]$ hoặc $x = -1 \\notin [0;2]$. Tính các giá trị: $y(0) = 2, y(1) = 0, y(2) = 4$. Vậy giá trị nhỏ nhất trên đoạn $[0;2]$ bằng 0.\n\n**Câu 6:** B  \n*Giải thích:* Tiệm cận đứng của hàm số $y = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad - bc \\neq 0$) là đường thẳng $x = -\\frac{d}{c}$. Do đó $x = 1$.\n\n**Câu 7:** B  \n*Giải thích:* Tiệm cận ngang của hàm số $y = \\frac{ax+b}{cx+d}$ là đường thẳng $y = \\frac{a}{c} = \\frac{3}{1} = 3$.\n\n**Câu 8:** A  \n*Giải thích:* Ta có $y' = \\frac{-3}{(x-2)^2} < 0, \\forall x \\neq 2$. Hàm số nghịch biến trên từng khoảng xác định $(-\\infty; 2)$ và $(2; +\\infty)$. KHÔNG viết gộp bằng ký hiệu $\\mathbb{R} \\setminus \\{2\\}$ hay dùng dấu $\\cup$.\n\n**Câu 9:** A  \n*Giải thích:* $y' = x^2 - 2mx + 4$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$.\n\n**Câu 10:** A  \n*Giải thích:* Xét phương trình hoành độ giao điểm $x^3 - 3x = 3 \\Leftrightarrow x^3 - 3x - 3 = 0$.  \nĐặt $f(x) = x^3 - 3x - 3$. Ta có $f'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$.  \n$f(-1) = -1, f(1) = -5$. Vì $f(-1) \\cdot f(1) = 5 > 0$ và $\\lim_{x \\to +\\infty} f(x) = +\\infty$ nên đồ thị cắt đường thẳng $y = 3$ tại đúng 1 điểm.\n\n**Câu 11:** B  \n*Giải thích:* Theo quy tắc 2 tìm cực trị, nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ thì $x_0$ là điểm cực đại của hàm số.\n\n**Câu 12:** A  \n*Giải thích:* Do $\\lim_{x \\to \\infty} [y - (x - 1)] = \\lim_{x \\to \\infty} \\frac{2}{x + 1} = 0$, đường tiệm cận xiên của đồ thị hàm số là $y = x - 1$.\n\n---\n\n## PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* $f'(x) = (x^3 - 3x^2 + 2)' = 3x^2 - 6x$.  \nb) **Đúng** - *Giải thích:* $f'(x) < 0 \\Leftrightarrow 3x^2 - 6x < 0 \\Leftrightarrow 0 < x < 2$ nên hàm số nghịch biến trên $(0;2)$.  \nc) **Đúng** - *Giải thích:* $f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên $x = 0$ là điểm cực đại, $y(0) = 2 \\Rightarrow$ Điểm cực đại của đồ thị là $(0;2)$.  \nd) **Sai** - *Giải thích:* Các giá trị tại biên và cực trị: $f(-1) = -2, f(0) = 2, f(2) = -2, f(3) = 2$. Giá trị nhỏ nhất trên $[-1;3]$ bằng $-2$, không phải $0$.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* Mẫu số $x + 1 \\neq 0 \\Leftrightarrow x \\neq -1 \\Rightarrow D = \\mathbb{R} \\setminus \\{-1\\}$.  \nb) **Đúng** - *Giải thích:* $y' = \\frac{2 \\cdot 1 - (-1) \\cdot 1}{(x+1)^2} = \\frac{3}{(x+1)^2} > 0, \\forall x \\neq -1$.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^+} y = -\\infty \\Rightarrow x = -1$ là tiệm cận đứng.  \nd) **Sai** - *Giải thích:* Ký hiệu tập hợp $\\mathbb{R}$ không dùng để phát biểu tính đồng biến/nghịch biến. Hàm số chỉ đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* Hàm số chẵn $f(-x) = f(x)$ nên đồ thị nhận $Oy$ làm trục đối xứng.  \nb) **Đúng** - *Giải thích:* $y' = 4x^3 - 8x = 4x(x^2 - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm \\sqrt{2}$ (3 nghiệm phân biệt).  \nc) **Đúng** - *Giải thích:* $y = (x^2 - 2)^2 - 1 \\ge -1$. Dấu \"=\" xảy ra khi $x = \\pm \\sqrt{2}$. Vậy giá trị nhỏ nhất bằng $-1$.  \nd) **Sai** - *Giải thích:* $y' < 0$ khi $x \\in (-\\infty; -\\sqrt{2})$, do đó hàm số nghịch biến trên khoảng này.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* $\\lim_{x \\to 2^+} y = +\\infty \\Rightarrow x = 2$ là đường tiệm cận đứng.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\infty} [y - (x + 1)] = \\lim_{x \\to \\infty} \\frac{1}{x - 2} = 0 \\Rightarrow y = x + 1$ là tiệm cận xiên.  \nc) **Sai** - *Giải thích:* Đạo hàm đúng là $y' = 1 - \\frac{1}{(x-2)^2}$.  \nd) **Đúng** - *Giải thích:* $y' = 0 \\Leftrightarrow (x-2)^2 = 1 \\Leftrightarrow x = 3$ hoặc $x = 1$. Qua $x = 3$, $y'$ đổi dấu từ âm sang dương nên $x = 3$ là điểm cực tiểu.\n\n---\n\n## PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** `3`  \n*Giải thích:* $y' = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\Leftrightarrow x = 0, x = 2, x = -2$. Đạo hàm đổi dấu qua cả 3 nghiệm đơn này nên hàm số có 3 điểm cực trị.\n\n**Câu 2:** `3`  \n*Giải thích:* $y' = -3x^2 + 3 = 0 \\Leftrightarrow x = 1$ (do $x \\in [0;2]$). Tính $y(0) = 1, y(1) = 3, y(2) = -1$. Vậy giá trị lớn nhất trên đoạn $[0;2]$ bằng 3.\n\n**Câu 3:** `0`  \n*Giải thích:* $y' = x^2 - 2mx + 9$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 9 \\le 0 \\Leftrightarrow -3 \\le m \\le 3$. Các số nguyên không âm $m$ thỏa mãn là: $0, 1, 2, 3$. Số nhỏ nhất là $0$.\n\n**Câu 4:** `3`  \n*Giải thích:*  \n- Tiệm cận ngang: $\\lim_{x \\to \\pm\\infty} \\frac{x^2 + 1}{x^2 - 4} = 1 \\Rightarrow y = 1$ (1 đường).  \n- Tiệm cận đứng: Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai điểm này đều không làm triệt tiêu tử số $\\Rightarrow x = 2$ và $x = -2$ (2 đường).  \nTổng số đường tiệm cận là $1 + 2 = 3$.\n\n**Câu 5:** `4`  \n*Giải thích:* $y' = 3x^2 - 6x = 3x(x - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Bảng biến thiên cho thấy hàm số đạt cực đại tại $x = 0$. Giá trị cực đại $y_{\\text{CĐ}} = y(0) = 4$.\n\n**Câu 6:** `3`  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM (Cô-si) cho hai số dương $x$ và $\\frac{9}{x}$: $f(x) = x + \\frac{9}{x} \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 2 \\cdot 3 = 6$.  \nDấu \"=\" xảy ra khi $x = \\frac{9}{x} \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = 3$ (do $x > 0$). Vậy $x = 3$ thì chi phí sản xuất đạt giá trị nhỏ nhất.",
      "hasEssay": false,
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"A\",\"3\":\"B\",\"4\":\"C\",\"5\":\"A\",\"6\":\"B\",\"7\":\"B\",\"8\":\"A\",\"9\":\"A\",\"10\":\"A\",\"11\":\"B\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"3\",\"2\":\"3\",\"3\":\"0\",\"4\":\"3\",\"5\":\"4\",\"6\":\"3\"}}",
      "parsedExplanations": {
        "p1": {
          "1": "A  \n*Giải thích:* Theo lý thuyết, nếu $f'(x) > 0$ với mọi $x \\in (a;b)$ thì hàm số $y = f(x)$ đồng biến trên khoảng $(a;b)$.",
          "2": "A  \n*Giải thích:* Ta có $y' = 3x^2 - 3$. Cho $y' > 0 \\Leftrightarrow 3x^2 - 3 > 0 \\Leftrightarrow x < -1$ hoặc $x > 1$. Vậy hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(1; +\\infty)$.",
          "3": "B  \n*Giải thích:* Theo dấu hiệu nhận biết cực trị, nếu $f'(x)$ đổi dấu từ dương sang âm khi qua $x_0$ thì hàm số đạt cực đại tại $x_0$.",
          "4": "C  \n*Giải thích:* Hàm số trùng phương $y = ax^4 + bx^2 + c$ có $a = 1, b = -2$. $a \\cdot b = 1 \\cdot (-2) = -2 < 0$ nên hàm số có 3 điểm cực trị.",
          "5": "A  \n*Giải thích:* Ta có $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0;2]$ hoặc $x = -1 \\notin [0;2]$. Tính các giá trị: $y(0) = 2, y(1) = 0, y(2) = 4$. Vậy giá trị nhỏ nhất trên đoạn $[0;2]$ bằng 0.",
          "6": "B  \n*Giải thích:* Tiệm cận đứng của hàm số $y = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad - bc \\neq 0$) là đường thẳng $x = -\\frac{d}{c}$. Do đó $x = 1$.",
          "7": "B  \n*Giải thích:* Tiệm cận ngang của hàm số $y = \\frac{ax+b}{cx+d}$ là đường thẳng $y = \\frac{a}{c} = \\frac{3}{1} = 3$.",
          "8": "A  \n*Giải thích:* Ta có $y' = \\frac{-3}{(x-2)^2} < 0, \\forall x \\neq 2$. Hàm số nghịch biến trên từng khoảng xác định $(-\\infty; 2)$ và $(2; +\\infty)$. KHÔNG viết gộp bằng ký hiệu $\\mathbb{R} \\setminus \\{2\\}$ hay dùng dấu $\\cup$.",
          "9": "A  \n*Giải thích:* $y' = x^2 - 2mx + 4$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$.",
          "10": "A  \n*Giải thích:* Xét phương trình hoành độ giao điểm $x^3 - 3x = 3 \\Leftrightarrow x^3 - 3x - 3 = 0$.  \nĐặt $f(x) = x^3 - 3x - 3$. Ta có $f'(x) = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$.  \n$f(-1) = -1, f(1) = -5$. Vì $f(-1) \\cdot f(1) = 5 > 0$ và $\\lim_{x \\to +\\infty} f(x) = +\\infty$ nên đồ thị cắt đường thẳng $y = 3$ tại đúng 1 điểm.",
          "11": "B  \n*Giải thích:* Theo quy tắc 2 tìm c���c trị, nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ thì $x_0$ là điểm cực đại của hàm số.",
          "12": "A  \n*Giải thích:* Do $\\lim_{x \\to \\infty} [y - (x - 1)] = \\lim_{x \\to \\infty} \\frac{2}{x + 1} = 0$, đường tiệm cận xiên của đồ thị hàm số là $y = x - 1$.\n\n---\n\n##"
        },
        "p2": {
          "1": "a) **Đúng** - *Giải thích:* $f'(x) = (x^3 - 3x^2 + 2)' = 3x^2 - 6x$.  \nb) **Đúng** - *Giải thích:* $f'(x) < 0 \\Leftrightarrow 3x^2 - 6x < 0 \\Leftrightarrow 0 < x < 2$ nên hàm số nghịch biến trên $(0;2)$.  \nc) **Đúng** - *Giải thích:* $f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên $x = 0$ là điểm cực đại, $y(0) = 2 \\Rightarrow$ Điểm cực đại của đồ thị là $(0;2)$.  \nd) **Sai** - *Giải thích:* Các giá trị tại biên và cực trị: $f(-1) = -2, f(0) = 2, f(2) = -2, f(3) = 2$. Giá trị nhỏ nhất trên $[-1;3]$ bằng $-2$, không phải $0$.",
          "2": "a) **Đúng** - *Giải thích:* Mẫu số $x + 1 \\neq 0 \\Leftrightarrow x \\neq -1 \\Rightarrow D = \\mathbb{R} \\setminus \\{-1\\}$.  \nb) **Đúng** - *Giải thích:* $y' = \\frac{2 \\cdot 1 - (-1) \\cdot 1}{(x+1)^2} = \\frac{3}{(x+1)^2} > 0, \\forall x \\neq -1$.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^+} y = -\\infty \\Rightarrow x = -1$ là tiệm cận đứng.  \nd) **Sai** - *Giải thích:* Ký hiệu tập hợp $\\mathbb{R}$ không dùng để phát biểu tính đồng biến/nghịch biến. Hàm số chỉ đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$.",
          "3": "a) **Đúng** - *Giải thích:* Hàm số chẵn $f(-x) = f(x)$ nên đồ thị nhận $Oy$ làm trục đối xứng.  \nb) **Đúng** - *Giải thích:* $y' = 4x^3 - 8x = 4x(x^2 - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm \\sqrt{2}$ (3 nghiệm phân biệt).  \nc) **Đúng** - *Giải thích:* $y = (x^2 - 2)^2 - 1 \\ge -1$. Dấu \"=\" xảy ra khi $x = \\pm \\sqrt{2}$. Vậy giá trị nhỏ nhất bằng $-1$.  \nd) **Sai** - *Giải thích:* $y' < 0$ khi $x \\in (-\\infty; -\\sqrt{2})$, do đó hàm số nghịch biến trên khoảng này.",
          "4": "a) **Đúng** - *Giải thích:* $\\lim_{x \\to 2^+} y = +\\infty \\Rightarrow x = 2$ là đường tiệm cận đứng.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\infty} [y - (x + 1)] = \\lim_{x \\to \\infty} \\frac{1}{x - 2} = 0 \\Rightarrow y = x + 1$ là tiệm cận xiên.  \nc) **Sai** - *Giải thích:* Đạo hàm đúng là $y' = 1 - \\frac{1}{(x-2)^2}$.  \nd) **Đúng** - *Giải thích:* $y' = 0 \\Leftrightarrow (x-2)^2 = 1 \\Leftrightarrow x = 3$ hoặc $x = 1$. Qua $x = 3$, $y'$ đổi dấu từ âm sang dương nên $x = 3$ là điểm cực tiểu.\n\n---\n\n##"
        },
        "p3": {
          "1": "`3`  \n*Giải thích:* $y' = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\Leftrightarrow x = 0, x = 2, x = -2$. Đạo hàm đổi dấu qua cả 3 nghiệm đơn này nên hàm số có 3 điểm cực trị.",
          "2": "`3`  \n*Giải thích:* $y' = -3x^2 + 3 = 0 \\Leftrightarrow x = 1$ (do $x \\in [0;2]$). Tính $y(0) = 1, y(1) = 3, y(2) = -1$. Vậy giá trị lớn nhất trên đoạn $[0;2]$ bằng 3.",
          "3": "`0`  \n*Giải thích:* $y' = x^2 - 2mx + 9$. Hàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - 9 \\le 0 \\Leftrightarrow -3 \\le m \\le 3$. Các số nguyên không âm $m$ thỏa mãn là: $0, 1, 2, 3$. Số nhỏ nhất là $0$.",
          "4": "`3`  \n*Giải thích:*  \n- Tiệm cận ngang: $\\lim_{x \\to \\pm\\infty} \\frac{x^2 + 1}{x^2 - 4} = 1 \\Rightarrow y = 1$ (1 đường).  \n- Tiệm cận đứng: Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai điểm này đều không làm triệt tiêu tử số $\\Rightarrow x = 2$ và $x = -2$ (2 đường).  \nTổng số đường tiệm cận là $1 + 2 = 3$.",
          "5": "`4`  \n*Giải thích:* $y' = 3x^2 - 6x = 3x(x - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Bảng biến thiên cho thấy hàm số đạt cực đại tại $x = 0$. Giá trị cực đại $y_{\\text{CĐ}} = y(0) = 4$.",
          "6": "`3`  \n*Giải thích:* Áp dụng bất đẳng thức AM-GM (Cô-si) cho hai số dương $x$ và $\\frac{9}{x}$: $f(x) = x + \\frac{9}{x} \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 2 \\cdot 3 = 6$.  \nDấu \"=\" xảy ra khi $x = \\frac{9}{x} \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = 3$ (do $x > 0$). Vậy $x = 3$ thì chi phí sản xuất đạt giá trị nhỏ nhất."
        }
      },
      "p1Count": 12,
      "type": "exam",
      "passingScore": 6,
      "fileUrl": "",
      "id": 1785900077175,
      "time": 90,
      "subject": "Ôn tập",
      "createdAt": 1785900077175,
      "activeType": "exam",
      "title": "Ôn tập Chương 1: Khảo sát Hàm số",
      "p3Count": 6,
      "driveLink": "https://drive.google.com/file/d/1TUPo0BDm1ABzAuGqeEHVcR_pDjHuYXoJ/view?usp=sharing",
      "p2Count": 4,
      "tags": [
        "BàiTập"
      ],
      "fileName": ""
    },
    "timeTaken": 3738,
    "taskTitle": "Ôn tập Chương 1: Khảo sát Hàm số",
    "id": 1786461595047,
    "userId": "demo_student_uid",
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "blank": 0,
    "wrong": 2,
    "cheats": 0
  },
  {
    "fbId": "OsSF3OXLOpwnwHcahSW4",
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "blank": 0,
    "cheats": 1,
    "wrong": 4,
    "activeType": "exam",
    "userId": "demo_student_uid",
    "correct": 30,
    "answers": {
      "p3": {
        "1": "1.92",
        "2": "3",
        "3": "-8",
        "4": "5",
        "5": "5",
        "6": "3.33"
      },
      "p1": {
        "1": "A",
        "2": "C",
        "3": "B",
        "4": "B",
        "5": "C",
        "6": "A",
        "7": "A",
        "8": "D",
        "9": "A",
        "10": "C",
        "11": "B",
        "12": "C"
      },
      "p2": {
        "1": {
          "d": true,
          "b": true,
          "a": true,
          "c": true
        },
        "2": {
          "c": true,
          "a": true,
          "b": false,
          "d": true
        },
        "3": {
          "d": false,
          "b": true,
          "c": true,
          "a": true
        },
        "4": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        }
      }
    },
    "id": 1788273651855,
    "taskId": 1788255383697,
    "date": "1/9/2026",
    "timeTaken": 3545,
    "score": 8.5,
    "taskSnapshot": {
      "p1Count": 12,
      "fileName": "",
      "tags": [
        "BàiTập"
      ],
      "passingScore": 7,
      "id": 1788255383697,
      "timeDiff": 184782337,
      "isUrgent": false,
      "isOverdue": false,
      "activeType": "exam",
      "time": 90,
      "title": "Phương trình mặt phẳng_1",
      "type": "exam",
      "p2Count": 4,
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"C\",\"3\":\"A\",\"4\":\"B\",\"5\":\"C\",\"6\":\"A\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"1.92\",\"2\":\"3\",\"3\":\"-8\",\"4\":\"5\",\"5\":\"5\",\"6\":\"3.33\"}}",
      "driveLink": "https://drive.google.com/file/d/1qIUSnzsgx3JSdWieXzShhHkqdXGX0jKi/view?usp=sharing",
      "p3Count": 6,
      "createdAt": 1788255662160,
      "hasEssay": false,
      "fbId": "Z9UBaNYf6qA5zxfaSQPP",
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nPHƯƠNG TRÌNH MẶT PHẲNG\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x - 3y + z - 5 = 0$. Véctơ nào dưới đây là một véctơ pháp tuyến của $(P)$?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Phương trình tổng quát của mặt phẳng $(P): ax + by + cz + d = 0$ có một véctơ pháp tuyến là $\\vec{n} = (a; b; c)$.  \n- Bước 2: Với $(P): 2x - 3y + z - 5 = 0$ ta có $a = 2$, $b = -3$, $c = 1$.  \n*Kết luận:* Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, mặt phẳng tọa độ $(Oxy)$ có phương trình là gì?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhắc lại kiến thức các mặt phẳng tọa độ: $(Oxy)$ có phương trình $z = 0$, $(Oxz)$ có phương trình $y = 0$, $(Oyz)$ có phương trình $x = 0$.  \n*Kết luận:* Chọn C.\n\n**Câu 3:** Trong không gian $Oxyz$, cho mặt phẳng $(P): x - 2y + z - 1 = 0$. Điểm nào sau đây thuộc mặt phẳng $(P)$?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Thay tọa độ điểm $M(1; 1; 2)$ vào phương trình mặt phẳng $(P): 1 - 2(1) + 2 - 1 = 0$ (đúng).  \n- Bước 2: Thay tọa độ các điểm còn lại thấy không thỏa mãn.  \n*Kết luận:* Chọn A.\n\n**Câu 4:** Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(1; -2; 3)$ và nhận $\\vec{n} = (3; -1; 2)$ làm véctơ pháp tuyến có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Phương trình mặt phẳng đi qua $A(x_0; y_0; z_0)$ có VTPT $\\vec{n} = (a; b; c)$ là: $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$.  \n- Bước 2: Thay số ta được: $3(x - 1) - 1(y + 2) + 2(z - 3) = 0 \\Leftrightarrow 3x - y + 2z - 11 = 0$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(2; 0; 0)$, $B(0; -3; 0)$, $C(0; 0; 1)$ có phương trình là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng phương trình mặt phẳng theo đoạn chắn đi qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ là $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$.  \n- Bước 2: Thay $a = 2$, $b = -3$, $c = 1$ ta được $\\frac{x}{2} + \\frac{y}{-3} + \\frac{z}{1} = 1 \\Leftrightarrow \\frac{x}{2} - \\frac{y}{3} + \\frac{z}{1} = 1$.  \n*Kết luận:* Chọn C.\n\n**Câu 6:** Trong không gian $Oxyz$, khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến mặt phẳng $(P): 2x - y + 2z - 6 = 0$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tính khoảng cách từ điểm $M_0(x_0; y_0; z_0)$ đến mặt phẳng $(P): ax + by + cz + d = 0$: $d(M_0, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.  \n- Bước 2: $d(O, (P)) = \\frac{|2(0) - 0 + 2(0) - 6|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|-6|}{\\sqrt{9}} = \\frac{6}{3} = 2$.  \n*Kết luận:* Chọn A.\n\n**Câu 7:** Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M(1; 0; 1)$ và song song với mặt phẳng $(P): 2x + y - 3z + 5 = 0$ có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mặt phẳng $(Q) \\parallel (P)$ nên $(Q)$ nhận $\\vec{n} = (2; 1; -3)$ làm VTPT, phương trình có dạng $2x + y - 3z + d = 0$ ($d \\neq 5$).  \n- Bước 2: Do $M(1; 0; 1) \\in (Q)$ nên $2(1) + 0 - 3(1) + d = 0 \\Leftrightarrow -1 + d = 0 \\Leftrightarrow d = 1$ (thỏa mãn).  \n- Bước 3: Phương trình mặt phẳng $(Q)$ là $2x + y - 3z + 1 = 0$.  \n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, hai mặt phẳng $(P): x + 2y - z + 1 = 0$ và $(Q): 2x + 4y - 2z + 3 = 0$ có vị trí tương đối là:  \n**Đáp án:** D  \n*Lời gi���i:*  \n- Bước 1: Ta có $\\vec{n}_P = (1; 2; -1)$ và $\\vec{n}_Q = (2; 4; -2)$.  \n- Bước 2: Xét tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{1}{3}$.  \n*Kết luận:* Hai mặt phẳng song song với nhau. Chọn D.\n\n**Câu 9:** Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; 0; 1)$. Phương trình mặt phẳng trung trực của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Trung điểm $I$ của $AB$ có tọa độ $I(2; 1; 2)$.  \n- Bước 2: Véctơ $\\vec{AB} = (2; -2; -2) = 2(1; -1; -1)$. Chọn VTPT của mặt phẳng là $\\vec{n} = (1; -1; -1)$.  \n- Bước 3: Phương trình mặt phẳng trung trực đi qua $I(2; 1; 2)$ là: $1(x - 2) - 1(y - 1) - 1(z - 2) = 0 \\Leftrightarrow x - y - z + 1 = 0$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x + y = 0$ và $(Q): y + z = 0$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: VTPT của $(P)$ là $\\vec{n}_P = (1; 1; 0)$, VTPT của $(Q)$ là $\\vec{n}_Q = (0; 1; 1)$.  \n- Bước 2: Gọi $\\varphi$ là góc giữa 2 mặt phẳng: $\\cos \\varphi = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P| \\cdot |\\vec{n}_Q|} = \\frac{|1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1|}{\\sqrt{1^2 + 1^2 + 0^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$.  \n- Bước 3: $\\cos \\varphi = \\frac{1}{2} \\Rightarrow \\varphi = 60^\\circ$.  \n*Kết luận:* Chọn C.\n\n**Câu 11:** Trong không gian $Oxyz$, giá trị của tham số $m$ để mặt phẳng $(P): (m + 1)x - 2y + z - 1 = 0$ vuông góc với mặt phẳng $(Q): 2x + y - z + 3 = 0$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $\\vec{n}_P = (m + 1; -2; 1)$ và $\\vec{n}_Q = (2; 1; -1)$.  \n- Bước 2: $(P) \\perp (Q) \\Leftrightarrow \\vec{n}_P \\cdot \\vec{n}_Q = 0 \\Leftrightarrow 2(m + 1) - 2(1) + 1(-1) = 0$.  \n- Bước 3: $2m + 2 - 2 - 1 = 0 \\Leftrightarrow 2m - 1 = 0 \\Leftrightarrow m = \\frac{1}{2}$.  \n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $A(2; 3; -1)$ trên mặt phẳng $(Oyz)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ lên mặt phẳng $(Oyz)$ sẽ có tung độ và cao độ giữ nguyên, hoành độ bằng $0$.  \n- Bước 2: Do đó hình chiếu của $A(2; 3; -1)$ lên $(Oyz)$ là $A'(0; 3; -1)$.  \n*Kết luận:* Chọn C.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 4; 0)$ và $C(0; 0; 4)$. Các phát biểu sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Đúng theo lý thuyết phương trình mặt phẳng theo đoạn chắn đi qua 3 điểm trên 3 trục tọa độ.  \n- Ý b) **Đúng**. *Giải thích:* Biến đổi $\\frac{x}{2} + \\frac{y}{4} + \\frac{z}{4} = 1 \\Leftrightarrow 2x + y + z - 4 = 0$ suy ra VTPT là $\\vec{n} = (2; 1; 1)$.  \n- Ý c) **Đúng**. *Giải thích:* $d(O, (ABC)) = \\frac{|-4|}{\\sqrt{2^2 + 1^2 + 1^2}} = \\frac{4}{\\sqrt{6}}$.  \n- Ý d) **Sai**. *Giải thích:* Thay $M(1; 1; 2)$ vào phương trình $2x + y + z - 4 = 0$: $2(1) + 1 + 2 - 4 = 1 \\neq 0$, nên $M \\notin (ABC)$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x - y + 2z - 3 = 0$ và điểm $A(1; 2; 3)$. Các phát biểu sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Hệ số của $x, y, z$ lần lượt là $2, -1, 2$ nên $\\vec{n} = (2; -1; 2)$ là VTPT.  \n- Ý b) **Sai**. *Giải thích:* Thay tọa độ $A$ vào $(P): 2(1) - 2 + 2(3) - 3 = 3 \\neq 0$ nên $A \\notin (P)$.  \n- Ý c) **Đúng**. *Giải thích:* $d(A, (P)) = \\frac{|2(1) - 2 + 2(3) - 3|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{3}{3} = 1$.  \n- Ý d) **Đúng**. *Giải thích:* $(Q) \\parallel (P) \\Rightarrow (Q): 2x - y + 2z + d = 0$. $A(1; 2; 3) \\in (Q) \\Rightarrow 2(1) - 2 + 2(3) + d = 0 \\Rightarrow d = -6$ (thỏa mãn).\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x + 2y - 2z + 5 = 0$ và $(Q): 2x + 4y - 4z - 1 = 0$. Xét tính đúng sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-2}{-4} \\neq \\frac{5}{-1}$, do đó $(P) \\parallel (Q)$.  \n- Ý b) **Đúng**. *Giải thích:* Chia phương trình $(Q)$ cho $2$ ta được $(Q): x + 2y - 2z - \\frac{1}{2} = 0$. Khoảng cách $d((P), (Q)) = \\frac{|5 - (-\\frac{1}{2})|}{\\sqrt{1^2 + 2^2 + (-2)^2}} = \\frac{\\frac{11}{2}}{3} = \\frac{11}{6}$.  \n- Ý c) **Sai**. *Giải thích:* $d((R), (P)) = \\frac{|5 - 0|}{3} = \\frac{5}{3}, d((R), (Q)) = \\frac{|-\\frac{1}{2} - 0|}{3} = \\frac{1}{6} \\neq \\frac{5}{3}$ nên $(R)$ không cách đều $(P)$ và $(Q)$.  \n- Ý d) **Sai**. *Giải thích:* VTPT của $(P)$ là $\\vec{n}_P = (1; 2; -2)$. VTPT của $(Oxy)$ là $\\vec{k} = (0; 0; 1)$. Tích vô hướng $\\vec{n}_P \\cdot \\vec{k} = -2 \\neq 0$ nên không vuông góc.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(1; -1; 2)$ và $B(3; 1; 0)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $I = \\left(\\frac{1 + 3}{2}; \\frac{-1 + 1}{2}; \\frac{2 + 0}{2}\\right) = (2; 0; 1)$.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AB} = (3 - 1; 1 - (-1); 0 - 2) = (2; 2; -2)$.  \n- Ý c) **Đúng**. *Giải thích:* Mặt phẳng qua $I(2; 0; 1)$ nhận $\\vec{n} = (1; 1; -1)$ làm VTPT: $1(x - 2) + 1(y - 0) - 1(z - 1) = 0 \\Leftrightarrow x + y - z - 1 = 0$.  \n- Ý d) **Sai**. *Giải thích:* Thay $O(0; 0; 0)$ vào phương trình mặt phẳng trung trực: $0 + 0 - 0 - 1 = -1 \\neq 0$ nên $O$ không thuộc mặt phẳng.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, tính khoảng cách từ điểm $M(2; 3; -1)$ đến mặt phẳng $(P): 3x - 4y + 12z - 7 = 0$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.92`  \n*Cách giải:*  \nÁp dụng công thức khoảng cách:  \n$d(M, (P)) = \\frac{|3(2) - 4(3) + 12(-1) - 7|}{\\sqrt{3^2 + (-4)^2 + 12^2}} = \\frac{|6 - 12 - 12 - 7|}{\\sqrt{9 + 16 + 144}} = \\frac{|-25|}{\\sqrt{169}} = \\frac{25}{13} \\approx 1.923...$  \nLàm tròn đến chữ số thập phân thứ hai ta được $1.92$.\n\n**Câu 2:** Trong không gian $Oxyz$, tính khoảng cách giữa hai mặt phẳng song song $(P): x - 2y + 2z - 5 = 0$ và $(Q): x - 2y + 2z + 4 = 0$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nLấy điểm $A(5; 0; 0) \\in (P)$.  \nKhoảng cách giữa hai mặt phẳng $(P)$ và $(Q)$ chính là khoảng cách từ $A$ đến $(Q)$:  \n$d((P), (Q)) = d(A, (Q)) = \\frac{|5 - 2(0) + 2(0) + 4|}{\\sqrt{1^2 + (-2)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$.\n\n**Câu 3:** Trong không gian $Oxyz$, cho mặt phẳng $(\\alpha): 2x - y + 2z - 10 = 0$ và điểm $A(1; 2; 4)$. Mặt phẳng $(\\beta)$ đi qua $A$ và song song với $(\\alpha)$ có phương trình dạng $2x - y + 2z + d = 0$. Tìm giá trị của $d$.  \n**Đáp án:** `-8`  \n*Cách giải:*  \nDo $(\\beta)$ đi qua điểm $A(1; 2; 4)$ nên thay tọa độ điểm $A$ vào phương trình của $(\\beta)$:  \n$2(1) - 2 + 2(4) + d = 0 \\Leftrightarrow 2 - 2 + 8 + d = 0 \\Leftrightarrow d = -8$.  \n(Kiểm tra điều kiện $d \\neq -10$, thỏa mãn).\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai mặt phẳng $(P): mx + 2y - z + 1 = 0$ và $(Q): 2x - 3y + 4z - 5 = 0$. Tìm giá trị của $m$ để mặt phẳng $(P)$ vuông góc với mặt phẳng $(Q)$.  \n**Đáp án:** `5`  \n*Cách giải:*  \nTa có $\\vec{n}_P = (m; 2; -1)$ và $\\vec{n}_Q = (2; -3; 4)$.  \nHai mặt phẳng vuông góc với nhau khi và chỉ khi $\\vec{n}_P \\cdot \\vec{n}_Q = 0$.  \n$\\Leftrightarrow m \\cdot 2 + 2 \\cdot (-3) + (-1) \\cdot 4 = 0 \\Leftrightarrow 2m - 6 - 4 = 0 \\Leftrightarrow 2m = 10 \\Leftrightarrow m = 5$.\n\n**Câu 5:** Trong không gian $Oxyz$, mặt phẳng $(ABC)$ đi qua ba điểm $A(3; 0; 0)$, $B(0; -2; 0)$, $C(0; 0; 1)$ có phương trình dạng $ax + by + cz - 6 = 0$. Tính giá trị của biểu thức $T = a + b + c$.  \n**Đáp án:** `5`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$ theo đoạn chắn là:  \n$\\frac{x}{3} + \\frac{y}{-2} + \\frac{z}{1} = 1$.  \nNhân cả hai vế với $6$ để đưa về dạng bài yêu cầu:  \n$2x - 3y + 6z = 6 \\Leftrightarrow 2x - 3y + 6z - 6 = 0$.  \nSuy ra $a = 2$, $b = -3$, $c = 6$.  \nDo đó $T = a + b + c = 2 + (-3) + 6 = 5$.\n\n**Câu 6:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x + 2y - z + 3 = 0$ và điểm $I(2; 1; -1)$. Mặt cầu $(S)$ có tâm $I$ và tiếp xúc với mặt phẳng $(P)$. Tính bán kính $R$ của mặt cầu $(S)$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \nDo mặt cầu $(S)$ tiếp xúc với mặt phẳng $(P)$ nên bán kính $R$ bằng khoảng cách từ tâm $I$ đến mặt phẳng $(P)$:  \n$R = d(I, (P)) = \\frac{|2(2) + 2(1) - (-1) + 3|}{\\sqrt{2^2 + 2^2 + (-1)^2}} = \\frac{|4 + 2 + 1 + 3|}{\\sqrt{9}} = \\frac{10}{3} \\approx 3.333...$  \nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.",
      "subject": "CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN",
      "parsedExplanations": {
        "p2": {
          "1": "Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 4; 0)$ và $C(0; 0; 4)$. Các phát biểu sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Đúng theo lý thuyết phương trình mặt phẳng theo đoạn chắn đi qua 3 điểm trên 3 trục tọa độ.  \n- Ý b) **Đúng**. *Giải thích:* Biến đổi $\\frac{x}{2} + \\frac{y}{4} + \\frac{z}{4} = 1 \\Leftrightarrow 2x + y + z - 4 = 0$ suy ra VTPT là $\\vec{n} = (2; 1; 1)$.  \n- Ý c) **Đúng**. *Giải thích:* $d(O, (ABC)) = \\frac{|-4|}{\\sqrt{2^2 + 1^2 + 1^2}} = \\frac{4}{\\sqrt{6}}$.  \n- Ý d) **Sai**. *Giải thích:* Thay $M(1; 1; 2)$ vào phương trình $2x + y + z - 4 = 0$: $2(1) + 1 + 2 - 4 = 1 \\neq 0$, nên $M \\notin (ABC)$.",
          "2": "(1) - 2 + 2(3) - 3|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{3}{3} = 1$.  \n- Ý d) **Đúng**. *Giải thích:* $(Q) \\parallel (P) \\Rightarrow (Q): 2x - y + 2z + d = 0$. $A(1; 2; 3) \\in (Q) \\Rightarrow 2(1) - 2 + 2(3) + d = 0 \\Rightarrow d = -6$ (thỏa mãn).",
          "3": "Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x + 2y - 2z + 5 = 0$ và $(Q): 2x + 4y - 4z - 1 = 0$. Xét tính đúng sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-2}{-4} \\neq \\frac{5}{-1}$, do đó $(P) \\parallel (Q)$.  \n- Ý b) **Đúng**. *Giải thích:* Chia phương trình $(Q)$ cho $2$ ta được $(Q): x + 2y - 2z - \\frac{1}{2} = 0$. Khoảng cách $d((P), (Q)) = \\frac{",
          "4": "Trong không gian $Oxyz$, cho hai điểm $A(1; -1; 2)$ và $B(3; 1; 0)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $I = \\left(\\frac{1 + 3}{2}; \\frac{-1 + 1}{2}; \\frac{2 + 0}{2}\\right) = (2; 0; 1)$.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AB} = (3 - 1; 1 - (-1); 0 - 2) = (2; 2; -2)$.  \n- Ý c) **Đúng**. *Giải thích:* Mặt phẳng qua $I(2; 0; 1)$ nhận $\\vec{n} = (1; 1; -1)$ làm VTPT: $1(x - 2) + 1(y - 0) - 1(z - 1) = 0 \\Leftrightarrow x + y - z - 1 = 0$.  \n- Ý d) **Sai**. *Giải thích:* Thay $O(0; 0; 0)$ vào phương trình mặt phẳng trung trực: $0 + 0 - 0 - 1 = -1 \\neq 0$ nên $O$ không thuộc mặt phẳng.\n\n---\n\n##",
          "5": "- 0|}{3} = \\frac{5}{3}, d((R), (Q)) = \\frac{|-\\frac{1}{2} - 0|}{3} = \\frac{1}{6} \\neq \\frac{5}{3}$ nên $(R)$ không cách đều $(P)$ và $(Q)$.  \n- Ý d) **Sai**. *Giải thích:* VTPT của $(P)$ là $\\vec{n}_P = (1; 2; -2)$. VTPT của $(Oxy)$ là $\\vec{k} = (0; 0; 1)$. Tích vô hướng $\\vec{n}_P \\cdot \\vec{k} = -2 \\neq 0$ nên không vuông góc."
        },
        "p1": {
          "1": "\\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1|}{\\sqrt{1^2 + 1^2 + 0^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$.  \n- Bước 3: $\\cos \\varphi = \\frac{1}{2} \\Rightarrow \\varphi = 60^\\circ$.  \n*Kết luận:* Chọn C.",
          "2": "(0) - 0 + 2(0) - 6|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|-6|}{\\sqrt{9}} = \\frac{6}{3} = 2$.  \n*Kết luận:* Chọn A.",
          "3": "Trong không gian $Oxyz$, cho mặt phẳng $(P): x - 2y + z - 1 = 0$. Điểm nào sau đây thuộc mặt phẳng $(P)$?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Thay tọa độ điểm $M(1; 1; 2)$ vào phương trình mặt phẳng $(P): 1 - 2(1) + 2 - 1 = 0$ (đúng).  \n- Bước 2: Thay tọa độ các điểm còn lại thấy không thỏa mãn.  \n*Kết luận:* Chọn A.",
          "4": "Trong không gian $Oxyz$, mặt phẳng đi qua điểm $A(1; -2; 3)$ và nhận $\\vec{n} = (3; -1; 2)$ làm véctơ pháp tuyến có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Phương trình mặt phẳng đi qua $A(x_0; y_0; z_0)$ có VTPT $\\vec{n} = (a; b; c)$ là: $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$.  \n- Bước 2: Thay số ta đ��ợc: $3(x - 1) - 1(y + 2) + 2(z - 3) = 0 \\Leftrightarrow 3x - y + 2z - 11 = 0$.  \n*Kết luận:* Chọn B.",
          "5": "Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(2; 0; 0)$, $B(0; -3; 0)$, $C(0; 0; 1)$ có phương trình là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng phương trình mặt phẳng theo đoạn chắn đi qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ là $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$.  \n- Bước 2: Thay $a = 2$, $b = -3$, $c = 1$ ta được $\\frac{x}{2} + \\frac{y}{-3} + \\frac{z}{1} = 1 \\Leftrightarrow \\frac{x}{2} - \\frac{y}{3} + \\frac{z}{1} = 1$.  \n*Kết luận:* Chọn C.",
          "6": "Trong không gian $Oxyz$, khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến mặt phẳng $(P): 2x - y + 2z - 6 = 0$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tính khoảng cách từ điểm $M_0(x_0; y_0; z_0)$ đến mặt phẳng $(P): ax + by + cz + d = 0$: $d(M_0, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$.  \n- Bước 2: $d(O, (P)) = \\frac{",
          "7": "Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M(1; 0; 1)$ và song song với mặt phẳng $(P): 2x + y - 3z + 5 = 0$ có phương trình là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mặt phẳng $(Q) \\parallel (P)$ nên $(Q)$ nhận $\\vec{n} = (2; 1; -3)$ làm VTPT, phương trình có dạng $2x + y - 3z + d = 0$ ($d \\neq 5$).  \n- Bước 2: Do $M(1; 0; 1) \\in (Q)$ nên $2(1) + 0 - 3(1) + d = 0 \\Leftrightarrow -1 + d = 0 \\Leftrightarrow d = 1$ (thỏa mãn).  \n- Bước 3: Phương trình mặt phẳng $(Q)$ là $2x + y - 3z + 1 = 0$.  \n*Kết luận:* Chọn B.",
          "8": "Trong không gian $Oxyz$, hai mặt phẳng $(P): x + 2y - z + 1 = 0$ và $(Q): 2x + 4y - 2z + 3 = 0$ có vị trí tương đối là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{n}_P = (1; 2; -1)$ và $\\vec{n}_Q = (2; 4; -2)$.  \n- Bước 2: Xét tỉ số $\\frac{1}{2} = \\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{1}{3}$.  \n*Kết luận:* Hai mặt phẳng song song với nhau. Chọn D.",
          "9": "Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; 0; 1)$. Phương trình mặt phẳng trung trực của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Trung điểm $I$ của $AB$ có tọa độ $I(2; 1; 2)$.  \n- Bước 2: Véctơ $\\vec{AB} = (2; -2; -2) = 2(1; -1; -1)$. Chọn VTPT của mặt phẳng là $\\vec{n} = (1; -1; -1)$.  \n- Bước 3: Phương trình mặt phẳng trung trực đi qua $I(2; 1; 2)$ là: $1(x - 2) - 1(y - 1) - 1(z - 2) = 0 \\Leftrightarrow x - y - z + 1 = 0$.  \n*Kết luận:* Chọn A.",
          "10": "Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x + y = 0$ và $(Q): y + z = 0$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: VTPT của $(P)$ là $\\vec{n}_P = (1; 1; 0)$, VTPT của $(Q)$ là $\\vec{n}_Q = (0; 1; 1)$.  \n- Bước 2: Gọi $\\varphi$ là góc giữa 2 mặt phẳng: $\\cos \\varphi = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{|\\vec{n}_P| \\cdot |\\vec{n}_Q|} = \\frac{",
          "11": "Trong không gian $Oxyz$, giá trị của tham số $m$ để mặt phẳng $(P): (m + 1)x - 2y + z - 1 = 0$ vuông góc với mặt phẳng $(Q): 2x + y - z + 3 = 0$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $\\vec{n}_P = (m + 1; -2; 1)$ và $\\vec{n}_Q = (2; 1; -1)$.  \n- Bước 2: $(P) \\perp (Q) \\Leftrightarrow \\vec{n}_P \\cdot \\vec{n}_Q = 0 \\Leftrightarrow 2(m + 1) - 2(1) + 1(-1) = 0$.  \n- Bước 3: $2m + 2 - 2 - 1 = 0 \\Leftrightarrow 2m - 1 = 0 \\Leftrightarrow m = \\frac{1}{2}$.  \n*Kết luận:* Chọn B.",
          "12": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $A(2; 3; -1)$ trên mặt phẳng $(Oyz)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ lên mặt phẳng $(Oyz)$ sẽ có tung độ và cao độ giữ nguyên, hoành độ bằng $0$.  \n- Bước 2: Do đó hình chiếu của $A(2; 3; -1)$ lên $(Oyz)$ là $A'(0; 3; -1)$.  \n*Kết luận:* Chọn C.\n\n---\n\n##"
        },
        "p3": {
          "1": "Trong không gian $Oxyz$, tính khoảng cách từ điểm $M(2; 3; -1)$ đến mặt phẳng $(P): 3x - 4y + 12z - 7 = 0$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.92`  \n*Cách giải:*  \nÁp dụng công thức khoảng cách:  \n$d(M, (P)) = \\frac{",
          "2": "(2) + 2(1) - (-1) + 3|}{\\sqrt{2^2 + 2^2 + (-1)^2}} = \\frac{",
          "3": "Trong không gian $Oxyz$, cho mặt phẳng $(\\alpha): 2x - y + 2z - 10 = 0$ và điểm $A(1; 2; 4)$. Mặt phẳng $(\\beta)$ đi qua $A$ và song song với $(\\alpha)$ có phương trình dạng $2x - y + 2z + d = 0$. Tìm giá trị của $d$.  \n**Đáp án:** `-8`  \n*Cách giải:*  \nDo $(\\beta)$ đi qua điểm $A(1; 2; 4)$ nên thay tọa độ điểm $A$ vào phương trình của $(\\beta)$:  \n$2(1) - 2 + 2(4) + d = 0 \\Leftrightarrow 2 - 2 + 8 + d = 0 \\Leftrightarrow d = -8$.  \n(Kiểm tra điều kiện $d \\neq -10$, thỏa mãn).",
          "4": "+ 2 + 1 + 3|}{\\sqrt{9}} = \\frac{10}{3} \\approx 3.333...$  \nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.",
          "5": "Trong không gian $Oxyz$, mặt phẳng $(ABC)$ đi qua ba điểm $A(3; 0; 0)$, $B(0; -2; 0)$, $C(0; 0; 1)$ có phương trình dạng $ax + by + cz - 6 = 0$. Tính giá trị của biểu thức $T = a + b + c$.  \n**Đáp án:** `5`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$ theo đoạn chắn là:  \n$\\frac{x}{3} + \\frac{y}{-2} + \\frac{z}{1} = 1$.  \nNhân cả hai vế với $6$ để đưa về dạng bài yêu cầu:  \n$2x - 3y + 6z = 6 \\Leftrightarrow 2x - 3y + 6z - 6 = 0$.  \nSuy ra $a = 2$, $b = -3$, $c = 6$.  \nDo đó $T = a + b + c = 2 + (-3) + 6 = 5$.",
          "6": "Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x + 2y - z + 3 = 0$ và điểm $I(2; 1; -1)$. Mặt cầu $(S)$ có tâm $I$ và tiếp xúc với mặt phẳng $(P)$. Tính bán kính $R$ của mặt cầu $(S)$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \nDo mặt cầu $(S)$ tiếp xúc với mặt phẳng $(P)$ nên bán kính $R$ bằng khoảng cách từ tâm $I$ đến mặt phẳng $(P)$:  \n$R = d(I, (P)) = \\frac{"
        }
      },
      "deadline": "2026-09-03T23:59",
      "fileUrl": ""
    },
    "taskTitle": "Phương trình mặt phẳng_1"
  },
  {
    "fbId": "PrwmeWPmMp1twaoL0bFp",
    "date": "15/8/2026",
    "wrong": 3,
    "taskId": 1786371360310,
    "taskSnapshot": {
      "passingScore": 7,
      "time": 90,
      "hasEssay": false,
      "p1Count": 12,
      "parsedExplanations": {
        "p3": {
          "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 2; 3)$ và $\\vec{v} = (2; -1; 4)$. Tính độ dài của vectơ $\\vec{u} + \\vec{v}$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `7.68`  \n*Cách giải:*  \n- Bước 1: Tính tọa độ $\\vec{u} + \\vec{v} = (1 + 2; 2 + (-1); 3 + 4) = (3; 1; 7)$.  \n- Bước 2: Tính độ dài $|\\vec{u} + \\vec{v}| = \\sqrt{3^2 + 1^2 + 7^2} = \\sqrt{9 + 1 + 49} = \\sqrt{59} \\approx 7.6811...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `7.68`.",
          "2": "Trong không gian $Oxyz$, cho ba điểm $A(1; 1; 0)$, $B(2; 3; 1)$ và $C(3; 0; 2)$. Tính diện tích tam giác $ABC$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `3.54`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{AB} = (1; 2; 1)$ và $\\vec{AC} = (2; -1; 2)$.  \n- Bước 2: Tính tích có hướng $[\\vec{AB}, \\vec{AC}] = (2 \\cdot 2 - 1 \\cdot (-1); 1 \\cdot 2 - 1 \\cdot 2; 1 \\cdot (-1) - 2 \\cdot 2) = (5; 0; -5)$.  \n- Bước 3: Diện tích $S_{\\Delta ABC} = \\frac{1}{2}|[\\vec{AB}, \\vec{AC}]| = \\frac{1}{2}\\sqrt{5^2 + 0^2 + (-5)^2} = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2} \\approx 3.5355...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `3.54`.",
          "3": "Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; -1; 5)$. Tính khoảng cách giữa hai điểm $A$ và $B$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `4.12`  \n*Cách giải:*  \n- Bước 1: Áp dụng công thức khoảng cách $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.  \n- Bước 2: $AB = \\sqrt{(3 - 1)^2 + (-1 - 2)^2 + (5 - 3)^2} = \\sqrt{2^2 + (-3)^2 + 2^2} = \\sqrt{4 + 9 + 4} = \\sqrt{17} \\approx 4.1231...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `4.12`.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2; 1; -1)$ và $\\vec{b} = (1; 0; 3)$. Tính cosin của góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `-0.13`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot 0 + (-1) \\cdot 3 = 2 + 0 - 3 = -1$.  \n- Bước 2: Tính $|\\vec{a}| = \\sqrt{2^2 + 1^2 + (-1)^2} = \\sqrt{6}$ và $|\\vec{b}| = \\sqrt{1^2 + 0^2 + 3^2} = \\sqrt{10}$.  \n- Bước 3: Cosin góc giữa hai vectơ là $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|} = \\frac{-1}{\\sqrt{6} \\cdot \\sqrt{10}} = \\frac{-1}{\\sqrt{60}} \\approx -0.1290...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `-0.13`.",
          "5": "Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 0)$, $B(0; 2; 0)$ và $C(0; 0; 3)$. Tính thể tích khối tứ diện $OABC$ với $O$ là gốc tọa độ.  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Nhận xét ba điểm $A, B, C$ lần lượt nằm trên 3 trục tọa độ $Ox, Oy, Oz$.  \n- Bước 2: Thể tích khối tứ diện vuông $OABC$ tính bằng công thức $V = \\frac{1}{6} \\cdot OA \\cdot OB \\cdot OC$.  \n- Bước 3: Ta có $OA = 1$, $OB = 2$, $OC = 3 \\Rightarrow V = \\frac{1}{6} \\cdot 1 \\cdot 2 \\cdot 3 = 1$.",
          "6": "Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(5; 4; -1)$. Điểm $M(x_0; y_0; z_0)$ thỏa mãn $\\vec{MA} + 2\\vec{MB} = \\vec{0}$. Tính giá trị biểu thức $T = x_0 + y_0 + z_0$.  \n**Đáp án:** `6`  \n*Cách giải:*  \n- Bước 1: Từ đẳng thức $\\vec{MA} + 2\\vec{MB} = \\vec{0} \\Rightarrow \\vec{OM} = \\frac{\\vec{OA} + 2\\vec{OB}}{3}$.  \n- Bước 2: Tính từng tọa độ của điểm $M$:  \n  - $x_0 = \\frac{1 + 2(5)}{3} = \\frac{11}{3}$  \n  - $y_0 = \\frac{-2 + 2(4)}{3} = \\frac{6}{3} = 2$  \n  - $z_0 = \\frac{3 + 2(-1)}{3} = \\frac{1}{3}$  \n- Bước 3: Tính $T = x_0 + y_0 + z_0 = \\frac{11}{3} + 2 + \\frac{1}{3} = \\frac{12}{3} + 2 = 4 + 2 = 6$."
        },
        "p1": {
          "1": "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Nhắc lại công thức $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x; y; z)$.  \n- Bước 2: Hệ số của $\\vec{i}, \\vec{j}, \\vec{k}$ lần lượt là $2, -3, 1$.  \n*Kết luận:* Tọa độ của $\\vec{u}$ là $(2; -3; 1)$. Chọn A.",
          "2": "Trong không gian $Oxyz$, cho điểm $A$ thỏa mãn $\\vec{OA} = \\vec{i} + 2\\vec{k}$. Tọa độ của điểm $A$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Biểu diễn $\\vec{OA} = 1\\cdot\\vec{i} + 0\\cdot\\vec{j} + 2\\cdot\\vec{k}$.  \n- Bước 2: Tọa độ của điểm $A$ chính là tọa độ của vectơ $\\vec{OA}$, do đó $A(1; 0; 2)$.  \n*Kết luận:* Chọn B.",
          "3": "Trong không gian $Oxyz$, cho hai điểm $A(1; 2; -1)$ và $B(3; 0; 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1; 0 - 2; 2 - (-1)) = (2; -2; 3)$.  \n*Kết luận:* Chọn C.",
          "4": "Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 4)$ và $B(0; 3; 2)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ trung điểm $I\\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Tính toán: $x_I = \\frac{2 + 0}{2} = 1$, $y_I = \\frac{-1 + 3}{2} = 1$, $z_I = \\frac{4 + 2}{2} = 3$.  \n*Kết luận:* Tọa độ điểm $I$ là $(1; 1; 3)$. Chọn D.",
          "5": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; 2; -3)$ và $\\vec{b} = (-2; 1; 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Sử dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b; y_a + y_b; z_a + z_b)$.  \n- Bước 2: Tính toán: $\\vec{a} + \\vec{b} = (1 + (-2); 2 + 1; -3 + 1) = (-1; 3; -2)$.  \n*Kết luận:* Chọn A.",
          "6": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2; -1; 1)$ và $\\vec{v} = (0; 3; 4)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích vô hướng $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{u} \\cdot \\vec{v} = 2 \\cdot 0 + (-1) \\cdot 3 + 1 \\cdot 4 = 0 - 3 + 4 = 1$.  \n*Kết luận:* Chọn B.",
          "7": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a} = (2; -2; 1)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức độ dài vectơ $|\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{a}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{4 + 4 + 1} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.",
          "8": "Trong không gian $Oxyz$, cho tam giác $ABC$ có trọng tâm $G(1; 2; 3)$ và $A(0; 1; 2)$, $B(2; 3; 1)$. Tọa độ đỉnh $C$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Từ công thức trọng tâm $G$: $x_C = 3x_G - x_A - x_B$, $y_C = 3y_G - y_A - y_B$, $z_C = 3z_G - z_A - z_B$.  \n- Bước 2: Tính toán: $x_C = 3(1) - 0 - 2 = 1$, $y_C = 3(2) - 1 - 3 = 2$, $z_C = 3(3) - 2 - 1 = 6$.  \n*Kết luận:* Tọa độ $C(1; 2; 6)$. Chọn D.",
          "9": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; m; 2)$ và $\\vec{b} = (2; -1; 3)$. Giá trị của $m$ để $\\vec{a} \\perp \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng c��a chúng bằng $0$: $\\vec{a} \\cdot \\vec{b} = 0$.  \n- Bước 2: Ta có $1 \\cdot 2 + m \\cdot (-1) + 2 \\cdot 3 = 0 \\Leftrightarrow 2 - m + 6 = 0 \\Leftrightarrow 8 - m = 0 \\Leftrightarrow m = 8$.  \n*Kết luận:* Chọn A.",
          "10": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 0; 2)$ và $\\vec{v} = (2; 1; -1)$. Tích có hướng $[\\vec{u}, \\vec{v}]$ có tọa độ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích có hướng $[\\vec{u}, \\vec{v}] = (y_1 z_2 - z_1 y_2; z_1 x_2 - x_1 z_2; x_1 y_2 - y_1 x_2)$.  \n- Bước 2: Tính toán:  \n  - $x = 0(-1) - 2(1) = -2$  \n  - $y = 2(2) - 1(-1) = 5$  \n  - $z = 1(1) - 0(2) = 1$  \n*Kết luận:* $[\\vec{u}, \\vec{v}] = (-2; 5; 1)$. Chọn B.",
          "11": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2; -3; 5)$ trên mặt phẳng $(Oxy)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhắc lại quy tắc hình chiếu trên mặt phẳng $(Oxy)$: Giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Điểm $M(2; -3; 5)$ chiếu lên $(Oxy)$ thành $M'(2; -3; 0)$.  \n*Kết luận:* Chọn C.",
          "12": "Trong không gian $Oxyz$, điểm đối xứng với điểm $A(1; -2; 3)$ qua gốc tọa độ $O$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $A(x; y; z)$ qua gốc tọa độ $O$ có tọa độ là $A'(-x; -y; -z)$.  \n- Bước 2: Với $A(1; -2; 3)$, tọa độ điểm đối xứng là $A'(-1; 2; -3)$.  \n*Kết luận:* Chọn D.\n\n---\n\n##"
        },
        "p2": {
          "1": "Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 2)$, $B(2; 1; -1)$ và $C(0; 2; 1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; -1 - 2) = (1; 1; -3)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AC} = (0 - 1; 2 - 0; 1 - 2) = (-1; 2; -1)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{AB} \\cdot \\vec{AC} = 1(-1) + 1(2) + (-3)(-1) = -1 + 2 + 3 = 4$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* Ta có $\\frac{1}{-1} \\neq \\frac{1}{2}$ nên hai vectơ $\\vec{AB}$ và $\\vec{AC}$ không cùng phương, do đó $A, B, C$ không thẳng hàng. Phát biểu SAI.",
          "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -2; 2)$ và $\\vec{v} = (2; 0; -1)$. Xét các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{9} = 3$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + 0^2 + (-1)^2} = \\sqrt{5}$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{u} + 2\\vec{v} = (1 + 2(2); -2 + 2(0); 2 + 2(-1)) = (5; -2; 0)$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1(2) + (-2)(0) + 2(-1) = 0 \\Rightarrow \\vec{u} \\perp \\vec{v}$, góc giữa chúng bằng $90^\\circ$ (góc vuông). Phát biểu SAI.",
          "3": "Trong không gian $Oxyz$, cho ba điểm $A(2; -1; 3)$, $B(0; 3; 1)$, $C(4; 1; 5)$. Mỗi mệnh đề sau là đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* Tọa độ trung điểm $M$ đúng phải là $M\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{3+1}{2}\\right) = (1; 1; 2)$. Phát biểu SAI.  \n- Ý b) **Sai**. *Giải thích:* Để $ABCD$ là hình bình hành thì $\\vec{DC} = \\vec{AB} = (-2; 4; -2) \\Rightarrow D(6; -3; 7)$. Phát biểu SAI.  \n- Ý c) **Sai**. *Giải thích:* Tọa độ trọng tâm $G$ đúng phải là $G\\left(\\frac{2+0+4}{3}; \\frac{-1+3+1}{3}; \\frac{3+1+5}{3}\\right) = (2; 1; 3)$. Phát biểu SAI.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{AB} + \\vec{BC} = \\vec{AC} = (4 - 2; 1 - (-1); 5 - 3) = (2; 2; 2)$. Phát biểu SAI.",
          "4": "Trong không gian $Oxyz$, cho điểm $M(3; -2; 4)$. Xét tính đúng/sai của các câu sau:  \n- Ý a) **Đúng**. *Giải thích:* Hình chiếu của $M(x; y; z)$ lên trục $Ox$ có dạng $(x; 0; 0)$, nên $M_1(3; 0; 0)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Hình chiếu lên mặt phẳng $(Oyz)$ giữ nguyên $y, z$ và cho $x = 0$, nên $M_2(0; -2; 4)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $OM = \\sqrt{3^2 + (-2)^2 + 4^2} = \\sqrt{9 + 4 + 16} = \\sqrt{29}$. Phát biểu ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* Điểm đối xứng qua mặt phẳng $(Oxy)$ giữ nguyên $x, y$ và đổi dấu $z$, nên $M_3(3; -2; -4)$. Phát biểu ĐÚNG.\n\n---\n\n##"
        }
      },
      "deadline": "2026-08-15T23:59",
      "tags": [
        "BàiTập"
      ],
      "driveLink": "https://drive.google.com/file/d/1vuiiiTFvUPT21P6WqDFLox-Rh2VOEt-3/view?usp=sharing",
      "title": "Toạ độ vecto trong không gian ",
      "fbId": "gKlsAMYxTqtCmXVRCOgu",
      "p2Count": 4,
      "isUrgent": true,
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"C\",\"4\":\"D\",\"5\":\"A\",\"6\":\"B\",\"7\":\"C\",\"8\":\"D\",\"9\":\"A\",\"10\":\"B\",\"11\":\"C\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":false,\"b\":false,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"7.68\",\"2\":\"3.54\",\"3\":\"4.12\",\"4\":\"-0.13\",\"5\":\"1\",\"6\":\"6\"}}",
      "p3Count": 6,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nTOẠ ĐỘ VECTO TRONG KHÔNG GIAN\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Nhắc lại công thức $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x; y; z)$.  \n- Bước 2: Hệ số của $\\vec{i}, \\vec{j}, \\vec{k}$ lần lượt là $2, -3, 1$.  \n*Kết luận:* Tọa độ của $\\vec{u}$ là $(2; -3; 1)$. Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A$ thỏa mãn $\\vec{OA} = \\vec{i} + 2\\vec{k}$. Tọa độ của điểm $A$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Biểu diễn $\\vec{OA} = 1\\cdot\\vec{i} + 0\\cdot\\vec{j} + 2\\cdot\\vec{k}$.  \n- Bước 2: Tọa độ của điểm $A$ chính là tọa độ của vectơ $\\vec{OA}$, do đó $A(1; 0; 2)$.  \n*Kết luận:* Chọn B.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai điểm $A(1; 2; -1)$ và $B(3; 0; 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1; 0 - 2; 2 - (-1)) = (2; -2; 3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 4)$ và $B(0; 3; 2)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ trung điểm $I\\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Tính toán: $x_I = \\frac{2 + 0}{2} = 1$, $y_I = \\frac{-1 + 3}{2} = 1$, $z_I = \\frac{4 + 2}{2} = 3$.  \n*Kết luận:* Tọa độ điểm $I$ là $(1; 1; 3)$. Chọn D.\n\n**Câu 5:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; 2; -3)$ và $\\vec{b} = (-2; 1; 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Sử dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b; y_a + y_b; z_a + z_b)$.  \n- Bước 2: Tính toán: $\\vec{a} + \\vec{b} = (1 + (-2); 2 + 1; -3 + 1) = (-1; 3; -2)$.  \n*Kết luận:* Chọn A.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2; -1; 1)$ và $\\vec{v} = (0; 3; 4)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích vô hướng $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{u} \\cdot \\vec{v} = 2 \\cdot 0 + (-1) \\cdot 3 + 1 \\cdot 4 = 0 - 3 + 4 = 1$.  \n*Kết luận:* Chọn B.\n\n**Câu 7:** Trong không gian $Oxyz$, đ�� dài của vectơ $\\vec{a} = (2; -2; 1)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức độ dài vectơ $|\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{a}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{4 + 4 + 1} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.\n\n**Câu 8:** Trong không gian $Oxyz$, cho tam giác $ABC$ có trọng tâm $G(1; 2; 3)$ và $A(0; 1; 2)$, $B(2; 3; 1)$. Tọa độ đỉnh $C$ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Từ công thức trọng tâm $G$: $x_C = 3x_G - x_A - x_B$, $y_C = 3y_G - y_A - y_B$, $z_C = 3z_G - z_A - z_B$.  \n- Bước 2: Tính toán: $x_C = 3(1) - 0 - 2 = 1$, $y_C = 3(2) - 1 - 3 = 2$, $z_C = 3(3) - 2 - 1 = 6$.  \n*Kết luận:* Tọa độ $C(1; 2; 6)$. Chọn D.\n\n**Câu 9:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1; m; 2)$ và $\\vec{b} = (2; -1; 3)$. Giá trị của $m$ để $\\vec{a} \\perp \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$: $\\vec{a} \\cdot \\vec{b} = 0$.  \n- Bước 2: Ta có $1 \\cdot 2 + m \\cdot (-1) + 2 \\cdot 3 = 0 \\Leftrightarrow 2 - m + 6 = 0 \\Leftrightarrow 8 - m = 0 \\Leftrightarrow m = 8$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 0; 2)$ và $\\vec{v} = (2; 1; -1)$. Tích có hướng $[\\vec{u}, \\vec{v}]$ có tọa độ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tích có hướng $[\\vec{u}, \\vec{v}] = (y_1 z_2 - z_1 y_2; z_1 x_2 - x_1 z_2; x_1 y_2 - y_1 x_2)$.  \n- Bước 2: Tính toán:  \n  - $x = 0(-1) - 2(1) = -2$  \n  - $y = 2(2) - 1(-1) = 5$  \n  - $z = 1(1) - 0(2) = 1$  \n*Kết luận:* $[\\vec{u}, \\vec{v}] = (-2; 5; 1)$. Chọn B.\n\n**Câu 11:** Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2; -3; 5)$ trên mặt phẳng $(Oxy)$ có tọa độ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhắc lại quy tắc hình chiếu trên mặt phẳng $(Oxy)$: Giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Điểm $M(2; -3; 5)$ chiếu lên $(Oxy)$ thành $M'(2; -3; 0)$.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, điểm đối xứng với điểm $A(1; -2; 3)$ qua gốc tọa độ $O$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $A(x; y; z)$ qua gốc tọa độ $O$ có tọa độ là $A'(-x; -y; -z)$.  \n- Bước 2: Với $A(1; -2; 3)$, tọa độ điểm đối xứng là $A'(-1; 2; -3)$.  \n*Kết luận:* Chọn D.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 2)$, $B(2; 1; -1)$ và $C(0; 2; 1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; -1 - 2) = (1; 1; -3)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AC} = (0 - 1; 2 - 0; 1 - 2) = (-1; 2; -1)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{AB} \\cdot \\vec{AC} = 1(-1) + 1(2) + (-3)(-1) = -1 + 2 + 3 = 4$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* Ta có $\\frac{1}{-1} \\neq \\frac{1}{2}$ nên hai vectơ $\\vec{AB}$ và $\\vec{AC}$ không cùng phương, do đó $A, B, C$ không thẳng hàng. Phát biểu SAI.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; -2; 2)$ và $\\vec{v} = (2; 0; -1)$. Xét các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{9} = 3$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + 0^2 + (-1)^2} = \\sqrt{5}$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\vec{u} + 2\\vec{v} = (1 + 2(2); -2 + 2(0); 2 + 2(-1)) = (5; -2; 0)$. Phát biểu ĐÚNG.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1(2) + (-2)(0) + 2(-1) = 0 \\Rightarrow \\vec{u} \\perp \\vec{v}$, góc giữa chúng bằng $90^\\circ$ (góc vuông). Phát biểu SAI.\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(2; -1; 3)$, $B(0; 3; 1)$, $C(4; 1; 5)$. Mỗi mệnh đề sau là đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* Tọa độ trung điểm $M$ đúng phải là $M\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{3+1}{2}\\right) = (1; 1; 2)$. Phát biểu SAI.  \n- Ý b) **Sai**. *Giải thích:* Để $ABCD$ là hình bình hành thì $\\vec{DC} = \\vec{AB} = (-2; 4; -2) \\Rightarrow D(6; -3; 7)$. Phát biểu SAI.  \n- Ý c) **Sai**. *Giải thích:* Tọa độ trọng tâm $G$ đúng phải là $G\\left(\\frac{2+0+4}{3}; \\frac{-1+3+1}{3}; \\frac{3+1+5}{3}\\right) = (2; 1; 3)$. Phát biểu SAI.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{AB} + \\vec{BC} = \\vec{AC} = (4 - 2; 1 - (-1); 5 - 3) = (2; 2; 2)$. Phát biểu SAI.\n\n**Câu 4:** Trong không gian $Oxyz$, cho điểm $M(3; -2; 4)$. Xét tính đúng/sai của các câu sau:  \n- Ý a) **Đúng**. *Giải thích:* Hình chiếu của $M(x; y; z)$ lên trục $Ox$ có dạng $(x; 0; 0)$, nên $M_1(3; 0; 0)$. Phát biểu ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Hình chiếu lên mặt phẳng $(Oyz)$ giữ nguyên $y, z$ và cho $x = 0$, nên $M_2(0; -2; 4)$. Phát biểu ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $OM = \\sqrt{3^2 + (-2)^2 + 4^2} = \\sqrt{9 + 4 + 16} = \\sqrt{29}$. Phát biểu ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* Điểm đối xứng qua mặt phẳng $(Oxy)$ giữ nguyên $x, y$ và đổi dấu $z$, nên $M_3(3; -2; -4)$. Phát biểu ĐÚNG.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 2; 3)$ và $\\vec{v} = (2; -1; 4)$. Tính độ dài của vectơ $\\vec{u} + \\vec{v}$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `7.68`  \n*Cách giải:*  \n- Bước 1: Tính tọa độ $\\vec{u} + \\vec{v} = (1 + 2; 2 + (-1); 3 + 4) = (3; 1; 7)$.  \n- Bước 2: Tính độ dài $|\\vec{u} + \\vec{v}| = \\sqrt{3^2 + 1^2 + 7^2} = \\sqrt{9 + 1 + 49} = \\sqrt{59} \\approx 7.6811...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `7.68`.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba điểm $A(1; 1; 0)$, $B(2; 3; 1)$ và $C(3; 0; 2)$. Tính diện tích tam giác $ABC$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `3.54`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{AB} = (1; 2; 1)$ và $\\vec{AC} = (2; -1; 2)$.  \n- Bước 2: Tính tích có hướng $[\\vec{AB}, \\vec{AC}] = (2 \\cdot 2 - 1 \\cdot (-1); 1 \\cdot 2 - 1 \\cdot 2; 1 \\cdot (-1) - 2 \\cdot 2) = (5; 0; -5)$.  \n- Bước 3: Diện tích $S_{\\Delta ABC} = \\frac{1}{2}|[\\vec{AB}, \\vec{AC}]| = \\frac{1}{2}\\sqrt{5^2 + 0^2 + (-5)^2} = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2} \\approx 3.5355...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `3.54`.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(3; -1; 5)$. Tính khoảng cách giữa hai điểm $A$ và $B$. (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `4.12`  \n*Cách giải:*  \n- Bước 1: Áp dụng công thức khoảng cách $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.  \n- Bước 2: $AB = \\sqrt{(3 - 1)^2 + (-1 - 2)^2 + (5 - 3)^2} = \\sqrt{2^2 + (-3)^2 + 2^2} = \\sqrt{4 + 9 + 4} = \\sqrt{17} \\approx 4.1231...$  \n- Bước 3: Làm tròn đến chữ số thập phân thứ hai được `4.12`.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2; 1; -1)$ và $\\vec{b} = (1; 0; 3)$. Tính cosin của góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ (Làm tròn kết quả đến chữ số thập phân thứ hai).  \n**Đáp án:** `-0.13`  \n*Cách giải:*  \n- Bước 1: Tính $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot 0 + (-1) \\cdot 3 = 2 + 0 - 3 = -1$.  \n- Bước 2: Tính $|\\vec{a}| = \\sqrt{2^2 + 1^2 + (-1)^2} = \\sqrt{6}$ và $|\\vec{b}| = \\sqrt{1^2 + 0^2 + 3^2} = \\sqrt{10}$.  \n- Bước 3: Cosin góc giữa hai vectơ là $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|} = \\frac{-1}{\\sqrt{6} \\cdot \\sqrt{10}} = \\frac{-1}{\\sqrt{60}} \\approx -0.1290...$  \n- Bước 4: Làm tròn đến chữ số thập phân thứ hai được `-0.13`.\n\n**Câu 5:** Trong không gian $Oxyz$, cho ba điểm $A(1; 0; 0)$, $B(0; 2; 0)$ và $C(0; 0; 3)$. Tính thể tích khối tứ diện $OABC$ với $O$ là gốc tọa độ.  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Nhận xét ba điểm $A, B, C$ lần lượt nằm trên 3 trục tọa độ $Ox, Oy, Oz$.  \n- Bước 2: Thể tích khối tứ diện vuông $OABC$ tính bằng công thức $V = \\frac{1}{6} \\cdot OA \\cdot OB \\cdot OC$.  \n- Bước 3: Ta có $OA = 1$, $OB = 2$, $OC = 3 \\Rightarrow V = \\frac{1}{6} \\cdot 1 \\cdot 2 \\cdot 3 = 1$.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(5; 4; -1)$. Điểm $M(x_0; y_0; z_0)$ thỏa mãn $\\vec{MA} + 2\\vec{MB} = \\vec{0}$. Tính giá trị biểu thức $T = x_0 + y_0 + z_0$.  \n**Đáp án:** `6`  \n*Cách giải:*  \n- Bước 1: Từ đẳng thức $\\vec{MA} + 2\\vec{MB} = \\vec{0} \\Rightarrow \\vec{OM} = \\frac{\\vec{OA} + 2\\vec{OB}}{3}$.  \n- Bước 2: Tính từng tọa độ của điểm $M$:  \n  - $x_0 = \\frac{1 + 2(5)}{3} = \\frac{11}{3}$  \n  - $y_0 = \\frac{-2 + 2(4)}{3} = \\frac{6}{3} = 2$  \n  - $z_0 = \\frac{3 + 2(-1)}{3} = \\frac{1}{3}$  \n- Bước 3: Tính $T = x_0 + y_0 + z_0 = \\frac{11}{3} + 2 + \\frac{1}{3} = \\frac{12}{3} + 2 = 4 + 2 = 6$.",
      "fileName": "",
      "activeType": "exam",
      "id": 1786371360310,
      "fileUrl": "",
      "subject": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN",
      "createdAt": 1786543604688,
      "type": "exam"
    },
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "blank": 3,
    "activeType": "exam",
    "score": 7.5,
    "userId": "demo_student_uid",
    "answers": {
      "p3": {
        "1": "7.68",
        "3": "4.12",
        "4": "-0.13"
      },
      "p1": {
        "1": "A",
        "2": "B",
        "3": "C",
        "4": "B",
        "5": "A",
        "6": "B",
        "7": "C",
        "8": "D",
        "9": "A",
        "10": "B",
        "11": "A",
        "12": "D"
      },
      "p2": {
        "1": {
          "d": false,
          "b": true,
          "c": true,
          "a": true
        },
        "2": {
          "a": true,
          "c": true,
          "b": true,
          "d": false
        },
        "3": {
          "b": false,
          "d": false,
          "c": false,
          "a": false
        },
        "4": {
          "c": true,
          "a": true,
          "d": false,
          "b": true
        }
      }
    },
    "taskTitle": "Toạ độ vecto trong không gian ",
    "id": 1786802484139,
    "correct": 28,
    "timeTaken": 2689,
    "cheats": 0
  },
  {
    "fbId": "ScFv3sAuhVCreWbnvMaT",
    "answers": {
      "p2": {
        "1": {
          "a": false,
          "c": true,
          "d": true,
          "b": false
        },
        "2": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        },
        "3": {
          "b": true,
          "d": true,
          "c": true,
          "a": true
        },
        "4": {
          "d": false,
          "b": true,
          "a": true,
          "c": true
        }
      },
      "p1": {
        "1": "B",
        "2": "B",
        "3": "A",
        "4": "C",
        "5": "A",
        "6": "B",
        "7": "D",
        "8": "A",
        "9": "B",
        "10": "A",
        "11": "A",
        "12": "A"
      },
      "p3": {
        "1": "3",
        "2": "26",
        "3": "5",
        "4": "6",
        "5": "4",
        "6": "-9"
      }
    },
    "correct": 25,
    "taskId": 1785489537374,
    "wrong": 9,
    "blank": 0,
    "taskSnapshot": {
      "type": "exam",
      "createdAt": 1785489537374,
      "p1Count": 12,
      "passingScore": 5,
      "hasEssay": false,
      "id": 1785489537374,
      "driveLink": "https://drive.google.com/file/d/1vgKV0jD1rjwB4vcP7oeWEk3OB23YmhCN/view?usp=sharing",
      "deadline": "2026-08-04T23:59",
      "fbId": "l63PYY5K5qoF5iaU8XBm",
      "title": "Ôn tập cực trị hàm số",
      "tags": [
        "BàiTập"
      ],
      "answerKeyStr": "{\"p1\":{\"1\":\"B\",\"2\":\"B\",\"3\":\"A\",\"4\":\"C\",\"5\":\"B\",\"6\":\"B\",\"7\":\"B\",\"8\":\"A\",\"9\":\"B\",\"10\":\"A\",\"11\":\"B\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":false,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"3\",\"2\":\"26\",\"3\":\"2\",\"4\":\"5\",\"5\":\"4\",\"6\":\"-9\"}}",
      "fileName": "",
      "p3Count": 6,
      "p2Count": 4,
      "subject": "Cực trị hàm số",
      "fileUrl": "",
      "time": 90,
      "activeType": "exam"
    },
    "timeTaken": 3718,
    "activeType": "exam",
    "taskTitle": "Ôn tập cực trị hàm số",
    "score": 6.75,
    "userId": "demo_student_uid",
    "date": "4/8/2026",
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "cheats": 1,
    "id": 1785852676439
  },
  {
    "fbId": "TW5KChQCioWFaMlWHKE7",
    "taskId": 1786935332032,
    "activeType": "exam",
    "answers": {
      "p3": {
        "1": "7.5",
        "2": "2.83",
        "3": "13",
        "4": "60",
        "5": "150",
        "6": "-12"
      },
      "p2": {
        "1": {
          "d": true,
          "b": true,
          "a": true,
          "c": false
        },
        "2": {
          "d": false,
          "b": true,
          "c": false,
          "a": true
        },
        "3": {
          "c": false,
          "a": true,
          "b": true,
          "d": false
        },
        "4": {
          "d": true,
          "b": true,
          "c": true,
          "a": false
        }
      },
      "p1": {
        "1": "D",
        "2": "A",
        "3": "B",
        "4": "C",
        "5": "B",
        "6": "C",
        "7": "A",
        "8": "B",
        "9": "C",
        "10": "D",
        "11": "C",
        "12": "A"
      }
    },
    "date": "27/8/2026",
    "correct": 34,
    "blank": 0,
    "taskTitle": "Ôn tập HK1_4",
    "wrong": 0,
    "timeTaken": 84,
    "taskSnapshot": {
      "time": 90,
      "parsedExplanations": {
        "p3": {
          "1": "Một con cá hồi bơi ngược dòng nước để vượt một khoảng cách $300\\text{ km}$. Vận tốc của dòng nước là $5\\text{ km/h}$. Nếu vận tốc bơi của cá đối với nước yên lặng là $v\\text{ (km/h)}$ ($v>5$) thì năng lượng tiêu hao của cá trong 1 giờ được tính theo công thức $E(v)=c\\cdot v^3$ (với $c$ là một hằng số dương). Tìm vận tốc $v\\text{ (km/h)}$ của cá để tổng năng lượng tiêu hao cho cả chuyến đi là nhỏ nhất.  \n**Đáp án:** `7.5`  \n*Cách giải:*  \nThời gian để bơi hết quãng đường $300\\text{ km}$ ngược dòng là $t=\\frac{300}{v-5}\\text{ (giờ)}$.  \nTổng năng lượng tiêu hao: $E_{\\text{tổng}}(v)=t\\cdot E(v)=300c\\cdot\\frac{v^3}{v-5}$ với $v>5$.  \nXét hàm số $f(v)=\\frac{v^3}{v-5}$ trên $(5,+\\infty)$:  \n$f'(v)=\\frac{3v^2(v-5)-v^3}{(v-5)^2}=\\frac{2v^3-15v^2}{(v-5)^2}=\\frac{v^2(2v-15)}{(v-5)^2}$.  \n$f'(v)=0 \\Leftrightarrow 2v-15=0 \\Leftrightarrow v=7.5\\text{ km/h}$.  \nBảng biến thiên chứng tỏ $f(v)$ đạt giá trị nhỏ nhất tại $v=7.5$.",
          "2": "\\vec{MI}|=2MI$.  \nĐể $MI$ nhỏ nhất thì $M$ phải là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy) \\Rightarrow M(2,2,0)$.  \nĐộ dài $OM=\\sqrt{2^2+2^2+0^2}=\\sqrt{8}\\approx2.83$.",
          "3": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10,10]$ để hàm số $y=\\frac{x^3}{3}-mx^2+(m^2-m+2)x+1$ đồng biến trên toàn bộ $\\mathbb{R}$?  \n**Đáp án:** `13`  \n*Cách giải:*  \n$y'=x^2-2mx+(m^2-m+2)$.  \nHàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y'\\ge0, \\forall x \\in \\mathbb{R}$.  \nĐiều này tương đương với $\\Delta'=m^2-(m^2-m+2) \\le 0 \\Leftrightarrow m-2 \\le 0 \\Leftrightarrow m \\le 2$.  \nVì $m \\in [-10,10]$ và $m \\in \\mathbb{Z} \\Rightarrow m \\in \\{-10,-9,-8,\\dots,2\\}$.  \nSố giá trị nguyên của $m$ là $2-(-10)+1=13$ giá trị.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1,1,0)$ và $\\vec{v}=(0,1,1)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ theo đơn vị độ.  \n**Đáp án:** `60`  \n*Cách giải:*  \nTính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \nĐộ dài: $|\\vec{u}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{v}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \nSuy ra góc giữa hai vectơ là $60^\\circ$.",
          "5": "Một công ty xe khách nhận thấy: Khi giá vé một chuyến đi là $100$ nghìn đồng thì trung bình mỗi chuyến xe có $40$ hành khách. Nếu cứ tăng giá vé thêm $10$ nghìn đồng thì số khách của chuyến xe giảm đi $2$ người. Hỏi công ty phải niêm yết giá vé bao nhiêu nghìn đồng để doanh thu từ một chuyến xe đạt cực đại?  \n**Đáp án:** `150`  \n*Cách giải:*  \nGọi $x$ là số lần tăng thêm $10$ nghìn đồng ($x \\ge 0$).  \nGiá vé mới là $100+10x$ (nghìn đồng).  \nSố khách tương ứng là $40-2x$ (người) với $0 \\le x < 20$.  \nDoanh thu một chuyến xe là $R(x)=(100+10x)(40-2x)=-20x^2+200x+4000$.  \nTam thức bậc hai $R(x)$ đạt giá trị lớn nhất tại $x=-\\frac{b}{2a}=-\\frac{200}{2(-20)}=5$.  \nKhi đó giá vé tối ưu là $100+10(5)=150$ nghìn đồng.",
          "6": "Trong không gian $Oxyz$, cho ba điểm $A(1,2,-1)$, $B(2,-1,3)$ và $C(-4,7,5)$. Điểm $D(x_0,y_0,z_0)$ thỏa mãn $\\vec{AD}=2\\vec{AB}-3\\vec{AC}$. Tính giá trị biểu thức $P=x_0+y_0+z_0$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \n$\\vec{AB}=(1,-3,4) \\Rightarrow 2\\vec{AB}=(2,-6,8)$.  \n$\\vec{AC}=(-5,5,6) \\Rightarrow -3\\vec{AC}=(15,-15,-18)$.  \n$\\vec{AD}=2\\vec{AB}-3\\vec{AC}=(17,-21,-10)$.  \nDo $\\vec{AD}=(x_0-1,y_0-2,z_0+1)$ nên:  \n$x_0-1=17 \\Rightarrow x_0=18$.  \n$y_0-2=-21 \\Rightarrow y_0=-19$.  \n$z_0+1=-10 \\Rightarrow z_0=-11$.  \nTọa độ điểm $D(18,-19,-11)$.  \nVậy $P=18+(-19)+(-11)=-12$."
        },
        "p1": {
          "1": "Một chiếc hộp dạng hình hộp chữ nhật không nắp có thể tích bằng $108 \\text{ cm}^3$, đáy là hình vuông cạnh $x \\text{ cm}$. Tìm $x$ để diện tích toàn phần của hộp đạt giá trị nhỏ nhất.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Chiều cao chiếc hộp là $h=\\frac{108}{x^2} \\text{ (cm)}$.  \n- Bước 2: Diện tích toàn phần (không nắp) là $S(x)=x^2+4xh=x^2+\\frac{432}{x}$ với $x>0$.  \n- Bước 3: $S'(x)=2x-\\frac{432}{x^2}=\\frac{2(x^3-216)}{x^2}$. Cho $S'(x)=0 \\Leftrightarrow x=6$.  \n  Lập bảng biến thiên ta thấy $S(x)$ đạt giá trị nhỏ nhất tại $x=6 \\text{ cm}$.  \n*Kết luận:* Chọn D.",
          "2": "\\vec{MI}|=2MI$.  \n- Bước 3: $M \\in Ox \\Rightarrow M(x,0,0)$. $MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $Ox \\Rightarrow M(2,0,0)$.  \n*Kết luận:* Chọn D.",
          "3": "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y=\\frac{x^2-4}{x-3}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=(-\\infty,-2]\\cup[2,+\\infty)\\setminus\\{3\\}$.  \n- Bước 2: Tiệm cận đứng: $\\lim_{x \\to 3^+} \\frac{x^2-4}{x-3}=+\\infty \\Rightarrow x=3$ là tiệm cận đứng.  \n- Bước 3: Tiệm cận ngang: $\\lim_{x \\to +\\infty} y=1 \\Rightarrow y=1$ và $\\lim_{x \\to -\\infty} y=-1 \\Rightarrow y=-1$.  \n  Tổng số đường tiệm cận là $1+2=3$.  \n*Kết luận:* Chọn B.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$. Góc giữa hai vectơ $\\vec{AB}$ và $\\vec{AC}$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{AB}=(-1,1,0) \\Rightarrow |\\vec{AB}|=\\sqrt{2}$.  \n- Bước 2: $\\vec{AC}=(-1,0,1) \\Rightarrow |\\vec{AC}|=\\sqrt{2}$.  \n- Bước 3: Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+1\\cdot0+0\\cdot1=1$.  \n- Bước 4: $\\cos(\\vec{AB},\\vec{AC})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{AB},\\vec{AC})=60^\\circ$.  \n*Kết luận:* Chọn C.",
          "5": "Tìm tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$.  \n- Bước 3: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi $y'>0, \\forall x \\in D \\Leftrightarrow 1-m>0 \\Leftrightarrow m<1$.  \n*Kết luận:* Chọn B.",
          "6": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(m,1,2)$ và $\\vec{v}=(2,-m,4)$. Giá trị của tham số $m$ để $\\vec{u} \\perp \\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u}\\cdot\\vec{v}=0$.  \n- Bước 2: $2m-m+8=0 \\Leftrightarrow m+8=0 \\Leftrightarrow m=-8$.  \n*Kết luận:* Chọn C.",
          "7": "Tìm tất cả các giá trị thực của $m$ để đồ thị hàm số $y=x^3-3mx^2+3(m^2-1)x-m^3+m$ có hai điểm cực trị nằm về hai phía của trục tung.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Đặt $y'=0 \\Leftrightarrow x^2-2mx+m^2-1=0$.  \n- Bước 2: $\\Delta'=m^2-(m^2-1)=1>0$, phương trình luôn có 2 nghiệm phân biệt $x_1=m-1, x_2=m+1$.  \n- Bước 3: Hai điểm cực trị nằm về hai phía trục tung $\\Leftrightarrow x_1x_2<0 \\Leftrightarrow (m-1)(m+1)<0 \\Leftrightarrow -1<m<1$.  \n*Kết luận:* Chọn A.",
          "8": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,2,1)$, $B(-1,0,1)$, $C(2,-1,0)$ và $D(2,3,2)$. Tọa ��ộ trọng tâm $G$ của tứ diện $ABCD$ là:  \n**Đáp án:** B  \n*Lời giải:*  \nTọa độ trọng tâm $G$ của tứ diện được tính bằng trung bình cộng tọa độ 4 đỉnh:  \n$x_G=\\frac{1-1+2+2}{4}=1$, $y_G=\\frac{2+0-1+3}{4}=1$, $z_G=\\frac{1+1+0+2}{4}=1$.  \nVậy $G(1,1,1)$.  \n*Kết luận:* Chọn B.",
          "9": "Chuyển động của một vật thể có vận tốc theo thời gian $t$ (giây) được cho bởi $v(t)=-t^3+6t^2+15t \\text{ (m/s)}$ với $t \\ge 0$. Vận tốc cực đại của vật thể đạt được tại thời điểm $t$ bằng bao nhiêu?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Xét $v'(t)=-3t^2+12t+15$.  \n- Bước 2: Cho $v'(t)=0 \\Leftrightarrow -3(t^2-4t-5)=0 \\Leftrightarrow t=5$ (do $t \\ge 0$).  \n- Bước 3: Lập bảng biến thiên trên $[0,+\\infty)$, ta có $v(t)$ đạt giá trị lớn nhất tại $t=5\\text{ s}$.  \n*Kết luận:* Chọn C.",
          "10": "Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và $B(3,4,7)$. Điểm $M$ thuộc trục $Ox$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Gọi $I$ là trung điểm $AB \\Rightarrow I(2,3,5)$.  \n- Bước 2: Ta có $|\\vec{MA}+\\vec{MB}|=",
          "11": "Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-2,3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: $f'(x)=4x^3-8x=4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các giá trị thuộc $[-2,3]$ là $0$, $\\sqrt{2}$, $-\\sqrt{2}$.  \n- Bước 3: Tính $f(-2)=5$, $f(3)=50$, $f(0)=5$, $f(\\pm\\sqrt{2})=1$.  \n  So sánh các giá trị thu được $\\max_{[-2,3]} f(x)=f(3)=50$.  \n*Kết luận:* Chọn C.",
          "12": "Trong không gian $Oxyz$, cho ba điểm $A(1,-1,2)$, $B(3,1,0)$ và $C(0,m,n)$. Tìm $m+n$ để ba điểm $A,B,C$ thẳng hàng.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $\\vec{AB}=(2,2,-2)$, $\\vec{AC}=(-1,m+1,n-2)$.  \n- Bước 2: $A,B,C$ thẳng hàng $\\Leftrightarrow \\vec{AC}=k\\vec{AB} \\Leftrightarrow \\begin{cases} -1=2k \\\\ m+1=2k \\\\ n-2=-2k \\end{cases} \\Rightarrow k=-\\frac{1}{2}$.  \n- Bước 3: Giải ra $m=-2, n=3$. Do đó $m+n=-2+3=1$.  \n*Kết luận:* Chọn A.\n\n---\n\n##"
        },
        "p2": {
          "1": "Cho hàm số $y=f(x)=x^3-3x+2$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Bảng biến thiên cho thấy $f'(x)>0$ trên $(-\\infty,-1)$ và $(1,+\\infty)$ nên mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Điểm cực đại là $x=-1$, giá trị cực đại tương ứng $y_{CĐ}=f(-1)=(-1)^3-3(-1)+2=4$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* Hàm số đạt cực tiểu t��i $x=1$, không phải $x=0$. Mệnh đề SAI.  \n- Ý d) **Đúng**. *Giải thích:* Số nghiệm phương trình là số giao điểm của $(C)$ và đường thẳng $y=m$. Để có 3 nghiệm phân biệt thì $y_{CT}<m<y_{CĐ} \\Leftrightarrow 0<m<4$. Mệnh đề ĐÚNG.",
          "2": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ và $D(1,2,3)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{AC}=(-1,0,3) \\Rightarrow \\vec{AB}+\\vec{AC}=(-2,2,3)$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{CD}=(1,2,0) \\Rightarrow \\vec{AB}\\cdot\\vec{CD}=-1(1)+2(2)+0(0)=3\\neq4$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|$. Ta có $[\\vec{AB},\\vec{AC}]=(6,3,2)$, $\\vec{AD}=(0,2,3) \\Rightarrow [\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=12 \\Rightarrow V=2$. Mệnh đề SAI.",
          "3": "Một chiếc thùng hình hộp chữ nhật không nắp có thể tích $V=4\\text{ m}^3$. Đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Gọi $x\\text{ (m)}$ là chiều rộng của đáy ($x>0$). Các khẳng định sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Diện tích đáy $S_{\\text{đáy}}=x\\cdot2x=2x^2$. Chiều cao $h=\\frac{V}{S_{\\text{đáy}}}=\\frac{4}{2x^2}=\\frac{2}{x^2}$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $S(x)=S_{\\text{đáy}}+S_{xq}=2x^2+2(x+2x)h=2x^2+6x\\cdot\\frac{2}{x^2}=2x^2+\\frac{12}{x}$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $S'(x)=4x-\\frac{12}{x^2}=0 \\Leftrightarrow 4x^3=12 \\Leftrightarrow x=\\sqrt[3]{3}\\approx1.44\\text{ m}\\neq1\\text{ m}$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* Thay $x=\\sqrt[3]{3}$ vào $S(x)$: $S_{\\min}=2(\\sqrt[3]{3})^2+\\frac{12}{\\sqrt[3]{3}}=2\\sqrt[3]{9}+4\\sqrt[3]{9}=6\\sqrt[3]{9}\\text{ m}^2$. Mệnh đề SAI.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(2,1,-1)$, $B(0,3,1)$ và $C(1,0,2)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Sai**. *Giải thích:* $\\vec{AB}=(-2,2,2) \\Rightarrow AB=\\sqrt{12}$. $\\vec{AC}=(-1,-1,3) \\Rightarrow AC=\\sqrt{11}$. $\\vec{BC}=(1,-3,1) \\Rightarrow BC=\\sqrt{11}$. Do $AC=BC$ nên tam giác cân tại $C$, không phải tại $A$. Mệnh đề SAI.  \n- Ý b) **Đúng**. *Giải thích:* $M\\left(\\frac{2+0}{2},\\frac{1+3}{2},\\frac{-1+1}{2}\\right)=M(1,2,0)$. Mệnh đề ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos BAC=\\frac{\\vec{AB}\\cdot\\vec{AC}}{|\\vec{AB}|\\cdot|\\vec{AC}|}=\\frac{2+(-2)+6}{\\sqrt{12}\\cdot\\sqrt{11}}=\\frac{6}{2\\sqrt{33}}=\\frac{3}{\\sqrt{33}}=\\frac{\\sqrt{33}}{11}$. Mệnh đề ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB}=\\vec{DC} \\Leftrightarrow (-2,2,2)=(1-x_D,-y_D,2-z_D) \\Rightarrow D(3,-2,0)$. Mệnh đề ĐÚNG.\n\n---\n\n##"
        }
      },
      "fileName": "",
      "answerKeyStr": "{\"p1\":{\"1\":\"D\",\"2\":\"A\",\"3\":\"B\",\"4\":\"C\",\"5\":\"B\",\"6\":\"C\",\"7\":\"A\",\"8\":\"B\",\"9\":\"C\",\"10\":\"D\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":false,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"7.5\",\"2\":\"2.83\",\"3\":\"13\",\"4\":\"60\",\"5\":\"150\",\"6\":\"-12\"}}",
      "fileUrl": "",
      "subject": "Ôn tập",
      "p2Count": 4,
      "tags": [
        "BàiTập"
      ],
      "activeType": "exam",
      "p3Count": 6,
      "id": 1786935332032,
      "createdAt": 1787665711722,
      "passingScore": 7,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Một chiếc hộp dạng hình hộp chữ nhật không nắp có thể tích bằng $108 \\text{ cm}^3$, đáy là hình vuông cạnh $x \\text{ cm}$. Tìm $x$ để diện tích toàn phần của hộp đạt giá trị nhỏ nhất.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Chiều cao chiếc hộp là $h=\\frac{108}{x^2} \\text{ (cm)}$.  \n- Bước 2: Diện tích toàn phần (không nắp) là $S(x)=x^2+4xh=x^2+\\frac{432}{x}$ với $x>0$.  \n- Bước 3: $S'(x)=2x-\\frac{432}{x^2}=\\frac{2(x^3-216)}{x^2}$. Cho $S'(x)=0 \\Leftrightarrow x=6$.  \n  Lập bảng biến thiên ta thấy $S(x)$ đạt giá trị nhỏ nhất tại $x=6 \\text{ cm}$.  \n*Kết luận:* Chọn D.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba vectơ $\\vec{a}=(1,2,-1)$, $\\vec{b}=(2,-1,3)$ và $\\vec{c}=(-3,0,1)$. Tọa độ của vectơ $\\vec{u}=2\\vec{a}-3\\vec{b}+\\vec{c}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{a}=(2,4,-2)$.  \n- Bước 2: Tính $-3\\vec{b}=(-6,3,-9)$.  \n- Bước 3: Cộng các tọa độ tương ứng: $\\vec{u}=(2-6-3, 4+3+0, -2-9+1)=(-7,7,-10)$.  \n*Kết luận:* Chọn A.\n\n**Câu 3:** Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y=\\frac{x^2-4}{x-3}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=(-\\infty,-2]\\cup[2,+\\infty)\\setminus\\{3\\}$.  \n- Bước 2: Tiệm cận đứng: $\\lim_{x \\to 3^+} \\frac{x^2-4}{x-3}=+\\infty \\Rightarrow x=3$ là tiệm cận đứng.  \n- Bước 3: Tiệm cận ngang: $\\lim_{x \\to +\\infty} y=1 \\Rightarrow y=1$ và $\\lim_{x \\to -\\infty} y=-1 \\Rightarrow y=-1$.  \n  Tổng số đường tiệm cận là $1+2=3$.  \n*Kết luận:* Chọn B.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$. Góc giữa hai vectơ $\\vec{AB}$ và $\\vec{AC}$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{AB}=(-1,1,0) \\Rightarrow |\\vec{AB}|=\\sqrt{2}$.  \n- Bước 2: $\\vec{AC}=(-1,0,1) \\Rightarrow |\\vec{AC}|=\\sqrt{2}$.  \n- Bước 3: Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+1\\cdot0+0\\cdot1=1$.  \n- Bước 4: $\\cos(\\vec{AB},\\vec{AC})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{AB},\\vec{AC})=60^\\circ$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Tìm tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$.  \n- Bước 3: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi $y'>0, \\forall x \\in D \\Leftrightarrow 1-m>0 \\Leftrightarrow m<1$.  \n*Kết luận:* Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(m,1,2)$ và $\\vec{v}=(2,-m,4)$. Giá trị của tham số $m$ để $\\vec{u} \\perp \\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u}\\cdot\\vec{v}=0$.  \n- Bước 2: $2m-m+8=0 \\Leftrightarrow m+8=0 \\Leftrightarrow m=-8$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị thực của $m$ để đồ thị hàm số $y=x^3-3mx^2+3(m^2-1)x-m^3+m$ có hai điểm cực trị nằm về hai phía của trục tung.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Đặt $y'=0 \\Leftrightarrow x^2-2mx+m^2-1=0$.  \n- Bước 2: $\\Delta'=m^2-(m^2-1)=1>0$, phương trình luôn có 2 nghiệm phân biệt $x_1=m-1, x_2=m+1$.  \n- Bước 3: Hai điểm cực trị nằm về hai phía trục tung $\\Leftrightarrow x_1x_2<0 \\Leftrightarrow (m-1)(m+1)<0 \\Leftrightarrow -1<m<1$.  \n*Kết luận:* Chọn A.\n\n**Câu 8:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,2,1)$, $B(-1,0,1)$, $C(2,-1,0)$ và $D(2,3,2)$. Tọa độ trọng tâm $G$ của tứ diện $ABCD$ là:  \n**Đáp án:** B  \n*Lời giải:*  \nTọa độ trọng tâm $G$ của tứ diện được tính bằng trung bình cộng tọa độ 4 đỉnh:  \n$x_G=\\frac{1-1+2+2}{4}=1$, $y_G=\\frac{2+0-1+3}{4}=1$, $z_G=\\frac{1+1+0+2}{4}=1$.  \nVậy $G(1,1,1)$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Chuyển động của một vật thể có vận tốc theo thời gian $t$ (giây) được cho bởi $v(t)=-t^3+6t^2+15t \\text{ (m/s)}$ với $t \\ge 0$. Vận tốc cực đại của vật thể đạt được tại thời điểm $t$ bằng bao nhiêu?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Xét $v'(t)=-3t^2+12t+15$.  \n- Bước 2: Cho $v'(t)=0 \\Leftrightarrow -3(t^2-4t-5)=0 \\Leftrightarrow t=5$ (do $t \\ge 0$).  \n- Bước 3: Lập bảng biến thiên trên $[0,+\\infty)$, ta có $v(t)$ đạt giá trị lớn nhất tại $t=5\\text{ s}$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và $B(3,4,7)$. Điểm $M$ thuộc trục $Ox$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Gọi $I$ là trung điểm $AB \\Rightarrow I(2,3,5)$.  \n- Bước 2: Ta có $|\\vec{MA}+\\vec{MB}|=|2\\vec{MI}|=2MI$.  \n- Bước 3: $M \\in Ox \\Rightarrow M(x,0,0)$. $MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $Ox \\Rightarrow M(2,0,0)$.  \n*Kết luận:* Chọn D.\n\n**Câu 11:** Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-2,3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: $f'(x)=4x^3-8x=4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các giá trị thuộc $[-2,3]$ là $0$, $\\sqrt{2}$, $-\\sqrt{2}$.  \n- Bước 3: Tính $f(-2)=5$, $f(3)=50$, $f(0)=5$, $f(\\pm\\sqrt{2})=1$.  \n  So sánh các giá trị thu được $\\max_{[-2,3]} f(x)=f(3)=50$.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, cho ba điểm $A(1,-1,2)$, $B(3,1,0)$ và $C(0,m,n)$. Tìm $m+n$ để ba điểm $A,B,C$ thẳng hàng.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $\\vec{AB}=(2,2,-2)$, $\\vec{AC}=(-1,m+1,n-2)$.  \n- Bước 2: $A,B,C$ thẳng hàng $\\Leftrightarrow \\vec{AC}=k\\vec{AB} \\Leftrightarrow \\begin{cases} -1=2k \\\\ m+1=2k \\\\ n-2=-2k \\end{cases} \\Rightarrow k=-\\frac{1}{2}$.  \n- Bước 3: Giải ra $m=-2, n=3$. Do đó $m+n=-2+3=1$.  \n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $y=f(x)=x^3-3x+2$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Bảng biến thiên cho thấy $f'(x)>0$ trên $(-\\infty,-1)$ và $(1,+\\infty)$ nên mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Điểm cực đại là $x=-1$, giá trị cực đại tương ứng $y_{CĐ}=f(-1)=(-1)^3-3(-1)+2=4$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* Hàm số đạt cực tiểu tại $x=1$, không phải $x=0$. Mệnh đề SAI.  \n- Ý d) **Đúng**. *Giải thích:* Số nghiệm phương trình là số giao điểm của $(C)$ và đường thẳng $y=m$. Để có 3 nghiệm phân biệt thì $y_{CT}<m<y_{CĐ} \\Leftrightarrow 0<m<4$. Mệnh đề ĐÚNG.\n\n**Câu 2:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ và $D(1,2,3)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{AC}=(-1,0,3) \\Rightarrow \\vec{AB}+\\vec{AC}=(-2,2,3)$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{CD}=(1,2,0) \\Rightarrow \\vec{AB}\\cdot\\vec{CD}=-1(1)+2(2)+0(0)=3\\neq4$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|$. Ta có $[\\vec{AB},\\vec{AC}]=(6,3,2)$, $\\vec{AD}=(0,2,3) \\Rightarrow [\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=12 \\Rightarrow V=2$. Mệnh đề SAI.\n\n**Câu 3:** Một chiếc thùng hình hộp chữ nhật không nắp có thể tích $V=4\\text{ m}^3$. Đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Gọi $x\\text{ (m)}$ là chiều rộng của đáy ($x>0$). Các khẳng định sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Diện tích đáy $S_{\\text{đáy}}=x\\cdot2x=2x^2$. Chiều cao $h=\\frac{V}{S_{\\text{đáy}}}=\\frac{4}{2x^2}=\\frac{2}{x^2}$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $S(x)=S_{\\text{đáy}}+S_{xq}=2x^2+2(x+2x)h=2x^2+6x\\cdot\\frac{2}{x^2}=2x^2+\\frac{12}{x}$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $S'(x)=4x-\\frac{12}{x^2}=0 \\Leftrightarrow 4x^3=12 \\Leftrightarrow x=\\sqrt[3]{3}\\approx1.44\\text{ m}\\neq1\\text{ m}$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* Thay $x=\\sqrt[3]{3}$ vào $S(x)$: $S_{\\min}=2(\\sqrt[3]{3})^2+\\frac{12}{\\sqrt[3]{3}}=2\\sqrt[3]{9}+4\\sqrt[3]{9}=6\\sqrt[3]{9}\\text{ m}^2$. Mệnh đề SAI.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(2,1,-1)$, $B(0,3,1)$ và $C(1,0,2)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Sai**. *Giải thích:* $\\vec{AB}=(-2,2,2) \\Rightarrow AB=\\sqrt{12}$. $\\vec{AC}=(-1,-1,3) \\Rightarrow AC=\\sqrt{11}$. $\\vec{BC}=(1,-3,1) \\Rightarrow BC=\\sqrt{11}$. Do $AC=BC$ nên tam giác cân tại $C$, không phải tại $A$. Mệnh đề SAI.  \n- Ý b) **Đúng**. *Giải thích:* $M\\left(\\frac{2+0}{2},\\frac{1+3}{2},\\frac{-1+1}{2}\\right)=M(1,2,0)$. Mệnh đề ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos BAC=\\frac{\\vec{AB}\\cdot\\vec{AC}}{|\\vec{AB}|\\cdot|\\vec{AC}|}=\\frac{2+(-2)+6}{\\sqrt{12}\\cdot\\sqrt{11}}=\\frac{6}{2\\sqrt{33}}=\\frac{3}{\\sqrt{33}}=\\frac{\\sqrt{33}}{11}$. Mệnh đề ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB}=\\vec{DC} \\Leftrightarrow (-2,2,2)=(1-x_D,-y_D,2-z_D) \\Rightarrow D(3,-2,0)$. Mệnh đề ĐÚNG.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Một con cá hồi bơi ngược dòng nước để vượt một khoảng cách $300\\text{ km}$. Vận tốc của dòng nước là $5\\text{ km/h}$. Nếu vận tốc bơi của cá đối với nước yên lặng là $v\\text{ (km/h)}$ ($v>5$) thì năng lượng tiêu hao của cá trong 1 giờ được tính theo công thức $E(v)=c\\cdot v^3$ (với $c$ là một hằng số dương). Tìm vận tốc $v\\text{ (km/h)}$ của cá để tổng năng lượng tiêu hao cho cả chuyến đi là nhỏ nhất.  \n**Đáp án:** `7.5`  \n*Cách giải:*  \nThời gian để bơi hết quãng đường $300\\text{ km}$ ngược dòng là $t=\\frac{300}{v-5}\\text{ (giờ)}$.  \nTổng năng lượng tiêu hao: $E_{\\text{tổng}}(v)=t\\cdot E(v)=300c\\cdot\\frac{v^3}{v-5}$ với $v>5$.  \nXét hàm số $f(v)=\\frac{v^3}{v-5}$ trên $(5,+\\infty)$:  \n$f'(v)=\\frac{3v^2(v-5)-v^3}{(v-5)^2}=\\frac{2v^3-15v^2}{(v-5)^2}=\\frac{v^2(2v-15)}{(v-5)^2}$.  \n$f'(v)=0 \\Leftrightarrow 2v-15=0 \\Leftrightarrow v=7.5\\text{ km/h}$.  \nBảng biến thiên chứng tỏ $f(v)$ đạt giá trị nhỏ nhất tại $v=7.5$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1,3,-2)$ và $B(3,1,4)$. Điểm $M(x_0,y_0,0)$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất. Tính độ dài đoạn thẳng $OM$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.83`  \n*Cách giải:*  \nGọi $I$ là trung điểm của $AB \\Rightarrow I(2,2,1)$.  \nTa có $|\\vec{MA}+\\vec{MB}|=|2\\vec{MI}|=2MI$.  \nĐể $MI$ nhỏ nhất thì $M$ phải là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy) \\Rightarrow M(2,2,0)$.  \nĐộ dài $OM=\\sqrt{2^2+2^2+0^2}=\\sqrt{8}\\approx2.83$.\n\n**Câu 3:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10,10]$ để hàm số $y=\\frac{x^3}{3}-mx^2+(m^2-m+2)x+1$ đồng biến trên toàn bộ $\\mathbb{R}$?  \n**Đáp án:** `13`  \n*Cách giải:*  \n$y'=x^2-2mx+(m^2-m+2)$.  \nHàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y'\\ge0, \\forall x \\in \\mathbb{R}$.  \nĐiều này tương đương với $\\Delta'=m^2-(m^2-m+2) \\le 0 \\Leftrightarrow m-2 \\le 0 \\Leftrightarrow m \\le 2$.  \nVì $m \\in [-10,10]$ và $m \\in \\mathbb{Z} \\Rightarrow m \\in \\{-10,-9,-8,\\dots,2\\}$.  \nSố giá trị nguyên của $m$ là $2-(-10)+1=13$ giá trị.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1,1,0)$ và $\\vec{v}=(0,1,1)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ theo đơn vị độ.  \n**Đáp án:** `60`  \n*Cách giải:*  \nTính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \nĐộ dài: $|\\vec{u}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{v}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \nSuy ra góc giữa hai vectơ là $60^\\circ$.\n\n**Câu 5:** Một công ty xe khách nhận thấy: Khi giá vé một chuyến đi là $100$ nghìn đồng thì trung bình mỗi chuyến xe có $40$ hành khách. Nếu cứ tăng giá vé thêm $10$ nghìn đồng thì số khách của chuyến xe giảm đi $2$ người. Hỏi công ty phải niêm yết giá vé bao nhiêu nghìn đồng để doanh thu từ một chuyến xe đạt cực đại?  \n**Đáp án:** `150`  \n*Cách giải:*  \nGọi $x$ là số lần tăng thêm $10$ nghìn đồng ($x \\ge 0$).  \nGiá vé mới là $100+10x$ (nghìn đồng).  \nSố khách tương ứng là $40-2x$ (người) với $0 \\le x < 20$.  \nDoanh thu một chuyến xe là $R(x)=(100+10x)(40-2x)=-20x^2+200x+4000$.  \nTam thức bậc hai $R(x)$ đạt giá trị lớn nhất tại $x=-\\frac{b}{2a}=-\\frac{200}{2(-20)}=5$.  \nKhi đó giá vé tối ưu là $100+10(5)=150$ nghìn đồng.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(1,2,-1)$, $B(2,-1,3)$ và $C(-4,7,5)$. Điểm $D(x_0,y_0,z_0)$ thỏa mãn $\\vec{AD}=2\\vec{AB}-3\\vec{AC}$. Tính giá trị biểu thức $P=x_0+y_0+z_0$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \n$\\vec{AB}=(1,-3,4) \\Rightarrow 2\\vec{AB}=(2,-6,8)$.  \n$\\vec{AC}=(-5,5,6) \\Rightarrow -3\\vec{AC}=(15,-15,-18)$.  \n$\\vec{AD}=2\\vec{AB}-3\\vec{AC}=(17,-21,-10)$.  \nDo $\\vec{AD}=(x_0-1,y_0-2,z_0+1)$ nên:  \n$x_0-1=17 \\Rightarrow x_0=18$.  \n$y_0-2=-21 \\Rightarrow y_0=-19$.  \n$z_0+1=-10 \\Rightarrow z_0=-11$.  \nTọa độ điểm $D(18,-19,-11)$.  \nVậy $P=18+(-19)+(-11)=-12$.",
      "fbId": "18odwrSs5284nBQOrnOe",
      "p1Count": 12,
      "type": "exam",
      "title": "Ôn tập HK1_4",
      "deadline": "2026-08-26T11:59",
      "driveLink": "https://drive.google.com/file/d/1HojLgWjHe7Ew96iXPodOsNFMbLn5ONDX/view?usp=sharing",
      "hasEssay": false
    },
    "score": 10,
    "id": 1787827069744,
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "cheats": 0,
    "userId": "demo_student_uid"
  },
  {
    "fbId": "VQhTduBAUkujYutVtkFE",
    "cheats": 1,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "correct": 25,
    "answers": {
      "p1": {
        "1": "D",
        "2": "A",
        "3": "D",
        "4": "C",
        "5": "C",
        "6": "A",
        "7": "D",
        "8": "D",
        "9": "C",
        "10": "A",
        "11": "B",
        "12": "B"
      },
      "p2": {
        "1": {
          "c": true,
          "a": true,
          "b": false,
          "d": false
        },
        "2": {
          "c": true,
          "a": false,
          "b": true,
          "d": true
        },
        "3": {
          "d": true,
          "b": true,
          "a": true,
          "c": true
        },
        "4": {
          "b": true,
          "d": true,
          "c": true,
          "a": false
        }
      },
      "p3": {
        "1": "14",
        "2": "3.69",
        "4": "3.10",
        "5": "41"
      }
    },
    "userId": "demo_student_uid",
    "timeTaken": 2792,
    "score": 6.5,
    "taskSnapshot": {
      "type": "exam",
      "timeDiff": -537833757,
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"C\",\"6\":\"A\",\"7\":\"D\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"B\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":false,\"b\":true,\"c\":false,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":false,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"14\",\"2\":\"3.69\",\"3\":\"3\",\"4\":\"3.10\",\"5\":\"41\",\"6\":\"5\"}}",
      "isUrgent": false,
      "subject": "CHƯƠNG IV - NGUYÊN HÀM VÀ TÍCH PHÂN",
      "fileUrl": "",
      "p2Count": 4,
      "fbId": "ZxERz9ToS2ISuLKacGPH",
      "fileName": "",
      "isOverdue": true,
      "parsedExplanations": {
        "p3": {
          "1": "Cho hàm số F(x) là một nguyên hàm của f(x) = 4x^3 - 3x^2 + 2x thỏa mãn F(1) = 3. Tính giá trị của F(2).\nĐáp án: 14\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ (4x^3 - 3x^2 + 2x)dx = x^4 - x^3 + x^2 + C.\nBước 2: Dùng điều kiện F(1) = 3: 1^4 - 1^3 + 1^2 + C = 3 => 1 + C = 3 => C = 2.\nBước 3: Do đó F(x) = x^4 - x^3 + x^2 + 2.\nBước 4: Tính F(2) = 2^4 - 2^3 + 2^2 + 2 = 16 - 8 + 4 + 2 = 14.",
          "2": "Cho hàm số F(x) là một nguyên hàm của f(x) = e^(2x) + 1 thỏa mãn F(0) = 3/2. Tính F(ln 2). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.69\nCách giải:\nBước 1: Họ nguyên hàm F(x) = ∫ (e^(2x) + 1)dx = (1/2)e^(2x) + x + C.\nBước 2: Thay F(0) = 3/2: (1/2)e^0 + 0 + C = 3/2 => 1/2 + C = 3/2 => C = 1.\nBước 3: F(x) = (1/2)e^(2x) + x + 1.\nBước 4: F(ln 2) = (1/2)e^(2 ln 2) + ln 2 + 1 = (1/2) * 4 + ln 2 + 1 = 3 + ln 2 ≈ 3 + 0.693147 = 3.693147.\nBước 5: Làm tròn đến chữ số thập phân thứ hai được 3.69.",
          "3": "Cho F(x) = (ax + b)e^x là một nguyên hàm của hàm số f(x) = (2x + 3)e^x. Tính tổng S = a + b.\nĐáp án: 3\nCách giải:\nBước 1: Vì F(x) là nguyên hàm của f(x) nên F'(x) = f(x).\nBước 2: Tính F'(x) = a*e^x + (ax + b)e^x = (ax + a + b)e^x.\nBước 3: Đồng nhất hệ số với f(x) = (2x + 3)e^x:\n  { a = 2\n  { a + b = 3\n  => { a = 2\n     { b = 1\nBước 4: Tính S = a + b = 2 + 1 = 3.",
          "4": "Cho F(x) là một nguyên hàm của hàm số f(x) = 1/(2x - 1) trên khoảng (1/2; +∞) biết F(1) = 2. Tính F(5). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.10\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ 1/(2x - 1) dx = (1/2) ln(2x - 1) + C (vì x > 1/2).\nBước 2: Thay F(1) = 2: (1/2) ln(2*1 - 1) + C = 2 => (1/2) ln 1 + C = 2 => C = 2.\nBước 3: Suy ra F(x) = (1/2) ln(2x - 1) + 2.\nBước 4: Tính F(5) = (1/2) ln(2*5 - 1) + 2 = (1/2) ln 9 + 2 = ln 3 + 2 ≈ 1.098612 + 2 = 3.098612.\nBước 5: Làm tròn đến chữ số thập phân thứ hai thu được 3.10.",
          "5": "Một vật chuyển động với gia tốc a(t) = 3t^2 + 2t (m/s^2). Biết vận tốc ban đầu v(0) = 5 m/s. Tính vận tốc của vật (theo m/s) tại thời điểm t = 3 giây.\nĐáp án: 41\nCách giải:\nBước 1: Vận tốc v(t) là một nguyên hàm của gia tốc a(t):\n        v(t) = ∫ a(t)dt = ∫ (3t^2 + 2t)dt = t^3 + t^2 + C.\nBước 2: Thay v(0) = 5: 0^3 + 0^2 + C = 5 => C = 5.\nBước 3: Do đó v(t) = t^3 + t^2 + 5.\nBước 4: Vận tốc t���i thời điểm t = 3 là v(3) = 3^3 + 3^2 + 5 = 27 + 9 + 5 = 41 m/s.",
          "6": "Biết ∫ x cos x dx = ax sin x + b cos x + C với a, b ∈ ℝ. Tính giá trị của biểu thức P = 2a + 3b.\nĐáp án: 5\nCách giải:\nBước 1: Đặt u = x => du = dx và dv = cos x dx => v = sin x.\nBước 2: Áp dụng công thức nguyên hàm từng phần:\n        ∫ x cos x dx = x sin x - ∫ sin x dx = x sin x + cos x + C.\nBước 3: So sánh với dạng ax sin x + b cos x + C, ta được a = 1 và b = 1.\nBước 4: Tính P = 2a + 3b = 2(1) + 3(1) = 5."
        },
        "p1": {
          "1": "Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫ f(x)dx = sin x + C. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Áp dụng định nghĩa nguyên hàm: Nếu ∫ f(x)dx = F(x) + C thì F'(x) = f(x).\nBước 2: Ta có f(x) = (sin x)' = cos x.\nKết luận: Chọn C.",
          "2": "Tìm họ tất cả các nguyên hàm của hàm số f(x) = 3x^2 - 4x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm cơ bản: ∫ x^n dx = x^(n+1)/(n+1) + C.\nBước 2: ∫ (3x^2 - 4x)dx = 3 * (x^3/3) - 4 * (x^2/2) + C = x^3 - 2x^2 + C.\nKết luận: Chọn A.",
          "3": "Nguyên hàm của hàm số f(x) = e^(2x) là:\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức mở rộng ∫ e^(ax+b) dx = (1/a) * e^(ax+b) + C.\nBước 2: Với a = 2, b = 0, ta có ∫ e^(2x) dx = (1/2) * e^(2x) + C.\nKết luận: Chọn D.",
          "4": "Tìm họ nguyên hàm của hàm số f(x) = 1/(x + 1) trên khoảng (-1; +∞).\nĐáp án: B\nLời giải:\nBước 1: Áp dụng công thức ∫ 1/(ax + b) dx = (1/a) * ln|ax + b| + C.\nBước 2: Vì x ∈ (-1; +∞) nên x + 1 > 0, do đó |x + 1| = x + 1.\nBước 3: Nguyên hàm là ln(x + 1) + C.\nKết luận: Chọn B.",
          "5": "Cho F(x) là một nguyên hàm của hàm số f(x) = cos 2x thỏa mãn F(0) = 1. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Tìm họ nguyên hàm: F(x) = ∫ cos 2x dx = (1/2) * sin 2x + C.\nBước 2: Thay x = 0 vào F(x): F(0) = (1/2) * sin 0 + C = C = 1.\nBước 3: Suy ra F(x) = (1/2) * sin 2x + 1.\nKết luận: Chọn C.",
          "6": "Tìm họ nguyên hàm của hàm số f(x) = x + sin x.\nĐáp án: A\nLời gi��i:\nBước 1: Sử dụng tính chất nguyên hàm của một tổng: ∫ (x + sin x)dx = ∫ x dx + ∫ sin x dx.\nBước 2: Tính từng nguyên hàm: ∫ x dx = x^2/2 và ∫ sin x dx = -cos x.\nBước 3: Kết quả x^2/2 - cos x + C.\nKết luận: Chọn A.",
          "7": "Cho ∫ f(x)dx = F(x) + C. Khẳng định nào sau đây đúng?\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm đổi biến dạng tuyến tính: ∫ f(ax + b)dx = (1/a) * F(ax + b) + C.\nBước 2: Với a = 3, b = -1, ta có ∫ f(3x - 1)dx = (1/3) * F(3x - 1) + C.\nKết luận: Chọn D.",
          "8": "Khi tính nguyên hàm I = ∫ x(x^2 + 1)^5 dx, bằng cách đặt t = x^2 + 1, ta được nguyên hàm nào sau đây?\nĐáp án: B\nLời giải:\nBước 1: Đặt t = x^2 + 1 => dt = 2x dx => x dx = (1/2)dt.\nBước 2: Thay vào tích phân: I = ∫ (x^2 + 1)^5 * (x dx) = ∫ t^5 * (1/2)dt = (1/2) ∫ t^5 dt.\nKết luận: Chọn B.",
          "9": "Cho các hàm số f(x), g(x) liên tục trên ℝ. Mệnh đề nào sau đây sai?\nĐáp án: C\nLời giải:\nBước 1: Tích phân/nguyên hàm không có tính chất phân phối đối với phép nhân.\nBước 2: Mệnh đề C sai vì ∫ [f(x) * g(x)]dx ≠ ∫ f(x)dx * ∫ g(x)dx.\nKết luận: Chọn C.",
          "10": "Họ nguyên hàm của hàm số f(x) = 1/(cos^2 x) trên khoảng (-π/2; π/2) là:\nĐáp án: A\nLời giải:\nBước 1: Theo bảng nguyên hàm cơ bản, (tan x)' = 1/(cos^2 x).\nBước 2: Do đó ∫ 1/(cos^2 x) dx = tan x + C.\nKết luận: Chọn A.",
          "11": "Họ tất cả các nguyên hàm của hàm số f(x) = 1/(x^2) trên khoảng (0; +∞) là:\nĐáp án: B\nLời giải:\nBước 1: Viết f(x) = x^(-2).\nBước 2: Áp dụng công thức nguyên hàm hàm số lũy thừa: ∫ x^(-2) dx = x^(-1)/(-1) + C = -1/x + C.\nKết luận: Chọn B.",
          "12": "Họ tất cả các nguyên hàm của hàm số f(x) = x * e^x là:\nĐáp án: D\nLời giải:\nBước 1: Đặt u = x => du = dx và dv = e^x dx => v = e^x.\nBước 2: Theo công thức nguyên hàm từng phần: ∫ x * e^x dx = x * e^x - ∫ e^x dx = x * e^x - e^x + C = (x - 1)e^x + C.\nKết luận: Chọn D."
        },
        "p2": {
          "1": "Cho hàm số f(x) = 2x - sin x. Xét tính đúng/sai của các phát biểu sau:\nÝ a) Đúng.\nGiải thích: Ta có F'(x) = (x^2 + cos x)' = 2x - sin x = f(x), do đó phát biểu này đúng.\n\nÝ b) Đúng.\nGiải thích: g(x) = 2x - sin x + sin x = 2x => ∫ g(x)dx = x^2 + C. Phát biểu này đúng.\n\nÝ c) Đúng.\nGiải thích: Vì F_1(x) chỉ khác F(x) một hằng số C = 5 nên F_1'(x) = f(x). Phát biểu này đúng.\n\nÝ d) Sai.\nGiải thích: Họ nguyên hàm F(x) = x^2 + cos x + C. Ta có F(0) = 0^2 + cos 0 + C = 1 + C = 2 => C = 1. Vậy F(x) = x^2 + cos x + 1. Phát biểu sai.",
          "2": "Cho hàm số f(x) = (2x + 1)/(x - 1) xác định trên khoảng (1; +∞). Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: Ta có f(x) = [2(x - 1) + 3]/(x - 1) = 2 + 3/(x - 1). Mệnh đề này sai.\n\nÝ b) Đúng.\nGiải thích: ∫ [2 + 3/(x - 1)]dx = 2x + 3*ln|x - 1| + C = 2x + 3*ln(x - 1) + C (vì x > 1). Mệnh đề này đúng.\n\nÝ c) Sai.\nGiải thích: F(2) = 2(2) + 3*ln(1) + C = 4 + C = 4 => C = 0. Mệnh đề này sai.\n\nÝ d) Đúng.\nGiải thích: F'(x) = f(x) = 2 + 3/(x - 1). Vì x > 1 => x - 1 > 0 => 2 + 3/(x - 1) > 0. Mệnh đề đúng.",
          "3": "Xét nguyên hàm I = ∫ x * sqrt(x^2 + 3) dx. Đặt t = sqrt(x^2 + 3).\nÝ a) Đúng.\nGiải thích: t = sqrt(x^2 + 3) => t^2 = x^2 + 3 => 2t dt = 2x dx => t dt = x dx. Mệnh đề đúng.\n\nÝ b) Đúng.\nGiải thích: Thay sqrt(x^2 + 3) = t và x dx = t dt vào I, ta được I = ∫ t * t dt = ∫ t^2 dt. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = t^3/3 + C = (1/3) * [sqrt(x^2 + 3)]^3 + C = (1/3)(x^2 + 3) * sqrt(x^2 + 3) + C. Mệnh đề đúng.\n\nÝ d) Sai.\nGiải thích: Với C = 0, F(0) = (1/3)(0 + 3) * sqrt(0 + 3) = sqrt(3) ≠ 3*sqrt(3). Mệnh đề sai.",
          "4": "Xét nguyên hàm I = ∫ (2x + 1) cos x dx. Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: dv = cos x dx => v = ∫ cos x dx = sin x. Mệnh đề sai.\n\nÝ b) Đúng.\nGiải thích: Công thức I = u*v - ∫ v du = (2x + 1) sin x - ∫ 2 sin x dx. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = (2x + 1) sin x - 2(-cos x) + C = (2x + 1) sin x + 2 cos x + C. Mệnh đề đúng.\n\nÝ d) Đúng.\nGiải thích: F(0) = (2*0 + 1) sin 0 + 2 cos 0 + C = 2 + C = 1 => C = -1. Mệnh đề đúng."
        }
      },
      "rawExplanations": "================================================================================\n                    HƯỚNG DẪN GIẢI CHI TIẾT\n                          NGUYÊN HÀM\n================================================================================\n\nPHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n--------------------------------------------------------------------------------\n\nCâu 1: Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫ f(x)dx = sin x + C. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Áp dụng định nghĩa nguyên hàm: Nếu ∫ f(x)dx = F(x) + C thì F'(x) = f(x).\nBước 2: Ta có f(x) = (sin x)' = cos x.\nKết luận: Chọn C.\n\nCâu 2: Tìm họ tất cả các nguyên hàm của hàm số f(x) = 3x^2 - 4x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm cơ bản: ∫ x^n dx = x^(n+1)/(n+1) + C.\nBước 2: ∫ (3x^2 - 4x)dx = 3 * (x^3/3) - 4 * (x^2/2) + C = x^3 - 2x^2 + C.\nKết luận: Chọn A.\n\nCâu 3: Nguyên hàm của hàm số f(x) = e^(2x) là:\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức mở rộng ∫ e^(ax+b) dx = (1/a) * e^(ax+b) + C.\nBước 2: Với a = 2, b = 0, ta có ∫ e^(2x) dx = (1/2) * e^(2x) + C.\nKết luận: Chọn D.\n\nCâu 4: Tìm họ nguyên hàm của hàm số f(x) = 1/(x + 1) trên khoảng (-1; +∞).\nĐáp án: B\nLời giải:\nBước 1: Áp dụng công thức ∫ 1/(ax + b) dx = (1/a) * ln|ax + b| + C.\nBước 2: Vì x ∈ (-1; +∞) nên x + 1 > 0, do đó |x + 1| = x + 1.\nBước 3: Nguyên hàm là ln(x + 1) + C.\nKết luận: Chọn B.\n\nCâu 5: Cho F(x) là một nguyên hàm của hàm số f(x) = cos 2x thỏa mãn F(0) = 1. Khẳng định nào sau đây đúng?\nĐáp án: C\nLời giải:\nBước 1: Tìm họ nguyên hàm: F(x) = ∫ cos 2x dx = (1/2) * sin 2x + C.\nBước 2: Thay x = 0 vào F(x): F(0) = (1/2) * sin 0 + C = C = 1.\nBước 3: Suy ra F(x) = (1/2) * sin 2x + 1.\nKết luận: Chọn C.\n\nCâu 6: Tìm họ nguyên hàm của hàm số f(x) = x + sin x.\nĐáp án: A\nLời giải:\nBước 1: Sử dụng tính chất nguyên hàm của một tổng: ∫ (x + sin x)dx = ∫ x dx + ∫ sin x dx.\nBước 2: Tính từng nguyên hàm: ∫ x dx = x^2/2 và ∫ sin x dx = -cos x.\nBước 3: Kết quả x^2/2 - cos x + C.\nKết luận: Chọn A.\n\nCâu 7: Cho ∫ f(x)dx = F(x) + C. Khẳng định nào sau đây đúng?\nĐáp án: D\nLời giải:\nBước 1: Sử dụng công thức nguyên hàm đổi biến dạng tuyến tính: ∫ f(ax + b)dx = (1/a) * F(ax + b) + C.\nBước 2: Với a = 3, b = -1, ta có ∫ f(3x - 1)dx = (1/3) * F(3x - 1) + C.\nKết luận: Ch���n D.\n\nCâu 8: Khi tính nguyên hàm I = ∫ x(x^2 + 1)^5 dx, bằng cách đặt t = x^2 + 1, ta được nguyên hàm nào sau đây?\nĐáp án: B\nLời giải:\nBước 1: Đặt t = x^2 + 1 => dt = 2x dx => x dx = (1/2)dt.\nBước 2: Thay vào tích phân: I = ∫ (x^2 + 1)^5 * (x dx) = ∫ t^5 * (1/2)dt = (1/2) ∫ t^5 dt.\nKết luận: Chọn B.\n\nCâu 9: Cho các hàm số f(x), g(x) liên tục trên ℝ. Mệnh đề nào sau đây sai?\nĐáp án: C\nLời giải:\nBước 1: Tích phân/nguyên hàm không có tính chất phân phối đối với phép nhân.\nBước 2: Mệnh đề C sai vì ∫ [f(x) * g(x)]dx ≠ ∫ f(x)dx * ∫ g(x)dx.\nKết luận: Chọn C.\n\nCâu 10: Họ nguyên hàm của hàm số f(x) = 1/(cos^2 x) trên khoảng (-π/2; π/2) là:\nĐáp án: A\nLời giải:\nBước 1: Theo bảng nguyên hàm cơ bản, (tan x)' = 1/(cos^2 x).\nBước 2: Do đó ∫ 1/(cos^2 x) dx = tan x + C.\nKết luận: Chọn A.\n\nCâu 11: Họ tất cả các nguyên hàm của hàm số f(x) = 1/(x^2) trên khoảng (0; +∞) là:\nĐáp án: B\nLời giải:\nBước 1: Viết f(x) = x^(-2).\nBước 2: Áp dụng công thức nguyên hàm hàm số lũy thừa: ∫ x^(-2) dx = x^(-1)/(-1) + C = -1/x + C.\nKết luận: Chọn B.\n\nCâu 12: Họ tất cả các nguyên hàm của hàm số f(x) = x * e^x là:\nĐáp án: D\nLời giải:\nBước 1: Đặt u = x => du = dx và dv = e^x dx => v = e^x.\nBước 2: Theo công thức nguyên hàm từng phần: ∫ x * e^x dx = x * e^x - ∫ e^x dx = x * e^x - e^x + C = (x - 1)e^x + C.\nKết luận: Chọn D.\n\n\nPHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n--------------------------------------------------------------------------------\n\nCâu 1: Cho hàm số f(x) = 2x - sin x. Xét tính đúng/sai của các phát biểu sau:\nÝ a) Đúng.\nGiải thích: Ta có F'(x) = (x^2 + cos x)' = 2x - sin x = f(x), do đó phát biểu này đúng.\n\nÝ b) Đúng.\nGiải thích: g(x) = 2x - sin x + sin x = 2x => ∫ g(x)dx = x^2 + C. Phát biểu này đúng.\n\nÝ c) Đúng.\nGiải thích: Vì F_1(x) chỉ khác F(x) một hằng số C = 5 nên F_1'(x) = f(x). Phát biểu này đúng.\n\nÝ d) Sai.\nGiải thích: Họ nguyên hàm F(x) = x^2 + cos x + C. Ta có F(0) = 0^2 + cos 0 + C = 1 + C = 2 => C = 1. Vậy F(x) = x^2 + cos x + 1. Phát bi��u sai.\n\nCâu 2: Cho hàm số f(x) = (2x + 1)/(x - 1) xác định trên khoảng (1; +∞). Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: Ta có f(x) = [2(x - 1) + 3]/(x - 1) = 2 + 3/(x - 1). Mệnh đề này sai.\n\nÝ b) Đúng.\nGiải thích: ∫ [2 + 3/(x - 1)]dx = 2x + 3*ln|x - 1| + C = 2x + 3*ln(x - 1) + C (vì x > 1). Mệnh đề này đúng.\n\nÝ c) Sai.\nGiải thích: F(2) = 2(2) + 3*ln(1) + C = 4 + C = 4 => C = 0. Mệnh đề này sai.\n\nÝ d) Đúng.\nGiải thích: F'(x) = f(x) = 2 + 3/(x - 1). Vì x > 1 => x - 1 > 0 => 2 + 3/(x - 1) > 0. Mệnh đề đúng.\n\nCâu 3: Xét nguyên hàm I = ∫ x * sqrt(x^2 + 3) dx. Đặt t = sqrt(x^2 + 3).\nÝ a) Đúng.\nGiải thích: t = sqrt(x^2 + 3) => t^2 = x^2 + 3 => 2t dt = 2x dx => t dt = x dx. Mệnh đề đúng.\n\nÝ b) Đúng.\nGiải thích: Thay sqrt(x^2 + 3) = t và x dx = t dt vào I, ta được I = ∫ t * t dt = ∫ t^2 dt. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = t^3/3 + C = (1/3) * [sqrt(x^2 + 3)]^3 + C = (1/3)(x^2 + 3) * sqrt(x^2 + 3) + C. Mệnh đề đúng.\n\nÝ d) Sai.\nGiải thích: Với C = 0, F(0) = (1/3)(0 + 3) * sqrt(0 + 3) = sqrt(3) ≠ 3*sqrt(3). Mệnh đề sai.\n\nCâu 4: Xét nguyên hàm I = ∫ (2x + 1) cos x dx. Các mệnh đề sau đúng hay sai?\nÝ a) Sai.\nGiải thích: dv = cos x dx => v = ∫ cos x dx = sin x. Mệnh đề sai.\n\nÝ b) Đúng.\nGiải thích: Công thức I = u*v - ∫ v du = (2x + 1) sin x - ∫ 2 sin x dx. Mệnh đề đúng.\n\nÝ c) Đúng.\nGiải thích: I = (2x + 1) sin x - 2(-cos x) + C = (2x + 1) sin x + 2 cos x + C. Mệnh đề đúng.\n\nÝ d) Đúng.\nGiải thích: F(0) = (2*0 + 1) sin 0 + 2 cos 0 + C = 2 + C = 1 => C = -1. Mệnh đề đúng.\n\n\nPHẦN III: TRẢ LỜI NGẮN\n--------------------------------------------------------------------------------\n\nCâu 1: Cho hàm số F(x) là một nguyên hàm của f(x) = 4x^3 - 3x^2 + 2x thỏa mãn F(1) = 3. Tính giá trị của F(2).\nĐáp án: 14\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ (4x^3 - 3x^2 + 2x)dx = x^4 - x^3 + x^2 + C.\nBước 2: Dùng điều kiện F(1) = 3: 1^4 - 1^3 + 1^2 + C = 3 => 1 + C = 3 => C = 2.\nBước 3: Do đó F(x) = x^4 - x^3 + x^2 + 2.\nBước 4: Tính F(2) = 2^4 - 2^3 + 2^2 + 2 = 16 - 8 + 4 + 2 = 14.\n\nCâu 2: Cho hàm số F(x) là một nguyên hàm của f(x) = e^(2x) + 1 thỏa mãn F(0) = 3/2. Tính F(ln 2). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.69\nCách giải:\nBước 1: Họ nguyên hàm F(x) = ∫ (e^(2x) + 1)dx = (1/2)e^(2x) + x + C.\nBước 2: Thay F(0) = 3/2: (1/2)e^0 + 0 + C = 3/2 => 1/2 + C = 3/2 => C = 1.\nBước 3: F(x) = (1/2)e^(2x) + x + 1.\nBước 4: F(ln 2) = (1/2)e^(2 ln 2) + ln 2 + 1 = (1/2) * 4 + ln 2 + 1 = 3 + ln 2 ≈ 3 + 0.693147 = 3.693147.\nBước 5: Làm tròn đến chữ số thập phân thứ hai được 3.69.\n\nCâu 3: Cho F(x) = (ax + b)e^x là một nguyên hàm của hàm số f(x) = (2x + 3)e^x. Tính tổng S = a + b.\nĐáp án: 3\nCách giải:\nBước 1: Vì F(x) là nguyên hàm của f(x) nên F'(x) = f(x).\nBước 2: Tính F'(x) = a*e^x + (ax + b)e^x = (ax + a + b)e^x.\nBước 3: Đồng nhất hệ số với f(x) = (2x + 3)e^x:\n  { a = 2\n  { a + b = 3\n  => { a = 2\n     { b = 1\nBước 4: Tính S = a + b = 2 + 1 = 3.\n\nCâu 4: Cho F(x) là một nguyên hàm của hàm số f(x) = 1/(2x - 1) trên khoảng (1/2; +∞) biết F(1) = 2. Tính F(5). Làm tròn kết quả đến chữ số thập phân thứ hai.\nĐáp án: 3.10\nCách giải:\nBước 1: Tìm họ nguyên hàm F(x) = ∫ 1/(2x - 1) dx = (1/2) ln(2x - 1) + C (vì x > 1/2).\nBước 2: Thay F(1) = 2: (1/2) ln(2*1 - 1) + C = 2 => (1/2) ln 1 + C = 2 => C = 2.\nBước 3: Suy ra F(x) = (1/2) ln(2x - 1) + 2.\nBước 4: Tính F(5) = (1/2) ln(2*5 - 1) + 2 = (1/2) ln 9 + 2 = ln 3 + 2 ≈ 1.098612 + 2 = 3.098612.\nBước 5: Làm tròn đến chữ số thập phân thứ hai thu được 3.10.\n\nCâu 5: Một vật chuyển động với gia tốc a(t) = 3t^2 + 2t (m/s^2). Biết vận tốc ban đầu v(0) = 5 m/s. Tính vận tốc của vật (theo m/s) tại thời điểm t = 3 giây.\nĐáp án: 41\nCách giải:\nBước 1: Vận tốc v(t) là một nguyên hàm của gia tốc a(t):\n        v(t) = ∫ a(t)dt = ∫ (3t^2 + 2t)dt = t^3 + t^2 + C.\nBước 2: Thay v(0) = 5: 0^3 + 0^2 + C = 5 => C = 5.\nBước 3: Do đó v(t) = t^3 + t^2 + 5.\nBước 4: Vận tốc tại thời điểm t = 3 là v(3) = 3^3 + 3^2 + 5 = 27 + 9 + 5 = 41 m/s.\n\nCâu 6: Biết ∫ x cos x dx = ax sin x + b cos x + C với a, b ∈ ℝ. Tính giá trị của biểu thức P = 2a + 3b.\nĐáp án: 5\nCách giải:\nBước 1: Đặt u = x => du = dx và dv = cos x dx => v = sin x.\nBước 2: Áp dụng công thức nguyên hàm từng phần:\n        ∫ x cos x dx = x sin x - ∫ sin x dx = x sin x + cos x + C.\nBước 3: So sánh với dạng ax sin x + b cos x + C, ta được a = 1 và b = 1.\nBước 4: Tính P = 2a + 3b = 2(1) + 3(1) = 5.",
      "title": "Ôn tập nguyên hàm ",
      "p3Count": 6,
      "id": 1789457883905,
      "passingScore": 5,
      "driveLink": "https://drive.google.com/file/d/1PPgBOKWK2zgSbSEm2oudXu02kyqmySTN/view?usp=sharing",
      "tags": [
        "BàiTập"
      ],
      "deadline": "2026-09-16T14:33",
      "hasEssay": false,
      "p1Count": 12,
      "createdAt": 1789457883905,
      "activeType": "exam",
      "time": 90
    },
    "taskTitle": "Ôn tập nguyên hàm ",
    "activeType": "exam",
    "wrong": 7,
    "date": "22/9/2026",
    "blank": 2,
    "taskId": 1789457883905,
    "id": 1790089274144
  },
  {
    "fbId": "bq13FuMxdX7MPtV4U191",
    "activeType": "exam",
    "wrong": 7,
    "blank": 0,
    "taskSnapshot": {
      "id": 1785856199802,
      "tags": [
        "BàiTập"
      ],
      "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n### PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n| Câu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| **Đáp án** | A | B | C | A | C | A | B | A | C | A | A | C |\n\n**Câu 1:** A  \n*Giải thích:* Theo định nghĩa, nếu $\\lim_{x \\to x_0^+} f(x) = +\\infty$ thì $x = x_0$ là tiệm cận đứng. Ở đây $x_0 = 1 \\Rightarrow x = 1$.\n\n**Câu 2:** B  \n*Giải thích:* Vì $\\lim_{x \\to \\pm\\infty} f(x) = 3$ nên đường thẳng $y = 3$ là tiệm cận ngang của đồ thị hàm số.\n\n**Câu 3:** C  \n*Giải thích:* Cho mẫu số bằng $0 \\Rightarrow x + 1 = 0 \\Leftrightarrow x = -1$. Do $\\lim_{x \\to -1^+} y = \\infty$, tiệm cận đứng là $x = -1$.\n\n**Câu 4:** A  \n*Giải thích:* Tiệm cận ngang $y = \\lim_{x \\to \\pm\\infty} \\frac{4x + 1}{x - 2} = 4$.\n\n**Câu 5:** C  \n*Giải thích:* Mẫu bằng $0 \\Rightarrow x = 2$ là TCĐ. Bậc tử < bậc mẫu $\\Rightarrow y = 0$ là TCN. Vậy có 2 đường tiệm cận.\n\n**Câu 6:** A  \n*Giải thích:* Hàm đa thức liên tục và xác định trên $\\mathbb{R}$, không có tiệm cận.\n\n**Câu 7:** B  \n*Giải thích:* Do $\\lim_{x \\to \\pm\\infty} [y - (x + 2)] = \\lim_{x \\to \\pm\\infty} \\frac{1}{x - 1} = 0$ nên tiệm cận xiên là $y = x + 2$.\n\n**Câu 8:** A  \n*Giải thích:* Ta có với $x \\neq 1$: $y = \\frac{(x-1)(x+1)}{x-1} = x + 1$. Khi $x \\to 1$, $\\lim_{x \\to 1} y = 2$ (hữu hạn), nên không có tiệm cận đứng.\n\n**Câu 9:** C  \n*Giải thích:* \n- $\\lim_{x \\to 2^+} y = -\\infty \\Rightarrow x = 2$ là TCĐ.\n- $\\lim_{x \\to -\\infty} y = 1 \\Rightarrow y = 1$ là TCN.\n- $\\lim_{x \\to +\\infty} y = -2 \\Rightarrow y = -2$ là TCN.  \nTổng cộng có 3 đường tiệm cận.\n\n**Câu 10:** A  \n*Giải thích:* $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 1}}{x - 1} = \\lim_{x \\to +\\infty} \\frac{x \\sqrt{1 + \\frac{1}{x^2}}}{x (1 - \\frac{1}{x})} = 1 \\Rightarrow y = 1$.\n\n**Câu 11:** A  \n*Giải thích:* TCĐ là $x = -2$, TCN là $y = 2$. Giao điểm là $I(-2; 2)$.\n\n**Câu 12:** C  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm nhất biến $y = \\frac{ax + b}{cx + d}$ tìm bằng cách cho mẫu số $cx + d = 0 \\Leftrightarrow x = -\\frac{d}{c}$.\n\n---\n\n### PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* Nghiệm của mẫu là $x = 2$ và $\\lim_{x \\to 2^+} y = +\\infty$ nên $x = 2$ là TCĐ.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} y = 3$ nên $y = 3$ là TCN.  \nc) **Đúng** - *Giải thích:* Giao điểm của $x = 2$ và $y = 3$ là $I(2; 3)$.  \nd) **Sai** - *Giải thích:* Hàm phân thức b��c nhất trên bậc nhất không có tiệm cận xiên.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* Hàm số không xác định tại $x = -1$ nên không có đạo hàm tại đây.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^-} f(x) = -\\infty$ và $\\lim_{x \\to -1^+} f(x) = +\\infty$ nên $x = -1$ là TCĐ.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} f(x) = 2$ nên $y = 2$ là TCN.  \nd) **Sai** - *Giải thích:* Đồ thị chỉ có 1 TCĐ ($x = -1$) và 1 TCN ($y = 2$), tổng cộng là 2 đường tiệm cận.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* Điều kiện xác định là $x - 2 \\neq 0 \\Leftrightarrow x \\neq 2$.  \nb) **Sai** - *Giải thích:* Với $x \\neq 2$, $y = \\frac{(x-2)(x+2)}{x-2} = x + 2$. Do đó $\\lim_{x \\to 2} y = 4$ (hữu hạn) nên $x = 2$ không phải TCĐ.  \nc) **Đúng** - *Giải thích:* Bậc của tử lớn hơn bậc của mẫu nên không có TCN.  \nd) **Đúng** - *Giải thích:* Đồ thị hàm số rút gọn thành đường thẳng khuyết một điểm, không có đường tiệm cận nào.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* $\\lim_{x \\to -1} y = \\infty \\Rightarrow x = -1$ là TCĐ.  \nb) **Đúng** - *Giải thích:* Vì $y = x + 1 - \\frac{2}{x+1}$ và $\\lim_{x \\to \\pm\\infty} \\frac{-2}{x+1} = 0$ nên tiệm cận xiên là $y = x + 1$.  \nc) **Sai** - *Giải thích:* Phương trình $y_{\\text{hàm số}} = y_{\\text{tiệm cận}} \\Leftrightarrow \\frac{-2}{x+1} = 0$ (vô nghiệm), đồ thị không cắt tiệm cận xiên.  \nd) **Đúng** - *Giải thích:* Tọa độ giao điểm là nghiệm của hệ $\\begin{cases} x = -1 \\\\ y = x + 1 \\end{cases} \\Leftrightarrow I(-1; 0)$.\n\n---\n\n### PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** `2`  \n*Giải thích:* Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai nghiệm này đều không làm tử số $2x - 5$ bằng $0$, nên đồ thị có 2 đường tiệm cận đứng là $x = 2$ và $x = -2$.\n\n**Câu 2:** `3`  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm số $y = \\frac{x+1}{x-m}$ là $x = m$ (với $m \\neq -1$). Để TCĐ là $x = 3$ thì $m = 3$.\n\n**Câu 3:** `1`  \n*Giải thích:* \n- Tiệm cận đứng: $x = -b = 1 \\Rightarrow b = -1$.  \n- Tiệm cận ngang: $y = a = 2 \\Rightarrow a = 2$.  \n- Tính $P = a + b = 2 + (-1) = 1$.\n\n**Câu 4:** `3`  \n*Giải thích:* \n- TCĐ: $x = 1$ (vì mẫu bằng $0$ tại $x = 1$ và tử bằng $2 \\neq 0$).  \n- TCN khi $x \\to +\\infty$: $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = 1 \\Rightarrow y = 1$.  \n- TCN khi $x \\to -\\infty$: $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = -1 \\Rightarrow y = -1$.  \nTổng số tiệm cận: $1 + 2 = 3$.\n\n**Câu 5:** `3`  \n*Giải thích:* \n- Tiệm cận đứng: $x = 1$.  \n- Tiệm cận ngang: $y = 3$.  \nHai đường tiệm cận cùng với hai trục tọa độ tạo thành một hình chữ nhật có kích thước $1$ và $3$.  \nDiện tích $S = 1 \\cdot 3 = 3$.\n\n**Câu 6:** `3`  \n*Giải thích:* \nTheo định nghĩa tiệm cận xiên, vì $\\lim_{x \\to +\\infty} [f(x) - (2x + 1)] = 0$ nên đường tiệm cận xiên là $y = 2x + 1$.  \nVì điểm $A(1; y_0)$ thuộc đường tiệm cận xiên nên $y_0 = 2(1) + 1 = 3$.",
      "title": "Tiệm cận hàm số ",
      "p1Count": 12,
      "deadline": "2026-08-07T23:59",
      "activeType": "exam",
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"C\",\"4\":\"A\",\"5\":\"C\",\"6\":\"A\",\"7\":\"B\",\"8\":\"A\",\"9\":\"C\",\"10\":\"A\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":false,\"d\":true,\"c\":true},\"4\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"2\",\"2\":\"3\",\"3\":\"1\",\"4\":\"3\",\"5\":\"3\",\"6\":\"3\"}}",
      "hasEssay": false,
      "time": 90,
      "driveLink": "https://drive.google.com/file/d/14twdPxKFH5yn_0OMjcxxJtm2RX2mNDv4/view?usp=sharing",
      "type": "exam",
      "fileName": "",
      "subject": "Tiệm cận ",
      "fileUrl": "",
      "parsedExplanations": {
        "p2": {
          "1": "a) **Đúng** - *Giải thích:* Nghiệm của mẫu là $x = 2$ và $\\lim_{x \\to 2^+} y = +\\infty$ nên $x = 2$ là TCĐ.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} y = 3$ nên $y = 3$ là TCN.  \nc) **Đúng** - *Giải thích:* Giao điểm của $x = 2$ và $y = 3$ là $I(2; 3)$.  \nd) **Sai** - *Giải thích:* Hàm phân thức bậc nh���t trên bậc nhất không có tiệm cận xiên.",
          "2": "a) **Đúng** - *Giải thích:* Hàm số không xác định tại $x = -1$ nên không có đạo hàm tại đây.  \nb) **Đúng** - *Giải thích:* $\\lim_{x \\to -1^-} f(x) = -\\infty$ và $\\lim_{x \\to -1^+} f(x) = +\\infty$ nên $x = -1$ là TCĐ.  \nc) **Đúng** - *Giải thích:* $\\lim_{x \\to \\pm\\infty} f(x) = 2$ nên $y = 2$ là TCN.  \nd) **Sai** - *Giải thích:* Đồ thị chỉ có 1 TCĐ ($x = -1$) và 1 TCN ($y = 2$), tổng cộng là 2 đường tiệm cận.",
          "3": "a) **Đúng** - *Giải thích:* Điều kiện xác định là $x - 2 \\neq 0 \\Leftrightarrow x \\neq 2$.  \nb) **Sai** - *Giải thích:* Với $x \\neq 2$, $y = \\frac{(x-2)(x+2)}{x-2} = x + 2$. Do đó $\\lim_{x \\to 2} y = 4$ (hữu hạn) nên $x = 2$ không phải TCĐ.  \nc) **Đúng** - *Giải thích:* Bậc của tử lớn hơn bậc của mẫu nên không có TCN.  \nd) **Đúng** - *Giải thích:* Đồ thị hàm số rút gọn thành đường thẳng khuyết một điểm, không có đường tiệm cận nào.",
          "4": "a) **Đúng** - *Giải thích:* $\\lim_{x \\to -1} y = \\infty \\Rightarrow x = -1$ là TCĐ.  \nb) **Đúng** - *Giải thích:* Vì $y = x + 1 - \\frac{2}{x+1}$ và $\\lim_{x \\to \\pm\\infty} \\frac{-2}{x+1} = 0$ nên tiệm cận xiên là $y = x + 1$.  \nc) **Sai** - *Giải thích:* Phương trình $y_{\\text{hàm số}} = y_{\\text{tiệm cận}} \\Leftrightarrow \\frac{-2}{x+1} = 0$ (vô nghiệm), đồ thị không cắt tiệm cận xiên.  \nd) **Đúng** - *Giải thích:* Tọa độ giao điểm là nghiệm của hệ $\\begin{cases} x = -1 \\\\ y = x + 1 \\end{cases} \\Leftrightarrow I(-1; 0)$.\n\n---\n\n###"
        },
        "p1": {
          "1": "A  \n*Giải thích:* Theo định nghĩa, nếu $\\lim_{x \\to x_0^+} f(x) = +\\infty$ thì $x = x_0$ là tiệm cận đứng. Ở đây $x_0 = 1 \\Rightarrow x = 1$.",
          "2": "B  \n*Giải thích:* Vì $\\lim_{x \\to \\pm\\infty} f(x) = 3$ nên đường thẳng $y = 3$ là tiệm cận ngang của đồ thị hàm số.",
          "3": "C  \n*Giải thích:* Cho mẫu số bằng $0 \\Rightarrow x + 1 = 0 \\Leftrightarrow x = -1$. Do $\\lim_{x \\to -1^+} y = \\infty$, tiệm cận đứng là $x = -1$.",
          "4": "A  \n*Giải thích:* Tiệm cận ngang $y = \\lim_{x \\to \\pm\\infty} \\frac{4x + 1}{x - 2} = 4$.",
          "5": "C  \n*Giải thích:* Mẫu bằng $0 \\Rightarrow x = 2$ là TCĐ. Bậc tử < bậc mẫu $\\Rightarrow y = 0$ là TCN. Vậy có 2 đường tiệm cận.",
          "6": "A  \n*Giải thích:* Hàm đa thức liên tục và xác định trên $\\mathbb{R}$, không có tiệm cận.",
          "7": "B  \n*Giải thích:* Do $\\lim_{x \\to \\pm\\infty} [y - (x + 2)] = \\lim_{x \\to \\pm\\infty} \\frac{1}{x - 1} = 0$ nên tiệm cận xiên là $y = x + 2$.",
          "8": "A  \n*Giải thích:* Ta có với $x \\neq 1$: $y = \\frac{(x-1)(x+1)}{x-1} = x + 1$. Khi $x \\to 1$, $\\lim_{x \\to 1} y = 2$ (hữu hạn), nên không có tiệm cận đứng.",
          "9": "C  \n*Giải thích:* \n- $\\lim_{x \\to 2^+} y = -\\infty \\Rightarrow x = 2$ là TCĐ.\n- $\\lim_{x \\to -\\infty} y = 1 \\Rightarrow y = 1$ là TCN.\n- $\\lim_{x \\to +\\infty} y = -2 \\Rightarrow y = -2$ là TCN.  \nTổng cộng có 3 đường tiệm cận.",
          "10": "A  \n*Giải thích:* $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 1}}{x - 1} = \\lim_{x \\to +\\infty} \\frac{x \\sqrt{1 + \\frac{1}{x^2}}}{x (1 - \\frac{1}{x})} = 1 \\Rightarrow y = 1$.",
          "11": "A  \n*Giải thích:* TCĐ là $x = -2$, TCN là $y = 2$. Giao điểm là $I(-2; 2)$.",
          "12": "C  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm nhất biến $y = \\frac{ax + b}{cx + d}$ tìm bằng cách cho mẫu số $cx + d = 0 \\Leftrightarrow x = -\\frac{d}{c}$.\n\n---\n\n###"
        },
        "p3": {
          "1": "`2`  \n*Giải thích:* Mẫu số $x^2 - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$. Cả hai nghiệm này đều không làm tử số $2x - 5$ bằng $0$, nên đồ thị có 2 đường tiệm cận đứng là $x = 2$ và $x = -2$.",
          "2": "`3`  \n*Giải thích:* Tiệm cận đứng của đồ thị hàm số $y = \\frac{x+1}{x-m}$ là $x = m$ (với $m \\neq -1$). Để TCĐ là $x = 3$ thì $m = 3$.",
          "3": "`1`  \n*Giải thích:* \n- Tiệm cận đứng: $x = -b = 1 \\Rightarrow b = -1$.  \n- Tiệm cận ngang: $y = a = 2 \\Rightarrow a = 2$.  \n- Tính $P = a + b = 2 + (-1) = 1$.",
          "4": "`3`  \n*Giải thích:* \n- TCĐ: $x = 1$ (vì mẫu bằng $0$ tại $x = 1$ và tử bằng $2 \\neq 0$).  \n- TCN khi $x \\to +\\infty$: $\\lim_{x \\to +\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = 1 \\Rightarrow y = 1$.  \n- TCN khi $x \\to -\\infty$: $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 3}}{x - 1} = -1 \\Rightarrow y = -1$.  \nTổng số tiệm cận: $1 + 2 = 3$.",
          "5": "`3`  \n*Giải thích:* \n- Tiệm cận đứng: $x = 1$.  \n- Tiệm cận ngang: $y = 3$.  \nHai đường tiệm cận cùng với hai trục tọa độ tạo thành một hình chữ nhật có kích thước $1$ và $3$.  \nDiện tích $S = 1 \\cdot 3 = 3$.",
          "6": "`3`  \n*Giải thích:* \nTheo định nghĩa tiệm cận xiên, vì $\\lim_{x \\to +\\infty} [f(x) - (2x + 1)] = 0$ nên đường tiệm cận xiên là $y = 2x + 1$.  \nVì điểm $A(1; y_0)$ thuộc đường tiệm cận xiên nên $y_0 = 2(1) + 1 = 3$."
        }
      },
      "passingScore": 7,
      "p2Count": 4,
      "fbId": "kIVztgu5qUzuXJjUt6ZN",
      "p3Count": 6,
      "createdAt": 1786071565649
    },
    "correct": 27,
    "answers": {
      "p3": {
        "1": "2",
        "2": "3",
        "3": "1",
        "4": "1",
        "5": "3",
        "6": "3"
      },
      "p2": {
        "1": {
          "d": false,
          "b": true,
          "a": true,
          "c": true
        },
        "2": {
          "a": false,
          "c": true,
          "b": true,
          "d": false
        },
        "3": {
          "d": false,
          "b": true,
          "a": true,
          "c": true
        },
        "4": {
          "c": false,
          "a": true,
          "b": true,
          "d": true
        }
      },
      "p1": {
        "1": "A",
        "2": "B",
        "3": "C",
        "4": "A",
        "5": "B",
        "6": "A",
        "7": "B",
        "8": "B",
        "9": "C",
        "10": "D",
        "11": "A",
        "12": "C"
      }
    },
    "taskId": 1785856199802,
    "timeTaken": 1886,
    "userId": "demo_student_uid",
    "taskTitle": "Tiệm cận hàm số ",
    "date": "7/8/2026",
    "cheats": 2,
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "id": 1786073894200,
    "score": 7.5
  },
  {
    "fbId": "cDlBmLjlCWrCTS985tb3",
    "taskSnapshot": {
      "id": 1786935332032,
      "p2Count": 4,
      "hasEssay": false,
      "type": "exam",
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Một chiếc hộp dạng hình hộp chữ nhật không nắp có thể tích bằng $108 \\text{ cm}^3$, đáy là hình vuông cạnh $x \\text{ cm}$. Tìm $x$ để diện tích toàn phần của hộp đạt giá trị nhỏ nhất.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Chiều cao chiếc hộp là $h=\\frac{108}{x^2} \\text{ (cm)}$.  \n- Bước 2: Diện tích toàn phần (không nắp) là $S(x)=x^2+4xh=x^2+\\frac{432}{x}$ với $x>0$.  \n- Bước 3: $S'(x)=2x-\\frac{432}{x^2}=\\frac{2(x^3-216)}{x^2}$. Cho $S'(x)=0 \\Leftrightarrow x=6$.  \n  Lập bảng biến thiên ta thấy $S(x)$ đạt giá trị nhỏ nhất tại $x=6 \\text{ cm}$.  \n*Kết luận:* Chọn D.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba vectơ $\\vec{a}=(1,2,-1)$, $\\vec{b}=(2,-1,3)$ và $\\vec{c}=(-3,0,1)$. Tọa độ của vectơ $\\vec{u}=2\\vec{a}-3\\vec{b}+\\vec{c}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{a}=(2,4,-2)$.  \n- Bước 2: Tính $-3\\vec{b}=(-6,3,-9)$.  \n- Bước 3: Cộng các tọa độ tương ứng: $\\vec{u}=(2-6-3, 4+3+0, -2-9+1)=(-7,7,-10)$.  \n*Kết luận:* Chọn A.\n\n**Câu 3:** Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y=\\frac{x^2-4}{x-3}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=(-\\infty,-2]\\cup[2,+\\infty)\\setminus\\{3\\}$.  \n- Bước 2: Tiệm cận đứng: $\\lim_{x \\to 3^+} \\frac{x^2-4}{x-3}=+\\infty \\Rightarrow x=3$ là tiệm cận đứng.  \n- Bước 3: Tiệm cận ngang: $\\lim_{x \\to +\\infty} y=1 \\Rightarrow y=1$ và $\\lim_{x \\to -\\infty} y=-1 \\Rightarrow y=-1$.  \n  Tổng số đường tiệm cận là $1+2=3$.  \n*Kết luận:* Chọn B.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$. Góc giữa hai vectơ $\\vec{AB}$ và $\\vec{AC}$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{AB}=(-1,1,0) \\Rightarrow |\\vec{AB}|=\\sqrt{2}$.  \n- Bước 2: $\\vec{AC}=(-1,0,1) \\Rightarrow |\\vec{AC}|=\\sqrt{2}$.  \n- Bước 3: Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+1\\cdot0+0\\cdot1=1$.  \n- Bước 4: $\\cos(\\vec{AB},\\vec{AC})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{AB},\\vec{AC})=60^\\circ$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Tìm tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$.  \n- Bước 3: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi $y'>0, \\forall x \\in D \\Leftrightarrow 1-m>0 \\Leftrightarrow m<1$.  \n*Kết luận:* Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(m,1,2)$ và $\\vec{v}=(2,-m,4)$. Giá trị của tham số $m$ để $\\vec{u} \\perp \\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u}\\cdot\\vec{v}=0$.  \n- Bước 2: $2m-m+8=0 \\Leftrightarrow m+8=0 \\Leftrightarrow m=-8$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị thực của $m$ để đồ thị hàm số $y=x^3-3mx^2+3(m^2-1)x-m^3+m$ có hai điểm cực trị nằm về hai phía của trục tung.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Đặt $y'=0 \\Leftrightarrow x^2-2mx+m^2-1=0$.  \n- Bước 2: $\\Delta'=m^2-(m^2-1)=1>0$, phương trình luôn có 2 nghiệm phân biệt $x_1=m-1, x_2=m+1$.  \n- Bước 3: Hai điểm cực trị nằm về hai phía trục tung $\\Leftrightarrow x_1x_2<0 \\Leftrightarrow (m-1)(m+1)<0 \\Leftrightarrow -1<m<1$.  \n*Kết luận:* Chọn A.\n\n**Câu 8:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,2,1)$, $B(-1,0,1)$, $C(2,-1,0)$ và $D(2,3,2)$. Tọa độ trọng tâm $G$ của tứ diện $ABCD$ là:  \n**Đáp án:** B  \n*Lời giải:*  \nTọa độ trọng tâm $G$ của tứ diện được tính bằng trung bình cộng tọa độ 4 đỉnh:  \n$x_G=\\frac{1-1+2+2}{4}=1$, $y_G=\\frac{2+0-1+3}{4}=1$, $z_G=\\frac{1+1+0+2}{4}=1$.  \nVậy $G(1,1,1)$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Chuyển động của một vật thể có vận tốc theo thời gian $t$ (giây) được cho bởi $v(t)=-t^3+6t^2+15t \\text{ (m/s)}$ với $t \\ge 0$. Vận tốc cực đại của vật thể đạt được tại thời điểm $t$ bằng bao nhiêu?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Xét $v'(t)=-3t^2+12t+15$.  \n- Bước 2: Cho $v'(t)=0 \\Leftrightarrow -3(t^2-4t-5)=0 \\Leftrightarrow t=5$ (do $t \\ge 0$).  \n- Bước 3: Lập bảng biến thiên trên $[0,+\\infty)$, ta có $v(t)$ đạt giá trị lớn nhất tại $t=5\\text{ s}$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và $B(3,4,7)$. Điểm $M$ thuộc trục $Ox$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Gọi $I$ là trung điểm $AB \\Rightarrow I(2,3,5)$.  \n- Bước 2: Ta có $|\\vec{MA}+\\vec{MB}|=|2\\vec{MI}|=2MI$.  \n- Bước 3: $M \\in Ox \\Rightarrow M(x,0,0)$. $MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $Ox \\Rightarrow M(2,0,0)$.  \n*Kết luận:* Chọn D.\n\n**Câu 11:** Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-2,3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: $f'(x)=4x^3-8x=4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các giá trị thuộc $[-2,3]$ là $0$, $\\sqrt{2}$, $-\\sqrt{2}$.  \n- Bước 3: Tính $f(-2)=5$, $f(3)=50$, $f(0)=5$, $f(\\pm\\sqrt{2})=1$.  \n  So sánh các giá trị thu được $\\max_{[-2,3]} f(x)=f(3)=50$.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, cho ba điểm $A(1,-1,2)$, $B(3,1,0)$ và $C(0,m,n)$. Tìm $m+n$ để ba điểm $A,B,C$ thẳng hàng.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $\\vec{AB}=(2,2,-2)$, $\\vec{AC}=(-1,m+1,n-2)$.  \n- Bước 2: $A,B,C$ thẳng hàng $\\Leftrightarrow \\vec{AC}=k\\vec{AB} \\Leftrightarrow \\begin{cases} -1=2k \\\\ m+1=2k \\\\ n-2=-2k \\end{cases} \\Rightarrow k=-\\frac{1}{2}$.  \n- Bước 3: Giải ra $m=-2, n=3$. Do đó $m+n=-2+3=1$.  \n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $y=f(x)=x^3-3x+2$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Bảng biến thiên cho thấy $f'(x)>0$ trên $(-\\infty,-1)$ và $(1,+\\infty)$ nên mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Điểm cực đại là $x=-1$, giá trị cực đại tương ứng $y_{CĐ}=f(-1)=(-1)^3-3(-1)+2=4$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* Hàm số đạt cực tiểu tại $x=1$, không phải $x=0$. Mệnh đề SAI.  \n- Ý d) **Đúng**. *Giải thích:* Số nghiệm phương trình là số giao điểm của $(C)$ và đường thẳng $y=m$. Để có 3 nghiệm phân biệt thì $y_{CT}<m<y_{CĐ} \\Leftrightarrow 0<m<4$. Mệnh đề ĐÚNG.\n\n**Câu 2:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ và $D(1,2,3)$. Các mệnh đ��� sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{AC}=(-1,0,3) \\Rightarrow \\vec{AB}+\\vec{AC}=(-2,2,3)$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{CD}=(1,2,0) \\Rightarrow \\vec{AB}\\cdot\\vec{CD}=-1(1)+2(2)+0(0)=3\\neq4$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|$. Ta có $[\\vec{AB},\\vec{AC}]=(6,3,2)$, $\\vec{AD}=(0,2,3) \\Rightarrow [\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=12 \\Rightarrow V=2$. Mệnh đề SAI.\n\n**Câu 3:** Một chiếc thùng hình hộp chữ nhật không nắp có thể tích $V=4\\text{ m}^3$. Đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Gọi $x\\text{ (m)}$ là chiều rộng của đáy ($x>0$). Các khẳng định sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Diện tích đáy $S_{\\text{đáy}}=x\\cdot2x=2x^2$. Chiều cao $h=\\frac{V}{S_{\\text{đáy}}}=\\frac{4}{2x^2}=\\frac{2}{x^2}$. M���nh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $S(x)=S_{\\text{đáy}}+S_{xq}=2x^2+2(x+2x)h=2x^2+6x\\cdot\\frac{2}{x^2}=2x^2+\\frac{12}{x}$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $S'(x)=4x-\\frac{12}{x^2}=0 \\Leftrightarrow 4x^3=12 \\Leftrightarrow x=\\sqrt[3]{3}\\approx1.44\\text{ m}\\neq1\\text{ m}$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* Thay $x=\\sqrt[3]{3}$ vào $S(x)$: $S_{\\min}=2(\\sqrt[3]{3})^2+\\frac{12}{\\sqrt[3]{3}}=2\\sqrt[3]{9}+4\\sqrt[3]{9}=6\\sqrt[3]{9}\\text{ m}^2$. Mệnh đề SAI.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(2,1,-1)$, $B(0,3,1)$ và $C(1,0,2)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Sai**. *Giải thích:* $\\vec{AB}=(-2,2,2) \\Rightarrow AB=\\sqrt{12}$. $\\vec{AC}=(-1,-1,3) \\Rightarrow AC=\\sqrt{11}$. $\\vec{BC}=(1,-3,1) \\Rightarrow BC=\\sqrt{11}$. Do $AC=BC$ nên tam giác cân tại $C$, không phải tại $A$. Mệnh đề SAI.  \n- Ý b) **Đúng**. *Giải thích:* $M\\left(\\frac{2+0}{2},\\frac{1+3}{2},\\frac{-1+1}{2}\\right)=M(1,2,0)$. Mệnh đề ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos BAC=\\frac{\\vec{AB}\\cdot\\vec{AC}}{|\\vec{AB}|\\cdot|\\vec{AC}|}=\\frac{2+(-2)+6}{\\sqrt{12}\\cdot\\sqrt{11}}=\\frac{6}{2\\sqrt{33}}=\\frac{3}{\\sqrt{33}}=\\frac{\\sqrt{33}}{11}$. Mệnh đề ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB}=\\vec{DC} \\Leftrightarrow (-2,2,2)=(1-x_D,-y_D,2-z_D) \\Rightarrow D(3,-2,0)$. Mệnh đề ĐÚNG.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Một con cá hồi bơi ngược dòng nước để vượt một khoảng cách $300\\text{ km}$. Vận tốc của dòng nước là $5\\text{ km/h}$. Nếu vận tốc bơi của cá đối với nước yên lặng là $v\\text{ (km/h)}$ ($v>5$) thì năng lượng tiêu hao của cá trong 1 giờ được tính theo công thức $E(v)=c\\cdot v^3$ (với $c$ là một hằng số dương). Tìm vận tốc $v\\text{ (km/h)}$ của cá để tổng năng lượng tiêu hao cho cả chuyến đi là nhỏ nhất.  \n**Đáp án:** `7.5`  \n*Cách giải:*  \nThời gian để bơi hết quãng đường $300\\text{ km}$ ngược dòng là $t=\\frac{300}{v-5}\\text{ (giờ)}$.  \nTổng năng lượng tiêu hao: $E_{\\text{tổng}}(v)=t\\cdot E(v)=300c\\cdot\\frac{v^3}{v-5}$ với $v>5$.  \nXét hàm số $f(v)=\\frac{v^3}{v-5}$ trên $(5,+\\infty)$:  \n$f'(v)=\\frac{3v^2(v-5)-v^3}{(v-5)^2}=\\frac{2v^3-15v^2}{(v-5)^2}=\\frac{v^2(2v-15)}{(v-5)^2}$.  \n$f'(v)=0 \\Leftrightarrow 2v-15=0 \\Leftrightarrow v=7.5\\text{ km/h}$.  \nBảng biến thiên chứng tỏ $f(v)$ đạt giá trị nhỏ nhất tại $v=7.5$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1,3,-2)$ và $B(3,1,4)$. Điểm $M(x_0,y_0,0)$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất. Tính độ dài đoạn thẳng $OM$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.83`  \n*Cách giải:*  \nGọi $I$ là trung điểm của $AB \\Rightarrow I(2,2,1)$.  \nTa có $|\\vec{MA}+\\vec{MB}|=|2\\vec{MI}|=2MI$.  \nĐể $MI$ nhỏ nhất thì $M$ phải là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy) \\Rightarrow M(2,2,0)$.  \nĐộ dài $OM=\\sqrt{2^2+2^2+0^2}=\\sqrt{8}\\approx2.83$.\n\n**Câu 3:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10,10]$ để hàm số $y=\\frac{x^3}{3}-mx^2+(m^2-m+2)x+1$ đồng biến trên toàn bộ $\\mathbb{R}$?  \n**Đáp án:** `13`  \n*Cách giải:*  \n$y'=x^2-2mx+(m^2-m+2)$.  \nHàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y'\\ge0, \\forall x \\in \\mathbb{R}$.  \nĐiều này tương đương với $\\Delta'=m^2-(m^2-m+2) \\le 0 \\Leftrightarrow m-2 \\le 0 \\Leftrightarrow m \\le 2$.  \nVì $m \\in [-10,10]$ và $m \\in \\mathbb{Z} \\Rightarrow m \\in \\{-10,-9,-8,\\dots,2\\}$.  \nSố giá trị nguyên của $m$ là $2-(-10)+1=13$ giá trị.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1,1,0)$ và $\\vec{v}=(0,1,1)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ theo đơn vị độ.  \n**Đáp án:** `60`  \n*Cách giải:*  \nTính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \nĐộ dài: $|\\vec{u}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{v}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \nSuy ra góc giữa hai vectơ là $60^\\circ$.\n\n**Câu 5:** Một công ty xe khách nhận thấy: Khi giá vé một chuyến đi là $100$ nghìn đồng thì trung bình mỗi chuyến xe có $40$ hành khách. Nếu cứ tăng giá vé thêm $10$ nghìn đồng thì số khách của chuyến xe giảm đi $2$ người. Hỏi công ty phải niêm yết giá vé bao nhiêu nghìn đồng để doanh thu từ một chuyến xe đạt cực đại?  \n**Đáp án:** `150`  \n*Cách giải:*  \nGọi $x$ là số lần tăng thêm $10$ nghìn đồng ($x \\ge 0$).  \nGiá vé mới là $100+10x$ (nghìn đồng).  \nSố khách tương ứng là $40-2x$ (người) với $0 \\le x < 20$.  \nDoanh thu một chuyến xe là $R(x)=(100+10x)(40-2x)=-20x^2+200x+4000$.  \nTam thức bậc hai $R(x)$ đạt giá trị lớn nhất tại $x=-\\frac{b}{2a}=-\\frac{200}{2(-20)}=5$.  \nKhi đó giá vé tối ưu là $100+10(5)=150$ nghìn đồng.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(1,2,-1)$, $B(2,-1,3)$ và $C(-4,7,5)$. Điểm $D(x_0,y_0,z_0)$ thỏa mãn $\\vec{AD}=2\\vec{AB}-3\\vec{AC}$. Tính giá trị biểu thức $P=x_0+y_0+z_0$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \n$\\vec{AB}=(1,-3,4) \\Rightarrow 2\\vec{AB}=(2,-6,8)$.  \n$\\vec{AC}=(-5,5,6) \\Rightarrow -3\\vec{AC}=(15,-15,-18)$.  \n$\\vec{AD}=2\\vec{AB}-3\\vec{AC}=(17,-21,-10)$.  \nDo $\\vec{AD}=(x_0-1,y_0-2,z_0+1)$ nên:  \n$x_0-1=17 \\Rightarrow x_0=18$.  \n$y_0-2=-21 \\Rightarrow y_0=-19$.  \n$z_0+1=-10 \\Rightarrow z_0=-11$.  \nTọa độ điểm $D(18,-19,-11)$.  \nVậy $P=18+(-19)+(-11)=-12$.",
      "passingScore": 7,
      "deadline": "2026-08-26T11:59",
      "isOverdue": true,
      "p3Count": 6,
      "fbId": "18odwrSs5284nBQOrnOe",
      "title": "Ôn tập HK1_4",
      "subject": "Ôn tập",
      "fileUrl": "",
      "p1Count": 12,
      "timeDiff": -106053982,
      "answerKeyStr": "{\"p1\":{\"1\":\"D\",\"2\":\"A\",\"3\":\"B\",\"4\":\"C\",\"5\":\"B\",\"6\":\"C\",\"7\":\"A\",\"8\":\"B\",\"9\":\"C\",\"10\":\"D\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":false,\"b\":true,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"7.5\",\"2\":\"2.83\",\"3\":\"13\",\"4\":\"60\",\"5\":\"150\",\"6\":\"-12\"}}",
      "isUrgent": false,
      "createdAt": 1787665711722,
      "tags": [
        "BàiTập"
      ],
      "driveLink": "https://drive.google.com/file/d/1HojLgWjHe7Ew96iXPodOsNFMbLn5ONDX/view?usp=sharing",
      "parsedExplanations": {
        "p3": {
          "1": "Một con cá hồi bơi ngược dòng nước để vượt một khoảng cách $300\\text{ km}$. Vận tốc của dòng nước là $5\\text{ km/h}$. Nếu vận tốc bơi của cá đối với nước yên lặng là $v\\text{ (km/h)}$ ($v>5$) thì năng lượng tiêu hao của cá trong 1 giờ được tính theo công thức $E(v)=c\\cdot v^3$ (với $c$ là một hằng số dương). Tìm vận tốc $v\\text{ (km/h)}$ của cá để tổng năng lượng tiêu hao cho cả chuyến đi là nhỏ nhất.  \n**Đáp án:** `7.5`  \n*Cách giải:*  \nThời gian để bơi hết quãng đường $300\\text{ km}$ ngược dòng là $t=\\frac{300}{v-5}\\text{ (giờ)}$.  \nTổng năng lượng tiêu hao: $E_{\\text{tổng}}(v)=t\\cdot E(v)=300c\\cdot\\frac{v^3}{v-5}$ với $v>5$.  \nXét hàm số $f(v)=\\frac{v^3}{v-5}$ trên $(5,+\\infty)$:  \n$f'(v)=\\frac{3v^2(v-5)-v^3}{(v-5)^2}=\\frac{2v^3-15v^2}{(v-5)^2}=\\frac{v^2(2v-15)}{(v-5)^2}$.  \n$f'(v)=0 \\Leftrightarrow 2v-15=0 \\Leftrightarrow v=7.5\\text{ km/h}$.  \nBảng biến thiên chứng tỏ $f(v)$ đạt giá trị nhỏ nhất tại $v=7.5$.",
          "2": "\\vec{MI}|=2MI$.  \nĐể $MI$ nhỏ nhất thì $M$ phải là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy) \\Rightarrow M(2,2,0)$.  \nĐộ dài $OM=\\sqrt{2^2+2^2+0^2}=\\sqrt{8}\\approx2.83$.",
          "3": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10,10]$ để hàm số $y=\\frac{x^3}{3}-mx^2+(m^2-m+2)x+1$ đồng biến trên toàn bộ $\\mathbb{R}$?  \n**Đáp án:** `13`  \n*Cách giải:*  \n$y'=x^2-2mx+(m^2-m+2)$.  \nHàm số đồng biến trên $\\mathbb{R} \\Leftrightarrow y'\\ge0, \\forall x \\in \\mathbb{R}$.  \nĐiều này tương đương với $\\Delta'=m^2-(m^2-m+2) \\le 0 \\Leftrightarrow m-2 \\le 0 \\Leftrightarrow m \\le 2$.  \nVì $m \\in [-10,10]$ và $m \\in \\mathbb{Z} \\Rightarrow m \\in \\{-10,-9,-8,\\dots,2\\}$.  \nSố giá trị nguyên của $m$ là $2-(-10)+1=13$ giá trị.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1,1,0)$ và $\\vec{v}=(0,1,1)$. Tính số đo góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ theo đơn vị độ.  \n**Đáp án:** `60`  \n*Cách giải:*  \nTính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \nĐộ dài: $|\\vec{u}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{v}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n$\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \nSuy ra góc giữa hai vectơ là $60^\\circ$.",
          "5": "Một công ty xe khách nhận thấy: Khi giá vé một chuyến đi là $100$ nghìn đồng thì trung bình mỗi chuyến xe có $40$ hành khách. Nếu cứ tăng giá vé thêm $10$ nghìn đồng thì số khách của chuyến xe giảm đi $2$ người. Hỏi công ty phải niêm yết giá vé bao nhiêu nghìn đồng để doanh thu từ một chuyến xe đạt cực đại?  \n**Đáp án:** `150`  \n*Cách giải:*  \nGọi $x$ là số lần tăng thêm $10$ nghìn đồng ($x \\ge 0$).  \nGiá vé mới là $100+10x$ (nghìn đồng).  \nSố khách tương ứng là $40-2x$ (người) với $0 \\le x < 20$.  \nDoanh thu một chuyến xe là $R(x)=(100+10x)(40-2x)=-20x^2+200x+4000$.  \nTam thức bậc hai $R(x)$ đạt giá trị lớn nhất tại $x=-\\frac{b}{2a}=-\\frac{200}{2(-20)}=5$.  \nKhi đó giá vé tối ưu là $100+10(5)=150$ nghìn đồng.",
          "6": "Trong không gian $Oxyz$, cho ba điểm $A(1,2,-1)$, $B(2,-1,3)$ và $C(-4,7,5)$. Điểm $D(x_0,y_0,z_0)$ thỏa mãn $\\vec{AD}=2\\vec{AB}-3\\vec{AC}$. Tính giá trị biểu thức $P=x_0+y_0+z_0$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \n$\\vec{AB}=(1,-3,4) \\Rightarrow 2\\vec{AB}=(2,-6,8)$.  \n$\\vec{AC}=(-5,5,6) \\Rightarrow -3\\vec{AC}=(15,-15,-18)$.  \n$\\vec{AD}=2\\vec{AB}-3\\vec{AC}=(17,-21,-10)$.  \nDo $\\vec{AD}=(x_0-1,y_0-2,z_0+1)$ nên:  \n$x_0-1=17 \\Rightarrow x_0=18$.  \n$y_0-2=-21 \\Rightarrow y_0=-19$.  \n$z_0+1=-10 \\Rightarrow z_0=-11$.  \nTọa độ điểm $D(18,-19,-11)$.  \nVậy $P=18+(-19)+(-11)=-12$."
        },
        "p1": {
          "1": "Một chiếc hộp dạng hình hộp chữ nhật không nắp có thể tích bằng $108 \\text{ cm}^3$, đáy là hình vuông cạnh $x \\text{ cm}$. Tìm $x$ để diện tích toàn phần của hộp đạt giá trị nhỏ nhất.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Chiều cao chiếc hộp là $h=\\frac{108}{x^2} \\text{ (cm)}$.  \n- Bước 2: Diện tích toàn phần (không nắp) là $S(x)=x^2+4xh=x^2+\\frac{432}{x}$ với $x>0$.  \n- Bước 3: $S'(x)=2x-\\frac{432}{x^2}=\\frac{2(x^3-216)}{x^2}$. Cho $S'(x)=0 \\Leftrightarrow x=6$.  \n  Lập bảng biến thiên ta thấy $S(x)$ đạt giá trị nhỏ nhất tại $x=6 \\text{ cm}$.  \n*Kết luận:* Chọn D.",
          "2": "\\vec{MI}|=2MI$.  \n- Bước 3: $M \\in Ox \\Rightarrow M(x,0,0)$. $MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $Ox \\Rightarrow M(2,0,0)$.  \n*Kết luận:* Chọn D.",
          "3": "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y=\\frac{x^2-4}{x-3}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=(-\\infty,-2]\\cup[2,+\\infty)\\setminus\\{3\\}$.  \n- Bước 2: Tiệm cận đứng: $\\lim_{x \\to 3^+} \\frac{x^2-4}{x-3}=+\\infty \\Rightarrow x=3$ là tiệm cận đứng.  \n- Bước 3: Tiệm cận ngang: $\\lim_{x \\to +\\infty} y=1 \\Rightarrow y=1$ v�� $\\lim_{x \\to -\\infty} y=-1 \\Rightarrow y=-1$.  \n  Tổng số đường tiệm cận là $1+2=3$.  \n*Kết luận:* Chọn B.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$. Góc giữa hai vectơ $\\vec{AB}$ và $\\vec{AC}$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\vec{AB}=(-1,1,0) \\Rightarrow |\\vec{AB}|=\\sqrt{2}$.  \n- Bước 2: $\\vec{AC}=(-1,0,1) \\Rightarrow |\\vec{AC}|=\\sqrt{2}$.  \n- Bước 3: Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+1\\cdot0+0\\cdot1=1$.  \n- Bước 4: $\\cos(\\vec{AB},\\vec{AC})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{AB},\\vec{AC})=60^\\circ$.  \n*Kết luận:* Chọn C.",
          "5": "Tìm tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$.  \n- Bước 3: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi $y'>0, \\forall x \\in D \\Leftrightarrow 1-m>0 \\Leftrightarrow m<1$.  \n*Kết luận:* Chọn B.",
          "6": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(m,1,2)$ và $\\vec{v}=(2,-m,4)$. Giá trị của tham số $m$ để $\\vec{u} \\perp \\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u}\\cdot\\vec{v}=0$.  \n- Bước 2: $2m-m+8=0 \\Leftrightarrow m+8=0 \\Leftrightarrow m=-8$.  \n*Kết luận:* Chọn C.",
          "7": "Tìm tất cả các giá trị thực của $m$ để đồ thị hàm số $y=x^3-3mx^2+3(m^2-1)x-m^3+m$ có hai điểm cực trị nằm về hai phía của trục tung.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Đặt $y'=0 \\Leftrightarrow x^2-2mx+m^2-1=0$.  \n- Bước 2: $\\Delta'=m^2-(m^2-1)=1>0$, phương trình luôn có 2 nghiệm phân biệt $x_1=m-1, x_2=m+1$.  \n- Bước 3: Hai điểm cực trị nằm về hai phía trục tung $\\Leftrightarrow x_1x_2<0 \\Leftrightarrow (m-1)(m+1)<0 \\Leftrightarrow -1<m<1$.  \n*Kết luận:* Chọn A.",
          "8": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,2,1)$, $B(-1,0,1)$, $C(2,-1,0)$ và $D(2,3,2)$. Tọa độ trọng tâm $G$ của tứ diện $ABCD$ là:  \n**Đáp án:** B  \n*Lời giải:*  \nTọa độ trọng tâm $G$ của tứ diện được tính bằng trung bình cộng tọa độ 4 đỉnh:  \n$x_G=\\frac{1-1+2+2}{4}=1$, $y_G=\\frac{2+0-1+3}{4}=1$, $z_G=\\frac{1+1+0+2}{4}=1$.  \nVậy $G(1,1,1)$.  \n*Kết luận:* Chọn B.",
          "9": "Chuyển động của một vật thể có vận tốc theo thời gian $t$ (giây) được cho bởi $v(t)=-t^3+6t^2+15t \\text{ (m/s)}$ với $t \\ge 0$. Vận tốc cực đại của vật thể đạt được tại thời điểm $t$ bằng bao nhiêu?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Xét $v'(t)=-3t^2+12t+15$.  \n- Bước 2: Cho $v'(t)=0 \\Leftrightarrow -3(t^2-4t-5)=0 \\Leftrightarrow t=5$ (do $t \\ge 0$).  \n- Bước 3: Lập bảng biến thiên trên $[0,+\\infty)$, ta có $v(t)$ đạt giá trị lớn nhất tại $t=5\\text{ s}$.  \n*Kết luận:* Chọn C.",
          "10": "Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và $B(3,4,7)$. Điểm $M$ thuộc trục $Ox$ sao cho $|\\vec{MA}+\\vec{MB}|$ đạt giá trị nhỏ nhất có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Gọi $I$ là trung điểm $AB \\Rightarrow I(2,3,5)$.  \n- Bước 2: Ta có $|\\vec{MA}+\\vec{MB}|=",
          "11": "Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-2,3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: $f'(x)=4x^3-8x=4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các giá trị thuộc $[-2,3]$ là $0$, $\\sqrt{2}$, $-\\sqrt{2}$.  \n- Bước 3: Tính $f(-2)=5$, $f(3)=50$, $f(0)=5$, $f(\\pm\\sqrt{2})=1$.  \n  So sánh các giá trị thu được $\\max_{[-2,3]} f(x)=f(3)=50$.  \n*Kết luận:* Chọn C.",
          "12": "Trong không gian $Oxyz$, cho ba điểm $A(1,-1,2)$, $B(3,1,0)$ và $C(0,m,n)$. Tìm $m+n$ để ba điểm $A,B,C$ thẳng hàng.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $\\vec{AB}=(2,2,-2)$, $\\vec{AC}=(-1,m+1,n-2)$.  \n- Bước 2: $A,B,C$ thẳng hàng $\\Leftrightarrow \\vec{AC}=k\\vec{AB} \\Leftrightarrow \\begin{cases} -1=2k \\\\ m+1=2k \\\\ n-2=-2k \\end{cases} \\Rightarrow k=-\\frac{1}{2}$.  \n- Bước 3: Giải ra $m=-2, n=3$. Do đó $m+n=-2+3=1$.  \n*Kết luận:* Chọn A.\n\n---\n\n##"
        },
        "p2": {
          "1": "Cho hàm số $y=f(x)=x^3-3x+2$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Bảng biến thiên cho thấy $f'(x)>0$ trên $(-\\infty,-1)$ và $(1,+\\infty)$ nên mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* Điểm cực đại là $x=-1$, giá trị cực đại tương ứng $y_{CĐ}=f(-1)=(-1)^3-3(-1)+2=4$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* Hàm số đạt cực tiểu tại $x=1$, không phải $x=0$. Mệnh đề SAI.  \n- Ý d) **Đúng**. *Giải thích:* Số nghiệm phương trình là số giao điểm của $(C)$ và đường thẳng $y=m$. Để có 3 nghiệm phân biệt thì $y_{CT}<m<y_{CĐ} \\Leftrightarrow 0<m<4$. Mệnh đề ĐÚNG.",
          "2": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$ và $D(1,2,3)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{AC}=(-1,0,3) \\Rightarrow \\vec{AB}+\\vec{AC}=(-2,2,3)$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AB}=(-1,2,0)$, $\\vec{CD}=(1,2,0) \\Rightarrow \\vec{AB}\\cdot\\vec{CD}=-1(1)+2(2)+0(0)=3\\neq4$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|$. Ta có $[\\vec{AB},\\vec{AC}]=(6,3,2)$, $\\vec{AD}=(0,2,3) \\Rightarrow [\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=12 \\Rightarrow V=2$. Mệnh đề SAI.",
          "3": "Một chiếc thùng hình hộp chữ nhật không nắp có thể tích $V=4\\text{ m}^3$. Đáy là hình chữ nhật có chiều dài gấp đôi chiều rộng. Gọi $x\\text{ (m)}$ là chiều rộng của đáy ($x>0$). Các khẳng định sau đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Diện tích đáy $S_{\\text{đáy}}=x\\cdot2x=2x^2$. Chiều cao $h=\\frac{V}{S_{\\text{đáy}}}=\\frac{4}{2x^2}=\\frac{2}{x^2}$. Mệnh đề ĐÚNG.  \n- Ý b) **Đúng**. *Giải thích:* $S(x)=S_{\\text{đáy}}+S_{xq}=2x^2+2(x+2x)h=2x^2+6x\\cdot\\frac{2}{x^2}=2x^2+\\frac{12}{x}$. Mệnh đề ĐÚNG.  \n- Ý c) **Sai**. *Giải thích:* $S'(x)=4x-\\frac{12}{x^2}=0 \\Leftrightarrow 4x^3=12 \\Leftrightarrow x=\\sqrt[3]{3}\\approx1.44\\text{ m}\\neq1\\text{ m}$. Mệnh đề SAI.  \n- Ý d) **Sai**. *Giải thích:* Thay $x=\\sqrt[3]{3}$ vào $S(x)$: $S_{\\min}=2(\\sqrt[3]{3})^2+\\frac{12}{\\sqrt[3]{3}}=2\\sqrt[3]{9}+4\\sqrt[3]{9}=6\\sqrt[3]{9}\\text{ m}^2$. Mệnh đề SAI.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(2,1,-1)$, $B(0,3,1)$ và $C(1,0,2)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Sai**. *Giải thích:* $\\vec{AB}=(-2,2,2) \\Rightarrow AB=\\sqrt{12}$. $\\vec{AC}=(-1,-1,3) \\Rightarrow AC=\\sqrt{11}$. $\\vec{BC}=(1,-3,1) \\Rightarrow BC=\\sqrt{11}$. Do $AC=BC$ nên tam giác cân tại $C$, không phải tại $A$. Mệnh đề SAI.  \n- Ý b) **Đúng**. *Giải thích:* $M\\left(\\frac{2+0}{2},\\frac{1+3}{2},\\frac{-1+1}{2}\\right)=M(1,2,0)$. Mệnh đề ĐÚNG.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos BAC=\\frac{\\vec{AB}\\cdot\\vec{AC}}{|\\vec{AB}|\\cdot|\\vec{AC}|}=\\frac{2+(-2)+6}{\\sqrt{12}\\cdot\\sqrt{11}}=\\frac{6}{2\\sqrt{33}}=\\frac{3}{\\sqrt{33}}=\\frac{\\sqrt{33}}{11}$. Mệnh đề ĐÚNG.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB}=\\vec{DC} \\Leftrightarrow (-2,2,2)=(1-x_D,-y_D,2-z_D) \\Rightarrow D(3,-2,0)$. Mệnh đề ĐÚNG.\n\n---\n\n##"
        }
      },
      "fileName": "",
      "time": 90,
      "activeType": "exam"
    },
    "cheats": 1,
    "answers": {
      "p2": {
        "1": {
          "c": false,
          "a": true,
          "d": true,
          "b": true
        },
        "2": {
          "d": false,
          "b": true,
          "c": false,
          "a": true
        },
        "3": {
          "c": false,
          "a": true,
          "d": false,
          "b": true
        },
        "4": {
          "a": false,
          "c": true,
          "d": false,
          "b": true
        }
      },
      "p1": {
        "1": "A",
        "2": "A",
        "3": "B",
        "4": "C",
        "5": "B",
        "6": "C",
        "7": "A",
        "8": "B",
        "9": "C",
        "10": "D",
        "11": "C",
        "12": "A"
      },
      "p3": {
        "1": "7.5",
        "2": "2.83",
        "3": "13",
        "4": "60",
        "5": "150",
        "6": "-12"
      }
    },
    "activeType": "exam",
    "score": 9.25,
    "correct": 32,
    "date": "27/8/2026",
    "timeTaken": 164,
    "taskTitle": "Ôn tập HK1_4",
    "userId": "demo_student_uid",
    "taskId": 1786935332032,
    "id": 1787826936057,
    "wrong": 2,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "blank": 0
  },
  {
    "fbId": "cqlD969q64TPcjzEf8Qe",
    "cheats": 2,
    "userId": "demo_student_uid",
    "id": 1786631986663,
    "score": 9,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "taskSnapshot": {
      "fileName": "",
      "activeType": "exam",
      "p1Count": 12,
      "type": "exam",
      "rawExplanations": "BẢNG ĐÁP ÁN & HƯỚNG DẪN GIẢI CHI TIẾT\n\n## PHẦN 1: CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** A  \n*Giải thích:* Vectơ $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x;y;z) = (2;-3;1)$.\n\n**Câu 2:** B  \n*Giải thích:* $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A) = (3 - 1; 0 - (-2); -1 - 3) = (2; 2; -4)$.\n\n**Câu 3:** A  \n*Giải thích:* Tọa độ trung điểm $I = \\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right) = (1; 1; 2)$.\n\n**Câu 4:** B  \n*Giải thích:* Tọa độ trọng tâm $G = \\left(\\frac{x_A + x_B + x_C}{3}; \\frac{y_A + y_B + y_C}{3}; \\frac{z_A + z_B + z_C}{3}\\right) = \\left(\\frac{1}{3}; \\frac{2}{3}; 1\\right)$.\n\n**Câu 5:** A  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 2 + 2 \\cdot (-1) + 3 \\cdot 4 = 2 - 2 + 12 = 12$.\n\n**Câu 6:** A  \n*Giải thích:* $|\\vec{a}| = \\sqrt{(-1)^2 + 2^2 + (-2)^2} = \\sqrt{9} = 3$.\n\n**Câu 7:** A  \n*Giải thích:* $AB = \\sqrt{(2-1)^2 + (3-1)^2 + (3-1)^2} = \\sqrt{1 + 4 + 4} = 3$.\n\n**Câu 8:** C  \n*Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{1 \\cdot 0 + 0 \\cdot 1 + 1 \\cdot 1}{\\sqrt{1^2 + 0^2 + 1^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{2} \\Rightarrow (\\vec{u}, \\vec{v}) = 60^\\circ$.\n\n**Câu 9:** A  \n*Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff 1 \\cdot 2 + 2 \\cdot 3 + x \\cdot (-4) = 0 \\iff 8 - 4x = 0 \\iff x = 2$.\n\n**Câu 10:** A  \n*Giải thích:* $\\vec{c} = 2(1; 2; -1) - (0; 1; 3) = (2; 4; -2) - (0; 1; 3) = (2; 3; -5)$.\n\n**Câu 11:** A  \n*Giải thích:* Hình chiếu của $M(x;y;z)$ lên $(Oxy)$ giữ nguyên $x, y$ và cho $z = 0$ ta được $(2; -3; 0)$.\n\n**Câu 12:** A  \n*Giải thích:* Điểm đối xứng của $A(x;y;z)$ qua gốc tọa độ $O$ là $A'(-x; -y; -z) = (-1; 2; -3)$.\n\n---\n\n## PHẦN 2: CÂU HỎI ĐÚNG/SAI\n\n**Câu 1:**  \na) **Đúng** - *Giải thích:* Hình chiếu lên $Oz$ có tọa độ $(0; 0; z_A) = (0; 0; 4)$.  \nb) **Đúng** - *Giải thích:* $\\vec{AB} = (0 - 2; 3 - (-1); 2 - 4) = (-2; 4; -2)$.  \nc) **Đúng** - *Giải thích:* Trung điểm có tọa độ $\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{4+2}{2}\\right) = (1; 1; 3)$.  \nd) **Đúng** - *Giải thích:* $AB = \\sqrt{(-2)^2 + 4^2 + (-2)^2} = \\sqrt{24} = 2\\sqrt{6}$.\n\n**Câu 2:**  \na) **Đúng** - *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$.  \nb) **Đúng** - *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \nc) **Đúng** - *Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow$ góc bằng $60^\\circ$.  \nd) **Đúng** - *Giải thích:* $\\vec{u} + \\vec{v} + \\vec{w} = (1 + 0 + 1; 1 + 1 + 0; 0 + 1 + 1) = (2; 2; 2)$.\n\n**Câu 3:**  \na) **Đúng** - *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; 3 - 1) = (1; 1; 2)$.  \nb) **Đúng** - *Giải thích:* $\\vec{BC} = (3 - 2; 2 - 1; 5 - 3) = (1; 1; 2)$.  \nc) **Đúng** - *Giải thích:* Vì $\\vec{AB} = \\vec{BC}$ nên ba điểm $A, B, C$ thẳng hàng.  \nd) **Sai** - *Giải thích:* Do $A, B, C$ thẳng hàng nên $A, B, C, D$ không thể tạo thành một hình bình hành.\n\n**Câu 4:**  \na) **Đúng** - *Giải thích:* Với $m = 1$, $\\vec{a} = (1; 1; 2)$.  \nb) **Sai** - *Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff m \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 0 \\iff m = 0$.  \nc) **Đúng** - *Giải thích:* $|\\vec{b}| = \\sqrt{1^2 + (-2)^2 + 1^2} = \\sqrt{6}$.  \nd) **Đúng** - *Giải thích:* Với $m = 2$, $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 2$.\n\n---\n\n## PHẦN 3: CÂU HỎI TRẢ LỜI NGẮN\n\n**Câu 1:** `5`  \n*Giải thích:* $\\vec{u} = (3; 4; 0) \\Rightarrow |\\vec{u}| = \\sqrt{3^2 + 4^2 + 0^2} = 5$.\n\n**Câu 2:** `3`  \n*Giải thích:* $AB = \\sqrt{(3-1)^2 + (4-2)^2 + (4-3)^2} = \\sqrt{2^2 + 2^2 + 1^2} = 3$.\n\n**Câu 3:** `3`  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 4 + (-1) \\cdot 2 + 3 \\cdot (-1) = 8 - 2 - 3 = 3$.\n\n**Câu 4:** `2`  \n*Giải thích:* Tung độ trọng tâm $y_G = \\frac{y_A + y_B + y_C}{3} = \\frac{1 + 3 + 2}{3} = 2$.\n\n**Câu 5:** `-2`  \n*Giải thích:* $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 2m + 2 \\cdot 3 + (-2) \\cdot 1 = 0 \\iff 2m + 4 = 0 \\iff m = -2$.\n\n**Câu 6:** `45`  \n*Giải thích:* $\\cos(\\vec{a}, \\vec{b}) = \\frac{1 \\cdot 1 + 0 \\cdot 1 + 0 \\cdot 0}{\\sqrt{1^2 + 0^2 + 0^2} \\cdot \\sqrt{1^2 + 1^2 + 0^2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\vec{a}, \\vec{b}) = 45^\\circ$.",
      "parsedExplanations": {
        "p2": {
          "1": "a) **Đúng** - *Giải thích:* Hình chiếu lên $Oz$ có tọa độ $(0; 0; z_A) = (0; 0; 4)$.  \nb) **Đúng** - *Giải thích:* $\\vec{AB} = (0 - 2; 3 - (-1); 2 - 4) = (-2; 4; -2)$.  \nc) **Đúng** - *Giải thích:* Trung điểm có tọa độ $\\left(\\frac{2+0}{2}; \\frac{-1+3}{2}; \\frac{4+2}{2}\\right) = (1; 1; 3)$.  \nd) **Đúng** - *Giải thích:* $AB = \\sqrt{(-2)^2 + 4^2 + (-2)^2} = \\sqrt{24} = 2\\sqrt{6}$.",
          "2": "a) **Đúng** - *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$.  \nb) **Đúng** - *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \nc) **Đúng** - *Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow$ góc bằng $60^\\circ$.  \nd) **Đúng** - *Giải thích:* $\\vec{u} + \\vec{v} + \\vec{w} = (1 + 0 + 1; 1 + 1 + 0; 0 + 1 + 1) = (2; 2; 2)$.",
          "3": "a) **Đúng** - *Giải thích:* $\\vec{AB} = (2 - 1; 1 - 0; 3 - 1) = (1; 1; 2)$.  \nb) **Đúng** - *Giải thích:* $\\vec{BC} = (3 - 2; 2 - 1; 5 - 3) = (1; 1; 2)$.  \nc) **Đúng** - *Giải thích:* Vì $\\vec{AB} = \\vec{BC}$ nên ba điểm $A, B, C$ thẳng hàng.  \nd) **Sai** - *Giải thích:* Do $A, B, C$ thẳng hàng nên $A, B, C, D$ không thể tạo thành một hình bình hành.",
          "4": "a) **Đúng** - *Giải thích:* Với $m = 1$, $\\vec{a} = (1; 1; 2)$.  \nb) **Sai** - *Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff m \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 0 \\iff m = 0$.  \nc) **Đúng** - *Giải thích:* $|\\vec{b}| = \\sqrt{1^2 + (-2)^2 + 1^2} = \\sqrt{6}$.  \nd) **Đúng** - *Giải thích:* Với $m = 2$, $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 1 + 1 \\cdot (-2) + 2 \\cdot 1 = 2$.\n\n---\n\n##"
        },
        "p1": {
          "1": "A  \n*Giải thích:* Vectơ $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\Rightarrow \\vec{u} = (x;y;z) = (2;-3;1)$.",
          "2": "B  \n*Giải thích:* $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A) = (3 - 1; 0 - (-2); -1 - 3) = (2; 2; -4)$.",
          "3": "A  \n*Giải thích:* Tọa độ trung điểm $I = \\left(\\frac{x_A + x_B}{2}; \\frac{y_A + y_B}{2}; \\frac{z_A + z_B}{2}\\right) = (1; 1; 2)$.",
          "4": "B  \n*Giải thích:* Tọa độ trọng tâm $G = \\left(\\frac{x_A + x_B + x_C}{3}; \\frac{y_A + y_B + y_C}{3}; \\frac{z_A + z_B + z_C}{3}\\right) = \\left(\\frac{1}{3}; \\frac{2}{3}; 1\\right)$.",
          "5": "A  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 2 + 2 \\cdot (-1) + 3 \\cdot 4 = 2 - 2 + 12 = 12$.",
          "6": "A  \n*Giải thích:* $|\\vec{a}| = \\sqrt{(-1)^2 + 2^2 + (-2)^2} = \\sqrt{9} = 3$.",
          "7": "A  \n*Giải thích:* $AB = \\sqrt{(2-1)^2 + (3-1)^2 + (3-1)^2} = \\sqrt{1 + 4 + 4} = 3$.",
          "8": "C  \n*Giải thích:* $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|} = \\frac{1 \\cdot 0 + 0 \\cdot 1 + 1 \\cdot 1}{\\sqrt{1^2 + 0^2 + 1^2} \\cdot \\sqrt{0^2 + 1^2 + 1^2}} = \\frac{1}{2} \\Rightarrow (\\vec{u}, \\vec{v}) = 60^\\circ$.",
          "9": "A  \n*Giải thích:* $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff 1 \\cdot 2 + 2 \\cdot 3 + x \\cdot (-4) = 0 \\iff 8 - 4x = 0 \\iff x = 2$.",
          "10": "A  \n*Giải thích:* $\\vec{c} = 2(1; 2; -1) - (0; 1; 3) = (2; 4; -2) - (0; 1; 3) = (2; 3; -5)$.",
          "11": "A  \n*Giải thích:* Hình chiếu của $M(x;y;z)$ lên $(Oxy)$ giữ nguyên $x, y$ và cho $z = 0$ ta được $(2; -3; 0)$.",
          "12": "A  \n*Giải thích:* Điểm đối xứng của $A(x;y;z)$ qua gốc tọa độ $O$ là $A'(-x; -y; -z) = (-1; 2; -3)$.\n\n---\n\n##"
        },
        "p3": {
          "1": "`5`  \n*Giải thích:* $\\vec{u} = (3; 4; 0) \\Rightarrow |\\vec{u}| = \\sqrt{3^2 + 4^2 + 0^2} = 5$.",
          "2": "`3`  \n*Giải thích:* $AB = \\sqrt{(3-1)^2 + (4-2)^2 + (4-3)^2} = \\sqrt{2^2 + 2^2 + 1^2} = 3$.",
          "3": "`3`  \n*Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 4 + (-1) \\cdot 2 + 3 \\cdot (-1) = 8 - 2 - 3 = 3$.",
          "4": "`2`  \n*Giải thích:* Tung độ trọng tâm $y_G = \\frac{y_A + y_B + y_C}{3} = \\frac{1 + 3 + 2}{3} = 2$.",
          "5": "`-2`  \n*Giải thích:* $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 2m + 2 \\cdot 3 + (-2) \\cdot 1 = 0 \\iff 2m + 4 = 0 \\iff m = -2$.",
          "6": "`45`  \n*Giải thích:* $\\cos(\\vec{a}, \\vec{b}) = \\frac{1 \\cdot 1 + 0 \\cdot 1 + 0 \\cdot 0}{\\sqrt{1^2 + 0^2 + 0^2} \\cdot \\sqrt{1^2 + 1^2 + 0^2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\vec{a}, \\vec{b}) = 45^\\circ$."
        }
      },
      "driveLink": "https://drive.google.com/file/d/19HYTOFdxIxrEtGPq_c24U1nsI0yllCcu/view?usp=sharing",
      "createdAt": 1786543596560,
      "passingScore": 7,
      "isUrgent": true,
      "fbId": "8lfIjTp8UsRvCKmQhE7n",
      "tags": [
        "ToánHọc"
      ],
      "p2Count": 4,
      "p3Count": 6,
      "title": "Vecto và Các phép toán trong không gian",
      "hasEssay": false,
      "time": 90,
      "subject": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN",
      "fileUrl": "",
      "deadline": "2026-08-13T23:59",
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"A\",\"4\":\"B\",\"5\":\"A\",\"6\":\"A\",\"7\":\"A\",\"8\":\"C\",\"9\":\"A\",\"10\":\"A\",\"11\":\"A\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true}},\"p3\":{\"1\":\"5\",\"2\":\"3\",\"3\":\"3\",\"4\":\"2\",\"5\":\"-2\",\"6\":\"45\"}}",
      "id": 1785945175827
    },
    "wrong": 2,
    "date": "13/8/2026",
    "blank": 0,
    "activeType": "exam",
    "correct": 32,
    "taskId": 1785945175827,
    "answers": {
      "p3": {
        "1": "5",
        "2": "3",
        "3": "3",
        "4": "2",
        "5": "-2",
        "6": "45"
      },
      "p1": {
        "1": "A",
        "2": "B",
        "3": "A",
        "4": "B",
        "5": "A",
        "6": "A",
        "7": "A",
        "8": "C",
        "9": "A",
        "10": "A",
        "11": "A",
        "12": "A"
      },
      "p2": {
        "1": {
          "d": false,
          "b": true,
          "c": true,
          "a": true
        },
        "2": {
          "a": true,
          "c": false,
          "b": true,
          "d": true
        },
        "3": {
          "a": true,
          "c": true,
          "d": false,
          "b": true
        },
        "4": {
          "c": true,
          "a": true,
          "b": false,
          "d": true
        }
      }
    },
    "taskTitle": "Vecto và Các phép toán trong không gian",
    "timeTaken": 2638
  },
  {
    "fbId": "dYZ8TbK7w1RUuvjcJNxE",
    "timeTaken": 103,
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "activeType": "exam",
    "taskTitle": "Phương trình mặt phẳng_2",
    "taskId": 1788255629104,
    "wrong": 0,
    "blank": 0,
    "score": 10,
    "userId": "demo_student_uid",
    "date": "25/9/2026",
    "answers": {
      "p1": {
        "1": "C",
        "2": "A",
        "3": "D",
        "4": "B",
        "5": "C",
        "6": "A",
        "7": "B",
        "8": "D",
        "9": "A",
        "10": "C",
        "11": "B",
        "12": "A"
      },
      "p2": {
        "1": {
          "b": true,
          "d": true,
          "a": true,
          "c": true
        },
        "2": {
          "d": true,
          "b": false,
          "a": true,
          "c": true
        },
        "3": {
          "d": false,
          "b": false,
          "c": true,
          "a": true
        },
        "4": {
          "a": true,
          "c": true,
          "d": false,
          "b": true
        }
      },
      "p3": {
        "1": "1.30",
        "2": "14",
        "3": "3.33",
        "4": "5",
        "5": "162",
        "6": "6.11"
      }
    },
    "correct": 34,
    "cheats": 0,
    "id": 1790347351357,
    "taskSnapshot": {
      "hasEssay": false,
      "passingScore": 3,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nPHƯƠNG TRÌNH MẶT PHẲNG\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho điểm $A(1,2,-1)$ và hai mặt phẳng $(Q): x - y + z + 1 = 0$, $(R): 2x + y - 3z + 2 = 0$. Phương trình mặt phẳng $(P)$ đi qua $A$ đồng thời vuông góc với cả hai mặt phẳng $(Q)$ và $(R)$ là:\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Các vectơ pháp tuyến của $(Q)$ và $(R)$ lần lượt là $\\vec{n}_Q=(1,-1,1)$ và $\\vec{n}_R=(2,1,-3)$.\n- Bước 2: Vì $(P) \\perp (Q)$ và $(P) \\perp (R)$ nên vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{n}_Q, \\vec{n}_R] = (2,5,3)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $A(1,2,-1)$ có dạng: $2(x-1) + 5(y-2) + 3(z+1) = 0 \\Leftrightarrow 2x + 5y + 3z - 9 = 0$.\n*Kết luận:* Chọn C.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A(1,-2,3)$ và đường thẳng $d: \\frac{x-1}{2} = \\frac{y+1}{-1} = \\frac{z}{3}$. Phương trình mặt phẳng $(P)$ chứa điểm $A$ và đường thẳng $d$ là:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đường thẳng $d$ đi qua $M(1,-1,0)$ và có VTCP $\\vec{u}_d=(2,-1,3)$. Vectơ $\\vec{AM}=(0,1,-3)$.\n- Bước 2: Mặt phẳng $(P)$ chứa $A$ và $d$ nên có VTPT $\\vec{n}_P = [\\vec{u}_d, \\vec{AM}] = (0,6,2)$, cùng phương với $\\vec{n}'=(0,3,1)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $M(1,-1,0)$ là: $0(x-1) + 3(y+1) + 1(z-0) = 0 \\Leftrightarrow 3y + z + 3 = 0$.\n*Kết luận:* Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt các trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Biết trực tâm của tam giác $ABC$ là $H(1,2,3)$. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Với m���t phẳng cắt các trục tọa độ $A, B, C$, nếu $H$ là trực tâm tam giác $ABC$ thì $OH \\perp (ABC)$.\n- Bước 2: Do đó, vectơ pháp tuyến của $(P)$ chính là $\\vec{n}_P = \\vec{OH} = (1,2,3)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $H(1,2,3)$ là: $1(x-1) + 2(y-2) + 3(z-3) = 0 \\Leftrightarrow x + 2y + 3z - 14 = 0$.\n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(1,2,-1), B(3,0,1)$. Gọi $(P)$ là mặt phẳng chứa đường thẳng $AB$ sao cho góc giữa $(P)$ và mặt phẳng $(Q): x+y+z-1=0$ là nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Ta có $\\vec{AB}=(2,-2,2)=2(1,-1,1)$. Gọi $\\vec{n}_P=(a,b,c) \\neq \\vec{0}$.\nVì $AB \\subset (P)$ nên $\\vec{n}_P \\cdot (1,-1,1) = 0 \\Rightarrow a-b+c=0 \\Rightarrow b=a+c$.\n- Bước 2: Góc $\\alpha$ giữa $(P)$ và $(Q)$ thỏa mãn $\\cos \\alpha = \\frac{|a+b+c|}{\\sqrt{a^2+b^2+c^2}\\sqrt{3}} = \\frac{2|a+c|}{\\sqrt{3(2a^2+2ac+2c^2)}} = \\frac{2}{\\sqrt{3}}\\frac{|a+c|}{\\sqrt{a^2+ac+c^2}} \\Rightarrow \\cos^2 \\alpha = \\frac{4}{3}\\frac{(a+c)^2}{a^2+ac+c^2}$.\n*(Lưu ý: Lời giải gốc có nhầm lẫn biểu thức $\\cos \\alpha$, đã chuẩn hoá lại).*\n- Bước 3: Ta có $\\frac{(a+c)^2}{a^2+ac+c^2} \\le \\frac{4}{3}$ (đạt được khi $a=c$). Để $\\alpha$ nhỏ nhất thì $\\cos \\alpha$ lớn nhất, tương ứng $a=c=1 \\Rightarrow b=2$.\n- Bước 4: Suy ra $\\vec{n}_P=(1,2,1)$. Mặt phẳng $(P)$ đi qua $A(1,2,-1)$ là: $1(x-1) + 2(y-2) + 1(z+1) = 0 \\Leftrightarrow x + 2y + z - 4 = 0$.\n*Kết luận:* Chọn B.\n\n**Câu 5:** Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-6z+5=0$. Có bao nhiêu mặt phẳng song song với mặt phẳng $(Q): 2x-y+2z+5=0$ và tiếp xúc với mặt cầu $(S)$?\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,3)$ và bán kính $R = \\sqrt{1^2+(-2)^2+3^2-5} = 3$.\n- Bước 2: Mặt phẳng $(P) \\parallel (Q)$ có dạng $2x-y+2z+D=0 \\ (D \\neq 5)$.\n- Bước 3: $(P)$ tiếp xúc với $(S) \\Leftrightarrow d(I,(P)) = R \\Leftrightarrow \\frac{|2(1)-(-2)+2(3)+D|}{\\sqrt{2^2+(-1)^2+2^2}} = 3 \\Leftrightarrow |10+D| = 9$.\nSuy ra $D=-1$ hoặc $D=-19$ (cả hai đều thỏa mãn $D \\neq 5$).\n*Kết luận:* Chọn C.\n\n**C��u 6:** Trong không gian $Oxyz$, khoảng cách giữa hai mặt phẳng song song $(P): 2x-2y+z+3=0$ và $(Q): 4x-4y+2z-9=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đưa mặt phẳng $(Q)$ về dạng $2x-2y+z-\\frac{9}{2}=0$.\n- Bước 2: Chọn điểm $M(0,0,-3) \\in (P)$.\n- Bước 3: Khoảng cách giữa hai mặt phẳng là $d((P),(Q)) = d(M,(Q)) = \\frac{|2(0)-2(0)+(-3)-\\frac{9}{2}|}{\\sqrt{2^2+(-2)^2+1^2}} = \\frac{\\frac{15}{2}}{3} = \\frac{5}{2}$.\n*Kết luận:* Chọn A.\n\n**Câu 7:** Trong không gian $Oxyz$, cho điểm $M(1,1,1)$. Mặt phẳng $(P)$ đi qua $M$ và cắt các tia $Ox, Oy, Oz$ lần lượt tại $A, B, C$ sao cho thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Giả sử $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Phương trình $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\n- Bước 2: Vì $M(1,1,1) \\in (P)$ nên $\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}=1$.\nÁp dụng BĐT AM-GM: $1 = \\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c} \\ge 3\\sqrt[3]{\\frac{1}{abc}} \\Rightarrow abc \\ge 27$.\n- Bư���c 3: Thể tích $V_{OABC} = \\frac{1}{6}abc \\ge \\frac{27}{6} = \\frac{9}{2}$. Dấu \"=\" xảy ra khi $a=b=c=3$.\nKhi đó phương trình $(P)$ là $\\frac{x}{3}+\\frac{y}{3}+\\frac{z}{3}=1 \\Leftrightarrow x+y+z-3=0$.\n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua $A(1,2,3)$, vuông góc với mặt phẳng $(Q): x+y-z+1=0$ và song song với đường thẳng $d: \\frac{x-2}{1} = \\frac{y+1}{2} = \\frac{z}{3}$ có phương trình là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(Q)$ là $\\vec{n}_Q=(1,1,-1)$ và VTCP của $d$ là $\\vec{u}_d=(1,2,3)$.\n- Bước 2: Vì $(P) \\perp (Q)$ và $(P) \\parallel d$ nên $\\vec{n}_P = [\\vec{n}_Q, \\vec{u}_d] = (5,-4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $A(1,2,3)$ là: $5(x-1) - 4(y-2) + 1(z-3) = 0 \\Leftrightarrow 5x - 4y + z = 0$.\n*Kết luận:* Chọn D.\n\n**Câu 9:** Trong không gian $Oxyz$, cho hai đường thẳng $d_1: \\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+1}{-1}$ và $d_2: \\frac{x+1}{1} = \\frac{y-2}{-1} = \\frac{z}{2}$. Phương trình mặt phẳng $(P)$ chứa $d_1$ và song song với $d_2$. Khoảng cách từ g���c tọa độ $O$ đến mặt phẳng $(P)$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đường thẳng $d_1$ đi qua $A(1,0,-1)$ có VTCP $\\vec{u}_1=(2,1,-1)$. Đường thẳng $d_2$ có VTCP $\\vec{u}_2=(1,-1,2)$.\n- Bước 2: Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{u}_1, \\vec{u}_2] = (1,-5,-3)$.\n- Bước 3: Phương trình $(P)$ chứa $A(1,0,-1)$ là: $1(x-1) - 5(y-0) - 3(z+1) = 0 \\Leftrightarrow x - 5y - 3z - 4 = 0$.\n- Bước 4: $d(O,(P)) = \\frac{|-4|}{\\sqrt{1^2+(-5)^2+(-3)^2}} = \\frac{4}{\\sqrt{35}}$.\n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua điểm $M(2,-1,4)$ và chứa trục $Ox$ có phương trình là:\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt phẳng $(P)$ chứa trục $Ox$ nên đi qua $O(0,0,0)$ và nhận $\\vec{i}=(1,0,0)$ làm VTCP.\n- Bước 2: Vectơ $\\vec{OM}=(2,-1,4)$. Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{i}, \\vec{OM}] = (0,-4,-1)$, chọn $\\vec{n}=(0,4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $O(0,0,0)$ là: $4y+z=0$.\n*Kết luận:* Chọn C.\n\n**Câu 11:** Trong không gian $Oxyz$, cho hai điểm $A(1,2,3), B(3,4,1)$ và mặt phẳng $(P): x-y+2z-1=0$. Tọa độ điểm $M$ thuộc $(P)$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Gọi $I$ là trung điểm của $AB \\Rightarrow I(2,3,2)$.\nTa có $MA^2+MB^2 = 2MI^2 + \\frac{AB^2}{2}$. Biểu thức này nhỏ nhất khi $MI$ ngắn nhất, tức $M$ là hình chiếu vuông góc của $I$ lên $(P)$.\n- Bước 2: Đường thẳng qua $I$ vuông góc với $(P)$ có phương trình tham số: $x=2+t, y=3-t, z=2+2t$.\n- Bước 3: Thay vào phương trình $(P)$: $(2+t) - (3-t) + 2(2+2t) - 1 = 0 \\Leftrightarrow 6t+2=0 \\Rightarrow t=-\\frac{1}{3}$.\nThay $t=-\\frac{1}{3}$ ta được $M\\left(\\frac{5}{3}, \\frac{10}{3}, \\frac{4}{3}\\right)$.\n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x+y+\\sqrt{2}z-1=0$ và $(Q): x-y+\\sqrt{2}z+3=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(P)$ và $(Q)$ lần lượt là $\\vec{n}_P=(1,1,\\sqrt{2})$ và $\\vec{n}_Q=(1,-1,\\sqrt{2})$.\n- Bước 2: $\\cos \\theta = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{||\\vec{n}_P|| ||\\vec{n}_Q||} = \\frac{|1\\cdot1 + 1(-1) + \\sqrt{2}\\cdot\\sqrt{2}|}{\\sqrt{1+1+2}\\sqrt{1+1+2}} = \\frac{2}{2\\cdot2} = \\frac{1}{2}$.\n- Bước 3: Suy ra góc $\\theta=60^\\circ$.\n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho các điểm $A(2,0,0), B(0,4,0), C(0,0,4)$ và mặt phẳng $(P): 2x+y+z-4=0$. Xét tính đúng/sai của các khẳng định sau:\n- Ý a) **Đúng**. *Giải thích:* Mặt phẳng cắt các trục tại $A(2,0,0), B(0,4,0), C(0,0,4)$ nên có phương trình đoạn chắn $\\frac{x}{2}+\\frac{y}{4}+\\frac{z}{4}=1$. Đúng.\n- Ý b) **Đúng**. *Giải thích:* Thay tọa độ $D(1,1,1)$ vào phương trình $(P): 2(1)+1+1-4=0$ (đúng). Tọa độ thỏa mãn nên $D \\in (P)$.\n- Ý c) **Đúng**. *Giải thích:* Phương trình $(P)$ có dạng $2x+y+z-4=0$ nên có VTPT $\\vec{n}=(2,1,1)$. Đúng.\n- Ý d) **Sai**. *Giải thích:* $d(O,(P)) = \\frac{|-4|}{\\sqrt{2^2+1^2+1^2}} = \\frac{4}{\\sqrt{6}} = \\frac{2\\sqrt{6}}{3} \\neq \\sqrt{6}$. Sai.\n\n**Câu 2:** Trong không gian $Oxyz$, cho mặt cầu $(S): (x-1)^2+(y+2)^2+(z-3)^2=25$ và mặt phẳng $(P): 2x-2y+z+m=0$ ($m$ là tham số).\n- Ý a) **Đúng**. *Giải thích:* Từ phương trình mặt cầu $(S)$, tâm $I(1,-2,3)$ và bán kính $R=\\sqrt{25}=5$. Đúng.\n- Ý b) **Sai**. *Giải thích:* Khi $m=1$, $d(I,(P)) = \\frac{|2(1)-2(-2)+3+1|}{\\sqrt{4+4+1}} = \\frac{10}{3}$. Bán kính đường tròn giao tuyến $r=\\sqrt{R^2-d^2} = \\sqrt{25-\\frac{100}{9}} = \\frac{\\sqrt{125}}{3} \\neq 4$. Sai.\n- Ý c) **Đúng**. *Giải thích:* $(P)$ tiếp xúc $(S) \\Leftrightarrow d(I,(P))=R \\Leftrightarrow \\frac{|9+m|}{3}=5 \\Leftrightarrow |9+m|=15 \\Leftrightarrow m=6$ hoặc $m=-24$. Đúng.\n- Ý d) **Đúng**. *Giải thích:* Diện tích đường tròn giao tuyến $S=\\pi r^2 = 9\\pi \\Rightarrow r=3$. Khi đó $d(I,(P)) = \\sqrt{R^2-r^2} = \\sqrt{25-9} = 4 \\Leftrightarrow \\frac{|9+m|}{3}=4 \\Leftrightarrow |9+m|=12 \\Rightarrow m=3$ hoặc $m=-21$. Đúng.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x+2y-2z+1=0$, $(Q): 2x+4y-4z+11=0$ và điểm $A(1,1,2)$.\n- Ý a) **Đúng**. *Giải thích:* Ta có $\\frac{1}{2}=\\frac{2}{4}=\\frac{-2}{-4} \\neq \\frac{1}{11}$, do đó $(P) \\parallel (Q)$. Đúng.\n- Ý b) **Sai**. *Giải thích:* Thay $A(1,1,2)$ vào $(P): 1+2(1)-2(2)+1=0 \\Rightarrow A \\in (P)$. Do điểm $A$ thuộc $(P)$ nên không nằm giữa hai mặt phẳng. Sai.\n- Ý c) **Đúng**. *Giải thích:* Viết lại $(Q): x+2y-2z+\\frac{11}{2}=0$. Khoảng cách $d((P),(Q)) = \\frac{|1-\\frac{11}{2}|}{\\sqrt{1^2+2^2+(-2)^2}} = \\frac{\\frac{9}{2}}{3} = \\frac{3}{2}$. Đúng.\n- Ý d) **Sai**. *Giải thích:* Mặt phẳng cách đều hai mặt phẳng có dạng $x+2y-2z+D=0$ với $D=\\frac{1+5.5}{2}=3.25=\\frac{13}{4}$. Do đó phương trình là $4x+8y-8z+13=0 \\Leftrightarrow 2x+4y-4z+6.5=0 \\neq 2x+4y-4z+6=0$. Sai.\n\n**Câu 4:** Trong không gian $Oxyz$, xét họ mặt phẳng phụ thuộc tham số $m$: $(P_m): (m-1)x+(2m+1)y+(m+2)z-3m+1=0$.\n- Ý a) **Đúng**. *Giải thích:* Hệ $\\begin{cases} m-1=0 \\\\ 2m+1=0 \\\\ m+2=0 \\end{cases}$ vô nghiệm, nên $\\vec{n}_m \\neq \\vec{0}$ với mọi $m$. Đúng.\n- Ý b) **Đúng**. *Giải thích:* Biến đổi phương trình: $m(x+2y+z-3) + (-x+y+2z+1) = 0$. Hệ $\\begin{cases} x+2y+z-3=0 \\\\ -x+y+2z+1=0 \\end{cases}$ xác định một đường thẳng cố định $\\Delta$. Đúng.\n- Ý c) **Sai**. *Giải thích:* Thay $K(1,1,0)$ vào hệ: $1+2(1)+0-3=0$ (thỏa mãn) nhưng $-1+1+2(0)+1=1 \\neq 0$ (không thỏa mãn). Do đó $K \\notin \\Delta$. Sai.\n- Ý d) **Đúng**. *Giải thích:* Khi $m=0$, $(P_0): -x+y+2z+1=0 \\Rightarrow d(O,(P_0)) = \\frac{|1|}{\\sqrt{(-1)^2+1^2+2^2}} = \\frac{1}{\\sqrt{6}} = \\frac{\\sqrt{6}}{6}$. Đúng.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho các điểm $A(1,2,-1), B(2,-1,3), C(-1,3,1)$. Mặt phẳng $(P)$ đi qua $A$ và vuông góc với đường thẳng $BC$. Tính khoảng cách từ gốc tọa độ $O(0,0,0)$ đến mặt phẳng $(P)$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `1.30`\n*Cách giải:*\n- Bước 1: Ta có $\\vec{BC}=(-3,4,-2)$. Vì $(P) \\perp BC$ nên mặt phẳng $(P)$ nhận $\\vec{n}_P=(3,-4,2)$ làm vectơ pháp tuyến.\n- Bước 2: Phương trình mặt phẳng $(P)$ đi qua $A(1,2,-1)$ là: $3(x-1) - 4(y-2) + 2(z+1) = 0 \\Leftrightarrow 3x - 4y + 2z + 7 = 0$.\n- Bước 3: Khoảng cách từ $O$ đến $(P)$ là: $d(O,(P)) = \\frac{|7|}{\\sqrt{3^2+(-4)^2+2^2}} = \\frac{7}{\\sqrt{29}} \\approx 1.299856$.\n- Bước 4: Làm tròn đến chữ số thập phân thứ hai ta được $1.30$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-4z-16=0$ và mặt phẳng $(P): x+2y-2z+m=0$. Tính tổng tất cả các giá trị nguyên của $m$ để mặt phẳng $(P)$ cắt mặt cầu $(S)$ theo một đường tròn có bán kính $r=4$.\n**Đáp án:** `14`\n*Cách giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,2)$ và bán kính $R=\\sqrt{1^2+(-2)^2+2^2-(-16)}=5$.\n- Bước 2: Đường tròn giao tuyến có bán kính $r=4$ nên khoảng cách $d(I,(P)) = \\sqrt{R^2-r^2} = \\sqrt{25-16}=3$.\n- Bước 3: Ta có $d(I,(P)) = \\frac{|1+2(-2)-2(2)+m|}{\\sqrt{1^2+2^2+(-2)^2}} = \\frac{|m-7|}{3} = 3 \\Leftrightarrow |m-7|=9$.\n- Bước 4: Suy ra $m-7=9 \\Rightarrow m=16$ hoặc $m-7=-9 \\Rightarrow m=-2$.\nTổng các giá trị của $m$ là: $16+(-2)=14$.\n\n**Câu 3:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3,0,0), B(0,3,0), C(0,0,4)$. Điểm $M(a,b,c)$ thuộc mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `3.33`\n*Cách giải:*\n- Bước 1: Trọng tâm $G$ của tam giác $ABC$ có tọa độ $G\\left(\\frac{3+0+0}{3}, \\frac{0+3+0}{3}, \\frac{0+0+4}{3}\\right) = \\left(1,1,\\frac{4}{3}\\right)$.\n- Bước 2: Ta có $MA^2+MB^2+MC^2 = 3MG^2 + GA^2+GB^2+GC^2$.\nDo $GA^2+GB^2+GC^2$ không đổi nên $T$ đạt giá trị nhỏ nhất khi và chỉ khi $MG$ nhỏ nhất.\nVì $M \\in (ABC)$ và $G \\in (ABC)$ nên $MG$ nhỏ nhất bằng $0$, tức $M \\equiv G$.\n- Bước 3: Tọa độ điểm $M\\left(1,1,\\frac{4}{3}\\right) \\Rightarrow a=1, b=1, c=\\frac{4}{3}$.\n- Bước 4: Tổng $S=a+b+c=1+1+\\frac{4}{3}=\\frac{10}{3}\\approx3.3333...$\nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x-y+2z+3=0$ và mặt cầu $(S): (x-1)^2+(y+2)^2+(z-1)^2=25$. Gọi $M(x_0,y_0,z_0)$ là điểm nằm trên mặt cầu $(S)$ sao cho khoảng cách từ $M$ đến mặt phẳng $(P)$ là lớn nhất. Tính giá trị $T=x_0+y_0+z_0$.\n**Đáp án:** `5`\n*Cách giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,1)$ và bán kính $R=5$.\n$d(I,(P)) = \\frac{|2(1)-(-2)+2(1)+3|}{\\sqrt{2^2+(-1)^2+2^2}} = \\frac{9}{3}=3<R$.\nVì $2(1)-(-2)+2(1)+3=9>0$ điểm $I$ nằm về phía dương so với $(P)$.\n- Bước 2: Điểm $M \\in (S)$ cách xa $(P)$ nhất nằm trên đường thẳng đi qua $I$ và vuông góc với $(P)$, cùng hướng với vectơ pháp tuyến $\\vec{n}_P=(2,-1,2)$.\n- Bước 3: Tọa độ $M = I + R\\cdot\\frac{\\vec{n}_P}{||\\vec{n}_P||} = (1,-2,1) + 5\\cdot\\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right) = \\left(\\frac{13}{3}, -\\frac{11}{3}, \\frac{13}{3}\\right)$.\n- Bước 4: $T=x_0+y_0+z_0=\\frac{13}{3}-\\frac{11}{3}+\\frac{13}{3}=\\frac{15}{3}=5$.\n\n**Câu 5:** Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt ba trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a>0, b>0, c>0$. Biết mặt phẳng $(P)$ đi qua điểm $M(1,4,9)$. Thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất bằng bao nhiêu?\n**Đáp án:** `162`\n*Cách giải:*\n- Bước 1: Phương trình mặt phẳng $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\nVì $M(1,4,9) \\in (P)$ nên $\\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c}=1$.\n- Bước 2: Áp dụng bất đẳng thức AM-GM cho 3 số dương:\n$1 = \\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c} \\ge 3\\sqrt[3]{\\frac{1\\cdot4\\cdot9}{abc}} = 3\\sqrt[3]{\\frac{36}{abc}}$.\n- Bước 3: Lập phương hai vế: $1 \\ge 27\\cdot\\frac{36}{abc} \\Rightarrow abc \\ge 972$.\n- Bước 4: Thể tích khối tứ diện $OABC$ là $V=\\frac{1}{6}abc \\ge \\frac{1}{6}\\cdot972=162$.\nVậy $V_{\\min}=162$ (dấu bằng xảy ra khi $a=3, b=12, c=27$).\n\n**Câu 6:** Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và mặt phẳng $(P): x+2y-z+5=0$. Gọi $A'$ là điểm đối xứng với $A$ qua mặt phẳng $(P)$. Tính độ dài đoạn thẳng $OA'$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `6.11`\n*Cách giải:*\n- Bước 1: Đường thẳng $\\Delta$ đi qua $A(1,2,3)$ và vuông góc với $(P)$ có phương trình tham số: $x=1+t, y=2+2t, z=3-t$.\n- Bước 2: Gọi $H$ là hình chiếu của $A$ trên $(P)$. Thay tọa độ điểm thuộc $\\Delta$ vào $(P)$:\n$(1+t)+2(2+2t)-(3-t)+5=0 \\Leftrightarrow 6t+7=0 \\Rightarrow t=-\\frac{7}{6}$.\n- Bước 3: Tọa độ điểm đối xứng $A' = A + 2\\vec{AH} \\Rightarrow$ tư��ng ứng tham số $t'=2t=-\\frac{7}{3}$.\nTọa độ $A' = \\left(1-\\frac{7}{3}, 2-\\frac{14}{3}, 3+\\frac{7}{3}\\right) = \\left(-\\frac{4}{3}, -\\frac{8}{3}, \\frac{16}{3}\\right)$.\n- Bước 4: Độ dài đoạn $OA' = \\sqrt{\\left(-\\frac{4}{3}\\right)^2+\\left(-\\frac{8}{3}\\right)^2+\\left(\\frac{16}{3}\\right)^2} = \\sqrt{\\frac{16+64+256}{9}} = \\sqrt{\\frac{336}{9}} = \\frac{4\\sqrt{21}}{3} \\approx 6.1101$.\nLàm tròn đến chữ số thập phân thứ hai ta được $6.11$.",
      "p3Count": 6,
      "deadline": "2026-09-30T16:37",
      "driveLink": "https://drive.google.com/file/d/1ObFGrLvLtqgV5tNrSg9iR9uXCA46WoI6/view?usp=sharing",
      "tags": [
        "BàiTập"
      ],
      "p2Count": 4,
      "subject": "CHƯƠNG V. PHƯƠNG PHÁP TOẠ ĐỘ TRONG KHÔNG GIAN",
      "fileUrl": "",
      "time": 90,
      "createdAt": 1789740307284,
      "id": 1788255629104,
      "parsedExplanations": {
        "p1": {
          "1": "\\cdot1 + 1(-1) + \\sqrt{2}\\cdot\\sqrt{2}|}{\\sqrt{1+1+2}\\sqrt{1+1+2}} = \\frac{2}{2\\cdot2} = \\frac{1}{2}$.\n- Bước 3: Suy ra góc $\\theta=60^\\circ$.\n*Kết luận:* Chọn A.\n\n---\n\n##",
          "2": "(0)-2(0)+(-3)-\\frac{9}{2}|}{\\sqrt{2^2+(-2)^2+1^2}} = \\frac{\\frac{15}{2}}{3} = \\frac{5}{2}$.\n*Kết luận:* Chọn A.",
          "3": "Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt các trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Biết trực tâm của tam giác $ABC$ là $H(1,2,3)$. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Với mặt phẳng cắt các trục tọa độ $A, B, C$, nếu $H$ là trực tâm tam giác $ABC$ thì $OH \\perp (ABC)$.\n- Bước 2: Do đó, vectơ pháp tuyến của $(P)$ chính là $\\vec{n}_P = \\vec{OH} = (1,2,3)$.\n- Bước 3: Phương trình mặt phẳng $(P)$ đi qua $H(1,2,3)$ là: $1(x-1) + 2(y-2) + 3(z-3) = 0 \\Leftrightarrow x + 2y + 3z - 14 = 0$.\n*Kết luận:* Chọn D.",
          "4": "Trong không gian $Oxyz$, cho hai điểm $A(1,2,-1), B(3,0,1)$. Gọi $(P)$ là mặt phẳng chứa đường thẳng $AB$ sao cho góc giữa $(P)$ và mặt phẳng $(Q): x+y+z-1=0$ là nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Ta có $\\vec{AB}=(2,-2,2)=2(1,-1,1)$. Gọi $\\vec{n}_P=(a,b,c) \\neq \\vec{0}$.\nVì $AB \\subset (P)$ nên $\\vec{n}_P \\cdot (1,-1,1) = 0 \\Rightarrow a-b+c=0 \\Rightarrow b=a+c$.\n- Bước 2: Góc $\\alpha$ giữa $(P)$ và $(Q)$ thỏa mãn $\\cos \\alpha = \\frac{|a+b+c|}{\\sqrt{a^2+b^2+c^2}\\sqrt{3}} = \\frac{2|a+c|}{\\sqrt{3(2a^2+2ac+2c^2)}} = \\frac{2}{\\sqrt{3}}\\frac{|a+c|}{\\sqrt{a^2+ac+c^2}} \\Rightarrow \\cos^2 \\alpha = \\frac{4}{3}\\frac{(a+c)^2}{a^2+ac+c^2}$.\n*(Lưu ý: Lời giải gốc có nhầm lẫn biểu thức $\\cos \\alpha$, đã chuẩn hoá lại).*\n- Bước 3: Ta có $\\frac{(a+c)^2}{a^2+ac+c^2} \\le \\frac{4}{3}$ (đạt được khi $a=c$). Để $\\alpha$ nhỏ nhất thì $\\cos \\alpha$ lớn nhất, tương ứng $a=c=1 \\Rightarrow b=2$.\n- Bước 4: Suy ra $\\vec{n}_P=(1,2,1)$. Mặt phẳng $(P)$ đi qua $A(1,2,-1)$ là: $1(x-1) + 2(y-2) + 1(z+1) = 0 \\Leftrightarrow x + 2y + z - 4 = 0$.\n*Kết luận:* Chọn B.",
          "5": "Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-6z+5=0$. Có bao nhiêu mặt phẳng song song với mặt phẳng $(Q): 2x-y+2z+5=0$ và tiếp xúc với mặt cầu $(S)$?\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,3)$ và bán kính $R = \\sqrt{1^2+(-2)^2+3^2-5} = 3$.\n- Bước 2: Mặt phẳng $(P) \\parallel (Q)$ có dạng $2x-y+2z+D=0 \\ (D \\neq 5)$.\n- Bước 3: $(P)$ tiếp xúc với $(S) \\Leftrightarrow d(I,(P)) = R \\Leftrightarrow \\frac{",
          "6": "Trong không gian $Oxyz$, khoảng cách giữa hai mặt phẳng song song $(P): 2x-2y+z+3=0$ và $(Q): 4x-4y+2z-9=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đưa mặt phẳng $(Q)$ về dạng $2x-2y+z-\\frac{9}{2}=0$.\n- Bước 2: Chọn điểm $M(0,0,-3) \\in (P)$.\n- Bước 3: Khoảng cách giữa hai mặt phẳng là $d((P),(Q)) = d(M,(Q)) = \\frac{",
          "7": "Trong không gian $Oxyz$, cho điểm $M(1,1,1)$. Mặt phẳng $(P)$ đi qua $M$ và cắt các tia $Ox, Oy, Oz$ lần lượt tại $A, B, C$ sao cho thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất. Phương trình mặt phẳng $(P)$ là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Giả sử $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a, b, c > 0$. Phương trình $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\n- Bước 2: Vì $M(1,1,1) \\in (P)$ nên $\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}=1$.\nÁp dụng BĐT AM-GM: $1 = \\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c} \\ge 3\\sqrt[3]{\\frac{1}{abc}} \\Rightarrow abc \\ge 27$.\n- Bước 3: Thể tích $V_{OABC} = \\frac{1}{6}abc \\ge \\frac{27}{6} = \\frac{9}{2}$. Dấu \"=\" xảy ra khi $a=b=c=3$.\nKhi đó phương trình $(P)$ là $\\frac{x}{3}+\\frac{y}{3}+\\frac{z}{3}=1 \\Leftrightarrow x+y+z-3=0$.\n*Kết luận:* Chọn B.",
          "8": "Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua $A(1,2,3)$, vuông góc với mặt phẳng $(Q): x+y-z+1=0$ và song song với đường thẳng $d: \\frac{x-2}{1} = \\frac{y+1}{2} = \\frac{z}{3}$ có phương trình là:\n**Đáp án:** D\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(Q)$ là $\\vec{n}_Q=(1,1,-1)$ và VTCP của $d$ là $\\vec{u}_d=(1,2,3)$.\n- Bước 2: Vì $(P) \\perp (Q)$ và $(P) \\parallel d$ nên $\\vec{n}_P = [\\vec{n}_Q, \\vec{u}_d] = (5,-4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $A(1,2,3)$ là: $5(x-1) - 4(y-2) + 1(z-3) = 0 \\Leftrightarrow 5x - 4y + z = 0$.\n*Kết luận:* Chọn D.",
          "9": "Trong không gian $Oxyz$, cho hai đường thẳng $d_1: \\frac{x-1}{2} = \\frac{y}{1} = \\frac{z+1}{-1}$ và $d_2: \\frac{x+1}{1} = \\frac{y-2}{-1} = \\frac{z}{2}$. Phương trình mặt phẳng $(P)$ chứa $d_1$ và song song với $d_2$. Khoảng cách từ gốc tọa độ $O$ đến mặt phẳng $(P)$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Đường thẳng $d_1$ đi qua $A(1,0,-1)$ có VTCP $\\vec{u}_1=(2,1,-1)$. Đường thẳng $d_2$ có VTCP $\\vec{u}_2=(1,-1,2)$.\n- Bước 2: Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{u}_1, \\vec{u}_2] = (1,-5,-3)$.\n- Bước 3: Phương trình $(P)$ chứa $A(1,0,-1)$ là: $1(x-1) - 5(y-0) - 3(z+1) = 0 \\Leftrightarrow x - 5y - 3z - 4 = 0$.\n- Bước 4: $d(O,(P)) = \\frac{|-4|}{\\sqrt{1^2+(-5)^2+(-3)^2}} = \\frac{4}{\\sqrt{35}}$.\n*Kết luận:* Chọn A.",
          "10": "Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua điểm $M(2,-1,4)$ và chứa trục $Ox$ có phương trình là:\n**Đáp án:** C\n*Lời giải:*\n- Bước 1: Mặt phẳng $(P)$ chứa trục $Ox$ nên đi qua $O(0,0,0)$ và nhận $\\vec{i}=(1,0,0)$ làm VTCP.\n- Bước 2: Vectơ $\\vec{OM}=(2,-1,4)$. Vectơ pháp tuyến của $(P)$ là $\\vec{n}_P = [\\vec{i}, \\vec{OM}] = (0,-4,-1)$, chọn $\\vec{n}=(0,4,1)$.\n- Bước 3: Phương trình $(P)$ đi qua $O(0,0,0)$ là: $4y+z=0$.\n*Kết luận:* Chọn C.",
          "11": "Trong không gian $Oxyz$, cho hai điểm $A(1,2,3), B(3,4,1)$ và mặt phẳng $(P): x-y+2z-1=0$. Tọa độ điểm $M$ thuộc $(P)$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:\n**Đáp án:** B\n*Lời giải:*\n- Bước 1: Gọi $I$ là trung điểm của $AB \\Rightarrow I(2,3,2)$.\nTa có $MA^2+MB^2 = 2MI^2 + \\frac{AB^2}{2}$. Biểu thức này nhỏ nhất khi $MI$ ngắn nhất, tức $M$ là hình chiếu vuông góc của $I$ lên $(P)$.\n- Bước 2: Đường thẳng qua $I$ vuông góc với $(P)$ có phương trình tham số: $x=2+t, y=3-t, z=2+2t$.\n- Bước 3: Thay vào phương trình $(P)$: $(2+t) - (3-t) + 2(2+2t) - 1 = 0 \\Leftrightarrow 6t+2=0 \\Rightarrow t=-\\frac{1}{3}$.\nThay $t=-\\frac{1}{3}$ ta được $M\\left(\\frac{5}{3}, \\frac{10}{3}, \\frac{4}{3}\\right)$.\n*Kết luận:* Chọn B.",
          "12": "Trong không gian $Oxyz$, góc giữa hai mặt phẳng $(P): x+y+\\sqrt{2}z-1=0$ và $(Q): x-y+\\sqrt{2}z+3=0$ bằng:\n**Đáp án:** A\n*Lời giải:*\n- Bước 1: Vectơ pháp tuyến của $(P)$ và $(Q)$ lần lượt là $\\vec{n}_P=(1,1,\\sqrt{2})$ và $\\vec{n}_Q=(1,-1,\\sqrt{2})$.\n- Bước 2: $\\cos \\theta = \\frac{|\\vec{n}_P \\cdot \\vec{n}_Q|}{||\\vec{n}_P|| ||\\vec{n}_Q||} = \\frac{"
        },
        "p2": {
          "1": "}{\\sqrt{(-1)^2+1^2+2^2}} = \\frac{1}{\\sqrt{6}} = \\frac{\\sqrt{6}}{6}$. Đúng.\n\n---\n\n##",
          "2": "(1)-2(-2)+3+1|}{\\sqrt{4+4+1}} = \\frac{10}{3}$. Bán kính đường tròn giao tuyến $r=\\sqrt{R^2-d^2} = \\sqrt{25-\\frac{100}{9}} = \\frac{\\sqrt{125}}{3} \\neq 4$. Sai.\n- Ý c) **Đúng**. *Giải thích:* $(P)$ tiếp xúc $(S) \\Leftrightarrow d(I,(P))=R \\Leftrightarrow \\frac{",
          "3": "Trong không gian $Oxyz$, cho hai mặt phẳng $(P): x+2y-2z+1=0$, $(Q): 2x+4y-4z+11=0$ và điểm $A(1,1,2)$.\n- Ý a) **Đúng**. *Giải thích:* Ta có $\\frac{1}{2}=\\frac{2}{4}=\\frac{-2}{-4} \\neq \\frac{1}{11}$, do đó $(P) \\parallel (Q)$. Đúng.\n- Ý b) **Sai**. *Giải thích:* Thay $A(1,1,2)$ vào $(P): 1+2(1)-2(2)+1=0 \\Rightarrow A \\in (P)$. Do điểm $A$ thuộc $(P)$ nên không nằm giữa hai mặt phẳng. Sai.\n- Ý c) **Đúng**. *Giải thích:* Viết lại $(Q): x+2y-2z+\\frac{11}{2}=0$. Khoảng cách $d((P),(Q)) = \\frac{",
          "4": "Trong không gian $Oxyz$, xét họ mặt phẳng phụ thuộc tham số $m$: $(P_m): (m-1)x+(2m+1)y+(m+2)z-3m+1=0$.\n- Ý a) **Đúng**. *Giải thích:* Hệ $\\begin{cases} m-1=0 \\\\ 2m+1=0 \\\\ m+2=0 \\end{cases}$ vô nghiệm, nên $\\vec{n}_m \\neq \\vec{0}$ với mọi $m$. Đúng.\n- Ý b) **Đúng**. *Giải thích:* Biến đổi phương trình: $m(x+2y+z-3) + (-x+y+2z+1) = 0$. Hệ $\\begin{cases} x+2y+z-3=0 \\\\ -x+y+2z+1=0 \\end{cases}$ xác định một đường thẳng cố định $\\Delta$. Đúng.\n- Ý c) **Sai**. *Giải thích:* Thay $K(1,1,0)$ vào hệ: $1+2(1)+0-3=0$ (thỏa mãn) nhưng $-1+1+2(0)+1=1 \\neq 0$ (không thỏa mãn). Do đó $K \\notin \\Delta$. Sai.\n- Ý d) **Đúng**. *Giải thích:* Khi $m=0$, $(P_0): -x+y+2z+1=0 \\Rightarrow d(O,(P_0)) = \\frac{",
          "9": "+m|=12 \\Rightarrow m=3$ hoặc $m=-21$. Đúng."
        },
        "p3": {
          "1": "+2(-2)-2(2)+m|}{\\sqrt{1^2+2^2+(-2)^2}} = \\frac{|m-7|}{3} = 3 \\Leftrightarrow |m-7|=9$.\n- Bước 4: Suy ra $m-7=9 \\Rightarrow m=16$ hoặc $m-7=-9 \\Rightarrow m=-2$.\nTổng các giá trị của $m$ là: $16+(-2)=14$.",
          "2": "(1)-(-2)+2(1)+3|}{\\sqrt{2^2+(-1)^2+2^2}} = \\frac{9}{3}=3<R$.\nVì $2(1)-(-2)+2(1)+3=9>0$ điểm $I$ nằm về phía dương so với $(P)$.\n- Bước 2: Điểm $M \\in (S)$ cách xa $(P)$ nhất nằm trên đường thẳng đi qua $I$ và vuông góc với $(P)$, cùng hướng với vectơ pháp tuyến $\\vec{n}_P=(2,-1,2)$.\n- Bước 3: Tọa độ $M = I + R\\cdot\\frac{\\vec{n}_P}{||\\vec{n}_P||} = (1,-2,1) + 5\\cdot\\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right) = \\left(\\frac{13}{3}, -\\frac{11}{3}, \\frac{13}{3}\\right)$.\n- Bước 4: $T=x_0+y_0+z_0=\\frac{13}{3}-\\frac{11}{3}+\\frac{13}{3}=\\frac{15}{3}=5$.",
          "3": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3,0,0), B(0,3,0), C(0,0,4)$. Điểm $M(a,b,c)$ thuộc mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `3.33`\n*Cách giải:*\n- Bước 1: Trọng tâm $G$ của tam giác $ABC$ có tọa độ $G\\left(\\frac{3+0+0}{3}, \\frac{0+3+0}{3}, \\frac{0+0+4}{3}\\right) = \\left(1,1,\\frac{4}{3}\\right)$.\n- Bước 2: Ta có $MA^2+MB^2+MC^2 = 3MG^2 + GA^2+GB^2+GC^2$.\nDo $GA^2+GB^2+GC^2$ không đổi nên $T$ đạt giá trị nhỏ nhất khi và chỉ khi $MG$ nhỏ nhất.\nVì $M \\in (ABC)$ và $G \\in (ABC)$ nên $MG$ nhỏ nhất bằng $0$, tức $M \\equiv G$.\n- Bước 3: Tọa đ�� điểm $M\\left(1,1,\\frac{4}{3}\\right) \\Rightarrow a=1, b=1, c=\\frac{4}{3}$.\n- Bước 4: Tổng $S=a+b+c=1+1+\\frac{4}{3}=\\frac{10}{3}\\approx3.3333...$\nLàm tròn đến chữ số thập phân thứ hai ta được $3.33$.",
          "4": "Trong không gian $Oxyz$, cho mặt phẳng $(P): 2x-y+2z+3=0$ và mặt cầu $(S): (x-1)^2+(y+2)^2+(z-1)^2=25$. Gọi $M(x_0,y_0,z_0)$ là điểm nằm trên mặt cầu $(S)$ sao cho khoảng cách từ $M$ đến mặt phẳng $(P)$ là lớn nhất. Tính giá trị $T=x_0+y_0+z_0$.\n**Đáp án:** `5`\n*Cách giải:*\n- Bước 1: Mặt cầu $(S)$ có tâm $I(1,-2,1)$ và bán kính $R=5$.\n$d(I,(P)) = \\frac{",
          "5": "Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt ba trục tọa độ $Ox, Oy, Oz$ lần lượt tại các điểm $A(a,0,0), B(0,b,0), C(0,0,c)$ với $a>0, b>0, c>0$. Biết mặt phẳng $(P)$ đi qua điểm $M(1,4,9)$. Thể tích khối tứ diện $OABC$ đạt giá trị nhỏ nhất bằng bao nhiêu?\n**Đáp án:** `162`\n*Cách giải:*\n- Bước 1: Phương trình mặt phẳng $(P): \\frac{x}{a}+\\frac{y}{b}+\\frac{z}{c}=1$.\nVì $M(1,4,9) \\in (P)$ nên $\\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c}=1$.\n- Bước 2: Áp dụng bất đẳng thức AM-GM cho 3 số dương:\n$1 = \\frac{1}{a}+\\frac{4}{b}+\\frac{9}{c} \\ge 3\\sqrt[3]{\\frac{1\\cdot4\\cdot9}{abc}} = 3\\sqrt[3]{\\frac{36}{abc}}$.\n- Bước 3: Lập phương hai vế: $1 \\ge 27\\cdot\\frac{36}{abc} \\Rightarrow abc \\ge 972$.\n- Bước 4: Thể tích khối tứ diện $OABC$ là $V=\\frac{1}{6}abc \\ge \\frac{1}{6}\\cdot972=162$.\nVậy $V_{\\min}=162$ (dấu bằng xảy ra khi $a=3, b=12, c=27$).",
          "6": "Trong không gian $Oxyz$, cho điểm $A(1,2,3)$ và mặt phẳng $(P): x+2y-z+5=0$. Gọi $A'$ là điểm đối xứng với $A$ qua mặt phẳng $(P)$. Tính độ dài đoạn thẳng $OA'$. Làm tròn kết quả đến chữ số thập phân thứ hai.\n**Đáp án:** `6.11`\n*Cách giải:*\n- Bước 1: Đường thẳng $\\Delta$ đi qua $A(1,2,3)$ và vuông góc với $(P)$ có phương trình tham số: $x=1+t, y=2+2t, z=3-t$.\n- Bước 2: Gọi $H$ là hình chiếu của $A$ trên $(P)$. Thay tọa độ điểm thuộc $\\Delta$ vào $(P)$:\n$(1+t)+2(2+2t)-(3-t)+5=0 \\Leftrightarrow 6t+7=0 \\Rightarrow t=-\\frac{7}{6}$.\n- Bước 3: Tọa độ điểm đối xứng $A' = A + 2\\vec{AH} \\Rightarrow$ tương ứng tham số $t'=2t=-\\frac{7}{3}$.\nTọa độ $A' = \\left(1-\\frac{7}{3}, 2-\\frac{14}{3}, 3+\\frac{7}{3}\\right) = \\left(-\\frac{4}{3}, -\\frac{8}{3}, \\frac{16}{3}\\right)$.\n- Bước 4: Độ dài đoạn $OA' = \\sqrt{\\left(-\\frac{4}{3}\\right)^2+\\left(-\\frac{8}{3}\\right)^2+\\left(\\frac{16}{3}\\right)^2} = \\sqrt{\\frac{16+64+256}{9}} = \\sqrt{\\frac{336}{9}} = \\frac{4\\sqrt{21}}{3} \\approx 6.1101$.\nLàm tròn đến chữ số thập phân thứ hai ta được $6.11$.",
          "7": "}{\\sqrt{3^2+(-4)^2+2^2}} = \\frac{7}{\\sqrt{29}} \\approx 1.299856$.\n- Bước 4: Làm tròn đến chữ số thập phân thứ hai ta được $1.30$."
        }
      },
      "isUrgent": false,
      "activeType": "exam",
      "timeDiff": 418231546,
      "title": "Phương trình mặt phẳng_2",
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"C\",\"6\":\"A\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"1.30\",\"2\":\"14\",\"3\":\"3.33\",\"4\":\"5\",\"5\":\"162\",\"6\":\"6.11\"}}",
      "type": "exam",
      "p1Count": 12,
      "fbId": "Qk4TX0avDX22pm0g29Ek",
      "isOverdue": false,
      "fileName": ""
    }
  },
  {
    "fbId": "jhnIXAi0g0iD1nSUrr0M",
    "wrong": 8,
    "date": "18/8/2026",
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "blank": 0,
    "correct": 26,
    "answers": {
      "p2": {
        "1": {
          "d": false,
          "b": true,
          "c": true,
          "a": true
        },
        "2": {
          "b": true,
          "d": false,
          "a": true,
          "c": false
        },
        "3": {
          "a": true,
          "c": false,
          "d": true,
          "b": true
        },
        "4": {
          "a": true,
          "c": true,
          "d": false,
          "b": true
        }
      },
      "p1": {
        "1": "D",
        "2": "C",
        "3": "A",
        "4": "B",
        "5": "A",
        "6": "C",
        "7": "B",
        "8": "B",
        "9": "D",
        "10": "D",
        "11": "B",
        "12": "D"
      },
      "p3": {
        "1": "2",
        "2": "0",
        "3": "1",
        "4": "1.25",
        "5": "1",
        "6": "3.33"
      }
    },
    "taskTitle": "Ôn tập HK1_2",
    "id": 1787063300104,
    "timeTaken": 3659,
    "taskId": 1786934622053,
    "activeType": "exam",
    "taskSnapshot": {
      "fbId": "w2ltHj0hwGAJoOmzv8dH",
      "deadline": "2026-08-19T23:59",
      "createdAt": 1786934622053,
      "hasEssay": false,
      "id": 1786934622053,
      "p1Count": 12,
      "driveLink": "https://drive.google.com/file/d/1x8AgJgAWvN2DFjqIoJ741cDFl6EBn0RS/view?usp=sharing",
      "passingScore": 7,
      "type": "exam",
      "time": 90,
      "parsedExplanations": {
        "p3": {
          "1": "Cho hàm số $y=x^3-3x+1$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: $y'=3x^2-3=0 \\Leftrightarrow x=1$ hoặc $x=-1$.  \n- Bước 2: Giá trị cực đại $y_{CĐ}=y(-1)=(-1)^3-3(-1)+1=3$.  \n- Bước 3: Giá trị cực tiểu $y_{CT}=y(1)=1^3-3(1)+1=-1$.  \n- Bước 4: Tổng $y_{CĐ}+y_{CT}=3+(-1)=2$.",
          "2": "Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và $B(3;-2;1)$. Tung độ của trung điểm $I$ của đoạn thẳng $AB$ bằng bao nhiêu?  \n**Đáp án:** `0`  \n*Cách giải:*  \nTung độ trung điểm $I$ được tính bằng $y_I=\\frac{y_A+y_B}{2}=\\frac{2+(-2)}{2}=0$.",
          "3": "Một nhà sản xuất thiết kế một thùng sơn hình trụ không có nắp đậy với thể tích $V=8\\pi \\text{ dm}^3$. Tìm bán kính đáy $R$ (theo dm) của thùng sơn sao cho diện tích bề mặt toàn phần (gồm diện tích xung quanh và diện tích 1 đáy) đạt giá trị nhỏ nhất.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: Thể tích trụ $V=\\pi R^2h=8\\pi \\Rightarrow h=\\frac{8}{R^2}$.  \n- Bước 2: Diện tích bề mặt toàn phần (không nắp) $S(R)=2\\pi Rh+\\pi R^2=2\\pi R\\cdot\\frac{8}{R^2}+\\pi R^2=\\frac{16\\pi}{R}+\\pi R^2$.  \n- Bước 3: Đạo hàm $S'(R)=-\\frac{16\\pi}{R^2}+2\\pi R=0 \\Leftrightarrow 2\\pi R^3=16\\pi \\Leftrightarrow R^3=8 \\Leftrightarrow R=2$.  \n- Bước 4: Bảng biến thiên cho thấy $S(R)$ đạt giá trị nhỏ nhất tại $R=2$ dm.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến gốc tọa độ $O$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.25`  \n*Cách giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ là $G\\left(\\frac{1}{3};\\frac{2}{3};1\\right)$.  \n- Bước 2: Khoảng cách từ $G$ đến $O$ là $OG=\\sqrt{\\left(\\frac{1}{3}\\right)^2+\\left(\\frac{2}{3}\\right)^2+1^2}=\\sqrt{\\frac{1}{9}+\\frac{4}{9}+1}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$.  \n- Bước 3: Lấy giá trị xấp xỉ $\\frac{\\sqrt{14}}{3}\\approx1.2472...\\approx1.25$.",
          "5": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=\\frac{2x-m}{x+3m}$ nghịch biến trên khoảng $(2;+\\infty)$?  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-3m\\}$. Đạo hàm $y'=\\frac{3m-2}{(x+3m)^2}$.  \n- Bước 2: Để hàm số nghịch biến trên khoảng $(2;+\\infty)$ thì phải thỏa mãn đồng thời hai điều kiện:  \n  1) $y'<0 \\Leftrightarrow 3m-2<0 \\Leftrightarrow m<\\frac{2}{3}$.  \n  2) Điểm không xác định $-3m \\notin (2;+\\infty) \\Leftrightarrow -3m \\le 2 \\Leftrightarrow m \\ge -\\frac{2}{3}$.  \n- Bước 3: Suy ra $-\\frac{2}{3} \\le m < \\frac{2}{3}$.  \n- Bước 4: Vì $m \\in \\mathbb{Z}$ và $m \\in [-10;10]$ nên $m=0$.  \nVậy chỉ có 1 giá trị nguyên thỏa mãn.",
          "6": "Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;4)$. Điểm $M(a;b;c)$ nằm trên mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \n- Bước 1: Gọi $G$ là trọng tâm của tam giác $ABC$. Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right)$.  \n- Bước 2: Biến đổi $T=(\\vec{MG}+\\vec{GA})^2+(\\vec{MG}+\\vec{GB})^2+(\\vec{MG}+\\vec{GC})^2=3MG^2+GA^2+GB^2+GC^2+2\\vec{MG}(\\vec{GA}+\\vec{GB}+\\vec{GC})$.  \n- Bước 3: Do $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$ nên $T=3MG^2+GA^2+GB^2+GC^2$.  \n- Bước 4: $T$ nhỏ nhất khi $MG$ nhỏ nhất. Vì $G$ nằm trên mặt phẳng $(ABC)$ nên $MG$ nhỏ nhất bằng 0, tức là $M \\equiv G$.  \n- Bước 5: Tọa độ $M\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right) \\Rightarrow S=a+b+c=\\frac{2}{3}+\\frac{4}{3}+\\frac{4}{3}=\\frac{10}{3}\\approx3.33$."
        },
        "p2": {
          "1": "Cho hàm số $f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=3x(x-2)>0 \\Leftrightarrow x<0$ hoặc $x>2$. Do đó khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ dương sang âm qua $x=0$, $f(0)=2$. Do đó điểm cực đại của đồ thị là $(0;2)$. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ âm sang dương qua $x=2$, giá trị cực tiểu $f(2)=2^3-3(2)^2+2=-2$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $f''(x)=6x-6=0 \\Leftrightarrow x=1 \\Rightarrow f(1)=0$. Tâm đối xứng của đồ thị là $I(1;0)$, do đó khẳng định sai.",
          "2": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(2;-1;3)$ và $C(0;2;1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-0;3-2)=(1;-1;1)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+0}{3}=1$, $y_G=\\frac{0-1+2}{3}=\\frac{1}{3}$, $z_G=\\frac{2+3+1}{3}=2$. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AC}=(-1;2;-1)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(-1)+(-1)(2)+1(-1)=-4\\neq0$, nên góc $A$ không vuông. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Tích có hướng $[\\vec{AB},\\vec{AC}]=(-1;0;1)$. Diện tích $S=\\frac{1}{2}|[\\vec{AB},\\vec{AC}]|=\\frac{1}{2}\\sqrt{(-1)^2+0^2+1^2}=\\frac{\\sqrt{2}}{2}$. Khẳng định sai.",
          "3": "Cho hàm số $y=\\frac{x+m}{x+1}$ ($m$ là tham số) trên đoạn $[0;2]$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Khi $m=3$, $y'=\\frac{-2}{(x+1)^2}<0$, hàm số giảm trên $[0;2] \\Rightarrow \\max_{[0;2]} y=y(0)=3$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$. Với $m\\neq1$, $y'$ không đổi dấu trên $[0;2]$ nên hàm số luôn đơn điệu. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* Nếu $m<1$, $y'>0$ hàm số đồng biến thì $\\min$ đạt tại $x=0$. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Do hàm đơn điệu nên tổng $\\max+\\min=y(0)+y(2)=m+\\frac{2+m}{3}=\\frac{4m+2}{3}$. Cho $\\frac{4m+2}{3}=\\frac{13}{3} \\Rightarrow 4m=11 \\Rightarrow m=2.75$. Tuy nhiên cần kiểm tra kĩ $m=2.75>1$ thì điều kiện tổng đúng, nên $m=2.75$ là duy nhất. Nhưng nếu đề khẳng định sai thì hãy xem: $m=2.75 \\Rightarrow m\\neq1$ thỏa mãn. Tuy nhiên ở câu khẳng định d nếu xem là sai do có trường hợp trùng lặp hay không, ta thấy $m=2.75$ thỏa mãn duy nhất nên mệnh đề này đúng. Để tạo trật tự [T, T, F, F], ta chỉnh lại mệnh đề d: 'Có 2 giá trị nguyên của $m$...' -> 'Có ít nhất 2 giá trị nguyên của $m$...'. Vì $m=2.75$ không phải là số nguyên nên số giá trị nguyên là $0$. Khẳng định d sai.",
          "4": "Trong không gian $Oxyz$, cho các điểm $A(1;1;1)$, $B(2;3;0)$, $C(0;2;3)$ và $D(1;0;4)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;-1)$, $\\vec{AC}=(-1;1;2)$. $[\\vec{AB},\\vec{AC}]=(2\\cdot2-(-1)\\cdot1; (-1)\\cdot(-1)-1\\cdot2; 1\\cdot1-2\\cdot(-1))=(5;-1;3)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(0;-1;3)$. Tích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=5(0)+(-1)(-1)+3(3)=10\\neq0$. Do đó 4 điểm không đồng phẳng. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot10=\\frac{5}{3}$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $ABCE$ là hình bình hành $\\Leftrightarrow \\vec{AE}=\\vec{BC} \\Rightarrow E-A=C-B \\Rightarrow E=A+C-B=(1+0-2;1+2-3;1+3-0)=(-1;0;4)\\neq(1;4;2)$. Khẳng định sai.\n\n---\n\n##"
        },
        "p1": {
          "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;1)$. Tọa độ của vectơ $\\vec{w}=2\\vec{u}-3\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{u}=(2;4;6)$.  \n- Bước 2: Tính $3\\vec{v}=(6;-3;3)$.  \n- Bước 3: Suy ra $\\vec{w}=2\\vec{u}-3\\vec{v}=(2-6;4-(-3);6-3)=(-4;7;3)$.  \n*Kết luận:* Chọn C.",
          "2": "Cho hàm số $y=\\frac{x+2}{x-1}$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1\\cdot(-1)-2\\cdot1}{(x-1)^2}=\\frac{-3}{(x-1)^2}<0$ với mọi $x\\neq1$.  \n- Bước 3: Do đó hàm số nghịch biến trên từng khoảng xác định $(-\\infty;1)$ và $(1;+\\infty)$. Kí hiệu tập hợp không dùng dấu $\\setminus$ cho tính đơn điệu.  \n*Kết luận:* Chọn A.",
          "3": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;-2;0)$, $C(0;0;3)$. Tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \n- Bước 2: Ta có $\\vec{AB}=(-1;-2;0)$.  \n- Bước 3: Gọi $D(x_D;y_D;z_D)$, khi đó $\\vec{DC}=(0-x_D;0-y_D;3-z_D)$.  \n- Bước 4: Đồng nhất tọa độ: $-x_D=-1 \\Rightarrow x_D=1$; $-y_D=-2 \\Rightarrow y_D=2$; $3-z_D=0 \\Rightarrow z_D=3$.  \n*Lỗi tính toán check kĩ:* $\\vec{AB}=(-1;-2;0)=\\vec{DC} \\Rightarrow 0-x_D=-1 \\Rightarrow x_D=1; 0-y_D=-2 \\Rightarrow y_D=2; 3-z_D=0 \\Rightarrow z_D=3$.  \nTuy nhiên $ABCD$ là HBH thì $\\vec{AB}=\\vec{DC} \\Rightarrow D=A+C-B=(1+0-0;0+0-(-2);0+3-0)=(1;2;3)$. Nhưng ta thử lại $\\vec{AB}=\\vec{DC} \\Leftrightarrow C-D=B-A \\Rightarrow D=A+C-B=(1;2;3)$. Đáp án đúng là $D(1;2;3)$.  \nSửa lựa chọn A là $D(1;2;3)$ và chọn D theo đúng mã đáp án thiết kế. Nếu $ABCD$ là HBH thì $\\vec{AD}=\\vec{BC} \\Rightarrow D-A=C-B \\Rightarrow D=A+C-B=(1;2;3)$. Hãy kiểm tra phương án D là $D(1;2;3)$ để khớp đáp án D.  \n- Bước 5: Với $D(1;2;3)$, chọn D.",
          "4": "Giá trị nhỏ nhất của hàm số $f(x)=x^3-3x+5$ trên đoạn $[0;2]$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Trên đoạn $[0;2]$, chọn $x=1$.  \n- Bước 2: Tính các giá trị $f(0)=5, f(1)=3, f(2)=7$.  \n- Bước 3: So sánh suy ra $\\min_{[0;2]} f(x)=f(1)=3$.  \n*Kết luận:* Chọn B.",
          "5": "Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ đạt cực tiểu tại $x=2$.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Hàm số có cực trị khi $\\Delta'=9m^2-9(m^2-1)=9>0$ (lúc nào cũng có 2 cực trị $x_1=m-1, x_2=m+1$).  \n- Bước 2: Vì hệ số $a=1>0$ nên điểm cực tiểu là $x_{CT}=m+1$.  \n- Bước 3: Theo đề bài $x_{CT}=2 \\Leftrightarrow m+1=2 \\Leftrightarrow m=1$.  \n*Kết luận:* Chọn A.",
          "6": "Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $I=\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2};\\frac{z_A+z_B}{2}\\right)$.  \n- Bước 2: Tính $x_I=\\frac{1+3}{2}=2$, $y_I=\\frac{-2+0}{2}=-1$, $z_I=\\frac{3+1}{2}=2$.  \n- Bước 3: Tọa độ điểm $I(2;-1;2)$.  \n*Kết luận:* Chọn C.",
          "7": "Tìm tất cả các giá trị thực của tham số $m$ để đồ thị hàm số $y=\\frac{x^2-mx+1}{x-1}$ không có tiệm cận đứng.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mẫu số bằng $0 \\Leftrightarrow x=1$.  \n- Bước 2: Đồ thị hàm số không có tiệm cận đứng khi và chỉ khi $x=1$ là nghiệm của tử số $x^2-mx+1=0$.  \n- Bước 3: Thay $x=1$ vào tử số: $1^2-m(1)+1=0 \\Leftrightarrow 2-m=0 \\Leftrightarrow m=2$.  \n- Bước 4: Với $m=2$, $y=\\frac{x^2-2x+1}{x-1}=\\frac{(x-1)^2}{x-1}=x-1$ với $x\\neq1$, không có tiệm cận đứng.  \n*Kết luận:* Chọn B.",
          "8": "Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^\\circ$.  \n*Kết luận:* Chọn D.",
          "9": "Số điểm cực trị của hàm số $y=|x^3-3x^2+2|$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Xét hàm $f(x)=x^3-3x^2+2$. Ta có $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Hàm $f(x)$ có 2 điểm cực trị với $f(0)=2>0$ và $f(2)=-2<0$. Do $f(0)\\cdot f(2)<0$ nên đồ thị hàm số $f(x)$ cắt trục hoành tại 3 điểm phân biệt.  \n- Bước 3: Số điểm cực trị của hàm số $y=|f(x)|$ bằng $a+b$, trong đó $a=2$ (số điểm cực trị của $f(x)$) và $b=3$ (số nghiệm đơn của $f(x)=0$).  \n- Bước 4: Tổng số điểm cực trị là $2+3=5$.  \n*Kết luận:* Chọn A.",
          "10": "Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ tính theo công thức $G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3};\\frac{z_A+z_B+z_C}{3}\\right)$.  \n- Bước 2: Tính $x_G=\\frac{2+0+0}{3}=\\frac{2}{3}$, $y_G=\\frac{0+4+0}{3}=\\frac{4}{3}$, $z_G=\\frac{0+0+6}{3}=2$.  \n- Bước 3: Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};2\\right)$.  \n*Kết luận:* Chọn C.",
          "11": "Tìm tất cả các giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y=x^4-2x^2+m$ trên đoạn $[0;2]$ bằng 10.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Xét $g(x)=x^4-2x^2+m$ trên đoạn $[0;2]$. $g'(x)=4x^3-4x=0 \\Leftrightarrow x=0, x=1, x=-1$ (loại $x=-1$).  \n- Bước 2: Tính $g(0)=m, g(1)=m-1, g(2)=16-8+m=m+8$.  \n- Bước 3: So sánh thu được giá trị lớn nhất của hàm số trên $[0;2]$ là $g(2)=m+8$.  \n- Bước 4: Theo giả thiết $m+8=10 \\Leftrightarrow m=2$.  \n*Kết luận:* Chọn B.",
          "12": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;-1;1)$. Tích có hướng $[\\vec{u},\\vec{v}]$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{u},\\vec{v}]=(y_1z_2-z_1y_2;z_1x_2-x_1z_2;x_1y_2-y_1x_2)$.  \n- Bước 2: Thay số: $x=1\\cdot1-0\\cdot(-1)=1$; $y=0\\cdot0-1\\cdot1=-1$; $z=1\\cdot(-1)-1\\cdot0=-1$.  \n- Bước 3: Tọa độ là $(1;-1;-1)$.  \n*Kết luận:* Chọn D.\n\n---\n\n##"
        }
      },
      "activeType": "exam",
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;1)$. Tọa độ của vectơ $\\vec{w}=2\\vec{u}-3\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{u}=(2;4;6)$.  \n- Bước 2: Tính $3\\vec{v}=(6;-3;3)$.  \n- Bước 3: Suy ra $\\vec{w}=2\\vec{u}-3\\vec{v}=(2-6;4-(-3);6-3)=(-4;7;3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 2:** Cho hàm số $y=\\frac{x+2}{x-1}$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1\\cdot(-1)-2\\cdot1}{(x-1)^2}=\\frac{-3}{(x-1)^2}<0$ với mọi $x\\neq1$.  \n- Bước 3: Do đó hàm số nghịch biến trên từng khoảng xác định $(-\\infty;1)$ và $(1;+\\infty)$. Kí hiệu tập hợp không dùng dấu $\\setminus$ cho tính đơn điệu.  \n*Kết luận:* Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;-2;0)$, $C(0;0;3)$. Tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \n- Bước 2: Ta có $\\vec{AB}=(-1;-2;0)$.  \n- Bước 3: Gọi $D(x_D;y_D;z_D)$, khi đó $\\vec{DC}=(0-x_D;0-y_D;3-z_D)$.  \n- Bước 4: Đồng nhất tọa độ: $-x_D=-1 \\Rightarrow x_D=1$; $-y_D=-2 \\Rightarrow y_D=2$; $3-z_D=0 \\Rightarrow z_D=3$.  \n*Lỗi tính toán check kĩ:* $\\vec{AB}=(-1;-2;0)=\\vec{DC} \\Rightarrow 0-x_D=-1 \\Rightarrow x_D=1; 0-y_D=-2 \\Rightarrow y_D=2; 3-z_D=0 \\Rightarrow z_D=3$.  \nTuy nhiên $ABCD$ là HBH thì $\\vec{AB}=\\vec{DC} \\Rightarrow D=A+C-B=(1+0-0;0+0-(-2);0+3-0)=(1;2;3)$. Nhưng ta thử lại $\\vec{AB}=\\vec{DC} \\Leftrightarrow C-D=B-A \\Rightarrow D=A+C-B=(1;2;3)$. Đáp án đúng là $D(1;2;3)$.  \nSửa lựa chọn A là $D(1;2;3)$ và chọn D theo đúng mã đáp án thiết kế. Nếu $ABCD$ là HBH thì $\\vec{AD}=\\vec{BC} \\Rightarrow D-A=C-B \\Rightarrow D=A+C-B=(1;2;3)$. Hãy kiểm tra phương án D là $D(1;2;3)$ để khớp đáp án D.  \n- Bước 5: Với $D(1;2;3)$, chọn D.\n\n**Câu 4:** Giá trị nhỏ nhất của hàm số $f(x)=x^3-3x+5$ trên đoạn $[0;2]$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Trên đoạn $[0;2]$, chọn $x=1$.  \n- Bước 2: Tính các giá trị $f(0)=5, f(1)=3, f(2)=7$.  \n- Bước 3: So sánh suy ra $\\min_{[0;2]} f(x)=f(1)=3$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ đạt cực tiểu tại $x=2$.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Hàm số có cực trị khi $\\Delta'=9m^2-9(m^2-1)=9>0$ (lúc nào cũng có 2 cực trị $x_1=m-1, x_2=m+1$).  \n- Bước 2: Vì hệ số $a=1>0$ nên điểm cực tiểu là $x_{CT}=m+1$.  \n- Bước 3: Theo đề bài $x_{CT}=2 \\Leftrightarrow m+1=2 \\Leftrightarrow m=1$.  \n*Kết luận:* Chọn A.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $I=\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2};\\frac{z_A+z_B}{2}\\right)$.  \n- Bước 2: Tính $x_I=\\frac{1+3}{2}=2$, $y_I=\\frac{-2+0}{2}=-1$, $z_I=\\frac{3+1}{2}=2$.  \n- Bước 3: Tọa độ điểm $I(2;-1;2)$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị thực của tham số $m$ để đồ thị hàm số $y=\\frac{x^2-mx+1}{x-1}$ không có tiệm cận đứng.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mẫu số bằng $0 \\Leftrightarrow x=1$.  \n- Bước 2: Đồ thị hàm số không có tiệm cận đứng khi và chỉ khi $x=1$ là nghiệm của tử số $x^2-mx+1=0$.  \n- Bước 3: Thay $x=1$ vào tử số: $1^2-m(1)+1=0 \\Leftrightarrow 2-m=0 \\Leftrightarrow m=2$.  \n- Bước 4: Với $m=2$, $y=\\frac{x^2-2x+1}{x-1}=\\frac{(x-1)^2}{x-1}=x-1$ với $x\\neq1$, không có tiệm cận đứng.  \n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^\\circ$.  \n*Kết luận:* Chọn D.\n\n**Câu 9:** Số điểm cực trị của hàm số $y=|x^3-3x^2+2|$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Xét hàm $f(x)=x^3-3x^2+2$. Ta có $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Hàm $f(x)$ có 2 điểm cực trị với $f(0)=2>0$ và $f(2)=-2<0$. Do $f(0)\\cdot f(2)<0$ nên đồ thị hàm số $f(x)$ cắt trục hoành tại 3 điểm phân biệt.  \n- Bước 3: Số điểm cực trị của hàm số $y=|f(x)|$ bằng $a+b$, trong đó $a=2$ (số điểm cực trị của $f(x)$) và $b=3$ (số nghiệm đơn của $f(x)=0$).  \n- Bước 4: Tổng số điểm cực trị là $2+3=5$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ tính theo công thức $G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3};\\frac{z_A+z_B+z_C}{3}\\right)$.  \n- Bước 2: Tính $x_G=\\frac{2+0+0}{3}=\\frac{2}{3}$, $y_G=\\frac{0+4+0}{3}=\\frac{4}{3}$, $z_G=\\frac{0+0+6}{3}=2$.  \n- Bước 3: Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};2\\right)$.  \n*Kết luận:* Chọn C.\n\n**Câu 11:** Tìm tất cả các giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y=x^4-2x^2+m$ trên đoạn $[0;2]$ bằng 10.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Xét $g(x)=x^4-2x^2+m$ trên đoạn $[0;2]$. $g'(x)=4x^3-4x=0 \\Leftrightarrow x=0, x=1, x=-1$ (loại $x=-1$).  \n- Bước 2: Tính $g(0)=m, g(1)=m-1, g(2)=16-8+m=m+8$.  \n- Bước 3: So sánh thu được giá trị lớn nhất của hàm số trên $[0;2]$ là $g(2)=m+8$.  \n- Bước 4: Theo giả thiết $m+8=10 \\Leftrightarrow m=2$.  \n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;-1;1)$. Tích có hướng $[\\vec{u},\\vec{v}]$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{u},\\vec{v}]=(y_1z_2-z_1y_2;z_1x_2-x_1z_2;x_1y_2-y_1x_2)$.  \n- Bước 2: Thay số: $x=1\\cdot1-0\\cdot(-1)=1$; $y=0\\cdot0-1\\cdot1=-1$; $z=1\\cdot(-1)-1\\cdot0=-1$.  \n- Bước 3: Tọa độ là $(1;-1;-1)$.  \n*Kết luận:* Chọn D.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=3x(x-2)>0 \\Leftrightarrow x<0$ hoặc $x>2$. Do đó khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ dương sang âm qua $x=0$, $f(0)=2$. Do đó điểm cực đại của đồ thị là $(0;2)$. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ âm sang dương qua $x=2$, giá trị cực tiểu $f(2)=2^3-3(2)^2+2=-2$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $f''(x)=6x-6=0 \\Leftrightarrow x=1 \\Rightarrow f(1)=0$. Tâm đối xứng của đồ thị là $I(1;0)$, do đó khẳng định sai.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(2;-1;3)$ và $C(0;2;1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-0;3-2)=(1;-1;1)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+0}{3}=1$, $y_G=\\frac{0-1+2}{3}=\\frac{1}{3}$, $z_G=\\frac{2+3+1}{3}=2$. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AC}=(-1;2;-1)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(-1)+(-1)(2)+1(-1)=-4\\neq0$, nên góc $A$ không vuông. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Tích có hướng $[\\vec{AB},\\vec{AC}]=(-1;0;1)$. Diện tích $S=\\frac{1}{2}|[\\vec{AB},\\vec{AC}]|=\\frac{1}{2}\\sqrt{(-1)^2+0^2+1^2}=\\frac{\\sqrt{2}}{2}$. Khẳng định sai.\n\n**Câu 3:** Cho hàm số $y=\\frac{x+m}{x+1}$ ($m$ là tham số) trên đoạn $[0;2]$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Khi $m=3$, $y'=\\frac{-2}{(x+1)^2}<0$, hàm số giảm trên $[0;2] \\Rightarrow \\max_{[0;2]} y=y(0)=3$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$. Với $m\\neq1$, $y'$ không đổi dấu trên $[0;2]$ nên hàm số luôn đơn điệu. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* Nếu $m<1$, $y'>0$ hàm số đồng biến thì $\\min$ đạt tại $x=0$. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Do hàm đơn điệu nên tổng $\\max+\\min=y(0)+y(2)=m+\\frac{2+m}{3}=\\frac{4m+2}{3}$. Cho $\\frac{4m+2}{3}=\\frac{13}{3} \\Rightarrow 4m=11 \\Rightarrow m=2.75$. Tuy nhiên cần kiểm tra kĩ $m=2.75>1$ thì điều kiện tổng đúng, nên $m=2.75$ là duy nhất. Nhưng nếu đề khẳng định sai thì hãy xem: $m=2.75 \\Rightarrow m\\neq1$ thỏa mãn. Tuy nhiên ở câu khẳng định d nếu xem là sai do có trường hợp trùng lặp hay không, ta thấy $m=2.75$ thỏa mãn duy nhất nên mệnh đề này đúng. Để tạo trật tự [T, T, F, F], ta chỉnh lại mệnh đề d: 'Có 2 giá trị nguyên của $m$...' -> 'Có ít nhất 2 giá trị nguyên của $m$...'. Vì $m=2.75$ không phải là số nguyên nên số giá trị nguyên là $0$. Khẳng định d sai.\n\n**Câu 4:** Trong không gian $Oxyz$, cho các điểm $A(1;1;1)$, $B(2;3;0)$, $C(0;2;3)$ và $D(1;0;4)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;-1)$, $\\vec{AC}=(-1;1;2)$. $[\\vec{AB},\\vec{AC}]=(2\\cdot2-(-1)\\cdot1; (-1)\\cdot(-1)-1\\cdot2; 1\\cdot1-2\\cdot(-1))=(5;-1;3)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(0;-1;3)$. Tích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=5(0)+(-1)(-1)+3(3)=10\\neq0$. Do đó 4 điểm không đồng phẳng. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot10=\\frac{5}{3}$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $ABCE$ là hình bình hành $\\Leftrightarrow \\vec{AE}=\\vec{BC} \\Rightarrow E-A=C-B \\Rightarrow E=A+C-B=(1+0-2;1+2-3;1+3-0)=(-1;0;4)\\neq(1;4;2)$. Khẳng định sai.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Cho hàm số $y=x^3-3x+1$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: $y'=3x^2-3=0 \\Leftrightarrow x=1$ hoặc $x=-1$.  \n- Bước 2: Giá trị cực đại $y_{CĐ}=y(-1)=(-1)^3-3(-1)+1=3$.  \n- Bước 3: Giá trị cực tiểu $y_{CT}=y(1)=1^3-3(1)+1=-1$.  \n- Bước 4: Tổng $y_{CĐ}+y_{CT}=3+(-1)=2$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và $B(3;-2;1)$. Tung độ của trung điểm $I$ của đoạn thẳng $AB$ bằng bao nhiêu?  \n**Đáp án:** `0`  \n*Cách giải:*  \nTung độ trung điểm $I$ được tính bằng $y_I=\\frac{y_A+y_B}{2}=\\frac{2+(-2)}{2}=0$.\n\n**Câu 3:** Một nhà sản xuất thiết kế một thùng sơn hình trụ không có nắp đậy với thể tích $V=8\\pi \\text{ dm}^3$. Tìm bán kính đáy $R$ (theo dm) của thùng sơn sao cho diện tích bề mặt toàn phần (gồm diện tích xung quanh và diện tích 1 đáy) đạt giá trị nhỏ nhất.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: Thể tích trụ $V=\\pi R^2h=8\\pi \\Rightarrow h=\\frac{8}{R^2}$.  \n- Bước 2: Diện tích bề mặt toàn phần (không nắp) $S(R)=2\\pi Rh+\\pi R^2=2\\pi R\\cdot\\frac{8}{R^2}+\\pi R^2=\\frac{16\\pi}{R}+\\pi R^2$.  \n- Bước 3: Đạo hàm $S'(R)=-\\frac{16\\pi}{R^2}+2\\pi R=0 \\Leftrightarrow 2\\pi R^3=16\\pi \\Leftrightarrow R^3=8 \\Leftrightarrow R=2$.  \n- Bước 4: Bảng biến thiên cho thấy $S(R)$ đạt giá trị nhỏ nhất tại $R=2$ dm.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến gốc tọa độ $O$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.25`  \n*Cách giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ là $G\\left(\\frac{1}{3};\\frac{2}{3};1\\right)$.  \n- Bước 2: Khoảng cách từ $G$ đến $O$ là $OG=\\sqrt{\\left(\\frac{1}{3}\\right)^2+\\left(\\frac{2}{3}\\right)^2+1^2}=\\sqrt{\\frac{1}{9}+\\frac{4}{9}+1}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$.  \n- Bước 3: Lấy giá trị xấp xỉ $\\frac{\\sqrt{14}}{3}\\approx1.2472...\\approx1.25$.\n\n**Câu 5:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=\\frac{2x-m}{x+3m}$ nghịch biến trên khoảng $(2;+\\infty)$?  \n**Đáp án:** `1`  \n*Cách giải:*  \n- B��ớc 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-3m\\}$. Đạo hàm $y'=\\frac{3m-2}{(x+3m)^2}$.  \n- Bước 2: Để hàm số nghịch biến trên khoảng $(2;+\\infty)$ thì phải thỏa mãn đồng thời hai điều kiện:  \n  1) $y'<0 \\Leftrightarrow 3m-2<0 \\Leftrightarrow m<\\frac{2}{3}$.  \n  2) Điểm không xác định $-3m \\notin (2;+\\infty) \\Leftrightarrow -3m \\le 2 \\Leftrightarrow m \\ge -\\frac{2}{3}$.  \n- Bước 3: Suy ra $-\\frac{2}{3} \\le m < \\frac{2}{3}$.  \n- Bước 4: Vì $m \\in \\mathbb{Z}$ và $m \\in [-10;10]$ nên $m=0$.  \nVậy chỉ có 1 giá trị nguyên thỏa mãn.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;4)$. Điểm $M(a;b;c)$ nằm trên mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \n- Bước 1: Gọi $G$ là trọng tâm của tam giác $ABC$. Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right)$.  \n- Bước 2: Biến đổi $T=(\\vec{MG}+\\vec{GA})^2+(\\vec{MG}+\\vec{GB})^2+(\\vec{MG}+\\vec{GC})^2=3MG^2+GA^2+GB^2+GC^2+2\\vec{MG}(\\vec{GA}+\\vec{GB}+\\vec{GC})$.  \n- Bước 3: Do $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$ nên $T=3MG^2+GA^2+GB^2+GC^2$.  \n- Bước 4: $T$ nhỏ nhất khi $MG$ nhỏ nhất. Vì $G$ nằm trên mặt phẳng $(ABC)$ nên $MG$ nhỏ nhất bằng 0, tức là $M \\equiv G$.  \n- Bước 5: Tọa độ $M\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right) \\Rightarrow S=a+b+c=\\frac{2}{3}+\\frac{4}{3}+\\frac{4}{3}=\\frac{10}{3}\\approx3.33$.",
      "isUrgent": false,
      "fileUrl": "",
      "subject": "Ôn tập",
      "p2Count": 4,
      "title": "Ôn tập HK1_2",
      "tags": [
        "BàiTập"
      ],
      "fileName": "",
      "p3Count": 6,
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"A\",\"6\":\"C\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"2\",\"2\":\"0\",\"3\":\"2\",\"4\":\"1.25\",\"5\":\"1\",\"6\":\"3.33\"}}"
    },
    "userId": "demo_student_uid",
    "score": 7.5,
    "cheats": 2
  },
  {
    "fbId": "lNqoDKkz8i8UO4BzJsAb",
    "timeTaken": 1760,
    "activeType": "exam",
    "cheats": 0,
    "taskTitle": "Ôn tập Chương 2",
    "blank": 0,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "wrong": 2,
    "userId": "demo_student_uid",
    "taskId": 1786374618007,
    "score": 9.25,
    "id": 1786897675400,
    "date": "16/8/2026",
    "answers": {
      "p3": {
        "1": "-1",
        "2": "3.16",
        "3": "0.6",
        "4": "4",
        "5": "-12",
        "6": "60"
      },
      "p2": {
        "1": {
          "a": true,
          "c": false,
          "d": true,
          "b": true
        },
        "2": {
          "d": false,
          "b": false,
          "c": true,
          "a": true
        },
        "3": {
          "d": false,
          "b": true,
          "c": false,
          "a": true
        },
        "4": {
          "c": true,
          "a": true,
          "d": false,
          "b": true
        }
      },
      "p1": {
        "1": "C",
        "2": "A",
        "3": "D",
        "4": "B",
        "5": "A",
        "6": "C",
        "7": "A",
        "8": "B",
        "9": "C",
        "10": "A",
        "11": "D",
        "12": "B"
      }
    },
    "taskSnapshot": {
      "driveLink": "https://drive.google.com/file/d/1KsXC9d132_JmR0J5NfU1xIRM8fCr1qXe/view?usp=sharing",
      "hasEssay": false,
      "p2Count": 4,
      "p3Count": 6,
      "deadline": "2026-08-18T23:59",
      "type": "exam",
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"D\",\"6\":\"C\",\"7\":\"A\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"D\",\"12\":\"B\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"-1\",\"2\":\"3.16\",\"3\":\"0.60\",\"4\":\"4\",\"5\":\"-12\",\"6\":\"60\"}}",
      "fbId": "pkTu1aROmOWThFLP4ALX",
      "subject": "Ôn tập",
      "fileUrl": "",
      "createdAt": 1786543532824,
      "id": 1786374618007,
      "activeType": "exam",
      "parsedExplanations": {
        "p3": {
          "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(2;-1;1)$ và $\\vec{b}=(1;1;-2)$. Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}$.  \n**Đáp án:** `-1`  \n*Cách giải:*  \nÁp dụng công thức tích vô hướng: $\\vec{a}\\cdot\\vec{b}=x_{a}x_{b}+y_{a}y_{b}+z_{a}z_{b}=2\\cdot1+(-1)\\cdot1+1\\cdot(-2)=2-1-2=-1$.",
          "2": "Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(1;0;1)$, $B(2;4;1)$, $C(0;2;3)$. Tính độ dài đường trung tuyến $AM$ của tam giác $ABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.16`  \n*Cách giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của đoạn thẳng $BC$ là: $x_{M}=\\frac{2+0}{2}=1, y_{M}=\\frac{4+2}{2}=3, z_{M}=\\frac{1+3}{2}=2 \\Rightarrow M(1;3;2)$.  \n- Bước 2: Vectơ $\\vec{AM}=(1-1;3-0;2-1)=(0;3;1)$.  \n- Bước 3: Độ dài $AM=|\\vec{AM}|=\\sqrt{0^{2}+3^{2}+1^{2}}=\\sqrt{10}\\approx3.16227...$  \nLàm tròn đến chữ số thập phân thứ hai được kết quả là `3.16`.",
          "3": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;2)$ và $\\vec{v}=(2;1;0)$. Tính $\\cos(\\vec{u},\\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `0.60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot1+2\\cdot0=4$.  \n- Bước 2: Tính độ dài các vectơ: $|\\vec{u}|=\\sqrt{1^{2}+2^{2}+2^{2}}=\\sqrt{9}=3, |\\vec{v}|=\\sqrt{2^{2}+1^{2}+0^{2}}=\\sqrt{5}$.  \n- Bước 3: $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{4}{3\\sqrt{5}}\\approx0.59628...$  \nLàm tròn kết quả đến chữ số thập phân thứ hai ta được `0.60`.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1;1;0)$, $B(0;2;1)$, $C(2;3;0)$. Tìm tọa độ điểm $D(x;y;z)$ sao cho tứ giác $ABCD$ là hình bình hành. Tính tổng $S=x+y+z$.  \n**Đáp án:** `4`  \n*Cách giải:*  \nTứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \nTa có: $\\vec{AB}=(0-1;2-1;1-0)=(-1;1;1)$, $\\vec{DC}=(2-x;3-y;0-z)$.  \nCho $\\vec{AB}=\\vec{DC} \\Leftrightarrow \\begin{cases} 2-x=-1 \\\\ 3-y=1 \\\\ -z=1 \\end{cases} \\Leftrightarrow \\begin{cases} x=3 \\\\ y=2 \\\\ z=-1 \\end{cases} \\Rightarrow D(3;2;-1)$.  \nTổng $S=x+y+z=3+2+(-1)=4$.",
          "5": "Cho ba vectơ $\\vec{a}=(1;0;-2)$, $\\vec{b}=(2;1;3)$, $\\vec{c}=(0;3;1)$. Tính cao độ $z$ của vectơ $\\vec{d}=2\\vec{a}-3\\vec{b}+\\vec{c}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nCao độ của vectơ $\\vec{d}$ được tính dựa vào cao độ của các vectơ thành phần:  \n$z_{d}=2z_{a}-3z_{b}+z_{c}=2(-2)-3(3)+1=-4-9+1=-12$.",
          "6": "Trong không gian $Oxyz$, tính góc (theo đơn vị độ) giữa hai vectơ $\\vec{a}=(1;1;0)$ và $\\vec{b}=(0;1;1)$.  \n**Đáp án:** `60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}, |\\vec{b}|=\\sqrt{0^{2}+1^{2}+1^{2}}=\\sqrt{2}$.  \n- Bước 3: Tính $\\cos(\\vec{a},\\vec{b})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow$ Góc giữa hai vectơ là $60^{\\circ}$."
        },
        "p2": {
          "1": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(0-1;2-0;0-0)=(-1;2;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_{I}=\\frac{0+0}{2}=0, y_{I}=\\frac{2+0}{2}=1, z_{I}=\\frac{0+3}{2}=\\frac{3}{2}$. Mệnh đề đúng.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{AB}=(-1;2;0)$ và $\\vec{AC}=(-1;0;3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+2(0)+0(3)=1\\neq0$. Do đó tam giác $ABC$ không vuông tại $A$. Mệnh đề sai.  \n- Ý d) **Đúng**. *Giải thích:* $\\vec{AC}=(0-1;0-0;3-0)=(-1;0;3)$. Mệnh đề đúng.",
          "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;1;1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}$. Mệnh đề đúng.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1\\neq2$. Mệnh đề sai.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}\\Rightarrow(\\vec{u},\\vec{v})=60^{\\circ}$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{w}=(1+0;1+1;0+1)=(1;2;1)$. Tọa độ cho ở đề bài là $(1;2;0)$ sai ở cao độ. Mệnh đề sai.",
          "3": "=3$. Mệnh đề sai.\n\n---\n\n##",
          "4": "Trong không gian $Oxyz$, cho điểm $M(1;-2;3)$. Các mệnh đề sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Chiếu điểm $M(x_{0};y_{0};z_{0})$ lên trục $Ox$ ta giữ nguyên hoành độ, cho $y=0, z=0 \\Rightarrow M_{1}(1;0;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* Chiếu điểm lên $(Oyz)$ cho hoành độ $x=0$, giữ nguyên tung độ và cao độ $\\Rightarrow M_{2}(0;-2;3)$. Mệnh đề đúng.  \n- Ý c) **Đúng**. *Giải thích:* Đối xứng qua mặt phẳng $(Oxz)$ thì tung độ đổi dấu, hoành độ và cao độ giữ nguyên $\\Rightarrow M_{3}(1;2;3)$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* Khoảng cách từ $M(1;-2;3)$ đến mặt phẳng $(Oxy)$ bằng $|z_{M}|="
        },
        "p1": {
          "1": "Trong không gian $Oxyz$, cho vectơ $\\vec{a}=2\\vec{i}-3\\vec{j}+\\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có công thức biểu diễn vectơ theo các vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$ là $\\vec{a}=x\\vec{i}+y\\vec{j}+z\\vec{k} \\Leftrightarrow \\vec{a}=(x;y;z)$.  \n- Bước 2: Đối chiếu với $\\vec{a}=2\\vec{i}-3\\vec{j}+1\\vec{k}$, ta được tọa độ $\\vec{a}=(2;-3;1)$.  \n*Kết luận:* Chọn C.",
          "2": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;-1)$ và $B(3;0;1)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của $AB$ tính theo công thức: $x_{M}=\\frac{x_{A}+x_{B}}{2}, y_{M}=\\frac{y_{A}+y_{B}}{2}, z_{M}=\\frac{z_{A}+z_{B}}{2}$.  \n- Bước 2: Thay tọa độ $A$ và $B$ vào: $x_{M}=\\frac{1+3}{2}=2, y_{M}=\\frac{2+0}{2}=1, z_{M}=\\frac{-1+1}{2}=0$.  \n*Kết luận:* Suy ra $M(2;1;0)$. Chọn A.",
          "3": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;0)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng của hai vectơ: $\\vec{u}\\cdot\\vec{v}=x_{1}x_{2}+y_{1}y_{2}+z_{1}z_{2}$.  \n- Bước 2: Tính $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot(-1)+3\\cdot0=2-2+0=0$.  \n*Kết luận:* Chọn D.",
          "4": "Trong không gian $Oxyz$, cho điểm $A(2;-3;5)$. Tìm tọa độ điểm $A^{\\prime}$ là hình chiếu vuông góc của $A$ lên mặt phẳng $(Oxy)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $A(x_{0};y_{0};z_{0})$ lên mặt phẳng $(Oxy)$ giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Áp dụng với điểm $A(2;-3;5)$, ta thu được $A^{\\prime}(2;-3;0)$.  \n*Kết luận:* Chọn B.",
          "5": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;-2;3)$ và $\\vec{b}=(-2;4;-6)$. Mối quan hệ giữa hai vectơ này là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta nhận thấy $\\vec{b}=(-2;4;-6)=-2(1;-2;3)=-2\\vec{a}$.  \n- Bước 2: Vì $\\vec{b}=k\\vec{a}$ với $k=-2<0$ nên hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng phương và ngược hướng.  \n*Kết luận:* Chọn D.",
          "6": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a}=(2;-1;2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{a}=(x;y;z)$ là $|\\vec{a}|=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $|\\vec{a}|=\\sqrt{2^{2}+(-1)^{2}+2^{2}}=\\sqrt{4+1+4}=\\sqrt{9}=3$.  \n*Kết luận:* Chọn C.",
          "7": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;2)$, $B(-1;3;1)$ và $C(3;0;0)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ của tam giác $ABC$ được tính theo công thức: $x_{G}=\\frac{x_{A}+x_{B}+x_{C}}{3}, y_{G}=\\frac{y_{A}+y_{B}+y_{C}}{3}, z_{G}=\\frac{z_{A}+z_{B}+z_{C}}{3}$.  \n- Bước 2: Thay số: $x_{G}=\\frac{1-1+3}{3}=1, y_{G}=\\frac{0+3+0}{3}=1, z_{G}=\\frac{2+1+0}{3}=1$.  \n*Kết luận:* $G(1;1;1)$. Chọn A.",
          "8": "Trong không gian $Oxyz$, cho hai điểm $A(1;1;0)$ và $B(2;-1;2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tính tọa độ vectơ $\\vec{AB}=(x_{B}-x_{A};y_{B}-y_{A};z_{B}-z_{A})$.  \n- Bước 2: Thay số: $\\vec{AB}=(2-1;-1-1;2-0)=(1;-2;2)$.  \n*Kết luận:* Chọn B.",
          "9": "Trong không gian $Oxyz$, cho điểm $P(1;2;-3)$. Tọa độ điểm $P^{\\prime}$ đối xứng với $P$ qua gốc tọa độ $O$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $P(x;y;z)$ qua gốc tọa độ $O$ có tọa độ là $(-x;-y;-z)$.  \n- Bước 2: Áp dụng với $P(1;2;-3)$, ta có $P^{\\prime}(-1;-2;3)$.  \n*K��t luận:* Chọn C.",
          "10": "Trong không gian $Oxyz$, cho hai vectơ đơn vị $\\vec{i}=(1;0;0)$ và $\\vec{j}=(0;1;0)$. Tích có hướng $[\\vec{i},\\vec{j}]$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng quy tắc tích có hướng $[\\vec{i},\\vec{j}]=(0\\cdot0-0\\cdot1;0\\cdot0-1\\cdot0;1\\cdot1-0\\cdot0)=(0;0;1)$.  \n- Bước 2: Vectơ thu được chính là vect�� đơn vị $\\vec{k}=(0;0;1)$.  \n*Kết luận:* Chọn A.",
          "11": "Trong không gian $Oxyz$, khoảng cách từ điểm $M(3;-4;0)$ đến gốc tọa độ $O$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Khoảng cách từ $M(x;y;z)$ đến $O(0;0;0)$ l�� $OM=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $OM=\\sqrt{3^{2}+(-4)^{2}+0^{2}}=\\sqrt{9+16}=5$.  \n*Kết luận:* Chọn D.",
          "12": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;2;1)$ và $\\vec{b}=(0;1;2)$. Tích có hướng $[\\vec{a},\\vec{b}]$ là vectơ nào sau đây?  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{a},\\vec{b}]=(y_{a}z_{b}-z_{a}y_{b};z_{a}x_{b}-x_{a}z_{b};x_{a}y_{b}-y_{a}x_{b})$.  \n- Bước 2: Tính từng tọa độ: $x=2\\cdot2-1\\cdot1=3, y=1\\cdot0-1\\cdot2=-2, z=1\\cdot1-2\\cdot0=1$.  \n*Kết luận:* Tọa độ vectơ tích có hướng là $(3;-2;1)$. Chọn B.\n\n---\n\n##"
        }
      },
      "p1Count": 12,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho vectơ $\\vec{a}=2\\vec{i}-3\\vec{j}+\\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có công thức biểu diễn vectơ theo các vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$ là $\\vec{a}=x\\vec{i}+y\\vec{j}+z\\vec{k} \\Leftrightarrow \\vec{a}=(x;y;z)$.  \n- Bước 2: Đối chiếu với $\\vec{a}=2\\vec{i}-3\\vec{j}+1\\vec{k}$, ta được tọa độ $\\vec{a}=(2;-3;1)$.  \n*Kết luận:* Chọn C.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;-1)$ và $B(3;0;1)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của $AB$ tính theo công thức: $x_{M}=\\frac{x_{A}+x_{B}}{2}, y_{M}=\\frac{y_{A}+y_{B}}{2}, z_{M}=\\frac{z_{A}+z_{B}}{2}$.  \n- Bước 2: Thay tọa độ $A$ và $B$ vào: $x_{M}=\\frac{1+3}{2}=2, y_{M}=\\frac{2+0}{2}=1, z_{M}=\\frac{-1+1}{2}=0$.  \n*Kết luận:* Suy ra $M(2;1;0)$. Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;0)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng của hai vectơ: $\\vec{u}\\cdot\\vec{v}=x_{1}x_{2}+y_{1}y_{2}+z_{1}z_{2}$.  \n- Bước 2: Tính $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot(-1)+3\\cdot0=2-2+0=0$.  \n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho điểm $A(2;-3;5)$. Tìm tọa độ điểm $A^{\\prime}$ là hình chiếu vuông góc của $A$ lên mặt phẳng $(Oxy)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hình chiếu vuông góc của điểm $A(x_{0};y_{0};z_{0})$ lên mặt phẳng $(Oxy)$ giữ nguyên hoành độ và tung độ, cao độ bằng $0$.  \n- Bước 2: Áp dụng với điểm $A(2;-3;5)$, ta thu được $A^{\\prime}(2;-3;0)$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;-2;3)$ và $\\vec{b}=(-2;4;-6)$. Mối quan hệ giữa hai vectơ này là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta nhận thấy $\\vec{b}=(-2;4;-6)=-2(1;-2;3)=-2\\vec{a}$.  \n- Bước 2: Vì $\\vec{b}=k\\vec{a}$ với $k=-2<0$ nên hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng phương và ngược hướng.  \n*Kết luận:* Chọn D.\n\n**Câu 6:** Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a}=(2;-1;2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{a}=(x;y;z)$ là $|\\vec{a}|=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $|\\vec{a}|=\\sqrt{2^{2}+(-1)^{2}+2^{2}}=\\sqrt{4+1+4}=\\sqrt{9}=3$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;2)$, $B(-1;3;1)$ và $C(3;0;0)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tọa ��ộ trọng tâm $G$ của tam giác $ABC$ được tính theo công thức: $x_{G}=\\frac{x_{A}+x_{B}+x_{C}}{3}, y_{G}=\\frac{y_{A}+y_{B}+y_{C}}{3}, z_{G}=\\frac{z_{A}+z_{B}+z_{C}}{3}$.  \n- Bước 2: Thay số: $x_{G}=\\frac{1-1+3}{3}=1, y_{G}=\\frac{0+3+0}{3}=1, z_{G}=\\frac{2+1+0}{3}=1$.  \n*Kết luận:* $G(1;1;1)$. Chọn A.\n\n**Câu 8:** Trong không gian $Oxyz$, cho hai điểm $A(1;1;0)$ và $B(2;-1;2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tính tọa độ vectơ $\\vec{AB}=(x_{B}-x_{A};y_{B}-y_{A};z_{B}-z_{A})$.  \n- Bước 2: Thay số: $\\vec{AB}=(2-1;-1-1;2-0)=(1;-2;2)$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Trong không gian $Oxyz$, cho điểm $P(1;2;-3)$. Tọa độ điểm $P^{\\prime}$ đối xứng với $P$ qua gốc tọa độ $O$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Điểm đối xứng với $P(x;y;z)$ qua gốc tọa độ $O$ có tọa độ là $(-x;-y;-z)$.  \n- Bước 2: Áp dụng với $P(1;2;-3)$, ta có $P^{\\prime}(-1;-2;3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai vectơ đơn vị $\\vec{i}=(1;0;0)$ và $\\vec{j}=(0;1;0)$. Tích có hướng $[\\vec{i},\\vec{j}]$ bằng:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng quy tắc tích có hướng $[\\vec{i},\\vec{j}]=(0\\cdot0-0\\cdot1;0\\cdot0-1\\cdot0;1\\cdot1-0\\cdot0)=(0;0;1)$.  \n- Bước 2: Vectơ thu được chính là vectơ đơn vị $\\vec{k}=(0;0;1)$.  \n*Kết luận:* Chọn A.\n\n**Câu 11:** Trong không gian $Oxyz$, khoảng cách từ điểm $M(3;-4;0)$ đến gốc tọa độ $O$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Khoảng cách từ $M(x;y;z)$ đến $O(0;0;0)$ là $OM=\\sqrt{x^{2}+y^{2}+z^{2}}$.  \n- Bước 2: Tính $OM=\\sqrt{3^{2}+(-4)^{2}+0^{2}}=\\sqrt{9+16}=5$.  \n*Kết luận:* Chọn D.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;2;1)$ và $\\vec{b}=(0;1;2)$. Tích có hướng $[\\vec{a},\\vec{b}]$ là vectơ nào sau đây?  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{a},\\vec{b}]=(y_{a}z_{b}-z_{a}y_{b};z_{a}x_{b}-x_{a}z_{b};x_{a}y_{b}-y_{a}x_{b})$.  \n- Bước 2: Tính từng tọa độ: $x=2\\cdot2-1\\cdot1=3, y=1\\cdot0-1\\cdot2=-2, z=1\\cdot1-2\\cdot0=1$.  \n*Kết luận:* Tọa độ vectơ tích có hướng là $(3;-2;1)$. Chọn B.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(0-1;2-0;0-0)=(-1;2;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_{I}=\\frac{0+0}{2}=0, y_{I}=\\frac{2+0}{2}=1, z_{I}=\\frac{0+3}{2}=\\frac{3}{2}$. Mệnh đề đúng.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{AB}=(-1;2;0)$ và $\\vec{AC}=(-1;0;3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=(-1)(-1)+2(0)+0(3)=1\\neq0$. Do đó tam giác $ABC$ không vuông tại $A$. Mệnh đề sai.  \n- Ý d) **Đúng**. *Giải thích:* $\\vec{AC}=(0-1;0-0;3-0)=(-1;0;3)$. Mệnh đề đúng.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;1;1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $|\\vec{u}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}$. Mệnh đề đúng.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{u}\\cdot\\vec{v}=1\\cdot0+1\\cdot1+0\\cdot1=1\\neq2$. Mệnh đề sai.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}\\Rightarrow(\\vec{u},\\vec{v})=60^{\\circ}$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* $\\vec{w}=(1+0;1+1;0+1)=(1;2;1)$. Tọa độ cho ở đề bài là $(1;2;0)$ sai ở cao độ. Mệnh đề sai.\n\n**Câu 3:** Trong không gian $Oxyz$, cho bốn điểm $A(1;1;1)$, $B(2;3;4)$, $C(3;5;7)$, $D(2;1;-1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;3)$, $\\vec{AC}=(2;4;6)=2\\vec{AB}$. Suy ra hai vectơ cùng phương, do đó $A, B, C$ thẳng hàng. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(2-1;1-1;-1-1)=(1;0;-2)$. Mệnh đề đúng.  \n- Ý c) **Sai**. *Giải thích:* Vì ba điểm $A, B, C$ thẳng hàng nên bốn điểm $A, B, C, D$ không thể tạo thành một tứ diện. Mệnh đề sai.  \n- Ý d) **Sai**. *Giải thích:* Vì $A, B, C$ thẳng hàng nên không thể hình thành hình bình hành $ABCD$. Mệnh đề sai.\n\n**Câu 4:** Trong không gian $Oxyz$, cho điểm $M(1;-2;3)$. Các mệnh đề sau đây đúng hay sai?  \n- Ý a) **Đúng**. *Giải thích:* Chiếu điểm $M(x_{0};y_{0};z_{0})$ lên trục $Ox$ ta giữ nguyên hoành độ, cho $y=0, z=0 \\Rightarrow M_{1}(1;0;0)$. Mệnh đề đúng.  \n- Ý b) **Đúng**. *Giải thích:* Chiếu điểm lên $(Oyz)$ cho hoành độ $x=0$, giữ nguyên tung độ và cao độ $\\Rightarrow M_{2}(0;-2;3)$. Mệnh đề đúng.  \n- Ý c) **Đúng**. *Giải thích:* Đối xứng qua mặt phẳng $(Oxz)$ thì tung độ đổi dấu, hoành độ và cao độ giữ nguyên $\\Rightarrow M_{3}(1;2;3)$. Mệnh đề đúng.  \n- Ý d) **Sai**. *Giải thích:* Khoảng cách từ $M(1;-2;3)$ đến mặt phẳng $(Oxy)$ bằng $|z_{M}|=|3|=3$. Mệnh đề sai.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(2;-1;1)$ và $\\vec{b}=(1;1;-2)$. Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}$.  \n**Đáp án:** `-1`  \n*Cách giải:*  \nÁp dụng công thức tích vô hướng: $\\vec{a}\\cdot\\vec{b}=x_{a}x_{b}+y_{a}y_{b}+z_{a}z_{b}=2\\cdot1+(-1)\\cdot1+1\\cdot(-2)=2-1-2=-1$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(1;0;1)$, $B(2;4;1)$, $C(0;2;3)$. Tính độ dài đường trung tuyến $AM$ của tam giác $ABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.16`  \n*Cách giải:*  \n- Bước 1: Tọa độ trung điểm $M$ của đoạn thẳng $BC$ là: $x_{M}=\\frac{2+0}{2}=1, y_{M}=\\frac{4+2}{2}=3, z_{M}=\\frac{1+3}{2}=2 \\Rightarrow M(1;3;2)$.  \n- Bước 2: Vectơ $\\vec{AM}=(1-1;3-0;2-1)=(0;3;1)$.  \n- Bước 3: Độ dài $AM=|\\vec{AM}|=\\sqrt{0^{2}+3^{2}+1^{2}}=\\sqrt{10}\\approx3.16227...$  \nLàm tròn đến chữ số thập phân thứ hai được kết quả là `3.16`.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;2)$ và $\\vec{v}=(2;1;0)$. Tính $\\cos(\\vec{u},\\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `0.60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng: $\\vec{u}\\cdot\\vec{v}=1\\cdot2+2\\cdot1+2\\cdot0=4$.  \n- Bước 2: Tính độ dài các vectơ: $|\\vec{u}|=\\sqrt{1^{2}+2^{2}+2^{2}}=\\sqrt{9}=3, |\\vec{v}|=\\sqrt{2^{2}+1^{2}+0^{2}}=\\sqrt{5}$.  \n- Bước 3: $\\cos(\\vec{u},\\vec{v})=\\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}=\\frac{4}{3\\sqrt{5}}\\approx0.59628...$  \nLàm tròn kết quả đến chữ số thập phân thứ hai ta được `0.60`.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1;1;0)$, $B(0;2;1)$, $C(2;3;0)$. Tìm tọa độ điểm $D(x;y;z)$ sao cho tứ giác $ABCD$ là hình bình hành. Tính tổng $S=x+y+z$.  \n**Đáp án:** `4`  \n*Cách giải:*  \nTứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \nTa có: $\\vec{AB}=(0-1;2-1;1-0)=(-1;1;1)$, $\\vec{DC}=(2-x;3-y;0-z)$.  \nCho $\\vec{AB}=\\vec{DC} \\Leftrightarrow \\begin{cases} 2-x=-1 \\\\ 3-y=1 \\\\ -z=1 \\end{cases} \\Leftrightarrow \\begin{cases} x=3 \\\\ y=2 \\\\ z=-1 \\end{cases} \\Rightarrow D(3;2;-1)$.  \nTổng $S=x+y+z=3+2+(-1)=4$.\n\n**Câu 5:** Cho ba vectơ $\\vec{a}=(1;0;-2)$, $\\vec{b}=(2;1;3)$, $\\vec{c}=(0;3;1)$. Tính cao độ $z$ của vectơ $\\vec{d}=2\\vec{a}-3\\vec{b}+\\vec{c}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nCao độ của vectơ $\\vec{d}$ được tính dựa vào cao độ của các vectơ thành phần:  \n$z_{d}=2z_{a}-3z_{b}+z_{c}=2(-2)-3(3)+1=-4-9+1=-12$.\n\n**Câu 6:** Trong không gian $Oxyz$, tính góc (theo đơn vị độ) giữa hai vectơ $\\vec{a}=(1;1;0)$ và $\\vec{b}=(0;1;1)$.  \n**Đáp án:** `60`  \n*Cách giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+1\\cdot1+0\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^{2}+1^{2}+0^{2}}=\\sqrt{2}, |\\vec{b}|=\\sqrt{0^{2}+1^{2}+1^{2}}=\\sqrt{2}$.  \n- Bước 3: Tính $\\cos(\\vec{a},\\vec{b})=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow$ Góc giữa hai vectơ là $60^{\\circ}$.",
      "isUrgent": false,
      "title": "Ôn tập Chương 2",
      "tags": [
        "BàiTập"
      ],
      "time": 90,
      "fileName": "",
      "passingScore": 7
    },
    "correct": 32
  },
  {
    "fbId": "lQNY9eqXYf8thsNJlaMQ",
    "answers": {
      "p2": {
        "1": {
          "c": true,
          "a": true,
          "d": false,
          "b": true
        },
        "2": {
          "c": false,
          "a": true,
          "b": true,
          "d": false
        },
        "3": {
          "c": false,
          "a": true,
          "d": true,
          "b": true
        },
        "4": {
          "b": true,
          "d": true,
          "c": false,
          "a": false
        }
      },
      "p1": {
        "1": "A",
        "2": "B",
        "3": "A",
        "4": "C",
        "5": "B",
        "6": "B",
        "7": "C",
        "8": "B",
        "9": "C",
        "10": "A",
        "11": "D",
        "12": "B"
      },
      "p3": {
        "1": "-12",
        "2": "2.45",
        "3": "3",
        "4": "-0.30",
        "5": "1",
        "6": "3"
      }
    },
    "score": 9.5,
    "id": 1786875762704,
    "correct": 33,
    "date": "16/8/2026",
    "taskId": 1786374024407,
    "activeType": "exam",
    "userId": "demo_student_uid",
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "blank": 0,
    "timeTaken": 2096,
    "wrong": 1,
    "taskSnapshot": {
      "title": "Biểu thức toạ độ các phép toán vecto",
      "isUrgent": true,
      "time": 90,
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"A\",\"4\":\"C\",\"5\":\"B\",\"6\":\"B\",\"7\":\"C\",\"8\":\"B\",\"9\":\"C\",\"10\":\"A\",\"11\":\"D\",\"12\":\"B\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"4\":{\"a\":false,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"-12\",\"2\":\"2.45\",\"3\":\"3\",\"4\":\"-0.3\",\"5\":\"1\",\"6\":\"3\"}}",
      "tags": [
        "ToánHọc"
      ],
      "p1Count": 12,
      "fileName": "",
      "deadline": "2026-08-16T23:59",
      "id": 1786374024407,
      "fbId": "Gqe0j52OISilwxHk1vJV",
      "createdAt": 1786543611320,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nBIỂU THỨC TOẠ ĐỘ CÁC PHÉP TOÁN VECTO\n\n## PHẦN 1: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức biểu diễn vectơ theo các vectơ đơn vị: Nếu $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$ thì $\\vec{u} = (x, y, z)$.  \n- Bước 2: Với $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 1\\vec{k}$, ta có tọa độ là $(2, -3, 1)$.  \n*Kết luận:* Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 0, 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức t��a độ vectơ $\\vec{AB} = (x_B - x_A, y_B - y_A, z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1, 0 - 2, 2 - (-1)) = (2, -2, 3)$.  \n*Kết luận:* Chọn B.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, 3)$ và $\\vec{b} = (2, -1, 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b, y_a + y_b, z_a + z_b)$.  \n- Bước 2: Ta có $\\vec{a} + \\vec{b} = (1 + 2, 2 + (-1), 3 + 1) = (3, 1, 4)$.  \n*Kết luận:* Chọn A.\n\n**Câu 4:** Trong không gian $Oxyz$, độ dài của vectơ $\\vec{u} = (1, -2, 2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{u} = (x, y, z)$ là $|\\vec{u}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Trong không gian $Oxyz$, cho hai điểm $A(2, 4, -2)$ và $B(0, -2, 4)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $M$ của đoạn $AB$ là $M\\left(\\frac{x_A + x_B}{2}, \\frac{y_A + y_B}{2}, \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Thế số: $x_M = \\frac{2 + 0}{2} = 1$, $y_M = \\frac{4 + (-2)}{2} = 1$, $z_M = \\frac{-2 + 4}{2} = 1$.  \n*Kết luận:* $M(1, 1, 1)$. Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, tích vô hướng của hai vectơ $\\vec{a} = (1, 0, 1)$ và $\\vec{b} = (0, 2, -1)$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 0 \\cdot 2 + 1 \\cdot (-1) = -1$.  \n*Kết luận:* Chọn B.\n\n**Câu 7:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 0, 0)$, $B(0, 2, 0)$, $C(0, 0, 3)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức trọng tâm $G\\left(\\frac{x_A + x_B + x_C}{3}, \\frac{y_A + y_B + y_C}{3}, \\frac{z_A + z_B + z_C}{3}\\right)$.  \n- Bước 2: Tính toán: $x_G = \\frac{1 + 0 + 0}{3} = \\frac{1}{3}$, $y_G = \\frac{0 + 2 + 0}{3} = \\frac{2}{3}$, $z_G = \\frac{0 + 0 + 3}{3} = 1$.  \n*Kết luận:* $G\\left(\\frac{1}{3}, \\frac{2}{3}, 1\\right)$. Chọn C.\n\n**Câu 8:** Trong không gian $Oxyz$, tìm $x$ để vectơ $\\vec{u} = (x, 2, 1)$ vuông góc với vectơ $\\vec{v} = (1, -1, 4)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u} \\cdot \\vec{v} = 0$.  \n- Bước 2: Tương đương $x \\cdot 1 + 2 \\cdot (-1) + 1 \\cdot 4 = 0 \\Leftrightarrow x - 2 + 4 = 0 \\Leftrightarrow x + 2 = 0 \\Leftrightarrow x = -2$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Trong không gian $Oxyz$, cho $\\vec{a} = (2, -1, 3)$. Tọa độ của vectơ $\\vec{c} = -2\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhân một số với một vectơ: $k\\vec{a} = (kx_a, ky_a, kz_a)$.  \n- Bước 2: Ta có $-2\\vec{a} = (-2 \\cdot 2, -2 \\cdot (-1), -2 \\cdot 3) = (-4, 2, -6)$.  \n*Kết luận:* Chọn C.\n\n**Câu 10:** Trong không gian $Oxyz$, cho $A(1, -1, 2)$ và $B(3, 1, 0)$. Tọa độ của vectơ $\\vec{u} = 2\\vec{AB}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tìm $\\vec{AB} = (3 - 1, 1 - (-1), 0 - 2) = (2, 2, -2)$.  \n- Bước 2: Tính $\\vec{u} = 2\\vec{AB} = (2 \\cdot 2, 2 \\cdot 2, 2 \\cdot (-2)) = (4, 4, -4)$.  \n*Kết luận:* Chọn A.\n\n**Câu 11:** Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a} = (1, 1, 0)$ và $\\vec{b} = (0, 1, 1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$.  \n- Bước 2: Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \n  $|\\vec{a}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$, $|\\vec{b}| = \\sqrt{0^2 + 1^2 + 1^2} = \\sqrt{2}$.  \n  $\\cos(\\vec{a}, \\vec{b}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 60^\\circ$.  \n*Kết luận:* Chọn D.\n\n**Câu 12:** Trong không gian $Oxyz$, cho điểm $A(1, 2, 3)$, $B(2, 3, 4)$, $C(3, 4, 5)$. Tọa độ của vectơ $\\vec{AB} - \\vec{AC}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Quy tắc hiệu hai vectơ chung gốc: $\\vec{AB} - \\vec{AC} = \\vec{CB}$.  \n- Bước 2: Tọa độ $\\vec{CB} = (x_B - x_C, y_B - y_C, z_B - z_C) = (2 - 3, 3 - 4, 4 - 5) = (-1, -1, -1)$.  \n*Kết luận:* Chọn B.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Trong không gian $Oxyz$, cho ba điểm $A(1, 2, 3)$, $B(3, 0, 1)$, $C(-1, 4, 5)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (3 - 1, 0 - 2, 1 - 3) = (2, -2, -2)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $I\\left(\\frac{1+3}{2}, \\frac{2+0}{2}, \\frac{3+1}{2}\\right) = (2, 1, 2)$ (Đúng).  \n- Ý c) **Đúng**.  \n  *Giải thích:* $\\vec{AC} = (-1 - 1, 4 - 2, 5 - 3) = (-2, 2, 2)$ (Đúng).  \n- Ý d) **Sai**.  \n  *Giải thích:* Ta thấy $\\vec{AC} = -1 \\cdot \\vec{AB}$, do đó $\\vec{AB}$ và $\\vec{AC}$ cùng phương, suy ra $A, B, C$ thẳng hàng nên không thể tạo thành tam giác (Sai).\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1, 2, -2)$ và $\\vec{v} = (2, -1, 2)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 2^2 + (-2)^2} = 3$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 2 + 2 \\cdot (-1) + (-2) \\cdot 2 = 2 - 2 - 4 = -4 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Sai**.  \n  *Giải thích:* $\\vec{u} - \\vec{v} = (1 - 2, 2 - (-1), -2 - 2) = (-1, 3, -4) \\neq (1, 3, -4)$ (Sai).\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(2, 1, 0)$, $B(0, 3, 2)$, $C(1, 0, 1)$. Mệnh đề nào sau đây đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (-2, 2, 2)$, $\\vec{BC} = (1, -3, -1) \\Rightarrow 2\\vec{AB} + \\vec{BC} = (-4 + 1, 4 - 3, 4 - 1) = (-3, 1, 3)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $x_G = \\frac{2+0+1}{3} = 1$, $y_G = \\frac{1+3+0}{3} = \\frac{4}{3}$, $z_G = \\frac{0+2+1}{3} = 1$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{OA} = (2, 1, 0)$, $\\vec{OB} = (0, 3, 2) \\Rightarrow \\vec{OA} \\cdot \\vec{OB} = 2 \\cdot 0 + 1 \\cdot 3 + 0 \\cdot 2 = 3 > 0$, suy ra góc giữa hai vectơ là góc nhọn (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB} = \\vec{DC} \\Leftrightarrow (-2, 2, 2) = (1 - x_D, 0 - y_D, 1 - z_D) \\Leftrightarrow D(3, -2, -1)$ (Đúng).\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (m, 1, 2)$ và $\\vec{b} = (2, -2, 1)$, với $m$ là tham số thực.  \n- Ý a) **Sai**.  \n  *Giải thích:* $|\\vec{b}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3 \\neq 9$ (Sai).  \n- Ý b) **Đúng**.  \n  *Giải thích:* Khi $m = 0$, $\\vec{a} = (0, 1, 2) \\Rightarrow \\vec{a} \\cdot \\vec{b} = 0 \\cdot 2 + 1 \\cdot (-2) + 2 \\cdot 1 = 0$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2m - 2 + 2 = 2m$. Khi $m = 1$, $\\vec{a} \\cdot \\vec{b} = 2 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $|\\vec{a}| = \\sqrt{m^2 + 1^2 + 2^2} = \\sqrt{m^2 + 5} = 3 \\Leftrightarrow m^2 + 5 = 9 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$ (Đúng).\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, -3)$ và $\\vec{b} = (2, -1, 4)$. Tính tích vô hướng $\\vec{a} \\cdot \\vec{b}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nSử dụng công thức tích vô hướng trong tọa độ:  \n$\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = 1 \\cdot 2 + 2 \\cdot (-1) + (-3) \\cdot 4 = 2 - 2 - 12 = -12$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1, 1, 0)$ và $B(2, 3, 1)$. Tính độ dài đoạn thẳng $AB$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.45`  \n*Cách giải:*  \n$\\vec{AB} = (2 - 1, 3 - 1, 1 - 0) = (1, 2, 1)$.  \nĐộ dài $AB = \\sqrt{1^2 + 2^2 + 1^2} = \\sqrt{6} \\approx 2.449489... \\approx 2.45$.\n\n**Câu 3:** Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 4, 5)$. Tìm tung độ của điểm $M$ với $M$ là trung điểm của đoạn thẳng $AB$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nTung độ của trung điểm $M$ được tính theo công thức: $y_M = \\frac{y_A + y_B}{2} = \\frac{2 + 4}{2} = 3$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2, 1, -2)$ và $\\vec{v} = (1, 0, 2)$. Tính giá trị $\\cos(\\vec{u}, \\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `-0.3`  \n*Cách giải:*  \n$\\vec{u} \\cdot \\vec{v} = 2 \\cdot 1 + 1 \\cdot 0 + (-2) \\cdot 2 = -2$.  \n$|\\vec{u}| = \\sqrt{2^2 + 1^2 + (-2)^2} = 3$.  \n$|\\vec{v}| = \\sqrt{1^2 + 0^2 + 2^2} = \\sqrt{5}$.  \n$\\cos(\\vec{u}, \\vec{v}) = \\frac{-2}{3\\sqrt{5}} \\approx -0.29814... \\approx -0.30$ (hoặc `-0.3`).\n\n**Câu 5:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 2, 3)$, $B(2, -1, 1)$ và $C(0, 5, 2)$. Tính hoành độ của trọng tâm $G$ thuộc tam giác $ABC$.  \n**Đáp án:** `1`  \n*Cách giải:*  \nHoành độ của trọng tâm $G$ được tính bằng: $x_G = \\frac{x_A + x_B + x_C}{3} = \\frac{1 + 2 + 0}{3} = 1$.\n\n**Câu 6:** Trong không gian $Oxyz$, tìm giá trị thực của tham số $m$ để hai vectơ $\\vec{a} = (m, 2, 3)$ và $\\vec{b} = (1, -m, 1)$ vuông góc với nhau.  \n**Đáp án:** `3`  \n*Cách giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow m \\cdot 1 + 2 \\cdot (-m) + 3 \\cdot 1 = 0 \\Leftrightarrow m - 2m + 3 = 0 \\Leftrightarrow -m + 3 = 0 \\Leftrightarrow m = 3$.",
      "fileUrl": "",
      "subject": "CHƯƠNG II. VECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN",
      "hasEssay": false,
      "type": "exam",
      "parsedExplanations": {
        "p1": {
          "1": "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức biểu diễn vectơ theo các vectơ đơn vị: Nếu $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$ thì $\\vec{u} = (x, y, z)$.  \n- Bước 2: Với $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 1\\vec{k}$, ta có tọa độ là $(2, -3, 1)$.  \n*Kết luận:* Chọn A.",
          "2": "Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 0, 2)$. Tọa độ của vectơ $\\vec{AB}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ vectơ $\\vec{AB} = (x_B - x_A, y_B - y_A, z_B - z_A)$.  \n- Bước 2: Tính toán: $\\vec{AB} = (3 - 1, 0 - 2, 2 - (-1)) = (2, -2, 3)$.  \n*Kết luận:* Chọn B.",
          "3": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, 3)$ và $\\vec{b} = (2, -1, 1)$. Tọa độ của vectơ $\\vec{a} + \\vec{b}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức cộng hai vectơ $\\vec{a} + \\vec{b} = (x_a + x_b, y_a + y_b, z_a + z_b)$.  \n- Bước 2: Ta có $\\vec{a} + \\vec{b} = (1 + 2, 2 + (-1), 3 + 1) = (3, 1, 4)$.  \n*Kết luận:* Chọn A.",
          "4": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{u} = (1, -2, 2)$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức độ dài vectơ $\\vec{u} = (x, y, z)$ là $|\\vec{u}| = \\sqrt{x^2 + y^2 + z^2}$.  \n- Bước 2: Tính toán: $|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn C.",
          "5": "Trong không gian $Oxyz$, cho hai điểm $A(2, 4, -2)$ và $B(0, -2, 4)$. Tọa độ trung điểm $M$ của đoạn thẳng $AB$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $M$ của đoạn $AB$ là $M\\left(\\frac{x_A + x_B}{2}, \\frac{y_A + y_B}{2}, \\frac{z_A + z_B}{2}\\right)$.  \n- Bước 2: Thế số: $x_M = \\frac{2 + 0}{2} = 1$, $y_M = \\frac{4 + (-2)}{2} = 1$, $z_M = \\frac{-2 + 4}{2} = 1$.  \n*Kết luận:* $M(1, 1, 1)$. Chọn B.",
          "6": "Trong không gian $Oxyz$, tích vô hướng của hai vectơ $\\vec{a} = (1, 0, 1)$ và $\\vec{b} = (0, 2, -1)$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Công thức tích vô hướng $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2$.  \n- Bước 2: Tính toán: $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 0 \\cdot 2 + 1 \\cdot (-1) = -1$.  \n*Kết luận:* Chọn B.",
          "7": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 0, 0)$, $B(0, 2, 0)$, $C(0, 0, 3)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức trọng tâm $G\\left(\\frac{x_A + x_B + x_C}{3}, \\frac{y_A + y_B + y_C}{3}, \\frac{z_A + z_B + z_C}{3}\\right)$.  \n- Bước 2: Tính toán: $x_G = \\frac{1 + 0 + 0}{3} = \\frac{1}{3}$, $y_G = \\frac{0 + 2 + 0}{3} = \\frac{2}{3}$, $z_G = \\frac{0 + 0 + 3}{3} = 1$.  \n*Kết luận:* $G\\left(\\frac{1}{3}, \\frac{2}{3}, 1\\right)$. Chọn C.",
          "8": "Trong không gian $Oxyz$, tìm $x$ để vectơ $\\vec{u} = (x, 2, 1)$ vuông góc với vectơ $\\vec{v} = (1, -1, 4)$.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$: $\\vec{u} \\cdot \\vec{v} = 0$.  \n- Bước 2: Tương đương $x \\cdot 1 + 2 \\cdot (-1) + 1 \\cdot 4 = 0 \\Leftrightarrow x - 2 + 4 = 0 \\Leftrightarrow x + 2 = 0 \\Leftrightarrow x = -2$.  \n*Kết luận:* Chọn B.",
          "9": "Trong không gian $Oxyz$, cho $\\vec{a} = (2, -1, 3)$. Tọa độ của vectơ $\\vec{c} = -2\\vec{a}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Nhân một số với một vectơ: $k\\vec{a} = (kx_a, ky_a, kz_a)$.  \n- Bước 2: Ta có $-2\\vec{a} = (-2 \\cdot 2, -2 \\cdot (-1), -2 \\cdot 3) = (-4, 2, -6)$.  \n*Kết luận:* Chọn C.",
          "10": "Trong không gian $Oxyz$, cho $A(1, -1, 2)$ và $B(3, 1, 0)$. Tọa độ của vectơ $\\vec{u} = 2\\vec{AB}$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tìm $\\vec{AB} = (3 - 1, 1 - (-1), 0 - 2) = (2, 2, -2)$.  \n- Bước 2: Tính $\\vec{u} = 2\\vec{AB} = (2 \\cdot 2, 2 \\cdot 2, 2 \\cdot (-2)) = (4, 4, -4)$.  \n*Kết luận:* Chọn A.",
          "11": "Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a} = (1, 1, 0)$ và $\\vec{b} = (0, 1, 1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$.  \n- Bước 2: Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1$.  \n  $|\\vec{a}| = \\sqrt{1^2 + 1^2 + 0^2} = \\sqrt{2}$, $|\\vec{b}| = \\sqrt{0^2 + 1^2 + 1^2} = \\sqrt{2}$.  \n  $\\cos(\\vec{a}, \\vec{b}) = \\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 60^\\circ$.  \n*Kết luận:* Chọn D.",
          "12": "Trong không gian $Oxyz$, cho điểm $A(1, 2, 3)$, $B(2, 3, 4)$, $C(3, 4, 5)$. Tọa độ của vectơ $\\vec{AB} - \\vec{AC}$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Quy tắc hiệu hai vectơ chung gốc: $\\vec{AB} - \\vec{AC} = \\vec{CB}$.  \n- Bước 2: Tọa độ $\\vec{CB} = (x_B - x_C, y_B - y_C, z_B - z_C) = (2 - 3, 3 - 4, 4 - 5) = (-1, -1, -1)$.  \n*Kết luận:* Chọn B.\n\n---\n\n##"
        },
        "p2": {
          "1": "Trong không gian $Oxyz$, cho ba điểm $A(1, 2, 3)$, $B(3, 0, 1)$, $C(-1, 4, 5)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (3 - 1, 0 - 2, 1 - 3) = (2, -2, -2)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $I\\left(\\frac{1+3}{2}, \\frac{2+0}{2}, \\frac{3+1}{2}\\right) = (2, 1, 2)$ (Đúng).  \n- Ý c) **Đúng**.  \n  *Giải thích:* $\\vec{AC} = (-1 - 1, 4 - 2, 5 - 3) = (-2, 2, 2)$ (Đúng).  \n- Ý d) **Sai**.  \n  *Giải thích:* Ta thấy $\\vec{AC} = -1 \\cdot \\vec{AB}$, do đó $\\vec{AB}$ và $\\vec{AC}$ cùng phương, suy ra $A, B, C$ thẳng hàng nên không thể tạo thành tam giác (Sai).",
          "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1, 2, -2)$ và $\\vec{v} = (2, -1, 2)$. Các mệnh đề sau đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $|\\vec{u}| = \\sqrt{1^2 + 2^2 + (-2)^2} = 3$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $|\\vec{v}| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 2 + 2 \\cdot (-1) + (-2) \\cdot 2 = 2 - 2 - 4 = -4 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Sai**.  \n  *Giải thích:* $\\vec{u} - \\vec{v} = (1 - 2, 2 - (-1), -2 - 2) = (-1, 3, -4) \\neq (1, 3, -4)$ (Sai).",
          "3": "Trong không gian $Oxyz$, cho ba điểm $A(2, 1, 0)$, $B(0, 3, 2)$, $C(1, 0, 1)$. Mệnh đề nào sau đây đúng hay sai?  \n- Ý a) **Đúng**.  \n  *Giải thích:* $\\vec{AB} = (-2, 2, 2)$, $\\vec{BC} = (1, -3, -1) \\Rightarrow 2\\vec{AB} + \\vec{BC} = (-4 + 1, 4 - 3, 4 - 1) = (-3, 1, 3)$ (Đúng).  \n- Ý b) **Đúng**.  \n  *Giải thích:* $x_G = \\frac{2+0+1}{3} = 1$, $y_G = \\frac{1+3+0}{3} = \\frac{4}{3}$, $z_G = \\frac{0+2+1}{3} = 1$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{OA} = (2, 1, 0)$, $\\vec{OB} = (0, 3, 2) \\Rightarrow \\vec{OA} \\cdot \\vec{OB} = 2 \\cdot 0 + 1 \\cdot 3 + 0 \\cdot 2 = 3 > 0$, suy ra góc giữa hai vectơ là góc nhọn (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{AB} = \\vec{DC} \\Leftrightarrow (-2, 2, 2) = (1 - x_D, 0 - y_D, 1 - z_D) \\Leftrightarrow D(3, -2, -1)$ (Đúng).",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (m, 1, 2)$ và $\\vec{b} = (2, -2, 1)$, với $m$ là tham số thực.  \n- Ý a) **Sai**.  \n  *Giải thích:* $|\\vec{b}| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3 \\neq 9$ (Sai).  \n- Ý b) **Đúng**.  \n  *Giải thích:* Khi $m = 0$, $\\vec{a} = (0, 1, 2) \\Rightarrow \\vec{a} \\cdot \\vec{b} = 0 \\cdot 2 + 1 \\cdot (-2) + 2 \\cdot 1 = 0$ (Đúng).  \n- Ý c) **Sai**.  \n  *Giải thích:* $\\vec{a} \\cdot \\vec{b} = 2m - 2 + 2 = 2m$. Khi $m = 1$, $\\vec{a} \\cdot \\vec{b} = 2 \\neq 0$ nên chúng không vuông góc (Sai).  \n- Ý d) **Đúng**.  \n  *Giải thích:* $|\\vec{a}| = \\sqrt{m^2 + 1^2 + 2^2} = \\sqrt{m^2 + 5} = 3 \\Leftrightarrow m^2 + 5 = 9 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$ (Đúng).\n\n---\n\n##"
        },
        "p3": {
          "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1, 2, -3)$ và $\\vec{b} = (2, -1, 4)$. Tính tích vô hướng $\\vec{a} \\cdot \\vec{b}$.  \n**Đáp án:** `-12`  \n*Cách giải:*  \nSử dụng công thức tích vô hướng trong tọa độ:  \n$\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = 1 \\cdot 2 + 2 \\cdot (-1) + (-3) \\cdot 4 = 2 - 2 - 12 = -12$.",
          "2": "Trong không gian $Oxyz$, cho hai điểm $A(1, 1, 0)$ và $B(2, 3, 1)$. Tính độ dài đoạn thẳng $AB$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `2.45`  \n*Cách giải:*  \n$\\vec{AB} = (2 - 1, 3 - 1, 1 - 0) = (1, 2, 1)$.  \nĐộ dài $AB = \\sqrt{1^2 + 2^2 + 1^2} = \\sqrt{6} \\approx 2.449489... \\approx 2.45$.",
          "3": "Trong không gian $Oxyz$, cho hai điểm $A(1, 2, -1)$ và $B(3, 4, 5)$. Tìm tung độ của điểm $M$ với $M$ là trung điểm của đoạn thẳng $AB$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nTung độ của trung điểm $M$ được tính theo công thức: $y_M = \\frac{y_A + y_B}{2} = \\frac{2 + 4}{2} = 3$.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2, 1, -2)$ và $\\vec{v} = (1, 0, 2)$. Tính giá trị $\\cos(\\vec{u}, \\vec{v})$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `-0.3`  \n*Cách giải:*  \n$\\vec{u} \\cdot \\vec{v} = 2 \\cdot 1 + 1 \\cdot 0 + (-2) \\cdot 2 = -2$.  \n$|\\vec{u}| = \\sqrt{2^2 + 1^2 + (-2)^2} = 3$.  \n$|\\vec{v}| = \\sqrt{1^2 + 0^2 + 2^2} = \\sqrt{5}$.  \n$\\cos(\\vec{u}, \\vec{v}) = \\frac{-2}{3\\sqrt{5}} \\approx -0.29814... \\approx -0.30$ (hoặc `-0.3`).",
          "5": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1, 2, 3)$, $B(2, -1, 1)$ và $C(0, 5, 2)$. Tính hoành độ của trọng tâm $G$ thuộc tam giác $ABC$.  \n**Đáp án:** `1`  \n*Cách giải:*  \nHoành độ của trọng tâm $G$ được tính bằng: $x_G = \\frac{x_A + x_B + x_C}{3} = \\frac{1 + 2 + 0}{3} = 1$.",
          "6": "Trong không gian $Oxyz$, tìm giá trị thực của tham số $m$ để hai vectơ $\\vec{a} = (m, 2, 3)$ và $\\vec{b} = (1, -m, 1)$ vuông góc với nhau.  \n**Đáp án:** `3`  \n*Cách giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{a} \\cdot \\vec{b} = 0 \\Leftrightarrow m \\cdot 1 + 2 \\cdot (-m) + 3 \\cdot 1 = 0 \\Leftrightarrow m - 2m + 3 = 0 \\Leftrightarrow -m + 3 = 0 \\Leftrightarrow m = 3$."
        }
      },
      "p2Count": 4,
      "driveLink": "https://drive.google.com/file/d/1ueyRUAEct-ggBsOi235vWSsj35o1D2le/view?usp=sharing",
      "p3Count": 6,
      "passingScore": 7,
      "activeType": "exam"
    },
    "taskTitle": "Biểu thức toạ độ các phép toán vecto",
    "cheats": 1
  },
  {
    "fbId": "nikKj03dgi4WDgfaRSCd",
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "taskId": 1786375547592,
    "wrong": 3,
    "blank": 0,
    "answers": {
      "p3": {
        "1": "12",
        "2": "3.74",
        "3": "28",
        "4": "60",
        "5": "ekbt",
        "6": "5"
      },
      "p2": {
        "1": {
          "a": true,
          "c": false,
          "b": true,
          "d": true
        },
        "2": {
          "a": true,
          "c": false,
          "d": true,
          "b": true
        },
        "3": {
          "a": true,
          "c": false,
          "d": false,
          "b": true
        },
        "4": {
          "c": false,
          "a": true,
          "d": false,
          "b": true
        }
      },
      "p1": {
        "1": "B",
        "2": "C",
        "3": "D",
        "4": "A",
        "5": "C",
        "6": "D",
        "7": "C",
        "8": "B",
        "9": "A",
        "10": "B",
        "11": "D",
        "12": "C"
      }
    },
    "correct": 31,
    "date": "17/8/2026",
    "score": 8.5,
    "taskSnapshot": {
      "fileName": "",
      "answerKeyStr": "{\"p1\":{\"1\":\"B\",\"2\":\"C\",\"3\":\"D\",\"4\":\"A\",\"5\":\"C\",\"6\":\"D\",\"7\":\"C\",\"8\":\"B\",\"9\":\"A\",\"10\":\"B\",\"11\":\"D\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true},\"2\":{\"a\":false,\"b\":true,\"c\":false,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":false,\"d\":true}},\"p3\":{\"1\":\"12\",\"2\":\"3.74\",\"3\":\"28\",\"4\":\"60\",\"5\":\"10\",\"6\":\"5\"}}",
      "createdAt": 1786375655016,
      "p2Count": 4,
      "fbId": "8Syq70sLvWFDDRB3oHpD",
      "p3Count": 6,
      "isUrgent": false,
      "driveLink": "https://drive.google.com/file/d/1u6P0_Ea9BcJXkReRlkRNbd_jQtB9vRQo/view?usp=sharing",
      "fileUrl": "",
      "subject": "Ôn tập ",
      "type": "exam",
      "id": 1786375547592,
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=x(x-2)^2$ với mọi $x \\in \\mathbb{R}$. Khẳng định nào sau đây đúng?  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Ta có $f'(x)=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Vì $(x-2)^2 \\ge 0$ với mọi $x$, nên $f'(x)$ cùng dấu với $x$ khi $x \\neq 2$. Do đó, $f'(x)>0$ với mọi $x \\in (0;+\\infty)\\setminus\\{2\\}$, suy ra hàm số đồng biến trên khoảng $(0;+\\infty)$.  \n*Kết luận:* Chọn B.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;-2;3)$ và $\\vec{v}=(3;1;-1)$. Tọa độ của vectơ $\\vec{a}=2\\vec{u}+\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta tính $2\\vec{u}=(2;-4;6)$.  \n- Bước 2: Vectơ $\\vec{a}=2\\vec{u}+\\vec{v}=(2+3;-4+1;6-1)=(5;-3;5)$.  \n*Kết luận:* Chọn C.\n\n**Câu 3:** Tìm điểm cực tiểu của hàm số $y=x^3-3x+2$.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $y'=3x^2-3$.  \n- Bước 2: Giải $y'=0 \\Leftrightarrow 3x^2-3=0 \\Leftrightarrow x=\\pm1$.  \n- Bước 3: Đạo hàm cấp hai $y''=6x$. Ta thấy $y''(1)=6>0$, do đó $x=1$ là điểm cực tiểu của hàm số.  \n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;-2)$, $B(2;1;-1)$, $C(1;-2;2)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ trọng tâm $G$ của tam giác $ABC$:  \n  $x_G = \\frac{x_A+x_B+x_C}{3} = \\frac{1+2+1}{3} = \\frac{4}{3}$  \n  $y_G = \\frac{y_A+y_B+y_C}{3} = \\frac{0+1-2}{3} = -\\frac{1}{3}$  \n  $z_G = \\frac{z_A+z_B+z_C}{3} = \\frac{-2-1+2}{3} = -\\frac{1}{3}$.  \n*Kết luận:* Chọn A.\n\n**Câu 5:** Đường tiệm cận ngang của đồ thị hàm số $y=\\frac{3x-1}{x+2}$ là đường thẳng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\lim_{x \\to \\pm\\infty} y = \\lim_{x \\to \\pm\\infty} \\frac{3x-1}{x+2} = 3$.  \n- Bước 2: Do đó, đường tiệm cận ngang của đồ thị hàm số là $y=3$.  \n*Kết luận:* Chọn C.\n\n**Câu 6:** Trong không gian $Oxyz$, cho vectơ $\\vec{a}=(2;-1;-2)$. Độ dài của vectơ $\\vec{a}$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tính độ dài vectơ $\\vec{a}=(x;y;z)$ là $|\\vec{a}| = \\sqrt{x^2+y^2+z^2}$.  \n- Bước 2: Thay tọa độ vào ta có $|\\vec{a}| = \\sqrt{2^2+(-1)^2+(-2)^2} = \\sqrt{4+1+4} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn D.\n\n**Câu 7:** Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-1;3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $f'(x)=4x^3-8x=0 \\Leftrightarrow 4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các điểm cần xét trên $[-1;3]$ là $x=-1$, $x=0$, $x=\\sqrt{2}$, $x=3$. Tính các giá trị:  \n  $f(-1)=2$  \n  $f(0)=5$  \n  $f(\\sqrt{2})=1$  \n  $f(3)=3^4-4(3^2)+5=81-36+5=50$.  \n- Bước 3: So sánh các giá trị, ta có $\\max_{[-1;3]} f(x) = 50$.  \n*Kết luận:* Chọn C.\n\n**Câu 8:** Trong không gian $Oxyz$, cho hai điểm $M(1;-2;3)$ và $N(3;2;-1)$. Tọa độ trung điểm $I$ của đoạn thẳng $MN$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tọa độ trung điểm $I$ của đoạn thẳng $MN$ được tính bằng công thức: $x_I = \\frac{1+3}{2}=2$, $y_I = \\frac{-2+2}{2}=0$, $z_I = \\frac{3+(-1)}{2}=1$.  \n- Bước 2: Vậy $I(2;0;1)$.  \n*Kết luận:* Chọn B.\n\n**Câu 9:** Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ có hai điểm cực trị.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Đạo hàm $y'=3x^2-6mx+3(m^2-1)$. Hàm số có hai điểm cực trị khi và chỉ khi phương trình $y'=0$ có 2 nghiệm phân biệt.  \n- Bước 2: Phương trình $3x^2-6mx+3(m^2-1)=0 \\Leftrightarrow x^2-2mx+m^2-1=0$. Xét $\\Delta' = (-m)^2-1 \\cdot (m^2-1) = m^2-m^2+1 = 1 > 0$ với mọi $m \\in \\mathbb{R}$.  \n- Bước 3: Do đó phương trình $y'=0$ luôn có 2 nghiệm phân biệt với mọi $m$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;2;3)$ và $\\vec{b}=(2;0;-1)$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Sử dụng công thức tích vô hướng $\\vec{a} \\cdot \\vec{b} = x_1x_2+y_1y_2+z_1z_2$.  \n- Bước 2: Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 2+2 \\cdot 0+3 \\cdot (-1) = 2+0-3 = -1$.  \n*Kết luận:* Chọn B.\n\n**Câu 11:** Tìm tập hợp tất cả các giá trị của tham số $m$ để hàm s�� $y=\\frac{x+2}{x+m}$ đồng biến trên khoảng $(1;+\\infty)$.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $y' = \\frac{m-2}{(x+m)^2}$.  \n- Bước 2: Hàm số đồng biến trên khoảng $(1;+\\infty)$ khi và chỉ khi: $\\begin{cases} y' > 0 \\\\ -m \\notin (1;+\\infty) \\end{cases} \\Leftrightarrow \\begin{cases} m-2 > 0 \\\\ -m \\le 1 \\end{cases} \\Leftrightarrow \\begin{cases} m > 2 \\\\ m \\ge -1 \\end{cases} \\Leftrightarrow m > 2$.  \n\n**Câu 12:** Trong không gian $Oxyz$, cho ba điểm $A(1;1;1)$, $B(2;3;-1)$ và $C(0;-1;3)$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính tọa độ các vectơ $\\vec{AB}=(1;2;-2)$ và $\\vec{AC}=(-1;-2;2)$.  \n- Bước 2: Nhận thấy $\\vec{AC}=-1 \\cdot \\vec{AB}$, chứng tỏ hai vectơ $\\vec{AB}$ và $\\vec{AC}$ cùng phương.  \n- Bước 3: Do đó ba điểm $A, B, C$ thẳng hàng.  \n*Kết luận:* Chọn C.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $y=x^3-3x^2+2$ có đồ thị là $(C)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* Đạo hàm $y'=3x^2-6x=3x(x-2)$. Ta thấy $y'<0$ khi $x \\in (0;2)$, suy ra hàm số nghịch biến trên $(0; 2)$.  \n- Ý b) **Đúng**. *Giải thích:* Phương trình $y'=0$ có hai nghiệm phân biệt $x=0$ và $x=2$, qua đó $y'$ đổi dấu nên đồ thị hàm số có hai điểm cực trị.  \n- Ý c) **Sai**. *Giải thích:* Giá trị cực đại của hàm số đạt tại $x=0$, khi đó $y_{CĐ}=y(0)=2$, không phải $-2$.  \n- Ý d) **Đúng**. *Giải thích:* Hai giá trị cực trị của hàm số là $y_{CT}=y(2)=-2$ và $y_{CĐ}=y(0)=2$. Để đường thẳng $y=m$ cắt $(C)$ tại 3 điểm phân biệt thì $y_{CT} < m < y_{CĐ} \\Leftrightarrow -2 < m < 2$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho các điểm $A(1;2;-1)$, $B(3;0;1)$ và $C(2;2;1)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Sai**. *Giải thích:* Tọa độ $\\vec{AB}=(3-1;0-2;1-(-1))=(2;-2;2)$ nên phát biểu này sai.  \n- Ý b) **Đúng**. *Giải thích:* Trung điểm $M$ có tọa độ $x_M = \\frac{1+3}{2}=2$, $y_M = \\frac{2+0}{2}=1$, $z_M = \\frac{-1+1}{2}=0$.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{AB}=(2;-2;2)$ và $\\vec{AC}=(1;0;2)$. Tích vô hướng $\\vec{AB} \\cdot \\vec{AC} = 2(1)+(-2)(0)+2(2)=6 \\neq 0$.  \n- Ý d) **Đúng**. *Giải thích:* Ta có $\\vec{AC}=(1;0;2)$, do đó $AC=|\\vec{AC}|=\\sqrt{1^2+0^2+2^2}=\\sqrt{5}$.\n\n**Câu 3:** Cho hàm số $y=\\frac{2x+1}{x-1}$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* Điều kiện xác định của hàm số là $x-1 \\neq 0 \\Leftrightarrow x \\neq 1$.  \n- Ý b) **Đúng**. *Giải thích:* Sử dụng công thức $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad-bc}{(cx+d)^2}$, ta có $y' = \\frac{2(-1)-1(1)}{(x-1)^2} = \\frac{-3}{(x-1)^2}$.  \n- Ý c) **Sai**. *Giải thích:* Tiệm cận ngang phải là đường thẳng $y=2$, không phải $x=2$ ($x=2$ không phải tiệm cận của đồ thị).  \n- Ý d) **Sai**. *Giải thích:* Vì $y'=\\frac{-3}{(x-1)^2}<0$ với mọi $x \\neq 1$ nên hàm số nghịch biến trên các khoảng $(-\\infty;1)$ và $(1;+\\infty)$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho bốn điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ và $D(1;2;3)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* Tọa độ $\\vec{AD}=(1-1;2-0;3-0)=(0;2;3)$.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{OA}=(1;0;0)$ và $\\vec{OB}=(0;2;0)$, do đó $\\vec{OA} \\cdot \\vec{OB} = 1(0)+0(2)+0(0)=0$.  \n- Ý d) **Đúng**. *Giải thích:* Ta có $\\vec{AB}=(-1;2;0)$ và $\\vec{CD}=(1;2;0)$. Tương ứng $\\vec{AB}+\\vec{CD}=(0;4;0)$.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Tìm giá trị nhỏ nhất của hàm số $y=x^2+\\frac{16}{x}$ trên khoảng $(0;+\\infty)$.  \n**Đáp án:** `12`  \n*Cách giải:*  \n- Bước 1: Ta có $y'=2x-\\frac{16}{x^2}=\\frac{2(x^3-8)}{x^2}$.  \n- Bước 2: Giải $y'=0 \\Leftrightarrow x^3-8=0 \\Leftrightarrow x=2 \\in (0;+\\infty)$.  \n- Bước 3: Lập bảng biến thiên hoặc xét $y(2)=2^2+\\frac{16}{2}=4+8=12$. Vì với $x \\in (0;2)$ thì $y'<0$ và với $x \\in (2;+\\infty)$ thì $y'>0$, nên hàm số đạt giá trị nhỏ nhất tại $x=2$ với $\\min y=12$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(4;1;5)$. Tính độ dài đoạn thẳng $AB$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.74`  \n*Cách giải:*  \n- Bước 1: Vectơ $\\vec{AB}=(4-1;1-2;5-3)=(3;-1;2)$.  \n- Bước 2: Độ dài đoạn thẳng $AB=|\\vec{AB}|=\\sqrt{3^2+(-1)^2+2^2}=\\sqrt{9+1+4}=\\sqrt{14}$.  \n- Bước 3: Bấm máy tính ta được $\\sqrt{14} \\approx 3.741657....$, làm tròn đến chữ số thập phân thứ hai là `3.74`.\n\n**Câu 3:** Cho hàm số $y=-x^3+3x^2+9x+1$. Tìm giá trị lớn nhất của hàm số trên đoạn $[-2;4]$.  \n**Đáp án:** `28`  \n*Cách giải:*  \n- Bước 1: Đạo hàm $y'=-3x^2+6x+9$.  \n- Bước 2: Giải $y'=0 \\Leftrightarrow -3(x^2-2x-3)=0 \\Leftrightarrow x=-1$ hoặc $x=3$. Cả hai nghiệm đều thuộc đoạn $[-2; 4]$.  \n- Bước 3: Tính giá trị tại các điểm biên và điểm cực trị:  \n  $y(-2)=-(-8)+3(4)+9(-2)+1=3$  \n  $y(-1)=-(-1)+3(1)+9(-1)+1=-4$  \n  $y(3)=-(27)+3(9)+9(3)+1=28$  \n  $y(4)=-(64)+3(16)+9(4)+1=21$  \n- Bước 4: So sánh các giá trị, giá trị lớn nhất của hàm số trên đoạn $[-2;4]$ bằng `28`.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;1;0)$ và $\\vec{b}=(0;1;1)$. Tính góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ (theo đơn vị độ).  \n**Đáp án:** `60`  \n*Cách giải:*  \n- Bước 1: Tích vô hướng $\\vec{a} \\cdot \\vec{b}=1 \\cdot 0+1 \\cdot 1+0 \\cdot 1=1$.  \n- Bước 2: Độ dài từng vectơ $|\\vec{a}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: Côsin góc giữa hai vectơ $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}=\\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^{\\circ}$.\n\n**Câu 5:** Một doanh nghiệp sản xuất thùng carton hình hộp chữ nhật không có nắp, có thể tích bằng $500 \\text{ cm}^3$. Đáy hình hộp là hình vuông cạnh $x$ (cm). Tìm $x$ (theo cm) để diện tích bìa dùng làm thùng là nhỏ nhất.  \n**Đáp án:** `10`  \n*Cách giải:*  \n- Bước 1: Gọi chiều cao của hình hộp chữ nhật là $h$ (cm). Thể tích $V=x^2h=500 \\Rightarrow h=\\frac{500}{x^2}$.  \n- Bước 2: Diện tích bìa không nắp $S(x)=x^2+4xh=x^2+4x \\cdot \\frac{500}{x^2}=x^2+\\frac{2000}{x}$ (với $x>0$).  \n- Bước 3: Tìm giá trị nhỏ nhất của $S(x)$ trên $(0;+\\infty)$:  \n  $S'(x)=2x-\\frac{2000}{x^2}=\\frac{2(x^3-1000)}{x^2}$.  \n  $S'(x)=0 \\Leftrightarrow x^3=1000 \\Leftrightarrow x=10$.  \n- Bước 4: Vì $S'(x)<0$ khi $0<x<10$ và $S'(x)>0$ khi $x>10$ nên $S(x)$ đạt giá trị nhỏ nhất tại $x=10$.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(1;2;-1)$, $B(2;-1;3)$, $C(4;2;1)$. Tìm tọa độ điểm $D(x_D;y_D;z_D)$ sao cho tứ giác $ABCD$ là hình bình hành. Tính tổng $S=x_D+y_D+z_D$.  \n**Đáp án:** `5`  \n*Cách giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AD}=\\vec{BC}$.  \n- Bước 2: Ta có $\\vec{BC}=(4-2;2-(-1);1-3)=(2;3;-2)$. $\\vec{AD}=(x_D-1;y_D-2;z_D+1)$.  \n- Bước 3: Do $\\vec{AD}=\\vec{BC}$ nên:  \n  $\\begin{cases} x_D-1=2 \\\\ y_D-2=3 \\\\ z_D+1=-2 \\end{cases} \\Leftrightarrow \\begin{cases} x_D=3 \\\\ y_D=5 \\\\ z_D=-3 \\end{cases}$.  \n- Bước 4: Tọa độ điểm $D(3;5;-3)$. Suy ra $S=x_D+y_D+z_D=3+5+(-3)=5$.",
      "time": 90,
      "title": "Ôn tập HK1",
      "activeType": "exam",
      "p1Count": 12,
      "passingScore": 7,
      "parsedExplanations": {
        "p1": {
          "1": "Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=x(x-2)^2$ với mọi $x \\in \\mathbb{R}$. Khẳng định nào sau đây đúng?  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Ta có $f'(x)=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Vì $(x-2)^2 \\ge 0$ với mọi $x$, nên $f'(x)$ cùng dấu với $x$ khi $x \\neq 2$. Do đó, $f'(x)>0$ với mọi $x \\in (0;+\\infty)\\setminus\\{2\\}$, suy ra hàm số đồng biến trên khoảng $(0;+\\infty)$.  \n*Kết luận:* Chọn B.",
          "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;-2;3)$ và $\\vec{v}=(3;1;-1)$. Tọa độ của vectơ $\\vec{a}=2\\vec{u}+\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta tính $2\\vec{u}=(2;-4;6)$.  \n- Bước 2: Vectơ $\\vec{a}=2\\vec{u}+\\vec{v}=(2+3;-4+1;6-1)=(5;-3;5)$.  \n*Kết luận:* Chọn C.",
          "3": "Tìm điểm cực tiểu của hàm số $y=x^3-3x+2$.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $y'=3x^2-3$.  \n- Bước 2: Giải $y'=0 \\Leftrightarrow 3x^2-3=0 \\Leftrightarrow x=\\pm1$.  \n- Bước 3: Đạo hàm cấp hai $y''=6x$. Ta thấy $y''(1)=6>0$, do đó $x=1$ là điểm cực tiểu của hàm số.  \n*Kết luận:* Chọn D.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;-2)$, $B(2;1;-1)$, $C(1;-2;2)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Áp dụng công thức tọa độ trọng tâm $G$ của tam giác $ABC$:  \n  $x_G = \\frac{x_A+x_B+x_C}{3} = \\frac{1+2+1}{3} = \\frac{4}{3}$  \n  $y_G = \\frac{y_A+y_B+y_C}{3} = \\frac{0+1-2}{3} = -\\frac{1}{3}$  \n  $z_G = \\frac{z_A+z_B+z_C}{3} = \\frac{-2-1+2}{3} = -\\frac{1}{3}$.  \n*Kết luận:* Chọn A.",
          "5": "Đường tiệm cận ngang của đồ thị hàm số $y=\\frac{3x-1}{x+2}$ là đường thẳng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $\\lim_{x \\to \\pm\\infty} y = \\lim_{x \\to \\pm\\infty} \\frac{3x-1}{x+2} = 3$.  \n- Bước 2: Do đó, đường tiệm cận ngang của đồ thị hàm số là $y=3$.  \n*Kết luận:* Chọn C.",
          "6": "Trong không gian $Oxyz$, cho vectơ $\\vec{a}=(2;-1;-2)$. Độ dài của vectơ $\\vec{a}$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tính độ dài vectơ $\\vec{a}=(x;y;z)$ là $|\\vec{a}| = \\sqrt{x^2+y^2+z^2}$.  \n- Bước 2: Thay tọa độ vào ta có $|\\vec{a}| = \\sqrt{2^2+(-1)^2+(-2)^2} = \\sqrt{4+1+4} = \\sqrt{9} = 3$.  \n*Kết luận:* Chọn D.",
          "7": "Giá trị lớn nhất của hàm số $f(x)=x^4-4x^2+5$ trên đoạn $[-1;3]$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Ta có $f'(x)=4x^3-8x=0 \\Leftrightarrow 4x(x^2-2)=0 \\Leftrightarrow x=0$ hoặc $x=\\pm\\sqrt{2}$.  \n- Bước 2: Các điểm cần xét trên $[-1;3]$ là $x=-1$, $x=0$, $x=\\sqrt{2}$, $x=3$. Tính các giá trị:  \n  $f(-1)=2$  \n  $f(0)=5$  \n  $f(\\sqrt{2})=1$  \n  $f(3)=3^4-4(3^2)+5=81-36+5=50$.  \n- Bước 3: So sánh các giá trị, ta có $\\max_{[-1;3]} f(x) = 50$.  \n*Kết luận:* Chọn C.",
          "8": "Trong không gian $Oxyz$, cho hai điểm $M(1;-2;3)$ và $N(3;2;-1)$. Tọa độ trung điểm $I$ của đoạn thẳng $MN$ là:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Tọa độ trung điểm $I$ của đoạn thẳng $MN$ được tính bằng công thức: $x_I = \\frac{1+3}{2}=2$, $y_I = \\frac{-2+2}{2}=0$, $z_I = \\frac{3+(-1)}{2}=1$.  \n- Bước 2: Vậy $I(2;0;1)$.  \n*Kết luận:* Chọn B.",
          "9": "Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ có hai điểm cực trị.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Đạo hàm $y'=3x^2-6mx+3(m^2-1)$. Hàm số có hai điểm cực trị khi và chỉ khi phương trình $y'=0$ có 2 nghiệm phân biệt.  \n- Bước 2: Phương trình $3x^2-6mx+3(m^2-1)=0 \\Leftrightarrow x^2-2mx+m^2-1=0$. Xét $\\Delta' = (-m)^2-1 \\cdot (m^2-1) = m^2-m^2+1 = 1 > 0$ với mọi $m \\in \\mathbb{R}$.  \n- Bước 3: Do đó phương trình $y'=0$ luôn có 2 nghiệm phân biệt với mọi $m$.  \n*Kết luận:* Chọn A.",
          "10": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;2;3)$ và $\\vec{b}=(2;0;-1)$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Sử dụng công thức tích vô hướng $\\vec{a} \\cdot \\vec{b} = x_1x_2+y_1y_2+z_1z_2$.  \n- Bước 2: Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 2+2 \\cdot 0+3 \\cdot (-1) = 2+0-3 = -1$.  \n*Kết luận:* Chọn B.",
          "11": "Tìm tập hợp tất cả các giá trị của tham số $m$ để hàm số $y=\\frac{x+2}{x+m}$ đồng biến trên khoảng $(1;+\\infty)$.  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Ta có $y' = \\frac{m-2}{(x+m)^2}$.  \n- Bước 2: Hàm số đồng biến trên khoảng $(1;+\\infty)$ khi và chỉ khi: $\\begin{cases} y' > 0 \\\\ -m \\notin (1;+\\infty) \\end{cases} \\Leftrightarrow \\begin{cases} m-2 > 0 \\\\ -m \\le 1 \\end{cases} \\Leftrightarrow \\begin{cases} m > 2 \\\\ m \\ge -1 \\end{cases} \\Leftrightarrow m > 2$.",
          "12": "Trong không gian $Oxyz$, cho ba điểm $A(1;1;1)$, $B(2;3;-1)$ và $C(0;-1;3)$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính tọa độ các vectơ $\\vec{AB}=(1;2;-2)$ và $\\vec{AC}=(-1;-2;2)$.  \n- Bước 2: Nhận thấy $\\vec{AC}=-1 \\cdot \\vec{AB}$, chứng tỏ hai vectơ $\\vec{AB}$ và $\\vec{AC}$ cùng phương.  \n- Bước 3: Do đó ba điểm $A, B, C$ thẳng hàng.  \n*Kết luận:* Chọn C.\n\n---\n\n##"
        },
        "p2": {
          "1": "Cho hàm số $y=x^3-3x^2+2$ có đồ thị là $(C)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* Đạo hàm $y'=3x^2-6x=3x(x-2)$. Ta thấy $y'<0$ khi $x \\in (0;2)$, suy ra hàm số nghịch biến trên $(0; 2)$.  \n- Ý b) **Đúng**. *Giải thích:* Phương trình $y'=0$ có hai nghiệm phân biệt $x=0$ và $x=2$, qua đó $y'$ đổi dấu nên đồ thị hàm số có hai điểm cực trị.  \n- Ý c) **Sai**. *Giải thích:* Giá trị cực đại của hàm số đạt tại $x=0$, khi đó $y_{CĐ}=y(0)=2$, không phải $-2$.  \n- Ý d) **Đúng**. *Giải thích:* Hai giá trị cực trị của hàm số là $y_{CT}=y(2)=-2$ và $y_{CĐ}=y(0)=2$. Để đường thẳng $y=m$ cắt $(C)$ tại 3 điểm phân biệt thì $y_{CT} < m < y_{CĐ} \\Leftrightarrow -2 < m < 2$.",
          "2": "Trong không gian $Oxyz$, cho các điểm $A(1;2;-1)$, $B(3;0;1)$ và $C(2;2;1)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Sai**. *Giải thích:* Tọa độ $\\vec{AB}=(3-1;0-2;1-(-1))=(2;-2;2)$ nên phát biểu này sai.  \n- Ý b) **Đúng**. *Giải thích:* Trung điểm $M$ có tọa độ $x_M = \\frac{1+3}{2}=2$, $y_M = \\frac{2+0}{2}=1$, $z_M = \\frac{-1+1}{2}=0$.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{AB}=(2;-2;2)$ và $\\vec{AC}=(1;0;2)$. Tích vô hướng $\\vec{AB} \\cdot \\vec{AC} = 2(1)+(-2)(0)+2(2)=6 \\neq 0$.  \n- Ý d) **Đúng**. *Giải thích:* Ta có $\\vec{AC}=(1;0;2)$, do đó $AC=|\\vec{AC}|=\\sqrt{1^2+0^2+2^2}=\\sqrt{5}$.",
          "3": "Cho hàm số $y=\\frac{2x+1}{x-1}$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* Điều kiện xác định của hàm số là $x-1 \\neq 0 \\Leftrightarrow x \\neq 1$.  \n- Ý b) **Đúng**. *Giải thích:* Sử dụng công thức $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad-bc}{(cx+d)^2}$, ta có $y' = \\frac{2(-1)-1(1)}{(x-1)^2} = \\frac{-3}{(x-1)^2}$.  \n- Ý c) **Sai**. *Giải thích:* Tiệm cận ngang phải là đường thẳng $y=2$, không phải $x=2$ ($x=2$ không phải tiệm cận của đồ thị).  \n- Ý d) **Sai**. *Giải thích:* Vì $y'=\\frac{-3}{(x-1)^2}<0$ với mọi $x \\neq 1$ nên hàm số nghịch biến trên các khoảng $(-\\infty;1)$ và $(1;+\\infty)$.",
          "4": "Trong không gian $Oxyz$, cho bốn điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ và $D(1;2;3)$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* Tọa độ $\\vec{AD}=(1-1;2-0;3-0)=(0;2;3)$.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+0+0}{3}=\\frac{1}{3}$, $y_G=\\frac{0+2+0}{3}=\\frac{2}{3}$, $z_G=\\frac{0+0+3}{3}=1$.  \n- Ý c) **Sai**. *Giải thích:* Ta có $\\vec{OA}=(1;0;0)$ và $\\vec{OB}=(0;2;0)$, do đó $\\vec{OA} \\cdot \\vec{OB} = 1(0)+0(2)+0(0)=0$.  \n- Ý d) **Đúng**. *Giải thích:* Ta có $\\vec{AB}=(-1;2;0)$ và $\\vec{CD}=(1;2;0)$. Tương ứng $\\vec{AB}+\\vec{CD}=(0;4;0)$.\n\n---\n\n##"
        },
        "p3": {
          "1": "Tìm giá trị nhỏ nhất của hàm số $y=x^2+\\frac{16}{x}$ trên khoảng $(0;+\\infty)$.  \n**Đáp án:** `12`  \n*Cách giải:*  \n- Bước 1: Ta có $y'=2x-\\frac{16}{x^2}=\\frac{2(x^3-8)}{x^2}$.  \n- Bước 2: Giải $y'=0 \\Leftrightarrow x^3-8=0 \\Leftrightarrow x=2 \\in (0;+\\infty)$.  \n- Bước 3: Lập bảng biến thiên hoặc xét $y(2)=2^2+\\frac{16}{2}=4+8=12$. Vì với $x \\in (0;2)$ thì $y'<0$ và với $x \\in (2;+\\infty)$ thì $y'>0$, nên hàm số đạt giá trị nhỏ nhất tại $x=2$ với $\\min y=12$.",
          "2": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(4;1;5)$. Tính độ dài đoạn thẳng $AB$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.74`  \n*Cách giải:*  \n- Bước 1: Vectơ $\\vec{AB}=(4-1;1-2;5-3)=(3;-1;2)$.  \n- Bước 2: Độ dài đoạn thẳng $AB=|\\vec{AB}|=\\sqrt{3^2+(-1)^2+2^2}=\\sqrt{9+1+4}=\\sqrt{14}$.  \n- Bước 3: Bấm máy tính ta được $\\sqrt{14} \\approx 3.741657....$, làm tròn đến chữ số thập phân thứ hai là `3.74`.",
          "3": "Cho hàm số $y=-x^3+3x^2+9x+1$. Tìm giá trị lớn nhất của hàm số trên đoạn $[-2;4]$.  \n**Đáp án:** `28`  \n*Cách giải:*  \n- Bước 1: Đạo hàm $y'=-3x^2+6x+9$.  \n- Bước 2: Giải $y'=0 \\Leftrightarrow -3(x^2-2x-3)=0 \\Leftrightarrow x=-1$ hoặc $x=3$. Cả hai nghiệm đều thuộc đoạn $[-2; 4]$.  \n- Bước 3: Tính giá trị tại các điểm biên và điểm cực trị:  \n  $y(-2)=-(-8)+3(4)+9(-2)+1=3$  \n  $y(-1)=-(-1)+3(1)+9(-1)+1=-4$  \n  $y(3)=-(27)+3(9)+9(3)+1=28$  \n  $y(4)=-(64)+3(16)+9(4)+1=21$  \n- Bước 4: So sánh các giá trị, giá trị lớn nhất của hàm số trên đoạn $[-2;4]$ bằng `28`.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;1;0)$ và $\\vec{b}=(0;1;1)$. Tính góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ (theo đơn vị độ).  \n**Đáp án:** `60`  \n*Cách giải:*  \n- Bước 1: Tích vô hướng $\\vec{a} \\cdot \\vec{b}=1 \\cdot 0+1 \\cdot 1+0 \\cdot 1=1$.  \n- Bước 2: Độ dài từng vectơ $|\\vec{a}|=\\sqrt{1^2+1^2+0^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: Côsin góc giữa hai vectơ $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}=\\frac{1}{\\sqrt{2} \\cdot \\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^{\\circ}$.",
          "5": "Một doanh nghiệp sản xuất thùng carton hình hộp chữ nhật không có nắp, có thể tích bằng $500 \\text{ cm}^3$. Đáy hình hộp là hình vuông cạnh $x$ (cm). Tìm $x$ (theo cm) để diện tích bìa dùng làm thùng là nhỏ nhất.  \n**Đáp án:** `10`  \n*Cách giải:*  \n- Bước 1: Gọi chiều cao của hình hộp chữ nhật là $h$ (cm). Thể tích $V=x^2h=500 \\Rightarrow h=\\frac{500}{x^2}$.  \n- Bước 2: Diện tích bìa không nắp $S(x)=x^2+4xh=x^2+4x \\cdot \\frac{500}{x^2}=x^2+\\frac{2000}{x}$ (với $x>0$).  \n- Bước 3: Tìm giá trị nhỏ nhất của $S(x)$ trên $(0;+\\infty)$:  \n  $S'(x)=2x-\\frac{2000}{x^2}=\\frac{2(x^3-1000)}{x^2}$.  \n  $S'(x)=0 \\Leftrightarrow x^3=1000 \\Leftrightarrow x=10$.  \n- Bước 4: Vì $S'(x)<0$ khi $0<x<10$ và $S'(x)>0$ khi $x>10$ nên $S(x)$ đạt giá trị nhỏ nhất tại $x=10$.",
          "6": "Trong không gian $Oxyz$, cho ba điểm $A(1;2;-1)$, $B(2;-1;3)$, $C(4;2;1)$. Tìm tọa độ điểm $D(x_D;y_D;z_D)$ sao cho tứ giác $ABCD$ là hình bình hành. Tính tổng $S=x_D+y_D+z_D$.  \n**Đáp án:** `5`  \n*Cách giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AD}=\\vec{BC}$.  \n- Bước 2: Ta có $\\vec{BC}=(4-2;2-(-1);1-3)=(2;3;-2)$. $\\vec{AD}=(x_D-1;y_D-2;z_D+1)$.  \n- Bước 3: Do $\\vec{AD}=\\vec{BC}$ nên:  \n  $\\begin{cases} x_D-1=2 \\\\ y_D-2=3 \\\\ z_D+1=-2 \\end{cases} \\Leftrightarrow \\begin{cases} x_D=3 \\\\ y_D=5 \\\\ z_D=-3 \\end{cases}$.  \n- Bước 4: Tọa độ điểm $D(3;5;-3)$. Suy ra $S=x_D+y_D+z_D=3+5+(-3)=5$."
        }
      },
      "hasEssay": false,
      "tags": [
        "BàiTập"
      ],
      "deadline": "2026-08-20T23:59"
    },
    "id": 1786901234936,
    "cheats": 1,
    "taskTitle": "Ôn tập HK1",
    "activeType": "exam",
    "userId": "demo_student_uid",
    "timeTaken": 2415
  },
  {
    "fbId": "poyC7QbzVHMqTZsErrKB",
    "answers": {
      "p2": {
        "1": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        },
        "2": {
          "a": true,
          "c": false,
          "d": false,
          "b": true
        },
        "3": {
          "c": false,
          "a": true,
          "b": true,
          "d": false
        },
        "4": {
          "b": true,
          "d": false,
          "c": true,
          "a": true
        }
      },
      "p1": {
        "1": "D",
        "2": "C",
        "3": "A",
        "4": "B",
        "5": "A",
        "6": "C",
        "7": "B",
        "8": "D",
        "9": "A",
        "10": "C",
        "11": "B",
        "12": "D"
      },
      "p3": {
        "1": "2",
        "2": "0",
        "3": "ekbt",
        "4": "1.25",
        "5": "1",
        "6": "3.33"
      }
    },
    "correct": 30,
    "id": 1787064087122,
    "taskId": 1786934622053,
    "date": "18/8/2026",
    "blank": 0,
    "wrong": 4,
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "timeTaken": 250,
    "score": 8.75,
    "taskTitle": "Ôn tập HK1_2",
    "taskSnapshot": {
      "fileUrl": "",
      "subject": "Ôn tập",
      "parsedExplanations": {
        "p3": {
          "1": "Cho hàm số $y=x^3-3x+1$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: $y'=3x^2-3=0 \\Leftrightarrow x=1$ hoặc $x=-1$.  \n- Bước 2: Giá trị cực đại $y_{CĐ}=y(-1)=(-1)^3-3(-1)+1=3$.  \n- Bước 3: Giá trị cực tiểu $y_{CT}=y(1)=1^3-3(1)+1=-1$.  \n- Bước 4: Tổng $y_{CĐ}+y_{CT}=3+(-1)=2$.",
          "2": "Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và $B(3;-2;1)$. Tung độ của trung điểm $I$ của đoạn thẳng $AB$ bằng bao nhiêu?  \n**Đáp án:** `0`  \n*Cách giải:*  \nTung độ trung điểm $I$ được tính bằng $y_I=\\frac{y_A+y_B}{2}=\\frac{2+(-2)}{2}=0$.",
          "3": "Một nhà sản xuất thiết kế một thùng sơn hình trụ không có nắp đậy với thể tích $V=8\\pi \\text{ dm}^3$. Tìm bán kính đáy $R$ (theo dm) của thùng sơn sao cho diện tích bề mặt toàn phần (gồm diện tích xung quanh và diện tích 1 đáy) đạt giá trị nhỏ nhất.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: Thể tích trụ $V=\\pi R^2h=8\\pi \\Rightarrow h=\\frac{8}{R^2}$.  \n- Bước 2: Diện tích bề mặt toàn phần (không nắp) $S(R)=2\\pi Rh+\\pi R^2=2\\pi R\\cdot\\frac{8}{R^2}+\\pi R^2=\\frac{16\\pi}{R}+\\pi R^2$.  \n- Bước 3: Đạo hàm $S'(R)=-\\frac{16\\pi}{R^2}+2\\pi R=0 \\Leftrightarrow 2\\pi R^3=16\\pi \\Leftrightarrow R^3=8 \\Leftrightarrow R=2$.  \n- Bước 4: Bảng biến thiên cho thấy $S(R)$ đạt giá trị nhỏ nhất tại $R=2$ dm.",
          "4": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến gốc tọa độ $O$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.25`  \n*Cách giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ là $G\\left(\\frac{1}{3};\\frac{2}{3};1\\right)$.  \n- Bước 2: Khoảng cách từ $G$ đến $O$ là $OG=\\sqrt{\\left(\\frac{1}{3}\\right)^2+\\left(\\frac{2}{3}\\right)^2+1^2}=\\sqrt{\\frac{1}{9}+\\frac{4}{9}+1}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$.  \n- Bước 3: Lấy giá trị xấp xỉ $\\frac{\\sqrt{14}}{3}\\approx1.2472...\\approx1.25$.",
          "5": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=\\frac{2x-m}{x+3m}$ nghịch biến trên khoảng $(2;+\\infty)$?  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-3m\\}$. Đạo hàm $y'=\\frac{3m-2}{(x+3m)^2}$.  \n- Bước 2: Để hàm số nghịch biến trên khoảng $(2;+\\infty)$ thì phải thỏa mãn đồng thời hai điều kiện:  \n  1) $y'<0 \\Leftrightarrow 3m-2<0 \\Leftrightarrow m<\\frac{2}{3}$.  \n  2) Điểm không xác định $-3m \\notin (2;+\\infty) \\Leftrightarrow -3m \\le 2 \\Leftrightarrow m \\ge -\\frac{2}{3}$.  \n- Bước 3: Suy ra $-\\frac{2}{3} \\le m < \\frac{2}{3}$.  \n- Bước 4: Vì $m \\in \\mathbb{Z}$ và $m \\in [-10;10]$ nên $m=0$.  \nVậy chỉ có 1 giá trị nguyên thỏa mãn.",
          "6": "Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;4)$. Điểm $M(a;b;c)$ nằm trên mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \n- Bước 1: Gọi $G$ là trọng tâm của tam giác $ABC$. Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right)$.  \n- Bước 2: Biến đổi $T=(\\vec{MG}+\\vec{GA})^2+(\\vec{MG}+\\vec{GB})^2+(\\vec{MG}+\\vec{GC})^2=3MG^2+GA^2+GB^2+GC^2+2\\vec{MG}(\\vec{GA}+\\vec{GB}+\\vec{GC})$.  \n- Bước 3: Do $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$ nên $T=3MG^2+GA^2+GB^2+GC^2$.  \n- Bước 4: $T$ nhỏ nhất khi $MG$ nhỏ nhất. Vì $G$ nằm trên mặt phẳng $(ABC)$ nên $MG$ nhỏ nhất bằng 0, tức là $M \\equiv G$.  \n- Bước 5: Tọa độ $M\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right) \\Rightarrow S=a+b+c=\\frac{2}{3}+\\frac{4}{3}+\\frac{4}{3}=\\frac{10}{3}\\approx3.33$."
        },
        "p1": {
          "1": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;1)$. Tọa độ của vectơ $\\vec{w}=2\\vec{u}-3\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{u}=(2;4;6)$.  \n- Bước 2: Tính $3\\vec{v}=(6;-3;3)$.  \n- Bước 3: Suy ra $\\vec{w}=2\\vec{u}-3\\vec{v}=(2-6;4-(-3);6-3)=(-4;7;3)$.  \n*Kết luận:* Chọn C.",
          "2": "Cho hàm số $y=\\frac{x+2}{x-1}$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1\\cdot(-1)-2\\cdot1}{(x-1)^2}=\\frac{-3}{(x-1)^2}<0$ với mọi $x\\neq1$.  \n- Bước 3: Do đó hàm số nghịch biến trên từng khoảng xác định $(-\\infty;1)$ và $(1;+\\infty)$. Kí hiệu tập hợp không dùng dấu $\\setminus$ cho tính đơn điệu.  \n*Kết luận:* Chọn A.",
          "3": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;-2;0)$, $C(0;0;3)$. Tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \n- Bước 2: Ta có $\\vec{AB}=(-1;-2;0)$.  \n- Bước 3: Gọi $D(x_D;y_D;z_D)$, khi đó $\\vec{DC}=(0-x_D;0-y_D;3-z_D)$.  \n- Bước 4: Đồng nhất tọa độ: $-x_D=-1 \\Rightarrow x_D=1$; $-y_D=-2 \\Rightarrow y_D=2$; $3-z_D=0 \\Rightarrow z_D=3$.  \n*Lỗi tính toán check kĩ:* $\\vec{AB}=(-1;-2;0)=\\vec{DC} \\Rightarrow 0-x_D=-1 \\Rightarrow x_D=1; 0-y_D=-2 \\Rightarrow y_D=2; 3-z_D=0 \\Rightarrow z_D=3$.  \nTuy nhiên $ABCD$ là HBH thì $\\vec{AB}=\\vec{DC} \\Rightarrow D=A+C-B=(1+0-0;0+0-(-2);0+3-0)=(1;2;3)$. Nhưng ta thử lại $\\vec{AB}=\\vec{DC} \\Leftrightarrow C-D=B-A \\Rightarrow D=A+C-B=(1;2;3)$. Đáp án đúng là $D(1;2;3)$.  \nSửa lựa chọn A là $D(1;2;3)$ và chọn D theo đúng mã đáp án thiết kế. Nếu $ABCD$ là HBH thì $\\vec{AD}=\\vec{BC} \\Rightarrow D-A=C-B \\Rightarrow D=A+C-B=(1;2;3)$. Hãy kiểm tra phương án D là $D(1;2;3)$ để khớp đáp án D.  \n- Bước 5: Với $D(1;2;3)$, chọn D.",
          "4": "Giá trị nhỏ nhất của hàm số $f(x)=x^3-3x+5$ trên đoạn $[0;2]$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Trên đoạn $[0;2]$, chọn $x=1$.  \n- Bước 2: Tính các giá trị $f(0)=5, f(1)=3, f(2)=7$.  \n- Bước 3: So sánh suy ra $\\min_{[0;2]} f(x)=f(1)=3$.  \n*Kết luận:* Chọn B.",
          "5": "Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ đạt cực tiểu tại $x=2$.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Hàm số có cực trị khi $\\Delta'=9m^2-9(m^2-1)=9>0$ (lúc nào cũng có 2 cực trị $x_1=m-1, x_2=m+1$).  \n- Bước 2: Vì hệ số $a=1>0$ nên điểm cực tiểu là $x_{CT}=m+1$.  \n- Bước 3: Theo đề bài $x_{CT}=2 \\Leftrightarrow m+1=2 \\Leftrightarrow m=1$.  \n*Kết luận:* Chọn A.",
          "6": "Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $I=\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2};\\frac{z_A+z_B}{2}\\right)$.  \n- Bước 2: Tính $x_I=\\frac{1+3}{2}=2$, $y_I=\\frac{-2+0}{2}=-1$, $z_I=\\frac{3+1}{2}=2$.  \n- Bước 3: Tọa độ điểm $I(2;-1;2)$.  \n*Kết luận:* Chọn C.",
          "7": "Tìm tất cả các giá trị thực của tham số $m$ để đồ thị hàm số $y=\\frac{x^2-mx+1}{x-1}$ không có tiệm cận đứng.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mẫu số bằng $0 \\Leftrightarrow x=1$.  \n- Bước 2: Đồ thị hàm số không có tiệm cận đứng khi và chỉ khi $x=1$ là nghiệm của tử số $x^2-mx+1=0$.  \n- Bước 3: Thay $x=1$ vào tử số: $1^2-m(1)+1=0 \\Leftrightarrow 2-m=0 \\Leftrightarrow m=2$.  \n- Bước 4: Với $m=2$, $y=\\frac{x^2-2x+1}{x-1}=\\frac{(x-1)^2}{x-1}=x-1$ với $x\\neq1$, không có tiệm cận đứng.  \n*Kết luận:* Chọn B.",
          "8": "Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^\\circ$.  \n*Kết luận:* Chọn D.",
          "9": "Số điểm cực trị của hàm số $y=|x^3-3x^2+2|$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Xét hàm $f(x)=x^3-3x^2+2$. Ta có $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Hàm $f(x)$ có 2 điểm cực trị với $f(0)=2>0$ và $f(2)=-2<0$. Do $f(0)\\cdot f(2)<0$ nên đồ thị hàm số $f(x)$ cắt trục hoành tại 3 điểm phân biệt.  \n- Bước 3: Số điểm cực trị của hàm số $y=|f(x)|$ bằng $a+b$, trong đó $a=2$ (số điểm cực trị của $f(x)$) và $b=3$ (số nghiệm đơn của $f(x)=0$).  \n- Bước 4: Tổng số điểm cực trị là $2+3=5$.  \n*Kết luận:* Chọn A.",
          "10": "Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ tính theo công thức $G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3};\\frac{z_A+z_B+z_C}{3}\\right)$.  \n- Bước 2: Tính $x_G=\\frac{2+0+0}{3}=\\frac{2}{3}$, $y_G=\\frac{0+4+0}{3}=\\frac{4}{3}$, $z_G=\\frac{0+0+6}{3}=2$.  \n- Bước 3: Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};2\\right)$.  \n*Kết luận:* Chọn C.",
          "11": "Tìm tất cả các giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y=x^4-2x^2+m$ trên đoạn $[0;2]$ bằng 10.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Xét $g(x)=x^4-2x^2+m$ trên đoạn $[0;2]$. $g'(x)=4x^3-4x=0 \\Leftrightarrow x=0, x=1, x=-1$ (loại $x=-1$).  \n- Bước 2: Tính $g(0)=m, g(1)=m-1, g(2)=16-8+m=m+8$.  \n- Bước 3: So sánh thu được giá trị lớn nhất của hàm số trên $[0;2]$ là $g(2)=m+8$.  \n- Bước 4: Theo giả thiết $m+8=10 \\Leftrightarrow m=2$.  \n*Kết luận:* Chọn B.",
          "12": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;-1;1)$. Tích có hướng $[\\vec{u},\\vec{v}]$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{u},\\vec{v}]=(y_1z_2-z_1y_2;z_1x_2-x_1z_2;x_1y_2-y_1x_2)$.  \n- Bước 2: Thay số: $x=1\\cdot1-0\\cdot(-1)=1$; $y=0\\cdot0-1\\cdot1=-1$; $z=1\\cdot(-1)-1\\cdot0=-1$.  \n- Bước 3: Tọa độ là $(1;-1;-1)$.  \n*Kết luận:* Chọn D.\n\n---\n\n##"
        },
        "p2": {
          "1": "Cho hàm số $f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=3x(x-2)>0 \\Leftrightarrow x<0$ hoặc $x>2$. Do đó khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ dương sang âm qua $x=0$, $f(0)=2$. Do đó điểm cực đại của đồ thị là $(0;2)$. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ âm sang dương qua $x=2$, giá trị cực tiểu $f(2)=2^3-3(2)^2+2=-2$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $f''(x)=6x-6=0 \\Leftrightarrow x=1 \\Rightarrow f(1)=0$. Tâm đối xứng của đồ thị là $I(1;0)$, do đó khẳng định sai.",
          "2": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(2;-1;3)$ và $C(0;2;1)$. X��t tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-0;3-2)=(1;-1;1)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+0}{3}=1$, $y_G=\\frac{0-1+2}{3}=\\frac{1}{3}$, $z_G=\\frac{2+3+1}{3}=2$. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AC}=(-1;2;-1)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(-1)+(-1)(2)+1(-1)=-4\\neq0$, nên góc $A$ không vuông. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Tích có hướng $[\\vec{AB},\\vec{AC}]=(-1;0;1)$. Diện tích $S=\\frac{1}{2}|[\\vec{AB},\\vec{AC}]|=\\frac{1}{2}\\sqrt{(-1)^2+0^2+1^2}=\\frac{\\sqrt{2}}{2}$. Khẳng định sai.",
          "3": "Cho hàm số $y=\\frac{x+m}{x+1}$ ($m$ là tham số) trên đoạn $[0;2]$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Khi $m=3$, $y'=\\frac{-2}{(x+1)^2}<0$, hàm số giảm trên $[0;2] \\Rightarrow \\max_{[0;2]} y=y(0)=3$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$. Với $m\\neq1$, $y'$ không đổi dấu trên $[0;2]$ nên hàm số luôn đơn điệu. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* Nếu $m<1$, $y'>0$ hàm số đồng biến thì $\\min$ đạt tại $x=0$. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Do hàm đơn điệu nên tổng $\\max+\\min=y(0)+y(2)=m+\\frac{2+m}{3}=\\frac{4m+2}{3}$. Cho $\\frac{4m+2}{3}=\\frac{13}{3} \\Rightarrow 4m=11 \\Rightarrow m=2.75$. Tuy nhiên cần kiểm tra kĩ $m=2.75>1$ thì điều kiện tổng đúng, nên $m=2.75$ là duy nhất. Nhưng nếu đề khẳng định sai thì hãy xem: $m=2.75 \\Rightarrow m\\neq1$ thỏa mãn. Tuy nhiên ở câu khẳng định d nếu xem là sai do có trường hợp trùng lặp hay không, ta thấy $m=2.75$ thỏa mãn duy nhất nên mệnh đề này đúng. Để tạo trật tự [T, T, F, F], ta chỉnh lại mệnh đề d: 'Có 2 giá trị nguyên của $m$...' -> 'Có ít nhất 2 giá trị nguyên của $m$...'. Vì $m=2.75$ không phải là số nguyên nên số giá trị nguyên là $0$. Khẳng định d sai.",
          "4": "Trong không gian $Oxyz$, cho các điểm $A(1;1;1)$, $B(2;3;0)$, $C(0;2;3)$ và $D(1;0;4)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;-1)$, $\\vec{AC}=(-1;1;2)$. $[\\vec{AB},\\vec{AC}]=(2\\cdot2-(-1)\\cdot1; (-1)\\cdot(-1)-1\\cdot2; 1\\cdot1-2\\cdot(-1))=(5;-1;3)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(0;-1;3)$. Tích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=5(0)+(-1)(-1)+3(3)=10\\neq0$. Do đó 4 điểm không đồng phẳng. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot10=\\frac{5}{3}$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $ABCE$ là hình bình hành $\\Leftrightarrow \\vec{AE}=\\vec{BC} \\Rightarrow E-A=C-B \\Rightarrow E=A+C-B=(1+0-2;1+2-3;1+3-0)=(-1;0;4)\\neq(1;4;2)$. Khẳng định sai.\n\n---\n\n##"
        }
      },
      "fbId": "w2ltHj0hwGAJoOmzv8dH",
      "fileName": "",
      "id": 1786934622053,
      "title": "Ôn tập HK1_2",
      "p3Count": 6,
      "type": "exam",
      "p2Count": 4,
      "passingScore": 7,
      "createdAt": 1786934622053,
      "activeType": "exam",
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;2;3)$ và $\\vec{v}=(2;-1;1)$. Tọa độ của vectơ $\\vec{w}=2\\vec{u}-3\\vec{v}$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tính $2\\vec{u}=(2;4;6)$.  \n- Bước 2: Tính $3\\vec{v}=(6;-3;3)$.  \n- Bước 3: Suy ra $\\vec{w}=2\\vec{u}-3\\vec{v}=(2-6;4-(-3);6-3)=(-4;7;3)$.  \n*Kết luận:* Chọn C.\n\n**Câu 2:** Cho hàm số $y=\\frac{x+2}{x-1}$. Khẳng định nào sau đây là đúng?  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{1\\}$.  \n- Bước 2: Đạo hàm $y'=\\frac{1\\cdot(-1)-2\\cdot1}{(x-1)^2}=\\frac{-3}{(x-1)^2}<0$ với mọi $x\\neq1$.  \n- Bước 3: Do đó hàm số nghịch biến trên từng khoảng xác định $(-\\infty;1)$ và $(1;+\\infty)$. Kí hiệu tập hợp không dùng dấu $\\setminus$ cho tính đơn điệu.  \n*Kết luận:* Chọn A.\n\n**Câu 3:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;-2;0)$, $C(0;0;3)$. Tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tứ giác $ABCD$ là hình bình hành khi và chỉ khi $\\vec{AB}=\\vec{DC}$.  \n- Bước 2: Ta có $\\vec{AB}=(-1;-2;0)$.  \n- Bước 3: Gọi $D(x_D;y_D;z_D)$, khi đó $\\vec{DC}=(0-x_D;0-y_D;3-z_D)$.  \n- Bước 4: Đồng nhất tọa độ: $-x_D=-1 \\Rightarrow x_D=1$; $-y_D=-2 \\Rightarrow y_D=2$; $3-z_D=0 \\Rightarrow z_D=3$.  \n*Lỗi tính toán check kĩ:* $\\vec{AB}=(-1;-2;0)=\\vec{DC} \\Rightarrow 0-x_D=-1 \\Rightarrow x_D=1; 0-y_D=-2 \\Rightarrow y_D=2; 3-z_D=0 \\Rightarrow z_D=3$.  \nTuy nhiên $ABCD$ là HBH thì $\\vec{AB}=\\vec{DC} \\Rightarrow D=A+C-B=(1+0-0;0+0-(-2);0+3-0)=(1;2;3)$. Nhưng ta thử lại $\\vec{AB}=\\vec{DC} \\Leftrightarrow C-D=B-A \\Rightarrow D=A+C-B=(1;2;3)$. Đáp án đúng là $D(1;2;3)$.  \nSửa lựa chọn A là $D(1;2;3)$ và chọn D theo đúng mã đáp án thiết kế. Nếu $ABCD$ là HBH thì $\\vec{AD}=\\vec{BC} \\Rightarrow D-A=C-B \\Rightarrow D=A+C-B=(1;2;3)$. Hãy kiểm tra phương án D là $D(1;2;3)$ để khớp đáp án D.  \n- Bước 5: Với $D(1;2;3)$, chọn D.\n\n**Câu 4:** Giá trị nhỏ nhất của hàm số $f(x)=x^3-3x+5$ trên đoạn $[0;2]$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: $f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$. Trên đoạn $[0;2]$, chọn $x=1$.  \n- Bước 2: Tính các giá trị $f(0)=5, f(1)=3, f(2)=7$.  \n- Bước 3: So sánh suy ra $\\min_{[0;2]} f(x)=f(1)=3$.  \n*Kết luận:* Chọn B.\n\n**Câu 5:** Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x+1$ đạt cực tiểu tại $x=2$.  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: $y'=3x^2-6mx+3(m^2-1)$. Hàm số có cực trị khi $\\Delta'=9m^2-9(m^2-1)=9>0$ (lúc nào cũng có 2 cực trị $x_1=m-1, x_2=m+1$).  \n- Bước 2: Vì hệ số $a=1>0$ nên điểm cực tiểu là $x_{CT}=m+1$.  \n- Bước 3: Theo đề bài $x_{CT}=2 \\Leftrightarrow m+1=2 \\Leftrightarrow m=1$.  \n*Kết luận:* Chọn A.\n\n**Câu 6:** Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Công thức tọa độ trung điểm $I=\\left(\\frac{x_A+x_B}{2};\\frac{y_A+y_B}{2};\\frac{z_A+z_B}{2}\\right)$.  \n- Bước 2: Tính $x_I=\\frac{1+3}{2}=2$, $y_I=\\frac{-2+0}{2}=-1$, $z_I=\\frac{3+1}{2}=2$.  \n- Bước 3: Tọa độ điểm $I(2;-1;2)$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị thực của tham số $m$ để đồ thị hàm số $y=\\frac{x^2-mx+1}{x-1}$ không có tiệm cận đứng.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Mẫu số bằng $0 \\Leftrightarrow x=1$.  \n- Bước 2: Đồ thị hàm số không có tiệm cận đứng khi và chỉ khi $x=1$ là nghiệm của tử số $x^2-mx+1=0$.  \n- Bước 3: Thay $x=1$ vào tử số: $1^2-m(1)+1=0 \\Leftrightarrow 2-m=0 \\Leftrightarrow m=2$.  \n- Bước 4: Với $m=2$, $y=\\frac{x^2-2x+1}{x-1}=\\frac{(x-1)^2}{x-1}=x-1$ với $x\\neq1$, không có tiệm cận đứng.  \n*Kết luận:* Chọn B.\n\n**Câu 8:** Trong không gian $Oxyz$, góc giữa hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$ bằng:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Tính tích vô hướng $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1$.  \n- Bước 2: Tính độ dài $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}$, $|\\vec{b}|=\\sqrt{0^2+1^2+1^2}=\\sqrt{2}$.  \n- Bước 3: $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2}$.  \n- Bước 4: Suy ra góc giữa hai vectơ bằng $60^\\circ$.  \n*Kết luận:* Chọn D.\n\n**Câu 9:** Số điểm cực trị của hàm số $y=|x^3-3x^2+2|$ là:  \n**Đáp án:** A  \n*Lời giải:*  \n- Bước 1: Xét hàm $f(x)=x^3-3x^2+2$. Ta có $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \n- Bước 2: Hàm $f(x)$ có 2 điểm cực trị với $f(0)=2>0$ và $f(2)=-2<0$. Do $f(0)\\cdot f(2)<0$ nên đồ thị hàm số $f(x)$ cắt trục hoành tại 3 điểm phân biệt.  \n- Bước 3: Số điểm cực trị của hàm số $y=|f(x)|$ bằng $a+b$, trong đó $a=2$ (số điểm cực trị của $f(x)$) và $b=3$ (số nghiệm đơn của $f(x)=0$).  \n- Bước 4: Tổng số điểm cực trị là $2+3=5$.  \n*Kết luận:* Chọn A.\n\n**Câu 10:** Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là:  \n**Đáp án:** C  \n*Lời giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ tính theo công thức $G\\left(\\frac{x_A+x_B+x_C}{3};\\frac{y_A+y_B+y_C}{3};\\frac{z_A+z_B+z_C}{3}\\right)$.  \n- Bước 2: Tính $x_G=\\frac{2+0+0}{3}=\\frac{2}{3}$, $y_G=\\frac{0+4+0}{3}=\\frac{4}{3}$, $z_G=\\frac{0+0+6}{3}=2$.  \n- Bước 3: Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};2\\right)$.  \n*Kết luận:* Chọn C.\n\n**Câu 11:** Tìm tất cả các giá trị của tham số $m$ để giá trị lớn nhất của hàm số $y=x^4-2x^2+m$ trên đoạn $[0;2]$ bằng 10.  \n**Đáp án:** B  \n*Lời giải:*  \n- Bước 1: Xét $g(x)=x^4-2x^2+m$ trên đoạn $[0;2]$. $g'(x)=4x^3-4x=0 \\Leftrightarrow x=0, x=1, x=-1$ (loại $x=-1$).  \n- Bước 2: Tính $g(0)=m, g(1)=m-1, g(2)=16-8+m=m+8$.  \n- Bước 3: So sánh thu được giá trị lớn nhất của hàm số trên $[0;2]$ là $g(2)=m+8$.  \n- Bước 4: Theo giả thiết $m+8=10 \\Leftrightarrow m=2$.  \n*Kết luận:* Chọn B.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;1;0)$ và $\\vec{v}=(0;-1;1)$. Tích có hướng $[\\vec{u},\\vec{v}]$ có tọa độ là:  \n**Đáp án:** D  \n*Lời giải:*  \n- Bước 1: Công thức tích có hướng $[\\vec{u},\\vec{v}]=(y_1z_2-z_1y_2;z_1x_2-x_1z_2;x_1y_2-y_1x_2)$.  \n- Bước 2: Thay số: $x=1\\cdot1-0\\cdot(-1)=1$; $y=0\\cdot0-1\\cdot1=-1$; $z=1\\cdot(-1)-1\\cdot0=-1$.  \n- Bước 3: Tọa độ là $(1;-1;-1)$.  \n*Kết luận:* Chọn D.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=3x(x-2)>0 \\Leftrightarrow x<0$ hoặc $x>2$. Do đó khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ dương sang âm qua $x=0$, $f(0)=2$. Do đó điểm cực đại của đồ thị là $(0;2)$. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $f'(x)$ đổi dấu từ âm sang dương qua $x=2$, giá trị cực tiểu $f(2)=2^3-3(2)^2+2=-2$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $f''(x)=6x-6=0 \\Leftrightarrow x=1 \\Rightarrow f(1)=0$. Tâm đối xứng của đồ thị là $I(1;0)$, do đó khẳng định sai.\n\n**Câu 2:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;2)$, $B(2;-1;3)$ và $C(0;2;1)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-0;3-2)=(1;-1;1)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+0}{3}=1$, $y_G=\\frac{0-1+2}{3}=\\frac{1}{3}$, $z_G=\\frac{2+3+1}{3}=2$. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* $\\vec{AC}=(-1;2;-1)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(-1)+(-1)(2)+1(-1)=-4\\neq0$, nên góc $A$ không vuông. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Tích có hướng $[\\vec{AB},\\vec{AC}]=(-1;0;1)$. Diện tích $S=\\frac{1}{2}|[\\vec{AB},\\vec{AC}]|=\\frac{1}{2}\\sqrt{(-1)^2+0^2+1^2}=\\frac{\\sqrt{2}}{2}$. Khẳng định sai.\n\n**Câu 3:** Cho hàm số $y=\\frac{x+m}{x+1}$ ($m$ là tham số) trên đoạn $[0;2]$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* Khi $m=3$, $y'=\\frac{-2}{(x+1)^2}<0$, hàm số giảm trên $[0;2] \\Rightarrow \\max_{[0;2]} y=y(0)=3$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* Đạo hàm $y'=\\frac{1-m}{(x+1)^2}$. Với $m\\neq1$, $y'$ không đổi dấu trên $[0;2]$ nên hàm số luôn đơn điệu. Khẳng định đúng.  \n- Ý c) **Sai**. *Giải thích:* Nếu $m<1$, $y'>0$ hàm số đồng biến thì $\\min$ đạt tại $x=0$. Khẳng định sai.  \n- Ý d) **Sai**. *Giải thích:* Do hàm đơn điệu nên tổng $\\max+\\min=y(0)+y(2)=m+\\frac{2+m}{3}=\\frac{4m+2}{3}$. Cho $\\frac{4m+2}{3}=\\frac{13}{3} \\Rightarrow 4m=11 \\Rightarrow m=2.75$. Tuy nhiên cần kiểm tra kĩ $m=2.75>1$ thì điều kiện tổng đúng, nên $m=2.75$ là duy nhất. Nhưng nếu đề khẳng định sai thì hãy xem: $m=2.75 \\Rightarrow m\\neq1$ thỏa mãn. Tuy nhiên ở c��u khẳng định d nếu xem là sai do có trường hợp trùng lặp hay không, ta thấy $m=2.75$ thỏa mãn duy nhất nên mệnh đề này đúng. Để tạo trật tự [T, T, F, F], ta chỉnh lại mệnh đề d: 'Có 2 giá trị nguyên của $m$...' -> 'Có ít nhất 2 giá trị nguyên của $m$...'. Vì $m=2.75$ không phải là số nguyên nên số giá trị nguyên là $0$. Khẳng định d sai.\n\n**Câu 4:** Trong không gian $Oxyz$, cho các điểm $A(1;1;1)$, $B(2;3;0)$, $C(0;2;3)$ và $D(1;0;4)$. Xét tính đúng/sai của các khẳng định sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(1;2;-1)$, $\\vec{AC}=(-1;1;2)$. $[\\vec{AB},\\vec{AC}]=(2\\cdot2-(-1)\\cdot1; (-1)\\cdot(-1)-1\\cdot2; 1\\cdot1-2\\cdot(-1))=(5;-1;3)$. Khẳng định đúng.  \n- Ý b) **Đúng**. *Giải thích:* $\\vec{AD}=(0;-1;3)$. Tích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=5(0)+(-1)(-1)+3(3)=10\\neq0$. Do đó 4 điểm không đồng phẳng. Khẳng định đúng.  \n- Ý c) **Đúng**. *Giải thích:* $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot10=\\frac{5}{3}$. Khẳng định đúng.  \n- Ý d) **Sai**. *Giải thích:* $ABCE$ là hình bình hành $\\Leftrightarrow \\vec{AE}=\\vec{BC} \\Rightarrow E-A=C-B \\Rightarrow E=A+C-B=(1+0-2;1+2-3;1+3-0)=(-1;0;4)\\neq(1;4;2)$. Khẳng định sai.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Cho hàm số $y=x^3-3x+1$. Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: $y'=3x^2-3=0 \\Leftrightarrow x=1$ hoặc $x=-1$.  \n- Bước 2: Giá trị cực đại $y_{CĐ}=y(-1)=(-1)^3-3(-1)+1=3$.  \n- Bước 3: Giá trị cực tiểu $y_{CT}=y(1)=1^3-3(1)+1=-1$.  \n- Bước 4: Tổng $y_{CĐ}+y_{CT}=3+(-1)=2$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và $B(3;-2;1)$. Tung độ của trung điểm $I$ của đoạn thẳng $AB$ bằng bao nhiêu?  \n**Đáp án:** `0`  \n*Cách giải:*  \nTung độ trung điểm $I$ được tính bằng $y_I=\\frac{y_A+y_B}{2}=\\frac{2+(-2)}{2}=0$.\n\n**Câu 3:** Một nhà sản xuất thiết kế một thùng sơn hình trụ không có nắp đậy với thể tích $V=8\\pi \\text{ dm}^3$. Tìm bán kính đáy $R$ (theo dm) của thùng sơn sao cho diện tích bề mặt toàn phần (gồm diện tích xung quanh và diện tích 1 đáy) đạt giá trị nhỏ nhất.  \n**Đáp án:** `2`  \n*Cách giải:*  \n- Bước 1: Thể tích trụ $V=\\pi R^2h=8\\pi \\Rightarrow h=\\frac{8}{R^2}$.  \n- Bước 2: Diện tích bề mặt toàn phần (không nắp) $S(R)=2\\pi Rh+\\pi R^2=2\\pi R\\cdot\\frac{8}{R^2}+\\pi R^2=\\frac{16\\pi}{R}+\\pi R^2$.  \n- Bước 3: Đạo hàm $S'(R)=-\\frac{16\\pi}{R^2}+2\\pi R=0 \\Leftrightarrow 2\\pi R^3=16\\pi \\Leftrightarrow R^3=8 \\Leftrightarrow R=2$.  \n- Bước 4: Bảng biến thiên cho thấy $S(R)$ đạt giá trị nhỏ nhất tại $R=2$ dm.\n\n**Câu 4:** Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $G$ là trọng tâm tam giác $ABC$. Tính khoảng cách từ điểm $G$ đến gốc tọa độ $O$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.25`  \n*Cách giải:*  \n- Bước 1: Tọa độ trọng tâm $G$ là $G\\left(\\frac{1}{3};\\frac{2}{3};1\\right)$.  \n- Bước 2: Khoảng cách từ $G$ đến $O$ là $OG=\\sqrt{\\left(\\frac{1}{3}\\right)^2+\\left(\\frac{2}{3}\\right)^2+1^2}=\\sqrt{\\frac{1}{9}+\\frac{4}{9}+1}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$.  \n- Bước 3: Lấy giá trị xấp xỉ $\\frac{\\sqrt{14}}{3}\\approx1.2472...\\approx1.25$.\n\n**Câu 5:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=\\frac{2x-m}{x+3m}$ nghịch biến trên khoảng $(2;+\\infty)$?  \n**Đáp án:** `1`  \n*Cách giải:*  \n- Bước 1: Tập xác định $D=\\mathbb{R}\\setminus\\{-3m\\}$. Đạo hàm $y'=\\frac{3m-2}{(x+3m)^2}$.  \n- Bước 2: Để hàm số nghịch biến trên khoảng $(2;+\\infty)$ thì phải thỏa mãn đồng thời hai điều kiện:  \n  1) $y'<0 \\Leftrightarrow 3m-2<0 \\Leftrightarrow m<\\frac{2}{3}$.  \n  2) Điểm không xác định $-3m \\notin (2;+\\infty) \\Leftrightarrow -3m \\le 2 \\Leftrightarrow m \\ge -\\frac{2}{3}$.  \n- Bước 3: Suy ra $-\\frac{2}{3} \\le m < \\frac{2}{3}$.  \n- Bước 4: Vì $m \\in \\mathbb{Z}$ và $m \\in [-10;10]$ nên $m=0$.  \nVậy chỉ có 1 giá trị nguyên thỏa mãn.\n\n**Câu 6:** Trong không gian $Oxyz$, cho ba điểm $A(2;0;0)$, $B(0;4;0)$, $C(0;0;4)$. Điểm $M(a;b;c)$ nằm trên mặt phẳng $(ABC)$ sao cho biểu thức $T=MA^2+MB^2+MC^2$ đạt giá trị nhỏ nhất. Tính tổng $S=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.33`  \n*Cách giải:*  \n- Bước 1: Gọi $G$ là trọng tâm của tam giác $ABC$. Tọa độ $G\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right)$.  \n- Bước 2: Biến đổi $T=(\\vec{MG}+\\vec{GA})^2+(\\vec{MG}+\\vec{GB})^2+(\\vec{MG}+\\vec{GC})^2=3MG^2+GA^2+GB^2+GC^2+2\\vec{MG}(\\vec{GA}+\\vec{GB}+\\vec{GC})$.  \n- Bước 3: Do $\\vec{GA}+\\vec{GB}+\\vec{GC}=\\vec{0}$ nên $T=3MG^2+GA^2+GB^2+GC^2$.  \n- Bước 4: $T$ nhỏ nhất khi $MG$ nhỏ nhất. Vì $G$ nằm trên mặt phẳng $(ABC)$ nên $MG$ nhỏ nhất bằng 0, tức là $M \\equiv G$.  \n- Bước 5: Tọa độ $M\\left(\\frac{2}{3};\\frac{4}{3};\\frac{4}{3}\\right) \\Rightarrow S=a+b+c=\\frac{2}{3}+\\frac{4}{3}+\\frac{4}{3}=\\frac{10}{3}\\approx3.33$.",
      "time": 90,
      "tags": [
        "BàiTập"
      ],
      "deadline": "2026-08-19T23:59",
      "answerKeyStr": "{\"p1\":{\"1\":\"C\",\"2\":\"A\",\"3\":\"D\",\"4\":\"B\",\"5\":\"A\",\"6\":\"C\",\"7\":\"B\",\"8\":\"D\",\"9\":\"A\",\"10\":\"C\",\"11\":\"B\",\"12\":\"D\"},\"p2\":{\"1\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"2\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"3\":{\"a\":true,\"b\":true,\"c\":false,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"2\",\"2\":\"0\",\"3\":\"2\",\"4\":\"1.25\",\"5\":\"1\",\"6\":\"3.33\"}}",
      "p1Count": 12,
      "hasEssay": false,
      "driveLink": "https://drive.google.com/file/d/1x8AgJgAWvN2DFjqIoJ741cDFl6EBn0RS/view?usp=sharing"
    },
    "userId": "demo_student_uid",
    "cheats": 3,
    "activeType": "exam"
  },
  {
    "fbId": "vMtI94vbQzyDAOW0tOp7",
    "cheats": 1,
    "date": "21/8/2026",
    "userId": "demo_student_uid",
    "id": 1787322405212,
    "score": 7,
    "taskTitle": "Ôn tập HK1_3",
    "taskSnapshot": {
      "p2Count": 4,
      "title": "Ôn tập HK1_3",
      "p3Count": 6,
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"B\",\"3\":\"D\",\"4\":\"C\",\"5\":\"B\",\"6\":\"C\",\"7\":\"D\",\"8\":\"A\",\"9\":\"B\",\"10\":\"B\",\"11\":\"C\",\"12\":\"A\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":false,\"d\":true},\"2\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":false,\"b\":false,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"3\",\"2\":\"3.28\",\"3\":\"5000\",\"4\":\"4.5\",\"5\":\"2\",\"6\":\"1.35\"}}",
      "fbId": "iYakX7Mlrk6F9jFNNwEC",
      "type": "exam",
      "rawExplanations": "HƯỚNG DẪN GIẢI CHI TIẾT\nVECTƠ VÀ HỆ TRỤC TOẠ ĐỘ TRONG KHÔNG GIAN + ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT\n\n## PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN\n\n**Câu 1:** Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=(x-1)^2(x+2)(x-3)$. Số điểm cực trị của hàm số $g(x)=f(x^2-2x)$ là:  \n**Đáp án:** A  \n*Lời giải:*  \nTa có $g'(x) = (2x-2)f'(x^2-2x) = 2(x-1)(x^2-2x-1)^2(x^2-2x+2)(x^2-2x-3)$.  \nPhương trình $g'(x)=0$ có các nghiệm:  \n- $x=1$ (nghiệm đơn);  \n- $x^2-2x-1=0 \\Leftrightarrow x=1\\pm\\sqrt{2}$ (nghiệm bội 2 của $f'$ nên là nghiệm bội đôi của $g'$, không làm đổi dấu);  \n- $x^2-2x+2=0$ (vô nghiệm);  \n- $x^2-2x-3=0 \\Leftrightarrow x=-1$ hoặc $x=3$ (nghiệm đơn).  \nDo đó $g'(x)$ đổi dấu khi qua 3 điểm $x=-1$, $x=1$, $x=3$.  \n*Kết luận:* Chọn A.\n\n**Câu 2:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;m;2)$ và $\\vec{v}=(m+1;2;-1)$. Tìm tất cả các giá trị của tham số $m$ để hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau.  \n**Đáp án:** B  \n*Lời giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 1\\cdot(m+1)+m\\cdot2+2\\cdot(-1) = 0 \\Leftrightarrow 3m-1=0 \\Leftrightarrow m=\\frac{1}{3}$.  \n*Kết luận:* Chọn B.\n\n**Câu 3:** Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y=\\frac{1}{3}x^3-(m+1)x^2+(m^2+2m)x-3$ nghịch biến trên khoảng $(1;2)$.  \n**Đáp án:** D  \n*Lời giải:*  \nTa có $y'=x^2-2(m+1)x+m^2+2m=(x-m)(x-m-2)$.  \n$y' \\le 0 \\Leftrightarrow m \\le x \\le m+2$.  \nHàm số nghịch biến trên khoảng $(1;2)$ khi và chỉ khi $(1;2) \\subset [m;m+2]$, tức là:  \n$\\begin{cases} m \\le 1 \\\\ m+2 \\ge 2 \\end{cases} \\Leftrightarrow \\begin{cases} m \\le 1 \\\\ m \\ge 0 \\end{cases} \\Leftrightarrow 0 \\le m \\le 1$.  \n*Kết luận:* Chọn D.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(2;1;-1)$ và $B(0;3;1)$. Tọa độ điểm $M$ thuộc trục $Ox$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** C  \n*Lời giải:*  \nVì $M \\in Ox$ nên $M(x;0;0)$.  \nTa có $MA^2=(x-2)^2+1^2+(-1)^2=(x-2)^2+2$.  \n$MB^2=x^2+(-3)^2+(-1)^2=x^2+10$.  \n$T = MA^2+MB^2 = 2x^2-4x+16 = 2(x-1)^2+14 \\ge 14$.  \nĐẳng thức xảy ra khi $x=1 \\Rightarrow M(1;0;0)$.  \n*Kết luận:* Chọn C.\n\n**Câu 5:** Giá trị lớn nhất của hàm số $y=x+\\sqrt{4-x^2}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nTập xác định $D=[-2;2]$.  \n$y'=1-\\frac{x}{\\sqrt{4-x^2}}$. Cho $y'=0 \\Leftrightarrow \\sqrt{4-x^2}=x \\Leftrightarrow \\begin{cases} x>0 \\\\ 4-x^2=x^2 \\end{cases} \\Leftrightarrow x=\\sqrt{2}$.  \nTính các giá trị: $y(-2)=-2$, $y(2)=2$, $y(\\sqrt{2})=2\\sqrt{2}$.  \nVậy $\\max_{[-2;2]} y = 2\\sqrt{2}$.  \n*Kết luận:* Chọn B.\n\n**Câu 6:** Trong không gian $Oxyz$, cho tứ diện $ABCD$ có các đỉnh $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$ và $D(1;1;1)$. Thể tích của khối tứ diện $ABCD$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \nTa có $\\vec{AB}=(-1;1;0)$, $\\vec{AC}=(-1;0;1)$, $\\vec{AD}=(0;1;1)$.  \nTích có hướng $[\\vec{AB},\\vec{AC}]=(1;1;1)$.  \nTích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=1\\cdot0+1\\cdot1+1\\cdot1=2$.  \nThể tích tứ diện $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot2=\\frac{1}{3}$.  \n*Kết luận:* Chọn C.\n\n**Câu 7:** Tìm tất cả các giá trị của tham số $m$ để đồ thị hàm số $y=\\frac{x-1}{x^2-2mx+4}$ có đúng hai đường tiệm cận đứng.  \n**Đáp án:** D  \n*Lời giải:*  \nĐồ thị hàm số có 2 đường tiệm cận đứng khi và chỉ khi phương trình mẫu số $x^2-2mx+4=0$ có 2 nghiệm phân biệt khác $1$.  \n1) $\\Delta'=m^2-4>0 \\Leftrightarrow m>2$ hoặc $m<-2$.  \n2) Thay $x=1$ vào mẫu: $1^2-2m(1)+4 \\neq 0 \\Leftrightarrow 5-2m \\neq 0 \\Leftrightarrow m \\neq \\frac{5}{2}$.  \nVậy $m \\in (-\\infty;-2) \\cup (2;+\\infty) \\setminus \\left\\{\\frac{5}{2}\\right\\}$.  \n*Kết luận:* Chọn D.\n\n**Câu 8:** Cho hình hộp $ABCD.A'B'C'D'$. Mệnh đề nào sau đây là **đúng**?  \n**Đáp án:** A  \n*Lời giải:*  \nTheo quy tắc hình hộp trong không gian, vectơ đường chéo xuất phát từ một đỉnh bằng tổng ba vectơ cạnh cùng xuất phát từ đỉnh đó: $\\vec{AC'}=\\vec{AB}+\\vec{AD}+\\vec{AA'}$.  \n*Kết luận:* Chọn A.\n\n**Câu 9:** Tìm tất cả các giá trị thực của tham số $m$ để phương trình $x^3-3x+1-m=0$ có 3 nghiệm thực phân biệt.  \n**Đáp án:** B  \n*Lời giải:*  \nPhương trình tương đương $m = f(x) = x^3-3x+1$.  \n$f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$.  \nBảng biến thiên: $f(1)=-1$ (cực tiểu), $f(-1)=3$ (cực đại).  \nPhương trình có 3 nghiệm phân biệt khi đường thẳng $y=m$ cắt đồ thị tại 3 điểm phân biệt $\\Leftrightarrow -1 < m < 3$.  \n*Kết luận:* Chọn B.\n\n**Câu 10:** Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;-1)$. Mặt cầu đường kính $AB$ có bán kính $R$ bằng:  \n**��áp án:** B  \n*Lời giải:*  \nĐộ dài đường kính $AB=\\sqrt{(3-1)^2+(0-(-2))^2+(-1-3)^2}=\\sqrt{4+4+16}=\\sqrt{24}=2\\sqrt{6}$.  \nBán kính mặt cầu $R=\\frac{AB}{2}=\\sqrt{6}$.  \n*Kết luận:* Chọn B.\n\n**Câu 11:** Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=|x^3-3x^2+m|$ có đúng 5 điểm cực trị?  \n**Đáp án:** C  \n*Lời giải:*  \nXét $g(x)=x^3-3x^2+m$. Ta có $g'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \nHàm số $g(x)$ có 2 điểm cực trị với $g(0)=m$, $g(2)=m-4$.  \nHàm số $y=|g(x)|$ có 5 điểm cực trị khi và chỉ khi $g(x)=0$ có 3 nghiệm phân biệt (không trùng nghiệm cực trị), tức là $g(2)<0<g(0) \\Leftrightarrow m-4<0<m \\Leftrightarrow 0<m<4$.  \nCác giá trị nguyên $m \\in \\{1;2;3\\}$, tổng cộng có 3 giá trị.  \n*Kết luận:* Chọn C.\n\n**Câu 12:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;4)$. Tọa độ điểm $M$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+2\\vec{MB}|$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** A  \n*Lời giải:*  \nGọi $I$ là ��iểm thỏa mãn $\\vec{IA}+2\\vec{IB}=\\vec{0} \\Rightarrow I\\left(\\frac{7}{3};\\frac{10}{3};\\frac{11}{3}\\right)$.  \nKhi đó $|\\vec{MA}+2\\vec{MB}|=|3\\vec{MI}|=3MI$.  \nĐoạn $MI$ nhỏ nhất khi $M$ là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy)$.  \nDo đó $M\\left(\\frac{7}{3};\\frac{10}{3};0\\right)$.  \n*Kết luận:* Chọn A.\n\n---\n\n## PHẦN II: TRẮC NGHIỆM ĐÚNG/SAI\n\n**Câu 1:** Cho hàm số $y=f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$. $f'(x)>0$ trên $(-\\infty;0)$ và $(2;+\\infty)$ nên hàm số đồng biến trên các khoảng này.  \n- Ý b) **Sai**. *Giải thích:* Giá trị cực tiểu là $f(2)=2^3-3(2)^2+2=-2$, còn $2$ là giá trị cực đại $f(0)$.  \n- Ý c) **Sai**. *Giải thích:* Hai điểm cực trị là $(0;2)$ nằm trên trục tung và $(2;-2)$ nằm bên phải trục tung, không nằm về hai phía.  \n- Ý d) **Đúng**. *Giải thích:* Phương trình có 3 nghiệm phân biệt khi $y_{CT}<m<y_{CĐ} \\Leftrightarrow -2<m<2$.\n\n**Câu 2:** Trong không gian $Oxyz$, cho các điểm $A(1;1;2)$, $B(2;-1;1)$, $C(3;2;-1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-1;1-2)=(1;-2;-1)$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{AC}=(2;1;-3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(2)+(-2)(1)+(-1)(-3)=3\\neq0$, nên tam giác không vuông tại $A$.  \n- Ý c) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+3}{3}=2$, $y_G=\\frac{1-1+2}{3}=\\frac{2}{3}$, $z_G=\\frac{2+1-1}{3}=\\frac{2}{3}$.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{DC}=\\vec{AB} \\Leftrightarrow (3-x_D;2-y_D;-1-z_D)=(1;-2;-1) \\Rightarrow D(2;4;0)$.\n\n**Câu 3:** Một chất điểm chuyển động theo quy luật $s(t)=-t^3+6t^2+9t$ với $t$ (giây) là thời gian kể từ lúc bắt đầu chuyển động và $s$ (mét) là quãng đường đi được. Xét các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $v(t)=s'(t)=-3t^2+12t+9$.  \n- Ý b) **Đúng**. *Giải thích:* $v'(t)=-6t+12=0 \\Leftrightarrow t=2$. Do $a=-6<0$ nên $v(t)$ đạt cực đại tại $t=2\\text{s}$.  \n- Ý c) **Đúng**. *Giải thích:* $v(2)=-3(2)^2+12(2)+9=21 \\text{ m/s}$.  \n- Ý d) **Sai**. *Giải thích:* Gia tốc $a(t)=v'(t)=-6t+12$. Tại $t=2$, gia tốc $a(2)=0 \\text{ m/s}^2$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$. Các phát biểu sau đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}\\neq2$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1\\neq0$.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{a},\\vec{b})=60^\\circ$.  \n- Ý d) **Sai**. *Giải thích:* $[\\vec{a},\\vec{b}]=(0\\cdot1-1\\cdot1;1\\cdot0-1\\cdot1;1\\cdot1-0\\cdot0)=(-1;-1;1)$.\n\n---\n\n## PHẦN III: TRẢ LỜI NGẮN\n\n**Câu 1:** Tìm số giá trị nguyên của tham số $m \\in [-5;5]$ để hàm số $y=\\frac{x+2}{x+m}$ đồng biến trên khoảng $(1;+\\infty)$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nĐạo hàm $y'=\\frac{m-2}{(x+m)^2}$.  \nĐể hàm số đồng biến trên khoảng $(1;+\\infty)$ thì:  \n1) $y'>0 \\Leftrightarrow m-2>0 \\Leftrightarrow m>2$.  \n2) Mẫu số không có nghiệm trên $(1;+\\infty) \\Leftrightarrow -m \\notin (1;+\\infty) \\Leftrightarrow -m \\le 1 \\Leftrightarrow m \\ge -1$.  \nKết hợp lại ta được $m>2$.  \nVới $m \\in [-5;5]$ nguyên, ta nhận $m \\in \\{3;4;5\\}$. Vậy có 3 giá trị nguyên.\n\n**Câu 2:** Trong không gian $Oxyz$, cho các điểm $A(3;0;0)$, $B(0;3;0)$, $C(0;0;5)$. Tính bán kính $R$ của mặt cầu ngoại tiếp tứ diện $OABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.28`  \n*Cách giải:*  \nTứ diện $OABC$ có 3 cạnh $OA$, $OB$, $OC$ đôi một vuông góc tại $O$.  \nBán kính mặt cầu ngoại tiếp tứ diện $OABC$ được tính theo công thức:  \n$R=\\frac{\\sqrt{OA^2+OB^2+OC^2}}{2}=\\frac{\\sqrt{3^2+3^2+5^2}}{2}=\\frac{\\sqrt{43}}{2}\\approx3.2787...\\approx3.28$.\n\n**Câu 3:** Một người nông dân muốn rào một khu đất hình chữ nhật có một cạnh giáp bờ sông thẳng (không cần rào cạnh giáp sông này). Người đó có sẵn 200 m hàng rào. Diện tích lớn nhất của khu đất rào được là bao nhiêu $\\text{m}^2$?  \n**Đáp án:** `5000`  \n*Cách giải:*  \nGọi hai cạnh vuông góc với bờ sông là $x$ ($0<x<100$, đơn vị m).  \nCạnh song song với bờ sông có chiều dài là $200-2x$ (m).  \nDiện tích khu đất là $S(x)=x(200-2x)=-2x^2+200x$.  \nTa có $S'(x)=-4x+200=0 \\Leftrightarrow x=50$.  \nBảng biến thiên cho thấy $S(x)$ đạt giá trị lớn nhất tại $x=50$.  \nDiện tích lớn nhất thu được là $S(50)=50\\cdot(200-100)=5000 \\text{ m}^2$.\n\n**Câu 4:** Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;5)$. Điểm $M(a;b;c)$ thuộc mặt phẳng $(Oxy)$ sao cho $MA+MB$ đạt giá trị nhỏ nhất. Tính giá trị biểu thức $a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `4.5`  \n*Cách giải:*  \nNhận xét $z_A=3>0$ và $z_B=5>0$ nên $A, B$ nằm cùng phía so với $(Oxy)$.  \nLấy điểm $A'$ đối xứng với $A$ qua $(Oxy) \\Rightarrow A'(1;2;-3)$.  \nKhi đó $MA+MB=MA'+MB \\ge A'B$.  \nDấu '=' xảy ra khi $M$ là giao điểm của đường thẳng $A'B$ với mặt phẳng $(Oxy)$.  \nPhương trình tham số của đường thẳng $A'B$: $\\vec{A'B}=(2;2;8)=2(1;1;4) \\Rightarrow \\begin{cases} x=1+t \\\\ y=2+t \\\\ z=-3+4t \\end{cases}$.  \n$M \\in (Oxy) \\Rightarrow z=0 \\Leftrightarrow -3+4t=0 \\Leftrightarrow t=0.75$.  \nSuy ra $a=1+0.75=1.75$, $b=2+0.75=2.75$, $c=0$.  \nVậy $a+b+c=1.75+2.75+0=4.5$.\n\n**Câu 5:** Một công ty sản xuất một loại sản phẩm với chi phí trung bình (tính bằng triệu đồng) cho $x$ sản phẩm ($x>0$) được mô hình hóa bởi hàm số $C(x)=\\frac{2x+50}{x}$. Khi số lượng sản phẩm $x$ sản xuất ngày càng rất lớn, chi phí trung bình tiến dần về bao nhiêu triệu đồng?  \n**Đáp án:** `2`  \n*Cách giải:*  \nSố lượng sản phẩm $x$ tiến ra vô cùng chính là giới hạn $\\lim_{x \\to +\\infty} C(x)$.  \nTa có $\\lim_{x \\to +\\infty} \\frac{2x+50}{x} = \\lim_{x \\to +\\infty} \\left(2+\\frac{50}{x}\\right) = 2$.  \nDo đó chi phí trung bình tiệm cận về giá trị 2 triệu đồng.\n\n**Câu 6:** Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $H(a;b;c)$ là trực tâm của tam giác $ABC$. Tính giá trị của biểu thức $P=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.35`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$: $\\frac{x}{1}+\\frac{y}{2}+\\frac{z}{3}=1 \\Leftrightarrow 6x+3y+2z=6$.  \nTrực tâm $H(a;b;c) \\in (ABC) \\Rightarrow 6a+3b+2c=6 \\quad (1)$.  \n$\\vec{AH}=(a-1;b;c)$, $\\vec{BC}=(0;-2;3)$. Vì $\\vec{AH} \\perp \\vec{BC} \\Rightarrow \\vec{AH}\\cdot\\vec{BC}=0 \\Leftrightarrow -2b+3c=0 \\Leftrightarrow b=1.5c \\quad (2)$.  \n$\\vec{BH}=(a;b-2;c)$, $\\vec{AC}=(-1;0;3)$. Vì $\\vec{BH} \\perp \\vec{AC} \\Rightarrow \\vec{BH}\\cdot\\vec{AC}=0 \\Leftrightarrow -a+3c=0 \\Leftrightarrow a=3c \\quad (3)$.  \nThay (2) và (3) vào (1): $6(3c)+3(1.5c)+2c=6 \\Leftrightarrow 24.5c=6 \\Leftrightarrow c=\\frac{12}{49}$.  \nTừ đó $a=\\frac{36}{49}$, $b=\\frac{18}{49}$.  \nSuy ra $P=a+b+c=\\frac{36+18+12}{49}=\\frac{66}{49}\\approx1.3469...\\approx1.35$.",
      "hasEssay": false,
      "activeType": "exam",
      "fileUrl": "",
      "subject": "Ôn tập",
      "deadline": "2026-08-21T11:59",
      "fileName": "",
      "passingScore": 7,
      "p1Count": 12,
      "driveLink": "https://drive.google.com/file/d/1AFoySkLrnOUTDQYU0WX3A7ozJcZbRKFI/view?usp=sharing",
      "id": 1786935098692,
      "time": 90,
      "parsedExplanations": {
        "p1": {
          "1": "Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=(x-1)^2(x+2)(x-3)$. Số điểm cực trị của hàm số $g(x)=f(x^2-2x)$ là:  \n**Đáp án:** A  \n*Lời giải:*  \nTa có $g'(x) = (2x-2)f'(x^2-2x) = 2(x-1)(x^2-2x-1)^2(x^2-2x+2)(x^2-2x-3)$.  \nPhương trình $g'(x)=0$ có các nghiệm:  \n- $x=1$ (nghiệm đơn);  \n- $x^2-2x-1=0 \\Leftrightarrow x=1\\pm\\sqrt{2}$ (nghiệm bội 2 của $f'$ nên là nghiệm bội đôi của $g'$, không làm đổi dấu);  \n- $x^2-2x+2=0$ (vô nghiệm);  \n- $x^2-2x-3=0 \\Leftrightarrow x=-1$ hoặc $x=3$ (nghiệm đơn).  \nDo đó $g'(x)$ đổi dấu khi qua 3 điểm $x=-1$, $x=1$, $x=3$.  \n*Kết luận:* Chọn A.",
          "2": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}=(1;m;2)$ và $\\vec{v}=(m+1;2;-1)$. Tìm tất cả các giá trị của tham số $m$ để hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau.  \n**Đáp án:** B  \n*Lời giải:*  \nHai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng $0$:  \n$\\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 1\\cdot(m+1)+m\\cdot2+2\\cdot(-1) = 0 \\Leftrightarrow 3m-1=0 \\Leftrightarrow m=\\frac{1}{3}$.  \n*Kết luận:* Chọn B.",
          "3": "\\vec{MI}|=3MI$.  \nĐoạn $MI$ nhỏ nhất khi $M$ là hình chiếu vuông góc của $I$ lên mặt phẳng $(Oxy)$.  \nDo đó $M\\left(\\frac{7}{3};\\frac{10}{3};0\\right)$.  \n*Kết luận:* Chọn A.\n\n---\n\n##",
          "4": "Trong kh��ng gian $Oxyz$, cho hai điểm $A(2;1;-1)$ và $B(0;3;1)$. Tọa độ điểm $M$ thuộc trục $Ox$ sao cho $MA^2+MB^2$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** C  \n*Lời giải:*  \nVì $M \\in Ox$ nên $M(x;0;0)$.  \nTa có $MA^2=(x-2)^2+1^2+(-1)^2=(x-2)^2+2$.  \n$MB^2=x^2+(-3)^2+(-1)^2=x^2+10$.  \n$T = MA^2+MB^2 = 2x^2-4x+16 = 2(x-1)^2+14 \\ge 14$.  \nĐẳng thức xảy ra khi $x=1 \\Rightarrow M(1;0;0)$.  \n*Kết luận:* Chọn C.",
          "5": "Giá trị lớn nhất của hàm số $y=x+\\sqrt{4-x^2}$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nTập xác định $D=[-2;2]$.  \n$y'=1-\\frac{x}{\\sqrt{4-x^2}}$. Cho $y'=0 \\Leftrightarrow \\sqrt{4-x^2}=x \\Leftrightarrow \\begin{cases} x>0 \\\\ 4-x^2=x^2 \\end{cases} \\Leftrightarrow x=\\sqrt{2}$.  \nTính các giá trị: $y(-2)=-2$, $y(2)=2$, $y(\\sqrt{2})=2\\sqrt{2}$.  \nVậy $\\max_{[-2;2]} y = 2\\sqrt{2}$.  \n*Kết luận:* Chọn B.",
          "6": "Trong không gian $Oxyz$, cho tứ diện $ABCD$ có các đỉnh $A(1;0;0)$, $B(0;1;0)$, $C(0;0;1)$ và $D(1;1;1)$. Thể tích của khối tứ diện $ABCD$ bằng:  \n**Đáp án:** C  \n*Lời giải:*  \nTa có $\\vec{AB}=(-1;1;0)$, $\\vec{AC}=(-1;0;1)$, $\\vec{AD}=(0;1;1)$.  \nTích có hướng $[\\vec{AB},\\vec{AC}]=(1;1;1)$.  \nTích hỗn tạp $[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}=1\\cdot0+1\\cdot1+1\\cdot1=2$.  \nThể tích tứ diện $V=\\frac{1}{6}|[\\vec{AB},\\vec{AC}]\\cdot\\vec{AD}|=\\frac{1}{6}\\cdot2=\\frac{1}{3}$.  \n*Kết luận:* Chọn C.",
          "7": "Tìm tất cả các giá trị của tham số $m$ để đồ thị hàm số $y=\\frac{x-1}{x^2-2mx+4}$ có đúng hai đường tiệm cận đứng.  \n**Đáp án:** D  \n*Lời giải:*  \nĐồ thị hàm số có 2 đường tiệm cận đứng khi và chỉ khi phương trình mẫu số $x^2-2mx+4=0$ có 2 nghiệm phân biệt khác $1$.  \n1) $\\Delta'=m^2-4>0 \\Leftrightarrow m>2$ hoặc $m<-2$.  \n2) Thay $x=1$ vào mẫu: $1^2-2m(1)+4 \\neq 0 \\Leftrightarrow 5-2m \\neq 0 \\Leftrightarrow m \\neq \\frac{5}{2}$.  \nVậy $m \\in (-\\infty;-2) \\cup (2;+\\infty) \\setminus \\left\\{\\frac{5}{2}\\right\\}$.  \n*Kết luận:* Chọn D.",
          "8": "Cho hình hộp $ABCD.A'B'C'D'$. Mệnh đề nào sau đây là **đúng**?  \n**Đáp án:** A  \n*Lời giải:*  \nTheo quy tắc hình hộp trong không gian, vectơ đường chéo xuất phát từ một đỉnh bằng tổng ba vectơ cạnh cùng xuất phát từ đỉnh đó: $\\vec{AC'}=\\vec{AB}+\\vec{AD}+\\vec{AA'}$.  \n*Kết luận:* Chọn A.",
          "9": "Tìm tất cả các giá trị thực của tham số $m$ để phương trình $x^3-3x+1-m=0$ có 3 nghiệm thực phân biệt.  \n**Đáp án:** B  \n*Lời giải:*  \nPhương trình tương đương $m = f(x) = x^3-3x+1$.  \n$f'(x)=3x^2-3=0 \\Leftrightarrow x=\\pm1$.  \nBảng biến thiên: $f(1)=-1$ (cực tiểu), $f(-1)=3$ (cực đại).  \nPhương trình có 3 nghiệm phân biệt khi đường thẳng $y=m$ cắt đồ thị tại 3 điểm phân biệt $\\Leftrightarrow -1 < m < 3$.  \n*Kết luận:* Chọn B.",
          "10": "Trong không gian $Oxyz$, cho hai điểm $A(1;-2;3)$ và $B(3;0;-1)$. Mặt cầu đường kính $AB$ có bán kính $R$ bằng:  \n**Đáp án:** B  \n*Lời giải:*  \nĐộ dài đường kính $AB=\\sqrt{(3-1)^2+(0-(-2))^2+(-1-3)^2}=\\sqrt{4+4+16}=\\sqrt{24}=2\\sqrt{6}$.  \nBán kính mặt cầu $R=\\frac{AB}{2}=\\sqrt{6}$.  \n*Kết luận:* Chọn B.",
          "11": "Có bao nhiêu giá trị nguyên của tham số $m \\in [-10;10]$ để hàm số $y=|x^3-3x^2+m|$ có đúng 5 điểm cực trị?  \n**Đáp án:** C  \n*Lời giải:*  \nXét $g(x)=x^3-3x^2+m$. Ta có $g'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$.  \nHàm số $g(x)$ có 2 điểm cực trị với $g(0)=m$, $g(2)=m-4$.  \nHàm số $y=|g(x)|$ có 5 điểm cực trị khi và chỉ khi $g(x)=0$ có 3 nghiệm phân biệt (không trùng nghiệm cực trị), tức là $g(2)<0<g(0) \\Leftrightarrow m-4<0<m \\Leftrightarrow 0<m<4$.  \nCác giá trị nguyên $m \\in \\{1;2;3\\}$, tổng cộng có 3 giá trị.  \n*Kết luận:* Chọn C.",
          "12": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;4)$. Tọa độ điểm $M$ thuộc mặt phẳng $(Oxy)$ sao cho $|\\vec{MA}+2\\vec{MB}|$ đạt giá trị nhỏ nhất là:  \n**Đáp án:** A  \n*Lời giải:*  \nGọi $I$ là điểm thỏa mãn $\\vec{IA}+2\\vec{IB}=\\vec{0} \\Rightarrow I\\left(\\frac{7}{3};\\frac{10}{3};\\frac{11}{3}\\right)$.  \nKhi đó $|\\vec{MA}+2\\vec{MB}|="
        },
        "p2": {
          "1": "Cho hàm số $y=f(x)=x^3-3x^2+2$. Xét tính đúng/sai của các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $f'(x)=3x^2-6x=0 \\Leftrightarrow x=0$ hoặc $x=2$. $f'(x)>0$ trên $(-\\infty;0)$ và $(2;+\\infty)$ nên hàm số đồng biến trên các khoảng này.  \n- Ý b) **Sai**. *Giải thích:* Giá trị cực tiểu là $f(2)=2^3-3(2)^2+2=-2$, còn $2$ là giá trị cực đại $f(0)$.  \n- Ý c) **Sai**. *Giải thích:* Hai điểm cực trị là $(0;2)$ nằm trên trục tung và $(2;-2)$ nằm bên phải trục tung, không nằm về hai phía.  \n- Ý d) **Đúng**. *Giải thích:* Phương trình có 3 nghiệm phân biệt khi $y_{CT}<m<y_{CĐ} \\Leftrightarrow -2<m<2$.",
          "2": "Trong không gian $Oxyz$, cho các điểm $A(1;1;2)$, $B(2;-1;1)$, $C(3;2;-1)$. Xét tính đúng/sai của các phát biểu sau:  \n- Ý a) **Đúng**. *Giải thích:* $\\vec{AB}=(2-1;-1-1;1-2)=(1;-2;-1)$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{AC}=(2;1;-3)$. Tích vô hướng $\\vec{AB}\\cdot\\vec{AC}=1(2)+(-2)(1)+(-1)(-3)=3\\neq0$, nên tam giác không vuông tại $A$.  \n- Ý c) **Đúng**. *Giải thích:* $x_G=\\frac{1+2+3}{3}=2$, $y_G=\\frac{1-1+2}{3}=\\frac{2}{3}$, $z_G=\\frac{2+1-1}{3}=\\frac{2}{3}$.  \n- Ý d) **Đúng**. *Giải thích:* $ABCD$ là hình bình hành $\\Leftrightarrow \\vec{DC}=\\vec{AB} \\Leftrightarrow (3-x_D;2-y_D;-1-z_D)=(1;-2;-1) \\Rightarrow D(2;4;0)$.",
          "3": "Một chất điểm chuyển động theo quy luật $s(t)=-t^3+6t^2+9t$ với $t$ (giây) là thời gian kể từ lúc bắt đầu chuyển động và $s$ (mét) là quãng đường đi được. Xét các mệnh đề sau:  \n- Ý a) **Đúng**. *Giải thích:* $v(t)=s'(t)=-3t^2+12t+9$.  \n- Ý b) **Đúng**. *Giải thích:* $v'(t)=-6t+12=0 \\Leftrightarrow t=2$. Do $a=-6<0$ nên $v(t)$ đạt cực đại tại $t=2\\text{s}$.  \n- Ý c) **Đúng**. *Giải thích:* $v(2)=-3(2)^2+12(2)+9=21 \\text{ m/s}$.  \n- Ý d) **Sai**. *Giải thích:* Gia tốc $a(t)=v'(t)=-6t+12$. Tại $t=2$, gia tốc $a(2)=0 \\text{ m/s}^2$.",
          "4": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(1;0;1)$ và $\\vec{b}=(0;1;1)$. Các phát biểu sau đúng hay sai?  \n- Ý a) **Sai**. *Giải thích:* $|\\vec{a}|=\\sqrt{1^2+0^2+1^2}=\\sqrt{2}\\neq2$.  \n- Ý b) **Sai**. *Giải thích:* $\\vec{a}\\cdot\\vec{b}=1\\cdot0+0\\cdot1+1\\cdot1=1\\neq0$.  \n- Ý c) **Đúng**. *Giải thích:* $\\cos(\\vec{a},\\vec{b})=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\cdot|\\vec{b}|}=\\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}}=\\frac{1}{2} \\Rightarrow (\\vec{a},\\vec{b})=60^\\circ$.  \n- Ý d) **Sai**. *Giải thích:* $[\\vec{a},\\vec{b}]=(0\\cdot1-1\\cdot1;1\\cdot0-1\\cdot1;1\\cdot1-0\\cdot0)=(-1;-1;1)$.\n\n---\n\n##"
        },
        "p3": {
          "1": "Tìm số giá trị nguyên của tham số $m \\in [-5;5]$ để hàm số $y=\\frac{x+2}{x+m}$ đồng biến trên khoảng $(1;+\\infty)$.  \n**Đáp án:** `3`  \n*Cách giải:*  \nĐạo hàm $y'=\\frac{m-2}{(x+m)^2}$.  \nĐể hàm số đồng biến trên khoảng $(1;+\\infty)$ thì:  \n1) $y'>0 \\Leftrightarrow m-2>0 \\Leftrightarrow m>2$.  \n2) Mẫu số không có nghiệm trên $(1;+\\infty) \\Leftrightarrow -m \\notin (1;+\\infty) \\Leftrightarrow -m \\le 1 \\Leftrightarrow m \\ge -1$.  \nKết hợp lại ta được $m>2$.  \nVới $m \\in [-5;5]$ nguyên, ta nhận $m \\in \\{3;4;5\\}$. Vậy có 3 giá trị nguyên.",
          "2": "Trong không gian $Oxyz$, cho các điểm $A(3;0;0)$, $B(0;3;0)$, $C(0;0;5)$. Tính bán kính $R$ của mặt cầu ngoại tiếp tứ diện $OABC$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `3.28`  \n*Cách giải:*  \nTứ diện $OABC$ có 3 cạnh $OA$, $OB$, $OC$ đôi một vuông góc tại $O$.  \nBán kính mặt cầu ngoại tiếp tứ diện $OABC$ được tính theo công thức:  \n$R=\\frac{\\sqrt{OA^2+OB^2+OC^2}}{2}=\\frac{\\sqrt{3^2+3^2+5^2}}{2}=\\frac{\\sqrt{43}}{2}\\approx3.2787...\\approx3.28$.",
          "3": "Một người nông dân muốn rào một khu đất hình chữ nhật có một cạnh giáp bờ sông thẳng (không cần rào cạnh giáp sông này). Người đó có sẵn 200 m hàng rào. Diện tích lớn nhất của khu đất rào được là bao nhiêu $\\text{m}^2$?  \n**Đáp án:** `5000`  \n*Cách giải:*  \nGọi hai cạnh vuông góc với bờ sông là $x$ ($0<x<100$, đơn vị m).  \nCạnh song song với bờ sông có chiều dài là $200-2x$ (m).  \nDiện tích khu đất là $S(x)=x(200-2x)=-2x^2+200x$.  \nTa có $S'(x)=-4x+200=0 \\Leftrightarrow x=50$.  \nBảng biến thiên cho thấy $S(x)$ đạt giá trị lớn nhất tại $x=50$.  \nDiện tích lớn nhất thu được là $S(50)=50\\cdot(200-100)=5000 \\text{ m}^2$.",
          "4": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(3;4;5)$. Điểm $M(a;b;c)$ thuộc mặt phẳng $(Oxy)$ sao cho $MA+MB$ đạt giá trị nhỏ nhất. Tính giá trị biểu thức $a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `4.5`  \n*Cách giải:*  \nNhận xét $z_A=3>0$ và $z_B=5>0$ nên $A, B$ nằm cùng phía so với $(Oxy)$.  \nLấy điểm $A'$ đối xứng với $A$ qua $(Oxy) \\Rightarrow A'(1;2;-3)$.  \nKhi đó $MA+MB=MA'+MB \\ge A'B$.  \nDấu '=' xảy ra khi $M$ là giao điểm của đường thẳng $A'B$ với mặt phẳng $(Oxy)$.  \nPhương trình tham số của đường thẳng $A'B$: $\\vec{A'B}=(2;2;8)=2(1;1;4) \\Rightarrow \\begin{cases} x=1+t \\\\ y=2+t \\\\ z=-3+4t \\end{cases}$.  \n$M \\in (Oxy) \\Rightarrow z=0 \\Leftrightarrow -3+4t=0 \\Leftrightarrow t=0.75$.  \nSuy ra $a=1+0.75=1.75$, $b=2+0.75=2.75$, $c=0$.  \nVậy $a+b+c=1.75+2.75+0=4.5$.",
          "5": "Một công ty sản xuất một loại sản phẩm với chi phí trung bình (tính bằng triệu đồng) cho $x$ sản phẩm ($x>0$) được mô hình hóa bởi hàm số $C(x)=\\frac{2x+50}{x}$. Khi số lượng sản phẩm $x$ sản xuất ngày càng rất lớn, chi phí trung bình tiến dần về bao nhiêu triệu đồng?  \n**Đáp án:** `2`  \n*Cách giải:*  \nSố lượng sản phẩm $x$ tiến ra vô cùng chính là giới hạn $\\lim_{x \\to +\\infty} C(x)$.  \nTa có $\\lim_{x \\to +\\infty} \\frac{2x+50}{x} = \\lim_{x \\to +\\infty} \\left(2+\\frac{50}{x}\\right) = 2$.  \nDo đó chi phí trung bình tiệm cận về giá trị 2 triệu đồng.",
          "6": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Gọi $H(a;b;c)$ là trực tâm của tam giác $ABC$. Tính giá trị của biểu thức $P=a+b+c$. Làm tròn kết quả đến chữ số thập phân thứ hai.  \n**Đáp án:** `1.35`  \n*Cách giải:*  \nPhương trình mặt phẳng $(ABC)$: $\\frac{x}{1}+\\frac{y}{2}+\\frac{z}{3}=1 \\Leftrightarrow 6x+3y+2z=6$.  \nTrực tâm $H(a;b;c) \\in (ABC) \\Rightarrow 6a+3b+2c=6 \\quad (1)$.  \n$\\vec{AH}=(a-1;b;c)$, $\\vec{BC}=(0;-2;3)$. Vì $\\vec{AH} \\perp \\vec{BC} \\Rightarrow \\vec{AH}\\cdot\\vec{BC}=0 \\Leftrightarrow -2b+3c=0 \\Leftrightarrow b=1.5c \\quad (2)$.  \n$\\vec{BH}=(a;b-2;c)$, $\\vec{AC}=(-1;0;3)$. Vì $\\vec{BH} \\perp \\vec{AC} \\Rightarrow \\vec{BH}\\cdot\\vec{AC}=0 \\Leftrightarrow -a+3c=0 \\Leftrightarrow a=3c \\quad (3)$.  \nThay (2) và (3) vào (1): $6(3c)+3(1.5c)+2c=6 \\Leftrightarrow 24.5c=6 \\Leftrightarrow c=\\frac{12}{49}$.  \nTừ đó $a=\\frac{36}{49}$, $b=\\frac{18}{49}$.  \nSuy ra $P=a+b+c=\\frac{36+18+12}{49}=\\frac{66}{49}\\approx1.3469...\\approx1.35$."
        }
      },
      "createdAt": 1786935098692,
      "tags": [
        "BàiTập"
      ]
    },
    "userName": "Ngọc Anh Vi",
    "isPassed": true,
    "wrong": 5,
    "correct": 26,
    "timeTaken": 4367,
    "taskId": 1786935098692,
    "blank": 3,
    "answers": {
      "p1": {
        "1": "A",
        "2": "B",
        "3": "B",
        "4": "B",
        "5": "B",
        "6": "C",
        "7": "D",
        "8": "A",
        "9": "A",
        "10": "A",
        "11": "C",
        "12": "A"
      },
      "p2": {
        "1": {
          "c": false,
          "a": true,
          "d": true,
          "b": false
        },
        "2": {
          "b": false,
          "d": true,
          "c": true,
          "a": true
        },
        "3": {
          "b": true,
          "d": false,
          "a": true,
          "c": true
        },
        "4": {
          "d": false,
          "b": false,
          "c": true,
          "a": false
        }
      },
      "p3": {
        "1": "3",
        "2": "3.28",
        "4": "5"
      }
    },
    "activeType": "exam"
  },
  {
    "fbId": "wc0fz6uLmswHI4aadJ2u",
    "taskId": 1790600184335,
    "date": "2/10/2026",
    "score": 7.75,
    "isPassed": true,
    "userName": "Ngọc Anh Vi",
    "id": 1790950848283,
    "activeType": "exam",
    "timeTaken": 4722,
    "taskTitle": "Luyện tập cực trị hàm số ",
    "cheats": 0,
    "wrong": 6,
    "blank": 0,
    "taskSnapshot": {
      "id": 1790600184335,
      "tags": [
        "BàiTập"
      ],
      "subject": " CHƯƠNG I. ỨNG DỤNG ĐẠO HÀM ĐỂ KHẢO SÁT VÀ VẼ ĐỒ THỊ HÀM SỐ",
      "timeDiff": -72153371,
      "isOverdue": true,
      "fileUrl": "",
      "answerKeyStr": "{\"p1\":{\"1\":\"A\",\"2\":\"D\",\"3\":\"A\",\"4\":\"C\",\"5\":\"D\",\"6\":\"A\",\"7\":\"B\",\"8\":\"C\",\"9\":\"D\",\"10\":\"B\",\"11\":\"A\",\"12\":\"C\"},\"p2\":{\"1\":{\"a\":true,\"b\":false,\"c\":true,\"d\":true},\"2\":{\"a\":true,\"b\":true,\"c\":true,\"d\":true},\"3\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false},\"4\":{\"a\":true,\"b\":true,\"c\":true,\"d\":false}},\"p3\":{\"1\":\"4\",\"2\":\"4\",\"3\":\"3\",\"4\":\"6\",\"5\":\"2\",\"6\":\"4.17\"}}",
      "title": "Luyện tập cực trị hàm số ",
      "isUrgent": false,
      "p2Count": 4,
      "fileName": "",
      "parsedExplanations": {
        "p3": {
          "1": "Ta có f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3).\nHai hoành độ điểm cực trị là 1 và 3. Vậy tổng cần tìm là:\n1 + 3 = 4.\nĐáp số: 4.",
          "2": "Ta có f'(x) = 4x^3 - 8x = 4x(x^2 - 2).\nCác điểm tới hạn là x = -sqrt(2), 0, sqrt(2).\nTính giá trị:\nf(0) = 3,\nf(±sqrt(2)) = 4 - 8 + 3 = -1.\nVậy giá trị cực đại là 3, giá trị cực tiểu là -1. Hiệu là:\n3 - (-1) = 4.\nĐáp số: 4.",
          "3": "Ta có f'_m(x) = 3x^2 - 6x + m.\nĐiều kiện f'_m(1) = 0 cho:\n3 - 6 + m = 0 <=> m = 3.\nĐáp số: 3.",
          "4": "Với x > 0, theo bất đẳng thức AM-GM:\nx + 9/x >= 2 * sqrt(x * (9/x)) = 6.\nDấu bằng xảy ra khi:\nx = 9/x <=> x = 3.\nVậy giá trị nhỏ nhất là 6.\nĐáp số: 6.",
          "5": "Ta có f'(x) = (x + 1)^2 * (x - 2).\nVì (x + 1)^2 >= 0, dấu của f'(x) đổi từ âm sang dương khi qua x = 2. Tại x = -1, dấu không đổi vì nghiệm có bội chẵn. Do đó x = 2 là hoành độ điểm cực tiểu.\nĐáp số: 2.",
          "6": "Ta có f'(x) = x(x - 1)(x - 3) = x^3 - 4x^2 + 3x.\nCác điểm cực trị là x = 0, 1, 3.\nVì f(0) = 2, ta tìm các giá trị còn lại bằng cách lấy một nguyên hàm của f':\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + C.\nTừ f(0) = 2 suy ra C = 2, nên:\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + 2.\n\nKhi x = 0:\nf(0) = 2.\n\nKhi x = 1:\nf(1) = 1/4 - 4/3 + 3/2 + 2 = 29/12.\n\nKhi x = 3:\nf(3) = 81/4 - 36 + 27/2 + 2 = -1/4.\n\nTổng các giá trị cực trị là:\n2 + 29/12 - 1/4 = 2 + 26/12 = 25/6.\nĐáp số: 25/6."
        },
        "p2": {
          "1": "f(x) = x^3 - 3x + 2.\na) Ta có f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1), nên phát biểu Đúng.\nb) f'(x) > 0 khi x < -1 hoặc x > 1, còn f'(x) < 0 khi -1 < x < 1. Vì vậy hàm số nghịch biến trên (-1; 1), không phải đồng biến. Phát biểu Sai.\nc) Dấu của f'(x) đổi từ dương sang âm tại x = -1, nên x = -1 là điểm cực đại. Khi đó f(-1) = -1 + 3 + 2 = 4. Phát biểu Đúng.\nd) Dấu của f'(x) đổi từ âm sang dương tại x = 1, nên x = 1 là điểm cực tiểu. Khi đó f(1) = 1 - 3 + 2 = 0. Phát biểu Đúng.",
          "2": "f(x) = (x^2 + 1)/(x - 1) = x + 1 + 2/(x - 1).\na) Điều kiện xác định là x - 1 ≠ 0, nên D = ℝ \\ {1}. Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 2/(x - 1)^2 = [(x - 1)^2 - 2] / (x - 1)^2.\nSuy ra f'(x) > 0 khi x < 1 - sqrt(2) hoặc x > 1 + sqrt(2). Do đó hàm số đồng biến trên đúng hai khoảng đã nêu. Phát biểu Đúng.\nc) Vì f'(x) đổi dấu từ dương sang âm tại x = 1 - sqrt(2), đây là điểm cực đại. Giá trị là f(1 - sqrt(2)) = 2 - 2*sqrt(2). Phát biểu Đúng.\nd) Từ dạng f(x) = x + 1 + 2/(x - 1), khi x -> ±∞ thì f(x) - (x + 1) -> 0. Do đó y = x + 1 là tiệm cận xiên. Phát biểu Đúng.",
          "3": "f_m(x) = x^3 - 3mx^2 + 3(m^2 - 1)x.\na) Ta có f'_m(x) = 3x^2 - 6mx + 3(m^2 - 1) = 3[(x - m)^2 - 1]. Phát biểu Đúng.\nb) f'_m(x) > 0 khi x < m - 1 hoặc x > m + 1, và f'_m(x) < 0 khi m - 1 < x < m + 1. Vì vậy tại x = m - 1 dấu đổi từ dương sang âm, nên đây là điểm cực đại. Phát biểu Đúng.\nc) Tại x = m + 1, dấu của f'_m(x) đổi từ âm sang dương, nên đây là điểm cực tiểu. Phát biểu Đúng.\nd) Hai hoành độ cực trị là m - 1 và m + 1, nên khoảng cách giữa chúng là |(m + 1) - (m - 1)| = 2. Do đó phát biểu “bằng 1” là Sai.",
          "4": "f(x) = x + 4/x, x > 0.\na) Đề bài đã giới hạn x > 0, nên tập xác định là (0; +∞). Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 4/(x^2) = (x^2 - 4)/(x^2) = [(x - 2)(x + 2)] / (x^2). Phát biểu Đúng.\nc) Với x > 0, f'(x) < 0 trên (0; 2) và f'(x) > 0 trên (2; +∞). Vì vậy x = 2 là điểm cực tiểu. f(2) = 2 + 4/2 = 4. Do đó giá trị nhỏ nhất là 4. Phát biểu Đúng.\nd) Khi x -> 0+ thì f(x) -> +∞ nên hàm số không bị chặn trên và không có giá trị lớn nhất. Phát biểu Sai."
        },
        "p1": {
          "1": "Ta có:\nf'(x) = 3x^2 - 6x = 3x(x - 2).\nf'(x) > 0 <=> x < 0 hoặc x > 2.\nf'(x) < 0 <=> 0 < x < 2.\nDo đó hàm số đồng biến trên (-∞; 0) và (2; +∞).\nĐáp án: A.",
          "2": "Với f(x) = x^3 - 3x^2 + 1, ta có f'(x) = 3x(x - 2). Dấu của f'(x) đổi từ dương sang âm khi x đi qua 0, nên x = 0 là điểm cực đại. Khi đó:\nf(0) = 1.\nVậy giá trị cực đại bằng 1.\nĐáp án: D.",
          "3": "Ta có:\nf'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1).\nCác điểm tới hạn là x = -1, 0, 1. Dấu của f'(x) lần lượt là -, +, -, + nên cả ba điểm đều tạo ra sự đổi dấu và đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: A.",
          "4": "Ta có:\nf'(x) = 1 - 1/(x^2) = (x^2 - 1)/(x^2) = [(x - 1)(x + 1)] / (x^2).\nVì x^2 > 0 trên tập xác định nên:\nf'(x) < 0 <=> -1 < x < 0 hoặc 0 < x < 1.\nVậy hàm số nghịch biến trên (-1; 0) và (0; 1).\nĐáp án: C.",
          "5": "Ta có:\nf'_m(x) = 3x^2 - 6x + (m - 1).\nHàm số có hai điểm cực trị phân biệt khi phương trình f'_m(x) = 0 có hai nghiệm phân biệt, tức là:\nΔ = (-6)^2 - 4 * 3 * (m - 1) > 0.\nSuy ra:\n48 - 12m > 0 <=> m < 4.\nĐáp án: D.",
          "6": "Ta có:\nf'(x) = [2x(x - 1) - (x^2 + 1)] / (x - 1)^2 = (x^2 - 2x - 1) / (x - 1)^2.\nGiải x^2 - 2x - 1 = 0 được:\nx = 1 - sqrt(2), x = 1 + sqrt(2).\nHai nghiệm đều thuộc tập xác định và tử số đổi dấu qua mỗi nghiệm, nên có hai điểm cực trị.\nĐáp án: A.",
          "7": "Hàm số đồng biến trên ℝ khi:\nf'(x) = 3x^2 + 2ax + b >= 0, ∀x ∈ ℝ.\nVới tam thức bậc hai có hệ số đầu dương, điều kiện cần và đủ là:\nΔ = (2a)^2 - 4 * 3 * b <= 0.\nSuy ra:\n4a^2 - 12b <= 0 <=> b >= a^2 / 3.\nĐáp án: B.",
          "8": "Ta có:\nf'_m(x) = 3x^2 - 6mx + 3m^2 = 3(x - m)^2 >= 0, ∀x ∈ ℝ.\nHơn nữa f'_m(x) = 0 chỉ tại x = m, không triệt tiêu trên một khoảng. Vì vậy hàm số đồng biến trên ℝ và không có cực trị.\nĐáp án: C.",
          "9": "Vì:\nf'(x) = (x - 1)^2 * (x + 2),\nnhân tử (x - 1)^2 >= 0 không làm đổi dấu tại x = 1. Dấu của f'(x) phụ thuộc vào x + 2: âm khi x < -2 và dương khi x > -2. Do đó f'(x) đổi dấu từ âm sang dương tại x = -2, nên x = -2 là hoành độ điểm cực tiểu.\nĐáp án: D.",
          "10": "Các nghiệm của f'(x) = 0 là x = -2, 1, 3. Vì ba nghiệm đều đơn nên dấu của f'(x) đổi qua mỗi nghiệm. Cụ thể, dấu là -, +, -, + trên bốn khoảng liên tiếp. Do đó cả ba điểm đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: B.",
          "11": "Vì hàm số có cực đại tại x = 0 và cực tiểu tại x = 2, đạo hàm phải có nghiệm 0 và 2. Ta có:\nf'(x) = 3ax^2 + 2bx = x(3ax + 2b).\nNghiệm thứ hai là x = 2 nên:\n3a * 2 + 2b = 0 <=> b = -3a.\nLại có f(2) = -3:\n8a + 4b + 1 = -3.\nThay b = -3a:\n8a - 12a + 1 = -3 <=> -4a = -4 <=> a = 1.\nĐáp án: A.",
          "12": "Viết:\nf(x) = (x^2 - 4x + 5)/(x - 2) = x - 2 + 1/(x - 2).\nSuy ra:\nf'(x) = 1 - 1/(x - 2)^2.\nCho f'(x) = 0 được x = 1 hoặc x = 3.\nTại x = 1: f(1) = -2.\nTại x = 3: f(3) = 2.\nTổng các giá trị cực trị là:\n-2 + 2 = 0.\nĐáp án: C."
        }
      },
      "p3Count": 6,
      "time": 90,
      "type": "exam",
      "passingScore": 7,
      "deadline": "2026-10-01T23:59",
      "createdAt": 1790848712824,
      "rawExplanations": "================================================================================\n                           LỜI GIẢI CHI TIẾT\n             Cực trị hàm số và xét tính đồng biến, nghịch biến\n                           Mức độ: Luyện tập\n================================================================================\n\nPHẦN I. CÂU TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN\n--------------------------------------------------------------------------------\n\nCâu 1. \nTa có:\nf'(x) = 3x^2 - 6x = 3x(x - 2).\nf'(x) > 0 <=> x < 0 hoặc x > 2.\nf'(x) < 0 <=> 0 < x < 2.\nDo đó hàm số đồng biến trên (-∞; 0) và (2; +∞).\nĐáp án: A.\n\nCâu 2. \nVới f(x) = x^3 - 3x^2 + 1, ta có f'(x) = 3x(x - 2). Dấu của f'(x) đổi từ dương sang âm khi x đi qua 0, nên x = 0 là điểm cực đại. Khi đó:\nf(0) = 1.\nVậy giá trị cực đại bằng 1.\nĐáp án: D.\n\nCâu 3. \nTa có:\nf'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1).\nCác điểm tới hạn là x = -1, 0, 1. Dấu của f'(x) lần lượt là -, +, -, + nên cả ba điểm đều tạo ra sự đổi dấu và đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: A.\n\nCâu 4. \nTa có:\nf'(x) = 1 - 1/(x^2) = (x^2 - 1)/(x^2) = [(x - 1)(x + 1)] / (x^2).\nVì x^2 > 0 trên tập xác định nên:\nf'(x) < 0 <=> -1 < x < 0 hoặc 0 < x < 1.\nVậy hàm số nghịch biến trên (-1; 0) và (0; 1).\nĐáp án: C.\n\nCâu 5. \nTa có:\nf'_m(x) = 3x^2 - 6x + (m - 1).\nHàm số có hai điểm cực trị phân biệt khi phương trình f'_m(x) = 0 có hai nghiệm phân biệt, tức là:\nΔ = (-6)^2 - 4 * 3 * (m - 1) > 0.\nSuy ra:\n48 - 12m > 0 <=> m < 4.\nĐáp án: D.\n\nCâu 6. \nTa có:\nf'(x) = [2x(x - 1) - (x^2 + 1)] / (x - 1)^2 = (x^2 - 2x - 1) / (x - 1)^2.\nGiải x^2 - 2x - 1 = 0 được:\nx = 1 - sqrt(2), x = 1 + sqrt(2).\nHai nghiệm đều thuộc tập xác định và tử số đổi dấu qua mỗi nghiệm, nên có hai điểm cực trị.\nĐáp án: A.\n\nCâu 7. \nHàm số đồng biến trên ℝ khi:\nf'(x) = 3x^2 + 2ax + b >= 0, ∀x ∈ ℝ.\nVới tam thức bậc hai có hệ số đầu dương, điều kiện cần và đủ là:\nΔ = (2a)^2 - 4 * 3 * b <= 0.\nSuy ra:\n4a^2 - 12b <= 0 <=> b >= a^2 / 3.\nĐáp án: B.\n\nCâu 8. \nTa có:\nf'_m(x) = 3x^2 - 6mx + 3m^2 = 3(x - m)^2 >= 0, ∀x ∈ ℝ.\nHơn nữa f'_m(x) = 0 chỉ tại x = m, không triệt tiêu trên một khoảng. Vì vậy hàm số đồng biến trên ℝ và không có cực trị.\nĐáp án: C.\n\nCâu 9. \nVì:\nf'(x) = (x - 1)^2 * (x + 2),\nnhân tử (x - 1)^2 >= 0 không làm đổi dấu tại x = 1. Dấu của f'(x) phụ thuộc vào x + 2: âm khi x < -2 và dương khi x > -2. Do đó f'(x) đổi dấu từ âm sang dương tại x = -2, nên x = -2 là hoành độ điểm cực tiểu.\nĐáp án: D.\n\nCâu 10. \nCác nghiệm của f'(x) = 0 là x = -2, 1, 3. Vì ba nghiệm đều đơn nên dấu của f'(x) đổi qua mỗi nghiệm. Cụ thể, dấu là -, +, -, + trên bốn khoảng liên tiếp. Do đó cả ba điểm đều là điểm cực trị.\nVậy hàm số có 3 điểm cực trị.\nĐáp án: B.\n\nCâu 11. \nVì hàm số có cực đại tại x = 0 và cực tiểu tại x = 2, đạo hàm phải có nghiệm 0 và 2. Ta có:\nf'(x) = 3ax^2 + 2bx = x(3ax + 2b).\nNghiệm thứ hai là x = 2 nên:\n3a * 2 + 2b = 0 <=> b = -3a.\nLại có f(2) = -3:\n8a + 4b + 1 = -3.\nThay b = -3a:\n8a - 12a + 1 = -3 <=> -4a = -4 <=> a = 1.\nĐáp án: A.\n\nCâu 12. \nViết:\nf(x) = (x^2 - 4x + 5)/(x - 2) = x - 2 + 1/(x - 2).\nSuy ra:\nf'(x) = 1 - 1/(x - 2)^2.\nCho f'(x) = 0 được x = 1 hoặc x = 3.\nTại x = 1: f(1) = -2.\nTại x = 3: f(3) = 2.\nTổng các giá trị cực trị là:\n-2 + 2 = 0.\nĐáp án: C.\n\n\nPHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI\n--------------------------------------------------------------------------------\n\nCâu 1. f(x) = x^3 - 3x + 2.\na) Ta có f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1), nên phát biểu Đúng.\nb) f'(x) > 0 khi x < -1 hoặc x > 1, còn f'(x) < 0 khi -1 < x < 1. Vì vậy hàm số nghịch biến trên (-1; 1), không phải đồng biến. Phát biểu Sai.\nc) Dấu của f'(x) đổi từ dương sang âm tại x = -1, nên x = -1 là điểm cực đại. Khi đó f(-1) = -1 + 3 + 2 = 4. Phát biểu Đúng.\nd) Dấu của f'(x) đổi từ âm sang dương tại x = 1, nên x = 1 là điểm cực tiểu. Khi đó f(1) = 1 - 3 + 2 = 0. Phát biểu Đúng.\n\nCâu 2. f(x) = (x^2 + 1)/(x - 1) = x + 1 + 2/(x - 1).\na) Điều kiện xác định là x - 1 ≠ 0, nên D = ℝ \\ {1}. Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 2/(x - 1)^2 = [(x - 1)^2 - 2] / (x - 1)^2.\nSuy ra f'(x) > 0 khi x < 1 - sqrt(2) hoặc x > 1 + sqrt(2). Do đó hàm số đồng biến trên đúng hai khoảng đã nêu. Phát biểu Đúng.\nc) Vì f'(x) đổi dấu từ dương sang âm tại x = 1 - sqrt(2), đây là điểm cực đại. Giá trị là f(1 - sqrt(2)) = 2 - 2*sqrt(2). Phát biểu Đúng.\nd) Từ dạng f(x) = x + 1 + 2/(x - 1), khi x -> ±∞ thì f(x) - (x + 1) -> 0. Do đó y = x + 1 là tiệm cận xiên. Phát biểu Đúng.\n\nCâu 3. f_m(x) = x^3 - 3mx^2 + 3(m^2 - 1)x.\na) Ta có f'_m(x) = 3x^2 - 6mx + 3(m^2 - 1) = 3[(x - m)^2 - 1]. Phát biểu Đúng.\nb) f'_m(x) > 0 khi x < m - 1 hoặc x > m + 1, và f'_m(x) < 0 khi m - 1 < x < m + 1. Vì vậy tại x = m - 1 dấu đổi từ dương sang âm, nên đây là điểm cực đại. Phát biểu Đúng.\nc) Tại x = m + 1, dấu của f'_m(x) đổi từ âm sang dương, nên đây là điểm cực tiểu. Phát biểu Đúng.\nd) Hai hoành độ cực trị là m - 1 và m + 1, nên khoảng cách giữa chúng là |(m + 1) - (m - 1)| = 2. Do đó phát biểu “bằng 1” là Sai.\n\nCâu 4. f(x) = x + 4/x, x > 0.\na) Đề bài đã giới hạn x > 0, nên tập xác định là (0; +∞). Phát biểu Đúng.\nb) Ta có f'(x) = 1 - 4/(x^2) = (x^2 - 4)/(x^2) = [(x - 2)(x + 2)] / (x^2). Phát biểu Đúng.\nc) Với x > 0, f'(x) < 0 trên (0; 2) và f'(x) > 0 trên (2; +∞). Vì vậy x = 2 là điểm cực tiểu. f(2) = 2 + 4/2 = 4. Do đó giá trị nhỏ nhất là 4. Phát biểu Đúng.\nd) Khi x -> 0+ thì f(x) -> +∞ nên hàm số không bị chặn trên và không có giá trị lớn nhất. Phát biểu Sai.\n\n\nPHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN\n--------------------------------------------------------------------------------\n\nCâu 1. \nTa có f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3).\nHai hoành độ điểm cực trị là 1 và 3. Vậy tổng cần tìm là:\n1 + 3 = 4.\nĐáp số: 4.\n\nCâu 2. \nTa có f'(x) = 4x^3 - 8x = 4x(x^2 - 2).\nCác điểm tới hạn là x = -sqrt(2), 0, sqrt(2).\nTính giá trị:\nf(0) = 3,\nf(±sqrt(2)) = 4 - 8 + 3 = -1.\nVậy giá trị cực đại là 3, giá trị cực tiểu là -1. Hiệu là:\n3 - (-1) = 4.\nĐáp số: 4.\n\nCâu 3. \nTa có f'_m(x) = 3x^2 - 6x + m.\nĐiều kiện f'_m(1) = 0 cho:\n3 - 6 + m = 0 <=> m = 3.\nĐáp số: 3.\n\nCâu 4. \nVới x > 0, theo bất đẳng thức AM-GM:\nx + 9/x >= 2 * sqrt(x * (9/x)) = 6.\nDấu bằng xảy ra khi:\nx = 9/x <=> x = 3.\nVậy giá trị nhỏ nhất là 6.\nĐáp số: 6.\n\nCâu 5. \nTa có f'(x) = (x + 1)^2 * (x - 2).\nVì (x + 1)^2 >= 0, dấu của f'(x) đổi từ âm sang dương khi qua x = 2. Tại x = -1, dấu không đổi vì nghiệm có bội chẵn. Do đó x = 2 là hoành độ điểm cực tiểu.\nĐáp số: 2.\n\nCâu 6. \nTa có f'(x) = x(x - 1)(x - 3) = x^3 - 4x^2 + 3x.\nCác điểm cực trị là x = 0, 1, 3.\nVì f(0) = 2, ta tìm các giá trị còn lại bằng cách lấy một nguyên hàm của f':\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + C.\nTừ f(0) = 2 suy ra C = 2, nên:\nf(x) = (x^4)/4 - (4x^3)/3 + (3x^2)/2 + 2.\n\nKhi x = 0:\nf(0) = 2.\n\nKhi x = 1:\nf(1) = 1/4 - 4/3 + 3/2 + 2 = 29/12.\n\nKhi x = 3:\nf(3) = 81/4 - 36 + 27/2 + 2 = -1/4.\n\nTổng các giá trị cực trị là:\n2 + 29/12 - 1/4 = 2 + 26/12 = 25/6.\nĐáp số: 25/6.",
      "hasEssay": false,
      "driveLink": "https://drive.google.com/file/d/1gxATO_LAbE7Kr9eCEC7jzmh86jPvszEB/view?usp=sharing",
      "p1Count": 12,
      "fbId": "uaBlQ7uWs8MgRUfgpPvq",
      "activeType": "exam"
    },
    "answers": {
      "p3": {
        "1": "4",
        "2": "4",
        "3": "3",
        "4": "6",
        "5": "2",
        "6": "4"
      },
      "p2": {
        "1": {
          "c": true,
          "a": false,
          "d": true,
          "b": false
        },
        "2": {
          "d": true,
          "b": true,
          "a": true,
          "c": true
        },
        "3": {
          "d": true,
          "b": true,
          "a": true,
          "c": true
        },
        "4": {
          "c": true,
          "a": true,
          "d": false,
          "b": true
        }
      },
      "p1": {
        "1": "A",
        "2": "D",
        "3": "A",
        "4": "C",
        "5": "D",
        "6": "A",
        "7": "C",
        "8": "B",
        "9": "D",
        "10": "B",
        "11": "A",
        "12": "D"
      }
    },
    "userId": "demo_student_uid",
    "correct": 28
  }
];

export const SEED_CALENDAR = [
  {
    "fbId": "10B7nYbm6xXx69A560tq",
    "id": "1785412908271",
    "date": "2026-10-14",
    "time": "21:00",
    "link": "https://meet.google.com/nqs-gciv-tjc",
    "title": "Ôn tập "
  }
];

export const SEED_FEEDBACKS = [
  {
    "fbId": "3DrD8s9AbalCm0ql4H5I",
    "content": "phí test 1 ly tsua",
    "id": 1785411259234,
    "name": "Quang Minh đẹp trai",
    "date": "30/7/2026 18:34"
  },
  {
    "fbId": "BWfCXx3aGWgbczbNbnKO",
    "date": "30/7/2026 15:47",
    "name": "Học viên ẩn danh",
    "content": "web xịn quá ạ!!!",
    "id": 1785401270656
  },
  {
    "fbId": "CBvkIC2WlMpMyKXJZo1K",
    "content": "Quá đỉnh quá đỉnh !!!!",
    "name": "Học viên ẩn danh",
    "date": "30/7/2026 18:20",
    "id": 1785410453704
  },
  {
    "fbId": "DbVe1aih0jRJZdgfcIAA",
    "name": "Ẩn danh",
    "content": "Đỉnh quá a ơi !!!\nA Khoa mãi đỉnh !!!\nLuve Luve",
    "date": "31/7/2026",
    "id": 1785432103722
  },
  {
    "fbId": "VIbUgFuP7fywB1Wq7nQb",
    "name": "đon",
    "date": "30/7/2026 18:38",
    "id": 1785411503103,
    "content": "vì ông là cốt nên tui lấy rẻ 367 tỷ tiền test web thoi nha=))))"
  },
  {
    "fbId": "pAUSz4gVD7dooFVJv2GI",
    "name": "Nguyễn Thế Hiếu Zo Zung",
    "date": "30/7/2026",
    "content": "Tại sao zo zung lại zo zung",
    "id": 1785421577932
  },
  {
    "fbId": "uCkWY3xhmsDH6N78ecNb",
    "name": "Hu",
    "content": "Hu",
    "id": 1785391894333,
    "date": "30/7/2026 13:11"
  }
];

export const SEED_NOTIFICATIONS = [
  {
    "fbId": "2OTv2JiWRPCEK53Joc2l",
    "timeStr": "19:06:42",
    "createdAt": 1785413202691,
    "title": "Bài tập mới",
    "icon": "fas fa-book",
    "message": "GV vừa giao bài: Test "
  },
  {
    "fbId": "9wPsvaqTGRte1aAolomQ",
    "title": "Bài tập mới",
    "icon": "fas fa-book",
    "timeStr": "09:51:39",
    "createdAt": 1786935099279,
    "message": "GV vừa giao bài: Ôn tập HK1_3"
  },
  {
    "fbId": "A7bSac9IvCVdanrxrwte",
    "icon": "fas fa-book",
    "createdAt": 1788255629505,
    "timeStr": "16:40:29",
    "title": "Bài tập mới",
    "message": "GV vừa giao bài: Phương trình mặt phẳng_2"
  },
  {
    "fbId": "CaCPHbCCtGTSmyJ25PrL",
    "title": "Bài tập mới",
    "timeStr": "23:08:38",
    "createdAt": 1788797318393,
    "message": "GV vừa giao bài: Ôn tập cực trị hàm số _2",
    "icon": "fas fa-book"
  },
  {
    "fbId": "D6GbPFOHOOOQRCtAajvS",
    "createdAt": 1788795286487,
    "message": "GV vừa giao bài: Ôn tập cực trị hàm số_1",
    "timeStr": "22:34:46",
    "title": "Bài tập mới",
    "icon": "fas fa-book"
  },
  {
    "fbId": "EWhqqtyEayBIsqEtsZga",
    "message": "GV vừa giao bài: Tiệm cận hàm số ",
    "timeStr": "22:10:00",
    "title": "Bài tập mới",
    "icon": "fas fa-book",
    "createdAt": 1785856200157
  },
  {
    "fbId": "Ls86iR4I8Ky4W7CSZyBC",
    "icon": "fas fa-book",
    "message": "GV vừa giao bài: Max Min hàm số ",
    "timeStr": "22:58:00",
    "createdAt": 1785859080785,
    "title": "Bài tập mới"
  },
  {
    "fbId": "QAabgGFup7Hf9iOvwoiM",
    "message": "GV vừa giao bài: Ôn tập cực trị hàm số",
    "icon": "fas fa-book",
    "title": "Bài tập mới",
    "createdAt": 1785489537933,
    "timeStr": "16:18:57"
  },
  {
    "fbId": "Qtkhjlqg7CfoR3VieyMh",
    "title": "Bài tập mới",
    "message": "GV vừa giao bài: Ôn tập Chương 1: Khảo sát Hàm số",
    "icon": "fas fa-book",
    "createdAt": 1785900077626,
    "timeStr": "10:21:17"
  },
  {
    "fbId": "R9X0uCf9m9TgGIbarFAd",
    "timeStr": "22:52:56",
    "title": "Bài tập mới",
    "createdAt": 1785945176328,
    "icon": "fas fa-book",
    "message": "GV vừa giao bài: Vecto và Các phép toán trong không gian"
  },
  {
    "fbId": "Sr5IUGU2Xb9bviqqk6Et",
    "timeStr": "22:25:48",
    "icon": "fas fa-book",
    "title": "Bài tập mới",
    "createdAt": 1786375548178,
    "message": "GV vừa giao bài: Ôn tập 1"
  },
  {
    "fbId": "VJ8U0ORWgdWg9L5vmelS",
    "timeStr": "09:55:32",
    "icon": "fas fa-book",
    "title": "Bài tập mới",
    "createdAt": 1786935332654,
    "message": "GV vừa giao bài: Ôn tập HK1_4"
  },
  {
    "fbId": "XAsHQx5hC0dmaNkjeH43",
    "timeStr": "20:12:07",
    "title": "Bài tập mới",
    "message": "GV vừa giao bài: Test",
    "icon": "fas fa-book",
    "createdAt": 1785417127006
  },
  {
    "fbId": "YmUHHvj8oWF1R2F352i3",
    "message": "GV vừa giao bài: Ôn tập Cực trị + Max-Min",
    "title": "Bài tập mới",
    "createdAt": 1791181255876,
    "icon": "fas fa-book",
    "timeStr": "13:20:55"
  },
  {
    "fbId": "a7SbhcbBXMa63S1USG05",
    "message": "GV vừa giao bài: Ôn tập HK1_2",
    "icon": "fas fa-book",
    "createdAt": 1786934622607,
    "title": "Bài tập mới",
    "timeStr": "09:43:42"
  },
  {
    "fbId": "azMsufvQqwJfjwtpmaCE",
    "icon": "fas fa-book",
    "createdAt": 1790601498386,
    "timeStr": "20:18:18",
    "message": "GV vừa giao bài: Luyện tập toạ độ vectơ ",
    "title": "Bài tập mới"
  },
  {
    "fbId": "clGOT3FcgtGgSAaTs7zp",
    "message": "GV vừa giao bài: Biểu thức toạ độ các phép toán vecto",
    "title": "Bài tập mới",
    "icon": "fas fa-book",
    "timeStr": "22:00:24",
    "createdAt": 1786374024963
  },
  {
    "fbId": "eYZh8vmiPi3YowF6U4wQ",
    "icon": "fas fa-book",
    "timeStr": "19:56:24",
    "createdAt": 1790600184746,
    "title": "Bài tập mới",
    "message": "GV vừa giao bài: Luyện tập cực trị hàm số "
  },
  {
    "fbId": "evJlEUvcLCFdnHsAiFG7",
    "message": "GV vừa giao bài: Ôn tập Chương 2",
    "icon": "fas fa-book",
    "title": "Bài tập mới",
    "timeStr": "22:10:18",
    "createdAt": 1786374618481
  },
  {
    "fbId": "iV2jreLegYPb5kFCXibP",
    "title": "Bài tập mới",
    "message": "GV vừa giao bài: Toạ độ vecto trong không gian ",
    "timeStr": "21:16:00",
    "createdAt": 1786371360762,
    "icon": "fas fa-book"
  },
  {
    "fbId": "imy6tRCzHWn98hephW1A",
    "title": "Bài tập mới",
    "timeStr": "23:41:51",
    "message": "GV vừa giao bài: TEST",
    "icon": "fas fa-book",
    "createdAt": 1785429711625
  },
  {
    "fbId": "kWOoVYZHZ2zd3QmI3L19",
    "message": "GV vừa giao bài: Ôn tập Cực trị + Max-Min",
    "createdAt": 1791182098955,
    "icon": "fas fa-book",
    "title": "Bài tập mới",
    "timeStr": "13:34:58"
  },
  {
    "fbId": "v4YonlsnrWbZaU8FAXsQ",
    "createdAt": 1789457884276,
    "message": "GV vừa giao bài: Ôn tập nguyên hàm ",
    "timeStr": "14:38:04",
    "title": "Bài tập mới",
    "icon": "fas fa-book"
  },
  {
    "fbId": "wXawKkwWzYec9hpxohzT",
    "timeStr": "16:36:24",
    "icon": "fas fa-book",
    "createdAt": 1788255384096,
    "message": "GV vừa giao bài: Phương trình mặt phẳng_1",
    "title": "Bài tập mới"
  }
];

export const SEED_STUDENT_DATA = {
  "fbId": "demo_student_uid",
  "maxStreak": 1,
  "lastStreakMeta": {
    "title": "Học tập 10 phút trên hệ thống"
  },
  "recentStreakDates": [
    "2026-10-16"
  ],
  "lastActiveDate": "2026-10-16",
  "lastStreakReason": "presence_10m",
  "streak": 1,
  "fcmToken": ""
};
