// API Configuration
const API_CONFIG = {
    BASE_URL: 'http://localhost:8000',
    API_PREFIX: '/api',
    ADMIN_PREFIX: '/admin',
    TOKEN_KEY: 'auth_token'
};

// Build full API URLs
const API_ENDPOINTS = {
    // Auth endpoints
    LOGIN: `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/login`,
    SIGNUP: `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/signup`,
    
    // User endpoints
    GET_USER: `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/user`,
    GET_ALL_PROBLEMS: `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/problem`,
    GET_PROBLEM: (slug) => `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/problem/${slug}`,
    RUN_CODE: `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/run`,
    CHECK_PROBLEM: (slug) => `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/check/${slug}`,
    GET_LEADERBOARD: `${API_CONFIG.BASE_URL}${API_CONFIG.API_PREFIX}/leader-board`,
    
    // Admin endpoints
    ADD_PROBLEM: `${API_CONFIG.BASE_URL}${API_CONFIG.ADMIN_PREFIX}/problem`,
    EDIT_PROBLEM: (id) => `${API_CONFIG.BASE_URL}${API_CONFIG.ADMIN_PREFIX}/problem/${id}`
};

export { API_CONFIG, API_ENDPOINTS };
