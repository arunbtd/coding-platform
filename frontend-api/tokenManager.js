// Token Management Utilities
import { API_CONFIG } from './config.js';

class TokenManager {
    // Save token to localStorage
    static setToken(token) {
        localStorage.setItem(API_CONFIG.TOKEN_KEY, token);
    }

    // Get token from localStorage
    static getToken() {
        return localStorage.getItem(API_CONFIG.TOKEN_KEY);
    }

    // Remove token from localStorage
    static removeToken() {
        localStorage.removeItem(API_CONFIG.TOKEN_KEY);
    }

    // Check if user is authenticated
    static isAuthenticated() {
        return !!this.getToken();
    }

    // Get Authorization header
    static getAuthHeader() {
        const token = this.getToken();
        return {
            'Authorization': token || '',
            'Content-Type': 'application/json'
        };
    }
}

export default TokenManager;
