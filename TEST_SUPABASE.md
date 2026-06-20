# 🧪 HƯỚNG DẪN TEST SUPABASE REALTIME SYNC

## Mục đích

Kiểm tra tính năng đồng bộ realtime giữa các thiết bị/tab để đảm bảo:
- ✅ Dữ liệu được lưu lên Supabase
- ✅ Thay đổi từ tab này hiện ngay ở tab khác
- ✅ Không bị mất dữ liệu khi sync
- ✅ Conflict resolution hoạt động đúng

---

## ✅ CHECKLIST TEST

### **Test 1: Setup & Authentication**

1. **Mở app:** `http://localhost:8000`
2. **Vào Settings** (⚙️)
3. **Đăng ký tài khoản mới:**
   - Email: `test@example.com`
   - Password: `Test123456`
   - Click "📝 Đăng ký"
4. **Kết quả mong đợi:**
   - ✅ Thông báo "Đăng ký thành công!"
   - ✅ Hiện phần "Đã đăng nhập" với email
   - ✅ Console không có lỗi

---

### **Test 2: Single Tab Sync**

1. **Thêm giao dịch:**
   - Dashboard → Quick Add
   - Số tiền: 50000
   - Ghi chú: "Test sync"
   - Click "Thêm"

2. **Kiểm tra Supabase:**
   - Mở Console (F12) → Tab Console
   - Tìm dòng: `"Saved to Supabase successfully"`
   - ✅ Không có lỗi

3. **Kiểm tra Database:**
   - Vào Supabase Dashboard → Table Editor
   - Bảng `finance_data`
   - ✅ Có 1 record với `user_id` của bạn
   - ✅ Field `data` chứa transaction vừa tạo

---

### **Test 3: Multi-Tab Realtime Sync** (QUAN TRỌNG NHẤT)

#### **Setup:**
1. **Tab 1:** `http://localhost:8000` (đã đăng nhập)
2. **Tab 2:** Duplicate tab (Cmd/Ctrl + Click vào tab) → Reload

#### **Test Scenario A: Thêm dữ liệu**
1. **Tab 1:** Thêm giao dịch mới
   - Số tiền: 100000
   - Ghi chú: "Tab 1 test"
2. **Chờ 2-3 giây**
3. **Tab 2:** Kiểm tra Dashboard
   - ✅ Giao dịch mới hiện ra TỰ ĐỘNG (không cần reload)
   - ✅ Thông báo: "Đã đồng bộ từ thiết bị khác"

#### **Test Scenario B: Xóa dữ liệu**
1. **Tab 2:** Xóa 1 giao dịch
2. **Chờ 2-3 giây**
3. **Tab 1:** 
   - ✅ Giao dịch đó biến mất TỰ ĐỘNG

#### **Test Scenario C: Sửa dữ liệu**
1. **Tab 1:** Trả nợ (Debts → Thêm khoản trả)
2. **Tab 2:** 
   - ✅ Số nợ còn lại cập nhật ngay lập tức

---

### **Test 4: Multi-Device Sync**

#### **Setup:**
1. **Device 1 (Mac):** `http://localhost:8000` (đã đăng nhập)
2. **Device 2 (iPhone/iPad):** Mở Safari → `http://[Mac-IP]:8000`
   - Tìm IP của Mac: System Settings → Network → IP Address
   - Ví dụ: `http://192.168.1.100:8000`
3. **Device 2:** Đăng nhập cùng tài khoản

#### **Test:**
1. **Mac:** Thêm freelance income: 500000
2. **iPhone:** Refresh hoặc chờ 5 giây
   - ✅ Dữ liệu hiện ra

---

### **Test 5: Offline → Online**

1. **Tắt internet** (WiFi off)
2. **Thêm giao dịch:**
   - Số tiền: 75000
   - Ghi chú: "Offline test"
   - ✅ Vẫn lưu được vào LocalStorage
3. **Bật lại internet**
4. **Chờ 5 giây**
   - ✅ Console: "Saved to Supabase successfully"
   - ✅ Check Supabase Database → Có dữ liệu mới

---

### **Test 6: Logout & Login**

1. **Tab 1:** Settings → Đăng xuất
2. **Thêm giao dịch mới** (offline)
   - ✅ Vẫn lưu được (LocalStorage)
3. **Đăng nhập lại**
   - ✅ Dữ liệu local được upload lên Supabase
   - ✅ Console: "Saved to Supabase successfully"

---

### **Test 7: New User → Load Data**

1. **Tạo user mới:**
   - Email: `user2@example.com`
   - Password: `User2123`
