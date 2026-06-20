// ===== MAIN APP =====

// Page navigation
function switchPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const page = document.getElementById(`${pageName}-page`);
    if (page) {
        page.classList.add('active');
    }

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const navItem = document.querySelector(`.nav-item[data-page="${pageName}"]`);
    if (navItem) {
        navItem.classList.add('active');
    }

    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'transactions': 'Thu Chi',
        'debts': 'Khoản Nợ',
        'freelance': 'Freelance',
        'savings': 'Tiết kiệm',
        'settings': 'Cài đặt'
    };

    const pageTitle = document.querySelector('.page-title');
    if (pageTitle) {
        pageTitle.textContent = titles[pageName] || 'Dashboard';
    }

    // Initialize page
    initPage(pageName);
}

// Initialize specific page
function initPage(pageName) {
    switch (pageName) {
        case 'dashboard':
            initDashboard();
            break;
        case 'transactions':
            initTransactions();
            break;
        case 'debts':
            initDebts();
            break;
        case 'freelance':
            initFreelance();
            break;
        case 'savings':
            initSavings();
            break;
        case 'settings':
            initSettings();
            break;
    }
}

// Setup navigation
function setupNavigation() {
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            switchPage(page);
        });
    });
}

// Initialize app
function initApp() {
    console.log('🚀 Finance App Starting...');

    // Initialize Supabase sync
    if (window.supabaseSync) {
        console.log('Initializing Supabase sync...');
        window.supabaseSync.init();
    }

    // Setup navigation
    setupNavigation();

    // Initialize dashboard (default page)
    switchPage('dashboard');

    console.log('✅ Finance App Ready!');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Add some sample data for demo purposes (only if no data exists)
function addSampleData() {
    const data = getData();

    if (data.transactions.length === 0 && data.debts.length === 0) {
        console.log('Adding sample data...');

        // Add sample transactions
        const sampleTransactions = [
            { type: 'income', amount: 16500000, category: 'salary', note: 'Lương tháng 6', date: new Date(2026, 5, 1).toISOString() },
            { type: 'expense', amount: 5000000, category: 'food', note: 'Góp quỹ chung', date: new Date(2026, 5, 2).toISOString() },
            { type: 'expense', amount: 1500000, category: 'shopping', note: 'Mua đồ', date: new Date(2026, 5, 5).toISOString() },
            { type: 'income', amount: 2000000, category: 'freelance', note: 'Dự án logo', date: new Date(2026, 5, 10).toISOString() },
            { type: 'expense', amount: 800000, category: 'transport', note: 'Xăng xe', date: new Date(2026, 5, 12).toISOString() }
        ];

        sampleTransactions.forEach(tx => addTransaction(tx));

        // Add sample debts
        const sampleDebts = [
            { name: 'Bảo', totalAmount: 15000000 },
            { name: 'Fe', totalAmount: 15000000 },
            { name: 'Mira', totalAmount: 23000000 },
            { name: 'Khải', totalAmount: 22000000 }
        ];

        sampleDebts.forEach(debt => {
            const newDebt = addDebt(debt);
            // Add some payments
            addDebtPayment(newDebt.id, 2000000, 'Trả tháng 6');
        });

        // Add sample freelance
        const sampleFreelance = [
            { type: 'income', project: 'Logo Chiêu Home', amount: 750000, note: 'Cọc', date: new Date(2026, 5, 6).toISOString() },
            { type: 'income', project: 'Video tuyển dụng', amount: 300000, note: '', date: new Date(2026, 5, 8).toISOString() },
            { type: 'expense', project: 'Capcut Pro', amount: 31580, note: '7 ngày', date: new Date(2026, 5, 10).toISOString() }
        ];

        sampleFreelance.forEach(item => addFreelance(item));

        console.log('✅ Sample data added!');
    }
}

// Uncomment line below to add sample data on first load
// addSampleData();

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K: Quick add transaction
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        switchPage('dashboard');
        document.getElementById('quickAmount')?.focus();
    }

    // Ctrl/Cmd + 1-6: Switch pages
    if (e.ctrlKey || e.metaKey) {
        const pageMap = {
            '1': 'dashboard',
            '2': 'transactions',
            '3': 'debts',
            '4': 'freelance',
            '5': 'savings',
            '6': 'settings'
        };

        if (pageMap[e.key]) {
            e.preventDefault();
            switchPage(pageMap[e.key]);
        }
    }
});

// Service Worker for offline support (optional, can be added later)
if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js').then(() => {
    //     console.log('Service Worker registered');
    // });
}

// Global error handler
window.addEventListener('error', (e) => {
    console.error('App error:', e.error);
});

// Export for console debugging
window.app = {
    switchPage,
    getData,
    exportData,
    importData,
    clearAllData,
    addSampleData
};

console.log('💡 Tip: Open console and type "app.addSampleData()" to add sample data for testing');
