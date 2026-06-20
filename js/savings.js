// ===== SAVINGS PAGE =====

function initSavings() {
    renderSavingsList();
    setupAddSaving();
}

// Render savings list
function renderSavingsList() {
    const container = document.getElementById('savingsList');
    const savings = getSavings();

    if (savings.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--color-gray);">
                <p>Chưa có mục tiêu tiết kiệm nào. Nhấn nút "+ Thêm mục tiêu" để bắt đầu.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = savings.map(saving => {
        const progress = calculatePercentage(saving.current, saving.target);
        const remaining = saving.target - saving.current;

        return `
            <div class="saving-item">
                <div class="saving-header">
                    <div class="saving-name">${saving.name}</div>
                    <div class="saving-progress">${progress}%</div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin: 1rem 0;">
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-gray);">Mục tiêu</div>
                        <div style="font-weight: 600;">${formatCurrency(saving.target)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-gray);">Hiện tại</div>
                        <div style="font-weight: 600; color: var(--color-success);">${formatCurrency(saving.current)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.75rem; color: var(--color-gray);">Còn lại</div>
                        <div style="font-weight: 600; color: var(--color-danger);">${formatCurrency(remaining)}</div>
                    </div>
                </div>

                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%;"></div>
                </div>

                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn-primary" onclick="showUpdateSavingModal('${saving.id}')" style="flex: 1;">
                        Cập nhật số dư
                    </button>
                    <button class="icon-btn" onclick="deleteSavingById('${saving.id}')" title="Xóa">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Setup add saving
function setupAddSaving() {
    const addBtn = document.getElementById('addSavingBtn');

    addBtn.addEventListener('click', () => {
        const formHtml = `
            <form id="addSavingForm" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Tên mục tiêu</label>
                    <input type="text" name="name" class="form-input" required placeholder="VD: Dự phòng, Mua xe, Du lịch..." style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Số tiền mục tiêu (₫)</label>
                    <input type="number" name="target" class="form-input" required min="0" step="1000000" placeholder="0" style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Số tiền hiện tại (₫)</label>
                    <input type="number" name="current" class="form-input" min="0" step="100000" placeholder="0" value="0" style="width: 100%;">
                </div>
            </form>
        `;

        createModal('Thêm mục tiêu tiết kiệm', formHtml, [
            { text: 'Hủy', className: 'btn-outline' },
            {
                text: 'Thêm',
                className: 'btn-primary',
                onClick: () => {
                    const form = document.getElementById('addSavingForm');
                    const formData = new FormData(form);

                    const saving = {
                        name: formData.get('name'),
                        target: parseFloat(formData.get('target')),
                        current: parseFloat(formData.get('current') || 0)
                    };

                    if (!saving.name || !saving.target || saving.target <= 0) {
                        showToast('Vui lòng điền đầy đủ thông tin', 'error');
                        return;
                    }

                    addSaving(saving);
                    initSavings();
                    showToast('Đã thêm mục tiêu tiết kiệm!');
                }
            }
        ]);
    });
}

// Update saving modal (global)
window.showUpdateSavingModal = function(savingId) {
    const saving = getSavings().find(s => s.id === savingId);
    if (!saving) return;

    const formHtml = `
        <form id="updateSavingForm" style="display: flex; flex-direction: column; gap: 1rem;">
            <div style="background: var(--color-beige-light); padding: 1rem; border-radius: 8px;">
                <div style="font-size: 0.875rem; color: var(--color-gray);">Số dư hiện tại</div>
                <div style="font-size: 1.5rem; font-weight: 700;">${formatCurrency(saving.current)}</div>
            </div>

            <div>
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Số dư mới (₫)</label>
                <input type="number" name="amount" class="form-input" required min="0" max="${saving.target}" step="100000" value="${saving.current}" style="width: 100%;">
            </div>
        </form>
    `;

    createModal(`Cập nhật: ${saving.name}`, formHtml, [
        { text: 'Hủy', className: 'btn-outline' },
        {
            text: 'Cập nhật',
            className: 'btn-primary',
            onClick: () => {
                const form = document.getElementById('updateSavingForm');
                const formData = new FormData(form);
                const amount = parseFloat(formData.get('amount'));

                if (amount < 0) {
                    showToast('Số tiền không hợp lệ', 'error');
                    return;
                }

                if (amount > saving.target) {
                    showToast('Số tiền không được vượt quá mục tiêu', 'error');
                    return;
                }

                updateSaving(savingId, amount);
                initSavings();
                showToast('Đã cập nhật số dư!');
            }
        }
    ]);
};

// Delete saving (global)
window.deleteSavingById = function(id) {
    if (confirm('Bạn có chắc chắn muốn xóa mục tiêu này?')) {
        deleteSaving(id);
        initSavings();
        showToast('Đã xóa mục tiêu');
    }
};
