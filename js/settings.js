// ===== SETTINGS PAGE =====

function initSettings() {
    setupSupabaseSync();
    setupExportData();
    setupImportData();
    setupImportExcel();
    setupClearData();
}

// Setup Supabase Sync
function setupSupabaseSync() {
    const signInBtn = document.getElementById('supabaseSignInBtn');
    const signUpBtn = document.getElementById('supabaseSignUpBtn');
    const signOutBtn = document.getElementById('supabaseSignOutBtn');
    const syncNowBtn = document.getElementById('supabaseSyncNowBtn');
    const emailInput = document.getElementById('supabaseEmail');
    const passwordInput = document.getElementById('supabasePassword');

    // Sign In
    if (signInBtn) {
        signInBtn.addEventListener('click', async () => {
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            if (!email || !password) {
                showToast('Vui lòng nhập email và password', 'error');
                return;
            }

            signInBtn.disabled = true;
            signInBtn.textContent = '🔄 Đang đăng nhập...';

            if (window.supabaseSync) {
                const result = await window.supabaseSync.signIn(email, password);
                
                if (result.success) {
                    emailInput.value = '';
                    passwordInput.value = '';
                } else {
                    signInBtn.disabled = false;
                    signInBtn.textContent = '🔑 Đăng nhập';
                }
            } else {
                showToast('Supabase chưa được khởi tạo', 'error');
                signInBtn.disabled = false;
                signInBtn.textContent = '🔑 Đăng nhập';
            }
        });
    }

    // Sign Up
    if (signUpBtn) {
        signUpBtn.addEventListener('click', async () => {
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            if (!email || !password) {
                showToast('Vui lòng nhập email và password', 'error');
                return;
            }

            if (password.length < 6) {
                showToast('Password phải có ít nhất 6 ký tự', 'error');
                return;
            }

            signUpBtn.disabled = true;
            signUpBtn.textContent = '🔄 Đang đăng ký...';

            if (window.supabaseSync) {
                const result = await window.supabaseSync.signUp(email, password);
                
                if (result.success) {
                    emailInput.value = '';
                    passwordInput.value = '';
                } else {
                    signUpBtn.disabled = false;
                    signUpBtn.textContent = '📝 Đăng ký';
                }
            } else {
                showToast('Supabase chưa được khởi tạo', 'error');
                signUpBtn.disabled = false;
                signUpBtn.textContent = '📝 Đăng ký';
            }
        });
    }

    // Sign Out
    if (signOutBtn) {
        signOutBtn.addEventListener('click', async () => {
            if (window.supabaseSync) {
                await window.supabaseSync.signOut();
            }
        });
    }

    // Sync Now
    if (syncNowBtn) {
        syncNowBtn.addEventListener('click', async () => {
            if (window.supabaseSync) {
                showToast('Đang đồng bộ...');
                await window.supabaseSync.saveData();
            }
        });
    }

    // Enter key to sign in
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                signInBtn.click();
            }
        });
    }
}

// Setup export data
function setupExportData() {
    const exportBtn = document.getElementById('exportDataBtn');

    exportBtn.addEventListener('click', () => {
        exportData();
        showToast('Đã xuất dữ liệu thành công!');
    });
}

// Setup import data
function setupImportData() {
    const importBtn = document.getElementById('importDataBtn');
    const importInput = document.getElementById('importDataInput');

    importBtn.addEventListener('click', () => {
        importInput.click();
    });

    importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const jsonString = event.target.result;
                const success = importData(jsonString);

                if (success) {
                    showToast('Đã nhập dữ liệu thành công!');
                    setTimeout(() => {
                        location.reload();
                    }, 1000);
                } else {
                    showToast('File dữ liệu không hợp lệ', 'error');
                }
            } catch (error) {
                showToast('Lỗi khi đọc file', 'error');
            }
        };

        reader.readAsText(file);
        importInput.value = ''; // Reset input
    });
}

// Setup import Excel
function setupImportExcel() {
    const importExcelBtn = document.getElementById('importExcelBtn');
    const importExcelInput = document.getElementById('importExcelInput');

    importExcelBtn.addEventListener('click', () => {
        // Show modal with instructions
        const instructionsHtml = `
            <div style="line-height: 1.8;">
                <h4 style="margin-bottom: 1rem;">Hướng dẫn Import từ Excel</h4>

                <p style="margin-bottom: 1rem;">
                    Để import dữ liệu từ file Excel của bạn, vui lòng làm theo các bước sau:
                </p>

                <ol style="padding-left: 1.5rem; margin-bottom: 1rem;">
                    <li>Chuẩn bị file Excel theo format mẫu</li>
                    <li>Click "Chọn file Excel" bên dưới</li>
                    <li>Xem preview và xác nhận import</li>
                </ol>

                <div style="background: var(--color-beige-light); padding: 1rem; border-radius: 8px; margin-top: 1rem;">
                    <strong>Lưu ý:</strong> Tính năng import Excel đang trong giai đoạn phát triển.
                    Hiện tại bạn có thể nhập dữ liệu thủ công hoặc sử dụng chức năng Import JSON.
                </div>

                <button class="btn-outline" onclick="document.getElementById('importExcelInput').click()" style="width: 100%; margin-top: 1rem;">
                    Chọn file Excel
                </button>
            </div>
        `;

        createModal('Import từ Excel', instructionsHtml, [
            { text: 'Đóng', className: 'btn-primary' }
        ]);
    });

    importExcelInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        showToast('Đang xử lý file Excel...', 'success');

        // Placeholder for Excel import
        // Will be implemented with SheetJS library
        setTimeout(() => {
            showToast('Tính năng đang phát triển. Vui lòng nhập dữ liệu thủ công hoặc dùng Import JSON.', 'error');
        }, 1000);

        importExcelInput.value = ''; // Reset input
    });
}

// Setup clear data
function setupClearData() {
    const clearBtn = document.getElementById('clearDataBtn');

    clearBtn.addEventListener('click', () => {
        const confirmHtml = `
            <div style="text-align: center; padding: 1rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
                <h3 style="margin-bottom: 1rem;">Xóa toàn bộ dữ liệu?</h3>
                <p style="color: var(--color-gray); margin-bottom: 1.5rem;">
                    Hành động này sẽ xóa toàn bộ giao dịch, khoản nợ, freelance, và mục tiêu tiết kiệm của bạn.
                    <br><br>
                    <strong style="color: var(--color-danger);">Không thể hoàn tác!</strong>
                </p>
                <p style="background: var(--color-beige-light); padding: 1rem; border-radius: 8px; font-size: 0.875rem;">
                    💡 Khuyến nghị: Xuất dữ liệu (Export) trước khi xóa để có bản backup.
                </p>
            </div>
        `;

        createModal('Xác nhận xóa dữ liệu', confirmHtml, [
            { text: 'Hủy', className: 'btn-outline' },
            {
                text: 'Xóa toàn bộ',
                className: 'btn-danger',
                onClick: () => {
                    clearAllData();
                }
            }
        ]);
    });
}
