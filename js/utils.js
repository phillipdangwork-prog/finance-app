// ===== UTILITY FUNCTIONS =====

// Format currency (VND)
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format number with thousand separators
function formatNumber(num) {
    return new Intl.NumberFormat('vi-VN').format(num);
}

// Format date to Vietnamese format
function formatDate(dateString, format = 'short') {
    const date = new Date(dateString);

    if (format === 'short') {
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit'
        });
    }

    if (format === 'long') {
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    if (format === 'datetime') {
        return date.toLocaleString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    return date.toLocaleDateString('vi-VN');
}

// Get relative time (e.g., "2 ngày trước")
function getRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInMinutes = Math.floor(diffInMs / 60000);
    const diffInHours = Math.floor(diffInMs / 3600000);
    const diffInDays = Math.floor(diffInMs / 86400000);

    if (diffInMinutes < 1) return 'Vừa xong';
    if (diffInMinutes < 60) return `${diffInMinutes} phút trước`;
    if (diffInHours < 24) return `${diffInHours} giờ trước`;
    if (diffInDays < 7) return `${diffInDays} ngày trước`;

    return formatDate(dateString, 'long');
}

// Parse amount string to number
function parseAmount(str) {
    if (typeof str === 'number') return str;
    return parseFloat(str.toString().replace(/[^\d.-]/g, '')) || 0;
}

// Generate random color for categories
function getRandomColor() {
    const colors = ['#c6ef4e', '#4ade80', '#fbbf24', '#ef4444', '#8b5cf6', '#ec4899'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Get icon for transaction category
function getCategoryIcon(category) {
    const icons = {
        'salary': '💼',
        'freelance': '💻',
        'food': '🍜',
        'transport': '🚗',
        'shopping': '🛍️',
        'entertainment': '🎬',
        'health': '🏥',
        'education': '📚',
        'bills': '📄',
        'other': '💰'
    };
    return icons[category] || '💰';
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    // Add styles
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: ${type === 'success' ? '#c6ef4e' : '#ef4444'};
        color: ${type === 'success' ? '#000' : '#fff'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS animations for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create modal
function createModal(title, content, buttons = []) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999;
        animation: fadeIn 0.2s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    modalContent.style.cssText = `
        background: white;
        border-radius: 16px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        animation: scaleIn 0.2s ease;
    `;

    const modalHeader = document.createElement('div');
    modalHeader.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
    `;

    const modalTitle = document.createElement('h2');
    modalTitle.textContent = title;
    modalTitle.style.cssText = `
        font-size: 1.5rem;
        font-weight: 700;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.className = 'icon-btn';
    closeBtn.onclick = () => modal.remove();

    modalHeader.appendChild(modalTitle);
    modalHeader.appendChild(closeBtn);

    const modalBody = document.createElement('div');
    modalBody.className = 'modal-body';
    if (typeof content === 'string') {
        modalBody.innerHTML = content;
    } else {
        modalBody.appendChild(content);
    }

    const modalFooter = document.createElement('div');
    modalFooter.style.cssText = `
        display: flex;
        gap: 1rem;
        margin-top: 1.5rem;
        justify-content: flex-end;
    `;

    buttons.forEach(btn => {
        const button = document.createElement('button');
        button.textContent = btn.text;
        button.className = btn.className || 'btn-outline';
        button.onclick = () => {
            if (btn.onClick) btn.onClick();
            if (btn.closeOnClick !== false) modal.remove();
        };
        modalFooter.appendChild(button);
    });

    modalContent.appendChild(modalHeader);
    modalContent.appendChild(modalBody);
    if (buttons.length > 0) {
        modalContent.appendChild(modalFooter);
    }

    modal.appendChild(modalContent);

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Add animations
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes scaleIn {
            from {
                transform: scale(0.9);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(modalStyle);

    document.body.appendChild(modal);
    return modal;
}

// Get current month and year
function getCurrentMonth() {
    const now = new Date();
    return {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        monthName: now.toLocaleDateString('vi-VN', { month: 'long' })
    };
}

// Calculate percentage
function calculatePercentage(value, total) {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
}

// Sort array by date (newest first)
function sortByDateDesc(arr, dateField = 'date') {
    return [...arr].sort((a, b) => {
        return new Date(b[dateField]) - new Date(a[dateField]);
    });
}

// Group transactions by date
function groupByDate(transactions) {
    const groups = {};
    transactions.forEach(tx => {
        const date = formatDate(tx.date, 'long');
        if (!groups[date]) {
            groups[date] = [];
        }
        groups[date].push(tx);
    });
    return groups;
}

// Validate form data
function validateForm(formData, rules) {
    const errors = {};

    for (const [field, rule] of Object.entries(rules)) {
        const value = formData[field];

        if (rule.required && !value) {
            errors[field] = `${rule.label} là bắt buộc`;
        }

        if (rule.min && parseFloat(value) < rule.min) {
            errors[field] = `${rule.label} phải lớn hơn ${rule.min}`;
        }

        if (rule.max && parseFloat(value) > rule.max) {
            errors[field] = `${rule.label} phải nhỏ hơn ${rule.max}`;
        }
    }

    return Object.keys(errors).length > 0 ? errors : null;
}
