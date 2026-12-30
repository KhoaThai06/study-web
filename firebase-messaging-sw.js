// Nạp thư viện Firebase chạy nền
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

// Khởi tạo Firebase bằng đúng cấu hình của dự án bạn
firebase.initializeApp({
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_FIREBASE_APP_ID"
});

const messaging = firebase.messaging();

// Hàm xử lý khi điện thoại đang tắt màn hình hoặc đang ở App khác
messaging.onBackgroundMessage(function(payload) {
  console.log('Đã nhận thông báo ngầm: ', payload);

  const notificationTitle = payload.notification.title || 'Thông báo mới';
  const notificationOptions = {
    body: payload.notification.body || 'Bạn có một thông báo từ EdTech Pro',
    icon: '/icon-192.png', // Đảm bảo bạn đã có file icon này
    badge: '/icon-192.png'
  };

  // Lệnh gọi hệ điều hành điện thoại rung và bung thông báo lên màn hình khóa
  self.registration.showNotification(notificationTitle, notificationOptions);
});