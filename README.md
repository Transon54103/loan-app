# VayNhanh

Giao diện quản lý khoản vay: tạo hồ sơ vay, xem danh sách, theo dõi tiến trình phê duyệt.

## Chạy dự án

```
npm install
npm run dev
```

Dữ liệu khoản vay được lưu trong `localStorage` của trình duyệt, chưa nối với API thật.

## Cấu trúc thư mục

```
src/
  pages/        Tổng quan, Tạo khoản vay, Danh sách khoản vay, Chi tiết khoản vay
  components/   Thành phần dùng chung (AppBar, Card, Badge, Stepper, StatTile, ...)
  context/      State toàn cục (danh sách khoản vay, toast thông báo)
  lib/          Định dạng số/ngày, đọc-ghi localStorage, sinh mã hồ sơ
  data/         Dữ liệu mẫu khởi tạo
  types/        Kiểu dữ liệu dùng chung
  constants/    Hằng số dùng chung (nhãn trạng thái, mục đích vay, kỳ hạn...)
  styles/       Token màu/kiểu chữ (tokens.css) và style nền tảng (global.css)
```
