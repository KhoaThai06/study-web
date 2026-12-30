# Study Web — AI-Assisted 1v1 Learning Platform

Nền tảng học tập 1 kèm 1 chạy dưới dạng **Vue 3 SPA** tích hợp **Firebase Backend (Auth, Firestore, FCM Push Notifications)**, trình tạo đề thi AI (**BYOK Gemini API**), công thức toán **KaTeX**, thẻ ghi nhớ **Flashcards SM-2**, trợ lý Mascot 2D tương tác và mô hình bảo mật **Zero-Trust RBAC**.

> **Lưu ý bảo mật:** Toàn bộ thông tin cấu hình Firebase, email giáo viên, UID, FCM token và webhook trong repo công khai này đã được thay bằng giá trị mẫu (*placeholder*). Người dùng cần tự cấu hình dự án Firebase của riêng mình để triển khai.

## Tính năng chính

- **Quản lý lớp học 1v1 (Teacher & Student Modes):** Tài liệu theo thư mục, giao bài tập, lịch học, sổ tay ghi chú và theo dõi tiến độ làm bài.
- **AI Exam Generator (Bring Your Own Key):** Sinh đề thi trắc nghiệm/tự luận với Gemini API qua `ApiKeyManager` (khóa API do người dùng tự nhập và lưu cục bộ trên trình duyệt, không hardcode trong mã nguồn).
- **Toán học & Ghi nhớ thông minh:** Hiển thị công thức bằng **KaTeX**, bảng tóm tắt công thức (`math-cheatsheet.js`), Flashcards lặp lại ngắt quãng (**SM-2**) và hệ thống theo dõi lỗi sai (`mistakeNotes`).
- **Trải nghiệm tương tác:** Giao diện Dark/Pastel, Command Palette (`command-palette.js`), chủ đề theo mùa (`holiday-themes.js`), hiệu ứng âm thanh & Mascot 2D (`mascot-2d-engine.js`, `mascot-receptionist.js`).
- **Web Push Notifications:** Tích hợp Firebase Cloud Messaging (`firebase-messaging-sw.js`) để nhắc lịch và thông báo bài mới.

## Kiến trúc bảo mật (Zero-Trust Firebase RBAC)

Xem chi tiết tại [firestore.rules](firestore.rules) và [storage.rules](storage.rules):

- **Xác thực bắt buộc (`email_verified == true`):** Chặn toàn bộ truy cập đọc/ghi nặc danh.
- **Phân quyền Giáo viên nghiêm ngặt ở Backend (`isTeacher()`):** Chỉ đúng email giáo viên được cấu hình mới có quyền ghi/sửa/xóa `tasks`, `docsData`, `folders`, `calendar`, `notifications`, `settings`, `feedbacks` và xóa `history` / `studentData`. Không tin tưởng kiểm tra ở frontend.
- **Cô lập dữ liệu Học sinh:** Học sinh chỉ đọc được bài làm (`history`) và hồ sơ (`studentData`) của chính UID mình; khi nộp bài không thể giả mạo `userId` hoặc `teacherComment`; sau khi nộp chỉ được phép cập nhật trường `mistakeNotes` (không thể sửa `score`).
- **Mặc định từ chối (`Default Deny`):** Mọi collection/đường dẫn không khai báo đều bị khóa hoàn toàn.

## Hướng dẫn cấu hình chạy riêng

1. Tạo một dự án Firebase mới, bật **Google Authentication** và **Cloud Firestore**.
2. Cập nhật `firebaseConfig` và `TEACHER_EMAILS` trong:
   - `app.js`
   - `firebase-messaging-sw.js`
   - `.firebaserc`
   - `firestore.rules` và `storage.rules` (thay `teacher@example.com` bằng email giáo viên đã xác minh của bạn).
3. Triển khai rules bảo mật trước khi mở hosting:
   ```bash
   firebase deploy --only firestore:rules
   ```
4. Mở ứng dụng bằng static server cục bộ hoặc triển khai qua Firebase Hosting (`firebase deploy --only hosting`).
