# LHU Frontend
Bản dựng học tập, không phải website chính thức.

## Chạy dự án
Cài Node.js 20 trở lên, mở terminal tại thư mục dự án:
```sh
npm install
npm run dev
npm run build
npm run preview
```
## Phân công Git
Khởi tạo repository, commit cấu hình chung trên main trước. Tách các file component và App.jsx theo phạm vi khi đưa lên GitHub; không commit toàn bộ bản ZIP vào cả hai branch.
- feature/home-top: Header, Hero, UniversityIntro, CampusNews, Admissions, styles, hooks.
- feature/home-bottom: Accreditation, Events, Videos, DigitalEducation, Footer.
Mỗi thành viên dùng tài khoản riêng, tạo branch bằng `git switch -c feature/home-top` (hoặc home-bottom), `git add` các file thuộc phạm vi, `git commit -m "feat: implement assigned sections"`, `git push -u origin feature/home-top` (hoặc home-bottom). Tạo Pull Request vào main trên GitHub. Sau khi merge, cập nhật App.jsx để ghép các section. Không có commit hay PR từ xa nào được tạo sẵn.

## Xem nhanh
Giải nén toàn bộ ZIP rồi mở dist/index.html trong Chrome hoặc Edge. Giữ nguyên các thư mục đi kèm. Không cần npm để xem bản này. Sau khi sửa mã nguồn, chạy npm run build để cập nhật dist.

## Phạm vi và nguồn
Trang chủ React dùng nội dung tĩnh ngày 18/12/2026 từ https://lhu.edu.vn/. Ảnh, logo, CSS giao diện và font được lưu cục bộ từ trang trường. Các tệp CSS gốc nằm trong public/media. Điều chỉnh chung nằm trong src/styles/global.scss. Slider dùng SCSS Module và React. Font Awesome Free 6.4.0 đi kèm giấy phép trong public/media. Huy hiệu App Store từ developer.apple.com. Kiểm tra quyền sử dụng tài nguyên trước khi công bố.
Tìm kiếm, bài viết, trang video, đăng nhập, dịch vụ và tham quan 360° mở trực tuyến. Số liệu, tin và sự kiện không tự cập nhật. Không tích hợp chatbot, mã theo dõi hay máy chủ của trường.

## Kiểm thử
Đã build bằng Vite và kiểm tra trong Chromium ở các độ rộng 375, 390, 430, 768, 1024, 1280, 1440, 1920 px. Chưa đo tỷ lệ tương đồng bằng so sánh pixel.
