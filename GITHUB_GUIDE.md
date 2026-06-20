# 📘 HƯỚNG DẪN PUSH CODE LÊN GITHUB (CHO NGƯỜI MỚI)

## 🎯 Mục tiêu

Sau khi làm theo hướng dẫn này, bạn sẽ:
- ✅ Có repository (kho code) trên GitHub
- ✅ Code từ máy tính đã được upload lên GitHub
- ✅ Biết cách update code mỗi khi sửa đổi

**Thời gian:** ~10 phút

---

## 📋 CHUẨN BỊ

### 1. Tạo tài khoản GitHub (nếu chưa có)

1. Truy cập: https://github.com/signup
2. Điền thông tin:
   - Email
   - Password
   - Username (dùng để tạo link: `github.com/username`)
3. Verify email
4. ✅ Done! Bạn đã có tài khoản GitHub

### 2. Cài Git trên máy (nếu chưa có)

**Check xem đã có Git chưa:**
```bash
git --version
```

**Nếu thấy:** `git version 2.x.x` → ✅ Đã có Git, bỏ qua bước này

**Nếu chưa có:**
- **Mac:** Mở Terminal → Chạy `git --version` → Nó sẽ tự động hỏi cài
- **Windows:** Download tại https://git-scm.com/download/win
- **Linux:** `sudo apt install git`

### 3. Cấu hình Git lần đầu

```bash
# Đặt tên (hiển thị khi commit)
git config --global user.name "Tên Của Bạn"

# Đặt email (phải trùng với email GitHub)
git config --global user.email "email@example.com"

# Kiểm tra
git config --list
```

---

## 🚀 BƯỚC 1: TẠO REPOSITORY TRÊN GITHUB

### 1.1. Tạo repo mới

1. Đăng nhập GitHub: https://github.com
2. Click nút **"+"** góc phải trên → **"New repository"**
   
   Hoặc vào trực tiếp: https://github.com/new

3. Điền thông tin:
   - **Repository name:** `finance-app` (hoặc tên khác, không dấu, không khoảng trắng)
   - **Description:** `Personal Finance Management App` (tùy chọn)
   - **Public** hoặc **Private:**
     - Public: Ai cũng xem được (miễn phí)
     - Private: Chỉ bạn xem được (miễn phí)
   - ❌ **Không tick** "Add a README file"
   - ❌ **Không chọn** .gitignore
   - ❌ **Không chọn** license

4. Click **"Create repository"**

### 1.2. Copy URL của repo

Sau khi tạo xong, bạn sẽ thấy màn hình có dòng:

```
…or push an existing repository from the command line
```

Copy dòng URL bên dưới, dạng:
```
https://github.com/YOUR_USERNAME/finance-app.git
```

**Lưu URL này lại**, sẽ dùng ở bước sau!

---

## 💻 BƯỚC 2: PUSH CODE TỪ MÁY LÊN GITHUB

### 2.1. Mở Terminal/Command Prompt

**Mac:**
- Spotlight (Cmd + Space) → gõ "Terminal" → Enter

**Windows:**
- Git Bash (đã cài cùng Git)

### 2.2. Di chuyển vào thư mục code

```bash
cd "/Users/thanhjohn/Documents/CODE APP/Financial "
```

**Kiểm tra:** Chạy `ls` (Mac/Linux) hoặc `dir` (Windows)
→ Phải thấy các file: `index.html`, `js/`, `css/`, ...

### 2.3. Khởi tạo Git repository

```bash
git init
```

**Kết quả:** `Initialized empty Git repository in ...`

### 2.4. Thêm tất cả files vào Git

```bash
git add .
```

**Giải thích:**
- `git add`: Thêm file vào "staging area" (chuẩn bị commit)
- `.`: Tất cả files trong folder

**Kiểm tra:** 
```bash
git status
```
→ Thấy danh sách files màu xanh

### 2.5. Commit (lưu thay đổi)

```bash
git commit -m "Initial commit - Finance App v1.2.0"
```

**Giải thích:**
- `git commit`: Lưu snapshot của code
- `-m "..."`: Message mô tả commit này làm gì

**Kết quả:** `X files changed, Y insertions(+)`

### 2.6. Kết nối với GitHub

**Thay `YOUR_USERNAME` bằng username GitHub của bạn:**

```bash
git remote add origin https://github.com/YOUR_USERNAME/finance-app.git
```

**Ví dụ:** 
```bash
git remote add origin https://github.com/phillipdang/finance-app.git
```

**Kiểm tra:**
```bash
git remote -v
```
→ Phải thấy URL repo của bạn

### 2.7. Push lên GitHub

```bash
git branch -M main
git push -u origin main
```

**Lần đầu push sẽ hỏi login:**

#### **Cách 1: Dùng GitHub CLI (Khuyến nghị - Đơn giản nhất)**

Nếu hỏi login, chạy:
```bash
gh auth login
```
Chọn:
1. GitHub.com
2. HTTPS
3. Yes (authenticate Git)
4. Login with a web browser
5. Copy code → Paste vào browser → Authorize

#### **Cách 2: Dùng Personal Access Token**

