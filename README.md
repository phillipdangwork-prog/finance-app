# 💰 Quản lý Tài chính Cá nhân

Web App đơn giản, đẹp mắt để quản lý tài chính cá nhân. Chạy hoàn toàn offline, dữ liệu lưu trên máy bạn.

![Version](https://img.shields.io/badge/version-1.0.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Tính năng

- 📊 **Dashboard tổng quan** với charts trực quan
- 💸 **Quản lý Thu Chi** chi tiết theo tháng
- 💳 **Tracking Khoản Nợ** (12 người) với tiến độ tự động
- 💻 **Thu nhập Freelance** riêng biệt
- 🎯 **Mục tiêu Tiết kiệm** với progress tracking
- 📤 **Export/Import** dữ liệu JSON
- 🎨 **Giao diện đẹp** với màu neon green (#c6ef4e)
- 🔒 **Offline 100%** - không cần internet
- 💾 **LocalStorage** - dữ liệu lưu trên máy Mac của bạn

## 🚀 Cách sử dụng

### Bước 1: Mở App

1. Double-click file **`index.html`**
2. App sẽ mở trong browser (Safari, Chrome, Firefox đều được)
3. Bookmark lại để dễ mở lần sau

### Bước 2: Bắt đầu nhập liệu

#### Thêm giao dịch nhanh (Dashboard)
1. Chọn loại: Thu nhập hoặc Chi tiêu
2. Nhập số tiền
3. Nhập ghi chú
4. Click "Thêm"

#### Thêm khoản nợ (Trang Khoản Nợ)
1. Click "+ Thêm khoản nợ"
2. Nhập tên người (VD: Bảo, Fe, Mira...)
3. Nhập tổng số tiền nợ
4. Sau đó có thể click "Trả nợ" để cập nhật từng lần trả

#### Thêm thu nhập Freelance
1. Vào trang Freelance
2. Click "+ Thêm dự án"
3. Nhập tên dự án, số tiền, ngày

#### Thêm mục tiêu tiết kiệm
1. Vào trang Tiết kiệm
2. Click "+ Thêm mục tiêu"
3. Nhập tên (VD: Dự phòng, Mua xe)
4. Nhập số tiền mục tiêu
5. Cập nhật số dư hiện tại

## 💾 Backup & Restore

### Export dữ liệu (Backup)
1. Vào trang **Cài đặt**
2. Click "📤 Xuất dữ liệu (JSON)"
3. File JSON sẽ được tải xuống
4. Lưu file này vào Google Drive/Dropbox

### Import dữ liệu (Restore)
1. Vào trang **Cài đặt**
2. Click "📥 Nhập dữ liệu (JSON)"
3. Chọn file JSON đã export trước đó
4. Dữ liệu sẽ được khôi phục

**⚠️ Khuyến nghị:** Export dữ liệu mỗi tuần để backup!

## ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + K` - Quick add transaction
- `Ctrl/Cmd + 1` - Dashboard
- `Ctrl/Cmd + 2` - Thu Chi
- `Ctrl/Cmd + 3` - Khoản Nợ
- `Ctrl/Cmd + 4` - Freelance
- `Ctrl/Cmd + 5` - Tiết kiệm
- `Ctrl/Cmd + 6` - Cài đặt

## 🗂️ Cấu trúc File

```
finance-app/
├── index.html          # File chính (double-click để mở)
├── css/
│   └── style.css      # Giao diện
├── js/
│   ├── app.js         # Main app
│   ├── data.js        # Quản lý dữ liệu
│   ├── utils.js       # Hàm tiện ích
│   ├── dashboard.js   # Dashboard page
│   ├── transactions.js # Thu chi page
│   ├── debts.js       # Khoản nợ page
│   ├── freelance.js   # Freelance page
│   ├── savings.js     # Tiết kiệm page
│   └── settings.js    # Settings page
└── README.md          # File này
```

## 🎨 Giao diện

- **Màu chủ đạo:** Neon Green (#c6ef4e), Đen (#000), Trắng (#fff), Beige (#e0e0cd)
- **Font:** Inter (sans-serif)
- **Icons:** SVG inline
- **Charts:** Chart.js

## 💡 Tips & Tricks

### Thêm dữ liệu mẫu để test
Mở Console (F12) và gõ:
```javascript
app.addSampleData()
```

### Xem dữ liệu trong Console
```javascript
app.getData()
```

### Export từ Console
```javascript
app.exportData()
```

### Xóa toàn bộ dữ liệu
```javascript
app.clearAllData()
```

## 🔧 Troubleshooting

### App không hiển thị dữ liệu
- Kiểm tra Console (F12) xem có lỗi không
- Thử xóa cache browser: Ctrl/Cmd + Shift + R
- Kiểm tra LocalStorage: F12 → Application → Local Storage

### Dữ liệu bị mất
- Kiểm tra xem có file backup JSON không
- Import lại từ file backup
- Nếu chưa backup → dữ liệu có thể mất vĩnh viễn

### Charts không hiển thị
- Kiểm tra kết nối internet (Chart.js load từ CDN)
- Hoặc tải lại trang: F5

## 📱 Mobile

App responsive, chạy tốt trên mobile browser. Sidebar sẽ chuyển xuống dưới khi xem trên màn hình nhỏ.

## 🔐 Bảo mật

- Dữ liệu lưu 100% trên máy bạn (LocalStorage)
- Không gửi data lên server nào cả
- Không thu thập thông tin người dùng
- Không có analytics, tracking

## 🚀 Nâng cấp trong tương lai

- [ ] Import từ Excel thật sự (hiện tại chưa có)
- [ ] Export sang Excel
- [ ] Sync qua iCloud
- [ ] Dark mode
- [ ] PWA (cài như app thật)
- [ ] Notifications nhắc nhở trả nợ
- [ ] Multi-currency

## 🐛 Báo lỗi

Nếu gặp lỗi, hãy note lại:
1. Bước nào gây lỗi
2. Thông báo lỗi (nếu có)
3. Screenshot

## 📄 License

MIT License - Tự do sử dụng, chỉnh sửa

## 🙏 Credits

- Design inspiration: Modern fintech apps
- Charts: Chart.js
- Icons: Custom SVG
- Font: Inter

---

**Phiên bản:** 1.0.0  
**Ngày tạo:** 20/06/2026  
**Tác giả:** Được tạo bởi Claude Code

💚 Happy tracking!
# finance-app
# finance-app
