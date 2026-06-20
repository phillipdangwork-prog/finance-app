# ☁️ GOOGLE DRIVE AUTO-SYNC - HƯỚNG DẪN

## ✨ Tính năng mới (v1.1.0)

App đã được nâng cấp với tính năng **tự động đồng bộ Google Drive**!

### Lợi ích:
- ✅ **Tự động backup** mỗi khi có thay đổi (5 giây sau thay đổi cuối)
- ✅ **Đồng bộ giữa các thiết bị** (Mac, iPhone, iPad)
- ✅ **Conflict resolution** thông minh khi 2 thiết bị cùng chỉnh sửa
- ✅ **Không mất dữ liệu** - luôn có bản backup trên cloud

---

## 🚀 CÁCH SETUP (Bắt buộc để dùng tính năng này)

### **Bước 1: Tạo Google Cloud Project**

1. Truy cập: https://console.cloud.google.com
2. Click **"Create Project"** hoặc chọn project có sẵn
3. Đặt tên project: `Finance App` (hoặc tên khác)
4. Click **"Create"**

### **Bước 2: Enable Google Drive API**

1. Trong project vừa tạo, vào menu bên trái
2. Chọn **"APIs & Services"** → **"Library"**
3. Tìm kiếm: `Google Drive API`
4. Click vào → Click **"Enable"**

### **Bước 3: Tạo OAuth 2.0 Credentials**

1. Vào **"APIs & Services"** → **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** → Chọn **"OAuth client ID"**

3. **Nếu chưa có OAuth consent screen:**
   - Click **"CONFIGURE CONSENT SCREEN"**
   - Chọn **"External"** → Click **"Create"**
   - Điền:
     - App name: `Finance App`
     - User support email: email của bạn
     - Developer contact: email của bạn
   - Click **"Save and Continue"** → **"Save and Continue"** → **"Back to Dashboard"**

4. **Tạo OAuth Client ID:**
   - Application type: **"Web application"**
   - Name: `Finance Web App`
   - **Authorized JavaScript origins:**
     - Add: `file://` (để dùng local)
     - Add: `http://localhost` (nếu chạy local server)
   - **Authorized redirect URIs:** để trống hoặc thêm `http://localhost`
   - Click **"Create"**

5. **Copy thông tin:**
   - **Client ID**: Cái dài dạng `xxxxx.apps.googleusercontent.com`
   - **API Key** (nếu cần): Vào "Credentials" → "+ CREATE CREDENTIALS" → "API key"

### **Bước 4: Cấu hình App**

1. Mở file: `/Users/thanhjohn/Documents/CODE APP/Financial/js/gdrive.js`
2. Tìm dòng 3-4:
   ```javascript
   clientId: 'YOUR_CLIENT_ID_HERE',
   apiKey: 'YOUR_API_KEY_HERE',
   ```
3. Thay thế bằng Client ID và API Key của bạn:
   ```javascript
   clientId: '123456789-abcdefgh.apps.googleusercontent.com',
   apiKey: 'AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz',
   ```
4. **Save file** (Cmd + S)

### **Bước 5: Sử dụng**

1. **Reload app** (F5 hoặc Cmd + R)
2. Vào trang **Settings** (⚙️)
3. Trong mục "☁️ Google Drive Auto-Sync":
   - Click **"🔗 Kết nối Google Drive"**
   - Đăng nhập Google (chọn tài khoản)
   - Click **"Allow"** để cấp quyền
4. ✅ Bật **"Tự động đồng bộ"**
5. Done! App sẽ tự động sync mỗi khi bạn thay đổi dữ liệu

---

## 🎯 CÁCH HOẠT ĐỘNG

### **Khi thêm/sửa dữ liệu:**
1. Bạn thêm giao dịch, trả nợ, etc.
2. App đợi 5 giây (nếu bạn không làm gì thêm)
3. Tự động upload lên Google Drive
4. Hiện thông báo "✅ Đã đồng bộ"

