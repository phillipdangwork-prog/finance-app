# 🚀 SUPABASE BACKEND SETUP

## Tổng quan

Supabase là backend-as-a-service (BaaS) miễn phí, cung cấp:
- 🗄️ PostgreSQL database (500MB free)
- 🔐 Authentication (email/password)
- 🔄 Realtime sync tự động
- 📡 RESTful API sẵn có
- ⚡ Không cần viết code backend

---

## BƯỚC 1: TẠO SUPABASE PROJECT

### 1.1. Đăng ký tài khoản

1. Truy cập: https://supabase.com
2. Click **"Start your project"**
3. Đăng nhập bằng **GitHub** hoặc **Email**

### 1.2. Tạo project mới

1. Click **"New project"**
2. Điền thông tin:
   - **Name:** `finance-app` (hoặc tên bạn thích)
   - **Database Password:** Tạo mật khẩu mạnh (lưu lại!)
   - **Region:** Chọn gần bạn nhất (ví dụ: Singapore)
   - **Pricing Plan:** **Free** (đủ dùng)
3. Click **"Create new project"**
4. Đợi 1-2 phút để Supabase khởi tạo database

---

## BƯỚC 2: TẠO DATABASE SCHEMA

### 2.1. Vào SQL Editor

1. Trong dashboard Supabase
2. Bên trái → Click **"SQL Editor"**
3. Click **"New query"**

### 2.2. Chạy SQL script

Copy toàn bộ đoạn SQL sau và paste vào editor:

```sql
-- Enable Row Level Security
ALTER TABLE IF EXISTS finance_data DROP POLICY IF EXISTS "Users can only access their own data";
DROP TABLE IF EXISTS finance_data;

-- Create finance_data table
CREATE TABLE finance_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    data JSONB NOT NULL,
    last_modified TIMESTAMPTZ DEFAULT NOW(),
    device_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE finance_data ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only access their own data
CREATE POLICY "Users can only access their own data"
    ON finance_data
    FOR ALL
    USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX idx_finance_data_user_id ON finance_data(user_id);
CREATE INDEX idx_finance_data_updated_at ON finance_data(updated_at DESC);

-- Create function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
CREATE TRIGGER update_finance_data_updated_at
    BEFORE UPDATE ON finance_data
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

3. Click **"Run"** (hoặc nhấn Ctrl/Cmd + Enter)
4. Thấy thông báo **"Success. No rows returned"** là thành công ✅

### 2.3. Giải thích schema

**Table `finance_data`:**
- `id`: UUID duy nhất cho mỗi bản ghi
- `user_id`: Liên kết với tài khoản người dùng (auth.users)
- `data`: JSONB chứa toàn bộ dữ liệu app (transactions, debts, freelance, savings)
- `last_modified`: Thời gian thay đổi cuối (cho conflict resolution)
- `device_id`: ID thiết bị (để track sync)
- `created_at`: Thời gian tạo
- `updated_at`: Tự động update mỗi lần sửa

**Row Level Security (RLS):**
- Mỗi user chỉ đọc/ghi được data của chính họ
- Không user nào xem được data của user khác

---

## BƯỚC 3: LẤY THÔNG TIN KẾT NỐI

### 3.1. Lấy Project URL và API Key

1. Trong dashboard Supabase
2. Bên trái → Click **"Settings"** (⚙️)
3. Click **"API"**
4. Copy 2 thông tin sau:

**Project URL:**
```
https://xxxxxxxxxx.supabase.co
```

**Anon (public) key:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOi...
```

⚠️ **Lưu ý:**
- **Project URL**: Địa chỉ API của bạn
- **Anon key**: Public key (an toàn để dùng trong frontend, vì có RLS bảo vệ)

---

## BƯỚC 4: CẤU HÌNH APP

### 4.1. Mở file `js/supabase.js` (sẽ tạo ở bước sau)

Thay thế 2 dòng:

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

Bằng thông tin vừa copy:

