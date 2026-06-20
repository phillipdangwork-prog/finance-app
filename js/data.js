// ===== DATA LAYER - LocalStorage + Supabase Sync =====

const DB_KEY = 'finance_app_data';

// Initialize default data structure
const defaultData = {
    transactions: [],
    debts: [],
    freelance: [],
    savings: [
        {
            id: 'saving_1',
            name: 'Dự phòng',
            target: 60000000,
            current: 3700000,
            createdAt: new Date().toISOString()
        }
    ],
    settings: {
        currency: 'VND',
        dateFormat: 'dd/mm/yyyy'
    }
};

// Get all data from LocalStorage
function getData() {
    try {
        const data = localStorage.getItem(DB_KEY);
        if (!data) {
            // Initialize with default data
            setData(defaultData);
            return defaultData;
        }
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading data:', error);
        return defaultData;
    }
}

// Save all data to LocalStorage + Supabase
function setData(data) {
    try {
        // Add sync metadata
        data._syncMetadata = {
            lastModified: new Date().toISOString(),
            deviceId: localStorage.getItem('device_id') || 'unknown'
        };

        // Save to LocalStorage first (instant feedback)
        localStorage.setItem(DB_KEY, JSON.stringify(data));

        // Sync to Supabase if logged in
        if (window.supabaseSync && window.supabaseSync.isLoggedIn()) {
            // Debounced sync to avoid too many requests
            scheduleSupabaseSync();
        }

        return true;
    } catch (error) {
        console.error('Error saving data:', error);
        return false;
    }
}

// Debounced Supabase sync
let supabaseSyncTimer = null;
function scheduleSupabaseSync() {
    if (supabaseSyncTimer) {
        clearTimeout(supabaseSyncTimer);
    }
    
    supabaseSyncTimer = setTimeout(() => {
        if (window.supabaseSync && window.supabaseSync.isLoggedIn()) {
            window.supabaseSync.saveData();
        }
    }, 2000); // Wait 2 seconds after last change
}

// ===== TRANSACTIONS =====

function getTransactions() {
    return getData().transactions || [];
}

function addTransaction(transaction) {
    const data = getData();
    const newTransaction = {
        id: 'tx_' + Date.now(),
        type: transaction.type, // 'income' or 'expense'
        amount: parseFloat(transaction.amount),
        category: transaction.category,
        note: transaction.note || '',
        date: transaction.date || new Date().toISOString(),
        createdAt: new Date().toISOString()
    };
    data.transactions.push(newTransaction);
    setData(data);
    return newTransaction;
}

function updateTransaction(id, updates) {
    const data = getData();
    const index = data.transactions.findIndex(tx => tx.id === id);
    if (index !== -1) {
        data.transactions[index] = { ...data.transactions[index], ...updates };
        setData(data);
        return data.transactions[index];
    }
    return null;
}

function deleteTransaction(id) {
    const data = getData();
    data.transactions = data.transactions.filter(tx => tx.id !== id);
    setData(data);
}

// Get transactions by month
function getTransactionsByMonth(year, month) {
    const transactions = getTransactions();
    return transactions.filter(tx => {
        const date = new Date(tx.date);
        return date.getFullYear() === year && date.getMonth() + 1 === month;
    });
}

// Get summary for current month
function getMonthSummary() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const transactions = getTransactionsByMonth(year, month);

    const income = transactions
        .filter(tx => tx.type === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0);

    const expense = transactions
        .filter(tx => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0);

    return {
        income,
        expense,
        balance: income - expense,
        transactions: transactions.length
    };
}

// ===== DEBTS =====

function getDebts() {
    return getData().debts || [];
}

function addDebt(debt) {
    const data = getData();
    const newDebt = {
        id: 'debt_' + Date.now(),
        name: debt.name,
        totalAmount: parseFloat(debt.totalAmount),
        paidAmount: 0,
        payments: [],
        createdAt: new Date().toISOString()
    };
    data.debts.push(newDebt);
    setData(data);
    return newDebt;
}

function addDebtPayment(debtId, amount, note = '') {
    const data = getData();
    const debt = data.debts.find(d => d.id === debtId);
    if (debt) {
        const payment = {
            id: 'payment_' + Date.now(),
            amount: parseFloat(amount),
            note,
            date: new Date().toISOString()
        };
        debt.payments.push(payment);
        debt.paidAmount += payment.amount;
        setData(data);
        return payment;
    }
    return null;
}

function deleteDebt(id) {
    const data = getData();
    data.debts = data.debts.filter(d => d.id !== id);
    setData(data);
}

function getDebtsummary() {
    const debts = getDebts();
    const total = debts.reduce((sum, d) => sum + d.totalAmount, 0);
    const paid = debts.reduce((sum, d) => sum + d.paidAmount, 0);
    const remaining = total - paid;

    return {
        total,
        paid,
        remaining,
        count: debts.length
    };
}

// ===== FREELANCE =====

function getFreelance() {
    return getData().freelance || [];
}

function addFreelance(item) {
    const data = getData();
    const newItem = {
        id: 'freelance_' + Date.now(),
        type: item.type, // 'income' or 'expense'
        project: item.project,
        amount: parseFloat(item.amount),
        note: item.note || '',
        date: item.date || new Date().toISOString(),
        createdAt: new Date().toISOString()
    };
    data.freelance.push(newItem);
    setData(data);
    return newItem;
}

function deleteFreelance(id) {
    const data = getData();
    data.freelance = data.freelance.filter(f => f.id !== id);
    setData(data);
}

function getFreelanceSummary() {
    const items = getFreelance();
    const income = items
        .filter(f => f.type === 'income')
        .reduce((sum, f) => sum + f.amount, 0);

    const expense = items
        .filter(f => f.type === 'expense')
        .reduce((sum, f) => sum + f.amount, 0);

    return {
        income,
        expense,
        remaining: income - expense
    };
}

// ===== SAVINGS =====

function getSavings() {
    return getData().savings || [];
}

function addSaving(saving) {
    const data = getData();
    const newSaving = {
        id: 'saving_' + Date.now(),
        name: saving.name,
        target: parseFloat(saving.target),
        current: parseFloat(saving.current || 0),
        createdAt: new Date().toISOString()
    };
    data.savings.push(newSaving);
    setData(data);
    return newSaving;
}

function updateSaving(id, amount) {
    const data = getData();
    const saving = data.savings.find(s => s.id === id);
    if (saving) {
        saving.current = parseFloat(amount);
        setData(data);
        return saving;
    }
    return null;
}

function deleteSaving(id) {
    const data = getData();
    data.savings = data.savings.filter(s => s.id !== id);
    setData(data);
}

// ===== EXPORT / IMPORT =====

function exportData() {
    const data = getData();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function importData(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        // Validate data structure
        if (data.transactions && data.debts && data.freelance && data.savings) {
            setData(data);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error importing data:', error);
        return false;
    }
}

function clearAllData() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ dữ liệu? Hành động này không thể hoàn tác!')) {
        localStorage.removeItem(DB_KEY);
        location.reload();
    }
}

// ===== EXCEL IMPORT =====

async function importFromExcel(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                // We'll use SheetJS to parse Excel
                // For now, return a placeholder
                // This will be implemented when SheetJS is loaded
                resolve({ success: false, message: 'Excel import will be implemented' });
            } catch (error) {
                reject(error);
            }
        };
        reader.readAsArrayBuffer(file);
    });
}