### **Khi mở app trên thiết bị khác:**
1. App kiểm tra Google Drive
2. Nếu có dữ liệu mới hơn → tải về
3. Nếu cả 2 đều có thay đổi → hiện modal cho bạn chọn:
   - Giữ dữ liệu trên máy
   - Dùng dữ liệu từ Google Drive

### **File trên Google Drive:**
- Tên file: `finance_app_data.json`
- Vị trí: Thư mục gốc của My Drive
- Chỉ bạn truy cập được (OAuth 2.0)

---

## ⚠️ LƯU Ý QUAN TRỌNG

### **1. Client ID và API Key**
- ⚠️ **Không share** Client ID/API Key cho người khác
- ⚠️ **Không commit** lên Git/GitHub (nếu bạn code)
- ✅ Chỉ dùng cho app của riêng bạn

### **2. Quyền truy cập**
- App chỉ truy cập file `finance_app_data.json` của chính nó
- Không đọc/ghi file khác trên Drive
- Scope: `https://www.googleapis.com/auth/drive.file`

### **3. Dung lượng**
- File JSON thường <1MB
- Google Drive free: 15GB
- Đủ dùng cho nhiều năm dữ liệu

### **4. Bảo mật**
- Dữ liệu được mã hóa bởi Google
- OAuth 2.0 authentication
- Không lưu mật khẩu

---

## 🐛 TROUBLESHOOTING

### **Lỗi: "Google Drive API chưa được khởi tạo"**
→ Kiểm tra file `gdrive.js` đã có Client ID và API Key chưa

### **Lỗi: "Access denied" / "Invalid credentials"**
→ Client ID sai hoặc chưa enable Google Drive API

### **Lỗi: "Redirect URI mismatch"**
→ Thêm `file://` vào Authorized JavaScript origins

### **Không thấy nút "Kết nối Google Drive"**
→ Clear cache browser (Cmd + Shift + R) và reload

### **Sync không tự động**
→ Kiểm tra toggle "Tự động đồng bộ" đã bật chưa

---

## 📱 SỬ DỤNG TRÊN NHIỀU THIẾT BỐI

### **Scenario 1: Mac + iPhone**
1. Setup trên Mac (như hướng dẫn trên)
2. Mở app trên iPhone (dùng browser)
3. Vào Settings → Kết nối Google Drive (cùng tài khoản)
4. Bật Auto-sync
5. ✅ Dữ liệu tự động đồng bộ giữa 2 thiết bị

### **Scenario 2: Xung đột (Conflict)**
1. Bạn sửa dữ liệu trên Mac (offline)
2. Bạn cũng sửa trên iPhone (offline)
3. Khi cả 2 online → app phát hiện conflict
4. Hiện modal cho bạn chọn giữ bản nào
5. ✅ Không mất dữ liệu

---

## 🔄 NÂNG CẤP TỪ v1.0.0

Nếu bạn đang dùng version cũ (không có Google Drive):

1. ✅ Dữ liệu cũ vẫn còn (LocalStorage)
2. ✅ Setup Google Drive như hướng dẫn
3. ✅ Lần đầu kết nối → data local sẽ upload lên Drive
4. ✅ Từ đó tự động sync

**Không mất dữ liệu!**

---

## 💡 TIPS

### **Sync thủ công:**
Vào Settings → Click "🔄 Đồng bộ ngay"

### **Xem trạng thái sync:**
Settings → Mục "Google Drive Auto-Sync" → Xem dòng status

### **Tắt auto-sync tạm thời:**
Settings → Tắt toggle "Tự động đồng bộ"

### **Ngắt kết nối hoàn toàn:**
Settings → Click "🔌 Ngắt kết nối Google Drive"

---

## 📞 HỖ TRỢ

Nếu gặp vấn đề:
1. Đọc lại hướng dẫn
2. Check console (F12) xem có lỗi không
3. Thử ngắt kết nối và kết nối lại

---

**Version:** 1.1.0  
**Ngày cập nhật:** 20/06/2026  

💚 Chúc bạn sử dụng app vui vẻ với tính năng mới!
