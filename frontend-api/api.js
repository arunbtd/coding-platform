// API Service - All API calls go through here
import { API_ENDPOINTS } from './config.js';
import TokenManager from './tokenManager.js';

class APIService {
    // Generic fetch wrapper
    static async request(url, options = {}) {
        try {
            const response = await fetch(url, {
                headers: TokenManager.getAuthHeader(),
                ...options
            });

            // Handle response
            const data = await response.json();

            if (!response.ok) {
                throw {
                    status: response.status,
                    message: data.message || 'API Error',
                    data
                };
            }

            return { success: true, data };
        } catch (error) {
            console.error('API Error:', error);
            return {
                success: false,
                error: error.message || 'Network error',
                status: error.status
            };
        }
    }

    // ============ AUTH ENDPOINTS ============

    // Login user
    static async login(email, password) {
        const response = await this.request(API_ENDPOINTS.LOGIN, {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });

        if (response.success) {
            TokenManager.setToken(response.data.token);
        }

        return response;
    }

    // Signup new user
    static async signup(name, email, password) {
        return await this.request(API_ENDPOINTS.SIGNUP, {
            method: 'POST',
            body: JSON.stringify({ name, email, password })
        });
    }

    // Logout user
    static logout() {
        TokenManager.removeToken();
        return { success: true, message: 'Logged out successfully' };
    }

    // ============ USER ENDPOINTS ============

    // Get current user info
    static async getUser() {
        return await this.request(API_ENDPOINTS.GET_USER);
    }

    // Get all problems
    static async getAllProblems() {
        return await this.request(API_ENDPOINTS.GET_ALL_PROBLEMS);
    }

    // Get specific problem by slug
    static async getProblem(slug) {
        return await this.request(API_ENDPOINTS.GET_PROBLEM(slug));
    }

    // Run code with test input
    static async runCode(lang, code, input) {
        return await this.request(API_ENDPOINTS.RUN_CODE, {
            method: 'POST',
            body: JSON.stringify({ lang, code, input })
        });
    }

    // Submit code and check against test cases
    static async checkProblem(slug, lang, code) {
        return await this.request(API_ENDPOINTS.CHECK_PROBLEM(slug), {
            method: 'POST',
            body: JSON.stringify({ lang, code })
        });
    }

    // Get leaderboard
    static async getLeaderboard() {
        return await this.request(API_ENDPOINTS.GET_LEADERBOARD);
    }

    // ============ ADMIN ENDPOINTS ============

    // Add new problem (Admin only)
    static async addProblem(problemData) {
        return await this.request(API_ENDPOINTS.ADD_PROBLEM, {
            method: 'POST',
            body: JSON.stringify(problemData)
        });
    }

    // Edit existing problem (Admin only)
    static async editProblem(problemId, problemData) {
        return await this.request(API_ENDPOINTS.EDIT_PROBLEM(problemId), {
            method: 'PUT',
            body: JSON.stringify(problemData)
        });
    }
}

export default APIService;
