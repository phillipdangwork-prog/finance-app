// ===== TRANSACTIONS PAGE =====

function initTransactions() {
    renderTransactionsTable();
    setupTransactionFilters();
    setupAddTransaction();
}

// Render transactions table
function renderTransactionsTable() {
    const tbody = document.getElementById('transactionsTableBody');
    const transactions = getTransactions();
    const sorted = sortByDateDesc(transactions);

    if (sorted.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 2rem; color: var(--color-gray);">
                    Chưa có giao dịch nào. Nhấn nút "+ Thêm giao dịch" để bắt đầu.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = sorted.map(tx => {
        const isIncome = tx.type === 'income';
        const icon = getCategoryIcon(tx.category);

        return `
            <tr>
                <td>${formatDate(tx.date, 'long')}</td>
                <td>
                    <span style="display: inline-flex; align-items: center; gap: 0.5rem;">
                        ${icon}
                        ${isIncome ? 'Thu nhập' : 'Chi tiêu'}
                    </span>
                </td>
                <td>${tx.category || 'Khác'}</td>
                <td class="${tx.type}" style="font-weight: 600;">
                    ${isIncome ? '+' : '-'}${formatCurrency(tx.amount)}
                </td>
                <td>${tx.note || '-'}</td>
                <td>
                    <button class="icon-btn" onclick="deleteTransactionById('${tx.id}')" title="Xóa">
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

// Setup filters
function setupTransactionFilters() {
    const monthFilter = document.getElementById('transactionMonth');
    const typeFilter = document.getElementById('transactionType');

    // Set default to current month
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    monthFilter.value = currentMonth;

    // Filter handler
    const applyFilters = () => {
        const monthValue = monthFilter.value;
        const typeValue = typeFilter.value;

        let transactions = getTransactions();

        // Filter by month
        if (monthValue) {
            const [year, month] = monthValue.split('-').map(Number);
            transactions = transactions.filter(tx => {
                const date = new Date(tx.date);
                return date.getFullYear() === year && date.getMonth() + 1 === month;
            });
        }

        // Filter by type
        if (typeValue !== 'all') {
            transactions = transactions.filter(tx => tx.type === typeValue);
        }

        // Render filtered
        const tbody = document.getElementById('transactionsTableBody');
        const sorted = sortByDateDesc(transactions);

        if (sorted.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem; color: var(--color-gray);">
                        Không tìm thấy giao dịch nào
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = sorted.map(tx => {
            const isIncome = tx.type === 'income';
            const icon = getCategoryIcon(tx.category);

            return `
                <tr>
                    <td>${formatDate(tx.date, 'long')}</td>
                    <td>
                        <span style="display: inline-flex; align-items: center; gap: 0.5rem;">
                            ${icon}
                            ${isIncome ? 'Thu nhập' : 'Chi tiêu'}
                        </span>
                    </td>
                    <td>${tx.category || 'Khác'}</td>
                    <td class="${tx.type}" style="font-weight: 600;">
                        ${isIncome ? '+' : '-'}${formatCurrency(tx.amount)}
                    </td>
                    <td>${tx.note || '-'}</td>
                    <td>
                        <button class="icon-btn" onclick="deleteTransactionById('${tx.id}')" title="Xóa">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    };

    monthFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
}

// Setup add transaction modal
function setupAddTransaction() {
    const addBtn = document.getElementById('addTransactionBtn');

    addBtn.addEventListener('click', () => {
        const formHtml = `
            <form id="addTransactionForm" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Loại giao dịch</label>
                    <select name="type" class="form-input" required style="width: 100%;">
                        <option value="expense">Chi tiêu</option>
                        <option value="income">Thu nhập</option>
                    </select>
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Số tiền (₫)</label>
                    <input type="number" name="amount" class="form-input" required min="0" step="1000" placeholder="0" style="width: 100%;">
                </div>

                <div>
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Mục đích</label>
                    <select name="category" class="form-input" required style="width: 100%;">
                        <option value="food">Ăn uống</option>
                        <option value="transport">Di chuyển</option>
                        <option value="shopping">Mua sắm</option>
                        <option value="entertainment">Giải trí</option>
                        <option value="bills">Hóa đơn</option>
                        <option value="health">Sức khỏe</option>
                        <option value="education">Giáo dục</option>
                        <option value="salary">Lương</option>
                        <option value="freelance">Freelance</option>
                        <option value="other">Khác</option>
                    </select>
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

        const modal = createModal('Thêm giao dịch', formHtml, [
            {
                text: 'Hủy',
                className: 'btn-outline'
            },
            {
                text: 'Thêm',
                className: 'btn-primary',
                onClick: () => {
                    const form = document.getElementById('addTransactionForm');
                    const formData = new FormData(form);

                    const transaction = {
                        type: formData.get('type'),
                        amount: parseFloat(formData.get('amount')),
                        category: formData.get('category'),
                        note: formData.get('note'),
                        date: new Date(formData.get('date')).toISOString()
                    };

                    // Validate
                    if (!transaction.amount || transaction.amount <= 0) {
                        showToast('Vui lòng nhập số tiền hợp lệ', 'error');
                        return;
                    }

                    addTransaction(transaction);
                    renderTransactionsTable();
                    showToast('Đã thêm giao dịch thành công!');

                    // Refresh dashboard if visible
                    if (document.querySelector('#dashboard-page.active')) {
                        initDashboard();
                    }
                }
            }
        ]);

        // Set default date to today
        const dateInput = modal.querySelector('input[name="date"]');
        dateInput.valueAsDate = new Date();
    });
}

// Delete transaction (global function for onclick)
window.deleteTransactionById = function(id) {
    if (confirm('Bạn có chắc chắn muốn xóa giao dịch này?')) {
        deleteTransaction(id);
        renderTransactionsTable();
        showToast('Đã xóa giao dịch');

        // Refresh dashboard if visible
        if (document.querySelector('#dashboard-page.active')) {
            initDashboard();
        }
    }
};