```javascript
const SUPABASE_URL = 'https://xxxxxxxxxx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

---

## BƯỚC 5: KIỂM TRA AUTHENTICATION

### 5.1. Enable Email Authentication

1. Dashboard Supabase → **"Authentication"** → **"Providers"**
2. Tìm **"Email"**
3. Đảm bảo **"Enable Email provider"** đã bật ✅
4. **Confirm email:** Có thể tắt để test nhanh (bật lại sau)

### 5.2. Tạo test user (Tùy chọn)

1. Authentication → **"Users"** → **"Add user"**
2. Điền:
   - Email: `test@example.com`
   - Password: `Test123456`
3. Click **"Create user"**

---

## BƯỚC 6: TEST CONNECTION

Sau khi cấu hình xong `js/supabase.js`, bạn có thể test:

1. Mở app: `http://localhost:8000`
2. Vào **Settings**
3. Phần "Supabase Sync":
   - Điền email: `test@example.com`
   - Điền password: `Test123456`
   - Click **"Đăng nhập"**
4. Nếu thành công → Thông báo "Đã đăng nhập!"

---

## 🎯 KẾT QUẢ MONG ĐỢI

Sau khi setup:

✅ Mỗi user có tài khoản riêng (email/password)
✅ Data tự động sync realtime giữa các thiết bị
✅ Mở 2 tab → thay đổi ở tab 1 → tab 2 tự động cập nhật ngay lập tức
✅ Data được bảo vệ (user không thấy data của user khác)
✅ Free tier: 500MB database, 2GB bandwidth/tháng (đủ dùng)

---

## 📊 SO SÁNH: SUPABASE vs GOOGLE DRIVE

| Tính năng | Supabase | Google Drive API |
|-----------|----------|------------------|
| Setup | Dễ (5 phút) | Khó (OAuth phức tạp) |
| Authentication | Email/password | OAuth 2.0 |
| Realtime sync | ✅ Tự động | ❌ Phải poll |
| Conflict resolution | ✅ Database handle | ❌ Phải tự code |
| Offline support | ❌ Cần internet | ✅ LocalStorage |
| Free tier | 500MB | 15GB |
| Multi-user | ✅ | ❌ (1 Google account) |

---

## 🔒 BẢO MẬT

Supabase sử dụng:
- **Row Level Security (RLS):** Mỗi user chỉ truy cập data của mình
- **JWT Authentication:** Token hết hạn tự động
- **HTTPS:** Mọi request đều được mã hóa
- **Anon key:** Public key nhưng an toàn vì có RLS

⚠️ **Lưu ý:**
- Không share Database Password với ai
- Anon key có thể public (dùng trong frontend)
- Service Role Key (nếu có) phải giữ bí mật

---

## ❓ TROUBLESHOOTING

### Lỗi: "Failed to create project"
→ Thử lại sau vài phút, hoặc chọn region khác

### Lỗi: "Invalid API key"
→ Kiểm tra đã copy đúng Anon key chưa (không phải Service Role key)

### Lỗi: "Row Level Security policy violation"
→ Đảm bảo đã chạy SQL script ở Bước 2

### Data không sync realtime
→ Kiểm tra Realtime đã enable: Settings → API → Realtime → Enable

---

## 📞 HỖ TRỢ

- Docs: https://supabase.com/docs
- Discord: https://discord.supabase.com
- GitHub: https://github.com/supabase/supabase

---

**Version:** 1.2.0 (Supabase Backend)  
**Ngày tạo:** 20/06/2026

---

## ⏭️ BƯỚC TIẾP THEO

Sau khi hoàn tất các bước trên:

1. ✅ Copy Project URL và Anon Key
2. ⏳ Đợi tôi tạo file `js/supabase.js`
3. ⏳ Cập nhật UI Settings
4. ⏳ Test sync giữa nhiều tab

**Sẵn sàng khi nào, cho tôi biết!** 😊
