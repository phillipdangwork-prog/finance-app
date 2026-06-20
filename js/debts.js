// ===== DEBTS PAGE =====

function initDebts() {
    renderDebtsSummary();
    renderDebtsList();
    setupAddDebt();
}

// Render debts summary
function renderDebtsSummary() {
    const summary = getDebtsummary();

    document.getElementById('totalDebt').textContent = formatCurrency(summary.total);
    document.getElementById('totalPaid').textContent = formatCurrency(summary.paid);
    document.getElementById('totalRemaining').textContent = formatCurrency(summary.remaining);
}

// Render debts list
function renderDebtsList() {
    const container = document.getElementById('debtsList');
    const debts = getDebts();

    if (debts.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--color-gray);">
                <p>Chưa có khoản nợ nào. Nhấn nút "+ Thêm khoản nợ" để bắt đầu tracking.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = debts.map(debt => {
        const remaining = debt.totalAmount - debt.paidAmount;
        const progress = calculatePercentage(debt.paidAmount, debt.totalAmount);

        return `
            <div class="debt-item">
                <div class="debt-header">
                    <div class="debt-name">${debt.name}</div>
                    <div class="debt-amount">${formatCurrency(debt.totalAmount)}</div>
                </div>

                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%;"></div>
                </div>

                <div class="debt-stats">
                    <span>Đã trả: ${formatCurrency(debt.paidAmount)}</span>
                    <span>Còn lại: ${formatCurrency(remaining)}</span>
                    <span>${progress}%</span>
                </div>

                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn-primary" onclick="showPaymentModal('${debt.id}')" style="flex: 1;">
                        Trả nợ
                    </button>
                    <button class="icon-btn" onclick="deleteDebtById('${debt.id}')" title="Xóa">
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

// Setup add debt
function setupAddDebt() {
    const addBtn = document.getElementById('addDebtBtn');

    addBtn.addEventListener('click', () => {
        const formHtml = `
            <form id="addDebtForm" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Tên người/tổ chức</label>
                    <input type="text" name="name" class="form-input" required placeholder="VD: Bảo, Fe, Mira..." style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Tổng số tiền nợ (₫)</label>
                    <input type="number" name="totalAmount" class="form-input" required min="0" step="100000" placeholder="0" style="width: 100%;">
                </div>
            </form>
        `;

        createModal('Thêm khoản nợ', formHtml, [
            { text: 'Hủy', className: 'btn-outline' },
            {
                text: 'Thêm',
                className: 'btn-primary',
                onClick: () => {
                    const form = document.getElementById('addDebtForm');
                    const formData = new FormData(form);

                    const debt = {
                        name: formData.get('name'),
                        totalAmount: parseFloat(formData.get('totalAmount'))
                    };

                    if (!debt.name || !debt.totalAmount || debt.totalAmount <= 0) {
                        showToast('Vui lòng điền đầy đủ thông tin', 'error');
                        return;
                    }

                    addDebt(debt);
                    initDebts();
                    showToast('Đã thêm khoản nợ thành công!');
                }
            }
        ]);
    });
}

// Show payment modal (global)
window.showPaymentModal = function(debtId) {
    const debt = getDebts().find(d => d.id === debtId);
    if (!debt) return;

    const remaining = debt.totalAmount - debt.paidAmount;

    const formHtml = `
        <form id="paymentForm" style="display: flex; flex-direction: column; gap: 1rem;">
            <div style="background: var(--color-beige-light); padding: 1rem; border-radius: 8px;">
                <div style="font-size: 0.875rem; color: var(--color-gray);">Còn lại phải trả</div>
                <div style="font-size: 1.5rem; font-weight: 700;">${formatCurrency(remaining)}</div>
            </div>

            <div>
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Số tiền trả (₫)</label>
                <input type="number" name="amount" class="form-input" required min="0" max="${remaining}" step="100000" placeholder="0" style="width: 100%;">
            </div>

            <div>
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Ghi chú</label>
                <input type="text" name="note" class="form-input" placeholder="Ghi chú (tùy chọn)" style="width: 100%;">
            </div>
        </form>
    `;

    createModal(`Trả nợ: ${debt.name}`, formHtml, [
        { text: 'Hủy', className: 'btn-outline' },
        {
            text: 'Xác nhận',
            className: 'btn-primary',
            onClick: () => {
                const form = document.getElementById('paymentForm');
                const formData = new FormData(form);
                const amount = parseFloat(formData.get('amount'));
                const note = formData.get('note');

                if (!amount || amount <= 0) {
                    showToast('Vui lòng nhập số tiền hợp lệ', 'error');
                    return;
                }

                if (amount > remaining) {
                    showToast('Số tiền trả không được lớn hơn số tiền còn lại', 'error');
                    return;
                }

                addDebtPayment(debtId, amount, note);
                initDebts();
                showToast(`Đã trả ${formatCurrency(amount)} cho ${debt.name}`);
            }
        }
    ]);
};

// Delete debt (global)
window.deleteDebtById = function(id) {
    if (confirm('Bạn có chắc chắn muốn xóa khoản nợ này?')) {
        deleteDebt(id);
        initDebts();
        showToast('Đã xóa khoản nợ');
    }
};
