// ===== DASHBOARD PAGE =====

let spendingChart = null;
let budgetChart = null;

function initDashboard() {
    renderRecentTransactions();
    renderBalance();
    renderSpendingChart();
    renderBudgetChart();
    setupQuickAdd();
}

// Render recent transactions
function renderRecentTransactions() {
    const container = document.getElementById('recentTransactions');
    const transactions = getTransactions();
    const recent = sortByDateDesc(transactions).slice(0, 5);

    if (recent.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--color-gray);">
                <p>Chưa có giao dịch nào</p>
            </div>
        `;
        return;
    }

    container.innerHTML = recent.map(tx => {
        const icon = getCategoryIcon(tx.category);
        const isIncome = tx.type === 'income';

        return `
            <div class="transaction-item">
                <div class="transaction-icon" style="background: ${isIncome ? '#e8f5e9' : '#ffebee'};">
                    ${icon}
                </div>
                <div class="transaction-info">
                    <div class="transaction-name">${tx.category || 'Khác'}</div>
                    <div class="transaction-date">${formatDate(tx.date)} • ${formatDate(tx.date, 'datetime').split(' ')[1]}</div>
                </div>
                <div class="transaction-amount ${tx.type}">
                    ${isIncome ? '+' : '-'}${formatNumber(tx.amount)}
                </div>
            </div>
        `;
    }).join('');
}

// Render balance card
function renderBalance() {
    const summary = getMonthSummary();

    document.getElementById('currentBalance').innerHTML = `
        <span class="currency">₫</span>
        <span class="amount">${formatNumber(summary.balance)}</span>
    `;

    document.getElementById('monthIncome').textContent = formatCurrency(summary.income);
    document.getElementById('monthExpense').textContent = formatCurrency(summary.expense);
}

// Render spending radar chart
function renderSpendingChart() {
    const canvas = document.getElementById('spendingChart');
    const ctx = canvas.getContext('2d');

    // Get spending by category for current month
    const transactions = getTransactionsByMonth(
        new Date().getFullYear(),
        new Date().getMonth() + 1
    );

    const expenses = transactions.filter(tx => tx.type === 'expense');

    // Group by category
    const categories = {};
    expenses.forEach(tx => {
        const cat = tx.category || 'other';
        categories[cat] = (categories[cat] || 0) + tx.amount;
    });

    // Convert to chart data
    const labels = Object.keys(categories).map(cat => {
        const names = {
            'food': 'Ăn uống',
            'transport': 'Di chuyển',
            'shopping': 'Mua sắm',
            'entertainment': 'Giải trí',
            'bills': 'Hóa đơn',
            'other': 'Khác'
        };
        return names[cat] || cat;
    });

    const data = Object.values(categories);

    if (spendingChart) {
        spendingChart.destroy();
    }

    spendingChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels.length > 0 ? labels : ['Chưa có dữ liệu'],
            datasets: [{
                label: 'Tuần này',
                data: data.length > 0 ? data : [0],
                backgroundColor: 'rgba(198, 239, 78, 0.2)',
                borderColor: '#c6ef4e',
                borderWidth: 2,
                pointBackgroundColor: '#c6ef4e',
                pointBorderColor: '#000',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    ticks: {
                        display: false
                    },
                    grid: {
                        color: '#e0e0d8'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Render budget line chart
function renderBudgetChart() {
    const canvas = document.getElementById('budgetChart');
    const ctx = canvas.getContext('2d');

    // Get last 7 days data
    const last7Days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        last7Days.push(date);
    }

    // Calculate daily spending
    const dailySpending = last7Days.map(date => {
        const transactions = getTransactions().filter(tx => {
            const txDate = new Date(tx.date);
            return txDate.toDateString() === date.toDateString() && tx.type === 'expense';
        });
        return transactions.reduce((sum, tx) => sum + tx.amount, 0);
    });

    const labels = last7Days.map(date => {
        return date.getDate() + ' ' + date.toLocaleDateString('vi-VN', { month: 'short' });
    });

    if (budgetChart) {
        budgetChart.destroy();
    }

    budgetChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Chi tiêu',
                data: dailySpending,
                borderColor: '#000',
                backgroundColor: 'transparent',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#000',
                pointHoverBorderColor: '#c6ef4e',
                pointHoverBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            scales: {
                y: {
                    beginAtZero: true,
                    border: {
                        display: false
                    },
                    grid: {
                        color: '#e0e0d8',
                        drawBorder: false
                    },
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value / 1000) + 'k';
                        }
                    }
                },
                x: {
                    border: {
                        display: false
                    },
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#000',
                    titleColor: '#c6ef4e',
                    bodyColor: '#fff',
                    padding: 12,
                    borderColor: '#c6ef4e',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return formatCurrency(context.parsed.y);
                        }
                    }
                }
            }
        }
    });
}

// Setup quick add form
function setupQuickAdd() {
    const quickAddBtn = document.getElementById('quickAddBtn');
    const quickType = document.getElementById('quickType');
    const quickAmount = document.getElementById('quickAmount');
    const quickNote = document.getElementById('quickNote');

    quickAddBtn.addEventListener('click', () => {
        const amount = parseAmount(quickAmount.value);
        const type = quickType.value;
        const note = quickNote.value.trim();

        if (!amount || amount <= 0) {
            showToast('Vui lòng nhập số tiền hợp lệ', 'error');
            return;
        }

        addTransaction({
            type: type,
            amount: amount,
            category: note || 'other',
            note: note
        });

        // Clear form
        quickAmount.value = '';
        quickNote.value = '';

        // Refresh dashboard
        initDashboard();

        showToast('Đã thêm giao dịch thành công!');
    });

    // Enter key to submit
    quickAmount.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            quickNote.focus();
        }
    });

    quickNote.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            quickAddBtn.click();
        }
    });
}

// View all transactions button
document.getElementById('viewAllTransactions')?.addEventListener('click', () => {
    switchPage('transactions');
});

// Refresh dashboard every 30 seconds
setInterval(() => {
    if (document.querySelector('#dashboard-page.active')) {
        renderRecentTransactions();
        renderBalance();
    }
}, 30000);
