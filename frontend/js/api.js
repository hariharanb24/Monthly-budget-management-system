const API_BASE_URL = '/api';

class ApiClient {
    constructor() {
        this.token = localStorage.getItem('token');
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    removeToken() {
        this.token = null;
        localStorage.removeItem('token');
    }

    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        if (this.token) {
            config.headers.Authorization = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    async login(credentials) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    }

    async addIncome(incomeData) {
        return this.request('/income', {
            method: 'POST',
            body: JSON.stringify(incomeData)
        });
    }

    async getIncome(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return this.request(`/income${queryString ? '?' + queryString : ''}`);
    }

    async deleteIncome(incomeId) {
        return this.request(`/income/${incomeId}`, {
            method: 'DELETE'
        });
    }

    async addExpense(expenseData) {
        return this.request('/expenses', {
            method: 'POST',
            body: JSON.stringify(expenseData)
        });
    }

    async getExpenses(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return this.request(`/expenses${queryString ? '?' + queryString : ''}`);
    }

    async deleteExpense(expenseId) {
        return this.request(`/expenses/${expenseId}`, {
            method: 'DELETE'
        });
    }

    async getSummary(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return this.request(`/dashboard/summary${queryString ? '?' + queryString : ''}`);
    }

    async getTransactions(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return this.request(`/dashboard/transactions${queryString ? '?' + queryString : ''}`);
    }
}

const api = new ApiClient();
