let categoryChart = null;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    setupEventListeners();
    setDefaultDates();
});

function checkAuth() {
    const token = localStorage.getItem('token');
    if (token) {
        showAuthenticatedUI();
        showPage('dashboard');
        loadDashboard();
    } else {
        showPage('login');
    }
}

function setupEventListeners() {
    // Auth forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Income/Expense forms
    document.getElementById('incomeForm').addEventListener('submit', handleAddIncome);
    document.getElementById('expenseForm').addEventListener('submit', handleAddExpense);
}

function setDefaultDates() {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    
    document.getElementById('startDate').value = firstDay.toISOString().split('T')[0];
    document.getElementById('endDate').value = today.toISOString().split('T')[0];
    document.getElementById('incomeDate').value = today.toISOString().split('T')[0];
    document.getElementById('expenseDate').value = today.toISOString().split('T')[0];
}

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
    });
    
    // Show selected page
    document.getElementById(pageName + 'Page').style.display = 'block';
    
    // Load page-specific data
    if (pageName === 'dashboard') {
        loadDashboard();
    } else if (pageName === 'transactions') {
        loadTransactions();
    }
}

function showAuthenticatedUI() {
    document.getElementById('navDashboard').style.display = 'block';
    document.getElementById('navAddIncome').style.display = 'block';
    document.getElementById('navAddExpense').style.display = 'block';
    document.getElementById('navTransactions').style.display = 'block';
    document.getElementById('navLogout').style.display = 'block';
}