Nếu không dùng `gh`, sẽ hỏi:
- **Username:** `your_github_username`
- **Password:** **KHÔNG phải password GitHub!** → Dùng Personal Access Token

**Tạo Personal Access Token:**

1. Vào: https://github.com/settings/tokens
2. **"Tokens (classic)"** → **"Generate new token"** → **"Generate new token (classic)"**
3. Điền:
   - **Note:** `Finance App`
   - **Expiration:** `No expiration` (hoặc 90 days)
   - **Select scopes:** Tick ✅ **repo** (tất cả sub-items)
4. Scroll xuống → **"Generate token"**
5. **Copy token** (dạng: `ghp_xxxxxxxxxxxx`)
   - ⚠️ **Lưu lại ngay!** Chỉ hiện 1 lần duy nhất
6. Quay lại Terminal → Paste token làm password

---

## ✅ BƯỚC 3: KIỂM TRA TRÊN GITHUB

1. Vào: `https://github.com/YOUR_USERNAME/finance-app`
2. ✅ Thấy tất cả files đã được upload
3. ✅ Có commit message: "Initial commit - Finance App v1.2.0"

**Xong!** Code đã lên GitHub! 🎉

---

## 🔄 UPDATE CODE SAU NÀY

Mỗi khi sửa code, làm theo 4 bước này:

### Bước 1: Kiểm tra thay đổi

```bash
cd "/Users/thanhjohn/Documents/CODE APP/Financial "
git status
```

→ Thấy danh sách files đã sửa (màu đỏ)

### Bước 2: Add files đã sửa

```bash
git add .
```

Hoặc add từng file cụ thể:
```bash
git add index.html
git add js/app.js
```

### Bước 3: Commit với message

```bash
git commit -m "Update: Thêm tính năng XYZ"
```

**Ví dụ messages hay:**
- `"Fix: Sửa lỗi button không hoạt động"`
- `"Update: Thay đổi giao diện dashboard"`
- `"Add: Thêm tính năng export Excel"`

### Bước 4: Push lên GitHub

```bash
git push
```

**Xong!** Code đã cập nhật trên GitHub!

---

## 🎓 CÁC LỆNH GIT CƠ BẢN

| Lệnh | Mô tả |
|------|-------|
| `git status` | Xem trạng thái (files nào đã sửa) |
| `git add .` | Thêm tất cả files |
| `git add <file>` | Thêm 1 file cụ thể |
| `git commit -m "..."` | Lưu thay đổi với message |
| `git push` | Đẩy code lên GitHub |
| `git pull` | Kéo code mới nhất từ GitHub về |
| `git log` | Xem lịch sử commits |
| `git diff` | Xem chi tiết thay đổi |

---

## 🐛 TROUBLESHOOTING

### **Lỗi: "fatal: not a git repository"**

→ Bạn chưa chạy `git init` hoặc đang ở sai folder

**Fix:**
```bash
cd "/Users/thanhjohn/Documents/CODE APP/Financial "
git init
```

---

### **Lỗi: "Author identity unknown"**

→ Chưa cấu hình user.name và user.email

**Fix:**
```bash
git config --global user.name "Tên Của Bạn"
git config --global user.email "email@example.com"
```

---

### **Lỗi: "remote origin already exists"**

→ Đã add remote rồi, muốn đổi URL

**Fix:**
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/finance-app.git
```

---

### **Lỗi: "Authentication failed"**

→ Token sai hoặc hết hạn

**Fix:**
1. Tạo token mới: https://github.com/settings/tokens
2. Hoặc dùng GitHub CLI: `gh auth login`

---

### **Lỗi: "Your branch is behind 'origin/main'"**

→ Có code mới hơn trên GitHub chưa pull về

**Fix:**
```bash
git pull origin main
```

Nếu có conflict → Resolve rồi commit lại

---

## 📚 TÀI LIỆU THAM KHẢO

- Git cơ bản: https://git-scm.com/book/vi/v2
- GitHub Docs: https://docs.github.com
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

## ✨ TIPS HAY

### 1. Tạo file `.gitignore`

Để không push những file không cần thiết:

```bash
cat > .gitignore << 'EOF'
# Mac
.DS_Store

# Backup files
*.backup
*.bak

# Logs
*.log

# Environment variables (nếu có)
.env
EOF
```

### 2. Xem lịch sử đẹp

```bash
git log --oneline --graph --all
```

### 3. Undo commit cuối (nếu chưa push)

```bash
git reset --soft HEAD~1
```

### 4. Xem thay đổi trước khi commit

```bash
git diff
```

---

## 🎯 BƯỚC TIẾP THEO

Sau khi push code lên GitHub, bạn có thể:

1. ✅ **Deploy lên Vercel** → App có URL public
2. ✅ **Mời người khác collaborate** → Làm việc nhóm
3. ✅ **Tạo branches** → Test tính năng mới an toàn
4. ✅ **Backup tự động** → Code luôn an toàn

---

**Chúc mừng! Bạn đã biết dùng Git & GitHub!** 🎉

Có thắc mắc gì cứ hỏi nhé! 😊
