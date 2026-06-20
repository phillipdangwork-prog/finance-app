// ===== FREELANCE PAGE =====

function initFreelance() {
    renderFreelanceSummary();
    renderFreelanceTable();
    setupAddFreelance();
}

// Render freelance summary
function renderFreelanceSummary() {
    const summary = getFreelanceSummary();

    document.getElementById('freelanceIncome').textContent = formatCurrency(summary.income);
    document.getElementById('freelanceExpense').textContent = formatCurrency(summary.expense);
    document.getElementById('freelanceRemaining').textContent = formatCurrency(summary.remaining);
}

// Render freelance table
function renderFreelanceTable() {
    const tbody = document.getElementById('freelanceTableBody');
    const items = getFreelance();
    const sorted = sortByDateDesc(items);

    if (sorted.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 2rem; color: var(--color-gray);">
                    Chưa có dự án freelance nào. Nhấn nút "+ Thêm dự án" để bắt đầu.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = sorted.map(item => {
        const isIncome = item.type === 'income';

        return `
            <tr>
                <td>${formatDate(item.date, 'long')}</td>
                <td>${item.project}</td>
                <td>${isIncome ? 'Thu' : 'Chi'}</td>
                <td class="${item.type}" style="font-weight: 600;">
                    ${isIncome ? '+' : '-'}${formatCurrency(item.amount)}
                </td>
                <td>${item.note || '-'}</td>
                <td>
                    <button class="icon-btn" onclick="deleteFreelanceById('${item.id}')" title="Xóa">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Setup add freelance
function setupAddFreelance() {
    const addBtn = document.getElementById('addFreelanceBtn');

    addBtn.addEventListener('click', () => {
        const formHtml = `
            <form id="addFreelanceForm" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Loại</label>
                    <select name="type" class="form-input" required style="width: 100%;">
                        <option value="income">Thu nhập</option>
                        <option value="expense">Chi phí</option>
                    </select>
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Tên dự án/khách hàng</label>
                    <input type="text" name="project" class="form-input" required placeholder="VD: Logo Chiêu Home, Video tuyển dụng..." style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Số tiền (₫)</label>
                    <input type="number" name="amount" class="form-input" required min="0" step="10000" placeholder="0" style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Ngày</label>
                    <input type="date" name="date" class="form-input" required style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Ghi chú</label>
                    <input type="text" name="note" class="form-input" placeholder="Ghi chú (tùy chọn)" style="width: 100%;">
                </div>
            </form>
        `;

        const modal = createModal('Thêm dự án Freelance', formHtml, [
            { text: 'Hủy', className: 'btn-outline' },
            {
                text: 'Thêm',
                className: 'btn-primary',
                onClick: () => {
                    const form = document.getElementById('addFreelanceForm');
                    const formData = new FormData(form);

                    const item = {
                        type: formData.get('type'),
                        project: formData.get('project'),
                        amount: parseFloat(formData.get('amount')),
                        note: formData.get('note'),
                        date: new Date(formData.get('date')).toISOString()
                    };

                    if (!item.project || !item.amount || item.amount <= 0) {
                        showToast('Vui lòng điền đầy đủ thông tin', 'error');
                        return;
                    }

                    addFreelance(item);
                    initFreelance();
                    showToast('Đã thêm dự án freelance thành công!');
                }
            }
        ]);

        // Set default date to today
        const dateInput = modal.querySelector('input[name="date"]');
        dateInput.valueAsDate = new Date();
    });
}

// Delete freelance (global)
window.deleteFreelanceById = function(id) {
    if (confirm('Bạn có chắc chắn muốn xóa mục này?')) {
        deleteFreelance(id);
        initFreelance();
        showToast('Đã xóa');
    }
};