function hideAuthenticatedUI() {
    document.getElementById('navDashboard').style.display = 'none';
    document.getElementById('navAddIncome').style.display = 'none';
    document.getElementById('navAddExpense').style.display = 'none';
    document.getElementById('navTransactions').style.display = 'none';
    document.getElementById('navLogout').style.display = 'none';
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await api.login({ email, password });
        api.setToken(response.token);
        showAuthenticatedUI();
        showPage('dashboard');
        showToast('Login successful!', 'success');
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        const response = await api.register({ name, email, password });
        api.setToken(response.token);
        showAuthenticatedUI();
        showPage('dashboard');
        showToast('Registration successful!', 'success');
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

async function handleAddIncome(e) {
    e.preventDefault();
    
    const amount = document.getElementById('incomeAmount').value;
    const source = document.getElementById('incomeSource').value;
    const date = document.getElementById('incomeDate').value;
    
    try {
        await api.addIncome({ amount, source, date });
        document.getElementById('incomeForm').reset();
        document.getElementById('incomeDate').value = new Date().toISOString().split('T')[0];
        showToast('Income added successfully!', 'success');
        showPage('dashboard');
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

async function handleAddExpense(e) {
    e.preventDefault();
    
    const amount = document.getElementById('expenseAmount').value;
    const category = document.getElementById('expenseCategory').value;
    const description = document.getElementById('expenseDescription').value;
    const date = document.getElementById('expenseDate').value;
    
    try {
        await api.addExpense({ amount, category, description, date });
        document.getElementById('expenseForm').reset();
        document.getElementById('expenseDate').value = new Date().toISOString().split('T')[0];
        showToast('Expense added successfully!', 'success');
        showPage('dashboard');
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

async function loadDashboard() {
    try {
        const params = getDateFilterParams();
        console.log('Loading dashboard with params:', params);
        
        const summary = await api.getSummary(params);
        console.log('Summary data:', summary);
        
        const transactions = await api.getTransactions(params);
        console.log('Transactions data:', transactions);
        
        updateSummaryCards(summary.summary);
        updateCategoryChart(summary.summary.expensesByCategory);
        updateRecentTransactions(transactions.transactions.slice(0, 5));
    } catch (error) {
        console.error('Dashboard load error:', error);
        showToast(error.message, 'danger');
    }
}

async function loadTransactions() {
    try {
        const params = getDateFilterParams();
        const transactions = await api.getTransactions(params);
        displayTransactions(transactions.transactions);
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

function updateSummaryCards(summary) {
    document.getElementById('totalIncome').textContent = `$${summary.totalIncome.toFixed(2)}`;
    document.getElementById('totalExpenses').textContent = `$${summary.totalExpenses.toFixed(2)}`;
    document.getElementById('balance').textContent = `$${summary.balance.toFixed(2)}`;
    
    // Update balance color
    const balanceElement = document.getElementById('balance').parentElement.parentElement;
    balanceElement.className = summary.balance >= 0 ? 'card text-white bg-primary' : 'card text-white bg-danger';
}

function updateCategoryChart(expensesByCategory) {
    const ctx = document.getElementById('categoryChart').getContext('2d');
    
    if (categoryChart) {
        categoryChart.destroy();
    }
    
    // Handle empty data case
    if (!expensesByCategory || expensesByCategory.length === 0) {
        categoryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['No Expenses'],
                datasets: [{
                    data: [1],
                    backgroundColor: ['#e9ecef']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 10,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
        return;
    }
    
    const labels = expensesByCategory.map(item => item.category);
    const data = expensesByCategory.map(item => parseFloat(item.total));
    
    // Ensure all data values are valid numbers
    const validData = data.filter(value => !isNaN(value) && value > 0);
    const validLabels = labels.filter((_, index) => !isNaN(data[index]) && data[index] > 0);
    
    if (validData.length === 0) {
        categoryChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['No Valid Expenses'],
                datasets: [{
                    data: [1],
                    backgroundColor: ['#e9ecef']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 10,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
        return;
    }
    
    categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: validLabels,
            datasets: [{
                data: validData,
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40',
                    '#FF6384',
                    '#C9CBCF'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            aspectRatio: 1,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 10,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

function updateRecentTransactions(transactions) {
    const container = document.getElementById('recentTransactions');
    
    if (transactions.length === 0) {
        container.innerHTML = '<p class="text-muted">No recent transactions</p>';
        return;
    }
    
    container.innerHTML = transactions.map(transaction => `
        <div class="transaction-item ${transaction.type}">
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <strong>${transaction.type === 'income' ? transaction.source : transaction.category}</strong>
                    <br>
                    <small class="text-muted">${formatDate(transaction.date)}</small>
                </div>
                <div class="transaction-amount ${transaction.type}">
                    ${transaction.type === 'income' ? '+' : '-'}$${parseFloat(transaction.amount).toFixed(2)}
                </div>
            </div>
        </div>
    `).join('');
}

function displayTransactions(transactions) {
    const container = document.getElementById('transactionsList');
    
    if (transactions.length === 0) {
        container.innerHTML = '<p class="text-muted">No transactions found</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Category/Source</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${transactions.map(transaction => `
                        <tr>
                            <td>${formatDate(transaction.date)}</td>
                            <td>
                                <span class="badge bg-${transaction.type === 'income' ? 'success' : 'danger'}">
                                    ${transaction.type}
                                </span>
                            </td>
                            <td>${transaction.type === 'income' ? transaction.source : transaction.category}</td>
                            <td>${transaction.description || '-'}</td>
                            <td class="transaction-amount ${transaction.type}">
                                ${transaction.type === 'income' ? '+' : '-'}$${parseFloat(transaction.amount).toFixed(2)}
                            </td>
                            <td>
                                <button class="btn btn-sm btn-danger" onclick="deleteTransaction('${transaction.type}', ${transaction.type === 'income' ? 'income_id' : 'expense_id'})">
                                    <i class="bi bi-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function deleteTransaction(type, id) {
    if (!confirm('Are you sure you want to delete this transaction?')) {
        return;
    }
    
    try {
        if (type === 'income') {
            await api.deleteIncome(id);
        } else {
            await api.deleteExpense(id);
        }
        showToast('Transaction deleted successfully!', 'success');
        loadTransactions();
        loadDashboard();
    } catch (error) {
        showToast(error.message, 'danger');
    }
}

function filterData() {
    loadDashboard();
    if (document.getElementById('transactionsPage').style.display !== 'none') {
        loadTransactions();
    }
}

function clearFilter() {
    setDefaultDates();
    filterData();
}

function getDateFilterParams() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    const params = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    
    return params;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function logout() {
    api.removeToken();
    hideAuthenticatedUI();
    showPage('login');
    showToast('Logged out successfully!', 'success');
}

function showToast(message, type = 'info') {
    const toastElement = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toast = new bootstrap.Toast(toastElement);
    
    toastMessage.textContent = message;
    toastElement.className = `toast bg-${type} text-white`;
    
    toast.show();
}
