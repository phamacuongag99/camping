# Kế Hoạch Cắm Trại

Ứng dụng lên kế hoạch cắm trại ngoại tuyến — không cần đăng nhập, không cần internet.

## Tính năng

- **Quản lý chuyến đi** — Tạo, sửa, xóa chuyến cắm trại
- **Danh sách đồ dùng** — Checklist theo danh mục, đánh dấu đã đóng gói
- **Theo dõi chi phí** — Ghi chi tiêu và tự tính tổng
- **Trang chủ** — Tổng quan chuyến đi, tiến độ, chi phí

## Công nghệ

- Expo React Native + TypeScript
- React Navigation (Expo Router)
- AsyncStorage (lưu trữ cục bộ)
- React Native Paper (Material Design 3)

## Chạy ứng dụng

```bash
npm install
npx expo start
```

## Build Android

```bash
npx eas build -p android
```

## Lưu trữ dữ liệu

Tất cả dữ liệu được lưu trên thiết bị qua AsyncStorage — hoàn toàn ngoại tuyến.