2. **Đăng nhập user 1** (tab 1)
   - Thêm 5 giao dịch
3. **Đăng xuất user 1, đăng nhập user 2** (tab 1)
   - ✅ Không thấy dữ liệu của user 1 (RLS hoạt động)
4. **Đăng nhập lại user 1** (tab 2)
   - ✅ Thấy đầy đủ 5 giao dịch

---

## 🐛 TROUBLESHOOTING

### **Lỗi: "Failed to save to Supabase"**

**Nguyên nhân thường gặp:**
1. Chưa cấu hình `SUPABASE_URL` và `SUPABASE_ANON_KEY` trong `js/supabase.js`
2. RLS policy chưa được tạo đúng
3. Internet bị mất

**Cách fix:**
1. Kiểm tra Console (F12) → Tab Console → Xem lỗi chi tiết
2. Kiểm tra `js/supabase.js` dòng 3-4:
   ```javascript
   url: 'YOUR_SUPABASE_URL',  // ← Phải thay thế
   anonKey: 'YOUR_SUPABASE_ANON_KEY'  // ← Phải thay thế
   ```
3. Vào Supabase Dashboard → SQL Editor → Chạy lại SQL script (SUPABASE_SETUP.md)

---

### **Lỗi: "Realtime không hoạt động"**

**Kiểm tra:**
1. Console → Tìm: `"Realtime subscription status: SUBSCRIBED"`
   - Nếu không thấy → Realtime chưa khởi tạo
2. Supabase Dashboard → Settings → API → Realtime
   - ✅ Đảm bảo "Enable Realtime" đã bật

**Cách fix:**
```javascript
// Trong Console (F12), gõ:
window.supabaseSync
// → Phải trả về Object với các function
```

---

### **Lỗi: "Row Level Security policy violation"**

**Nguyên nhân:** SQL script chưa chạy hoặc chạy sai

**Cách fix:**
1. Vào Supabase → SQL Editor
2. Chạy lại script trong `SUPABASE_SETUP.md` (Bước 2.2)
3. Đảm bảo thấy: `"Success. No rows returned"`

---

### **Lỗi: "Data không sync giữa các tab"**

**Kiểm tra:**
1. Console → Tab Network → Filter: `realtime`
   - ✅ Phải thấy WebSocket connection
2. Console → Gõ:
   ```javascript
   window.supabaseSync.isLoggedIn()
   // → Phải trả về true
   ```

**Cách fix:**
- Đăng xuất → Đăng nhập lại
- Clear cache (Cmd + Shift + R)
- Kiểm tra internet

---

## 📊 KẾT QUẢ MONG ĐỢI

Sau khi test xong:

| Test | Kết quả mong đợi |
|------|------------------|
| **Authentication** | ✅ Đăng ký/đăng nhập thành công |
| **Single tab sync** | ✅ Data lưu lên Supabase sau 2s |
| **Multi-tab realtime** | ✅ Tab 2 cập nhật ngay khi Tab 1 thay đổi |
| **Multi-device** | ✅ iPhone cập nhật khi Mac thay đổi |
| **Offline support** | ✅ LocalStorage vẫn hoạt động |
| **RLS** | ✅ User không thấy data của user khác |

---

## 🎯 BONUS: Test Performance

### **Test tốc độ sync:**

1. **Setup:** Mở 2 tab
2. **Tab 1:** Thêm 10 giao dịch liên tục
3. **Tab 2:** Đếm thời gian từ khi thay đổi → đến khi hiện dữ liệu

**Kết quả tốt:**
- ⚡ < 1 giây: Excellent (Realtime hoạt động hoàn hảo)
- ⚡ 1-3 giây: Good (Bình thường)
- ⚠️ > 5 giây: Slow (Kiểm tra internet/Realtime settings)

---

## 📝 GHI CHÚ TEST

Khi test, ghi lại:

```
✅ Test 1: Authentication - OK
✅ Test 2: Single tab sync - OK
✅ Test 3: Multi-tab realtime - OK (1.2s delay)
✅ Test 4: Multi-device - OK
✅ Test 5: Offline → Online - OK
✅ Test 6: Logout/Login - OK
✅ Test 7: Multi-user RLS - OK

Issues found:
- None

Performance:
- Sync delay: ~1.2 seconds
- Realtime subscription: SUBSCRIBED
```

---

**Version:** 1.2.0  
**Ngày test:** 20/06/2026  

---

**Sẵn sàng test!** Làm theo từng bước và cho tôi biết kết quả nhé! 😊
