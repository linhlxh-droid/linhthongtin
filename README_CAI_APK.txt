NEXUS — Android APK project

Dự án này đóng gói giao diện NEXUS thành ứng dụng Android WebView, nội dung web được lưu trong assets nên phần đọc và các chức năng cốt lõi chạy offline.

CÁCH TẠO APK BẰNG ĐIỆN THOẠI
1. Tạo tài khoản GitHub nếu chưa có.
2. Tạo repository mới trên github.com.
3. Tải lên toàn bộ nội dung thư mục dự án này (bao gồm thư mục .github).
4. Mở tab Actions của repository.
5. Chọn workflow "Build NEXUS APK" > Run workflow.
6. Khi chạy xong, mở lần chạy mới nhất và tải artifact "NEXUS-debug-apk".
7. Giải nén artifact trên Android, chạm app-debug.apk để cài.
   Android có thể yêu cầu cho phép Chrome/GitHub hoặc ứng dụng quản lý tệp "Install unknown apps".

LƯU Ý
- Đây là debug APK để cài thử, không phải bản phát hành Play Store.
- APK được build trên GitHub Actions; file không được biên dịch hoặc kiểm thử trên thiết bị trong môi trường tạo dự án này.
- Nội dung bản tin hiện là dữ liệu mẫu; chưa có backend cập nhật tự động.
- Nếu muốn phát hành rộng rãi, cần tạo keystore ký release và quy trình bảo vệ khóa.
