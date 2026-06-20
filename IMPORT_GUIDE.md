# 📥 HƯỚNG DẪN IMPORT DỮ LIỆU TỪ EXCEL

Tôi đã parse dữ liệu từ file **"Tài chính Cá nhân 2026.xlsx"** và tạo file JSON sẵn sàng import!

## 📊 Dữ liệu đã parse:

✅ **12 khoản nợ** từ sheet "KH chi năm":
- Bảo: 15 triệu (đã trả hết)
- Fe: 15 triệu (đã trả hết)
- FE TD: 20 triệu (đã trả hết)
- Mira: 23 triệu (đã trả hết)
- MB: 30 triệu (đã trả hết)
- Ngà: 5.5 triệu (còn 500k)
- Phương: 5 triệu (đã trả hết)
- Khải: 22 triệu (đã trả hết)
- Tính: 15 triệu (đã trả hết)
- Ngân: 3 triệu (đã trả hết)
- Vi: 20 triệu (đã trả hết)
- Anh Duy: 11.5 triệu (đã trả hết)

✅ **23 giao dịch Freelance** từ sheet "Freelance":
- Thu: 750k (Logo Chiêu Home)
- Chi: Nhiều khoản nhỏ (Capcut, iCloud, xe điện, etc.)

✅ **8 giao dịch Thu Chi** từ các sheet T226, T326, T426, T526:
- Lương Rita: 16.7tr, 13.6tr, 16.5tr, 16.1tr
- Góp quỹ chung: 5tr, 3.6tr, 5tr

✅ **1 mục tiêu tiết kiệm**:
- Dự phòng: Mục tiêu 60 triệu, hiện tại 3.7 triệu

---

## 🚀 CÁCH IMPORT:

### **Bước 1: Mở App**
1. Vào folder `/Users/thanhjohn/Documents/CODE APP/Financial/`
2. Double-click file **`index.html`**

### **Bước 2: Import dữ liệu**
1. Click vào icon ⚙️ (Settings) ở sidebar
2. Click nút **"📥 Nhập dữ liệu (JSON)"**
3. Chọn file **`imported_data.json`** (trong cùng folder)
4. Xác nhận import

### **Bước 3: Kiểm tra**
- Quay lại Dashboard → xem số liệu tổng quan
- Vào trang **Khoản Nợ** → xem 12 khoản nợ
- Vào trang **Freelance** → xem 23 giao dịch
- Vào trang **Thu Chi** → xem 8 giao dịch

---

## ⚠️ Lưu ý:

**Import sẽ GHI ĐÈ dữ liệu hiện tại!**
- Nếu bạn đã thêm dữ liệu thử nghiệm → nó sẽ bị xóa
- Khuyến nghị: Export backup trước khi import (nếu có data quan trọng)

---

## 🔍 Chi tiết dữ liệu:

**Tổng nợ ban đầu:** 185 triệu  
**Đã trả:** 184.5 triệu  
**Còn lại:** 500k (Ngà)

**Freelance:**
- Tổng thu: 750k
- Tổng chi: ~9 triệu
- Còn lại: -8.25 triệu

**Thu Chi (4 tháng gần nhất):**
- Tổng thu: 63 triệu
- Tổng chi: 18.6 triệu  
- Còn lại: 44.4 triệu

---

## 📝 Dữ liệu chưa parse được:

Do cấu trúc Excel phức tạp, một số dữ liệu chưa parse được:
- ❌ Chi tiết từng lần trả nợ (chỉ có tổng đã trả)
- ❌ Giao dịch chi tiết trong từng tháng (chỉ có thu nhập + góp quỹ)
- ❌ Sheet T12, T126 (năm 2025)

**Bạn có thể thêm các giao dịch này thủ công sau khi import!**

---

## 🎯 Sau khi import xong:

1. ✅ Kiểm tra tất cả số liệu
2. ✅ Thêm các giao dịch còn thiếu (nếu cần)
3. ✅ Export backup ngay: Settings → Xuất dữ liệu
4. ✅ Lưu file backup vào Google Drive/iCloud

---

**File sẵn sàng:** `imported_data.json`  
**Vị trí:** `/Users/thanhjohn/Documents/CODE APP/Financial/`

Chúc bạn sử dụng app vui vẻ! 💚
