# 🐛 DEBUG: NÚT GOOGLE DRIVE KHÔNG HOẠT ĐỘNG

## Các bước kiểm tra:

### **Bước 1: Kiểm tra Console (QUAN TRỌNG)**

1. Mở app trong browser
2. Nhấn **F12** (hoặc Cmd + Option + I trên Mac)
3. Click tab **Console**
4. Reload trang (F5)
5. Xem có lỗi gì màu đỏ không?

**Các lỗi thường gặp:**

#### **Lỗi 1: "gapi is not defined"**
→ Google API chưa load xong

**Cách fix:**
- Kiểm tra kết nối internet
- Script Google API có thể bị block

#### **Lỗi 2: "Invalid Client ID"**
→ Client ID chưa được cấu hình hoặc sai

**Cách fix:**
- Mở file `js/gdrive.js`
- Dòng 4-5 phải có Client ID và API Key thật
- Không được để `YOUR_CLIENT_ID_HERE`

#### **Lỗi 3: "idpiframe_initialization_failed"**
→ Cookies bị block hoặc chạy từ `file://`

**Cách fix:**
- Cần chạy từ local server (xem bước 2 bên dưới)

---

### **Bước 2: Chạy từ Local Server (KHUYẾN NGHỊ)**

Google OAuth không hoạt động tốt với `file://` protocol.

**Cách 1: Dùng Python (Đơn giản nhất)**

1. Mở Terminal
2. Cd vào folder app:
   ```bash
   cd "/Users/thanhjohn/Documents/CODE APP/Financial "
   ```
3. Chạy server:
   ```bash
   python3 -m http.server 8000
   ```
4. Mở browser, vào: `http://localhost:8000`

**Cách 2: Dùng VS Code Live Server**

1. Mở folder trong VS Code
2. Cài extension "Live Server"
3. Right-click `index.html` → "Open with Live Server"

**Cách 3: Dùng Node.js**

```bash
npx http-server -p 8000
```

---

### **Bước 3: Update OAuth Settings**

Khi chạy từ local server, cần update Google Cloud Console:

1. Vào: https://console.cloud.google.com
2. Chọn project của bạn
3. Vào "Credentials" → Click vào OAuth Client ID
4. **Authorized JavaScript origins:**
   - Thêm: `http://localhost:8000`
   - Thêm: `http://127.0.0.1:8000`
5. Click "Save"
6. Đợi 5 phút để Google cập nhật
7. Thử lại

---

### **Bước 4: Temporary Fix - Test với Client ID công khai**

Nếu bạn chưa tạo Client ID, có thể test trước với demo:

**⚠️ CHỈ ĐỂ TEST - KHÔNG DÙNG LÂU DÀI!**

1. Mở file `js/gdrive.js`
2. Thay dòng 4-5 bằng (test only):
   ```javascript
   clientId: '407408718192.apps.googleusercontent.com',
   apiKey: 'AIzaSyBgbZ1234567890abcdefg', // API key giả
   ```
3. Save và reload
4. Nếu vẫn không hoạt động → lỗi ở chỗ khác

---

### **Bước 5: Kiểm tra Settings UI**

1. Vào trang Settings
2. Nhấn F12 → Console
3. Gõ:
   ```javascript
   window.gdriveSync
   ```
4. Nhấn Enter

**Kết quả mong đợi:**
```
Object { init: function, signIn: function, ... }
```

**Nếu hiện `undefined`:**
→ File `gdrive.js` không load hoặc có lỗi syntax

---

### **Bước 6: Kiểm tra file gdrive.js**

Mở file `js/gdrive.js`, kiểm tra:

1. **Dòng 4-5:** Phải có Client ID và API Key
2. **Dòng 20:** Function `initGoogleDrive()` phải có
3. **Cuối file:** Phải có `window.gdriveSync = {...}`

---

## 🔧 QUICK FIX: Chạy từ Local Server

**Cách nhanh nhất:**

1. Mở Terminal
2. Chạy:
   ```bash
   cd "/Users/thanhjohn/Documents/CODE APP/Financial "
   python3 -m http.server 8000
   ```
3. Mở browser: `http://localhost:8000`
4. Thử lại nút "Kết nối Google Drive"

**Nếu vẫn không được:**

1. Nhấn F12
2. Copy toàn bộ nội dung Console (màu đỏ)
3. Gửi cho tôi để debug

---

## 📝 ALTERNATIVE: Dùng Export/Import thủ công

Nếu Google Drive quá phức tạp, bạn có thể:

1. **Tạm thời dùng Export/Import JSON:**
   - Settings → "📤 Xuất dữ liệu (JSON)"
   - Lưu file vào iCloud Drive
   - Trên thiết bị khác → Import file đó

2. **Hoặc chờ tôi tạo phiên bản đơn giản hơn:**
   - Sync qua iCloud Drive (không cần OAuth)
   - Sync qua Dropbox
   - Hoặc local-only nhưng có backup tự động

---

**Bạn chọn cách nào?**
1. Debug tiếp (cần xem Console)
2. Chạy từ local server
3. Dùng Export/Import thủ công tạm thời

Cho tôi biết nhé! 😊
