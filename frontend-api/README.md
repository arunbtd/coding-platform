# Code Geass Backend - Frontend API Integration Guide

This folder contains complete API integration files for your frontend to communicate with the Code Geass backend.

## 📁 Files Overview

| File | Purpose |
|------|---------|
| **config.js** | API endpoints configuration and URLs |
| **tokenManager.js** | Handle JWT token storage in localStorage |
| **api.js** | Main API service with all HTTP methods |
| **examples.js** | Usage examples for all API endpoints |
| **index.html** | Interactive demo page to test all endpoints |
| **README.md** | This file |

---

## 🚀 Quick Start

### 1. **Copy Files to Your Frontend**
```
frontend/
├── api/
│   ├── config.js
│   ├── tokenManager.js
│   ├── api.js
│   └── examples.js
└── index.html
```

### 2. **Test the Integration**
Open `index.html` in a browser to test all API endpoints interactively.

```
file:///path/to/frontend-api/index.html
```

---

## 📚 API Reference

### Import API Service
```javascript
import APIService from './api/api.js';
import TokenManager from './api/tokenManager.js';
```

### Authentication Endpoints

#### **Login**
```javascript
const result = await APIService.login(email, password);
// Returns: { success: boolean, data: { token }, error: string }
// Token is automatically saved to localStorage
```

#### **Signup**
```javascript
const result = await APIService.signup(name, email, password);
// Returns: { success: boolean, data: {}, error: string }
```

#### **Logout**
```javascript
APIService.logout();
// Removes token from localStorage
```

---

### User Endpoints

#### **Get Current User**
```javascript
const result = await APIService.getUser();
// Returns user profile with score, solved problems, etc.
```

#### **Get All Problems**
```javascript
const result = await APIService.getAllProblems();
// Returns array of problems with action status (Solved/Unsolved)
```

#### **Get Specific Problem**
```javascript
const result = await APIService.getProblem('two-sum');
// Returns problem details: title, description, input format, output format
```

#### **Get Leaderboard**
```javascript
const result = await APIService.getLeaderboard();
// Returns sorted leaderboard with rank, name, and score
```

---

### Code Execution Endpoints

#### **Run Code**
```javascript
const result = await APIService.runCode('cpp', codeString, inputString);
// language: 'cpp' or 'py'
// code: Your code as string
// input: Test input
// Returns: execution output
```

#### **Submit & Check Solution**
```javascript
const result = await APIService.checkProblem('two-sum', 'cpp', codeString);
// slug: problem slug
// language: 'cpp' or 'py'
// code: Your solution code
// Returns: "All Test Case Passed" or "Failing in Hidden Test Case"
```

---

### Admin Endpoints

#### **Add Problem** (Admin only)
```javascript
const result = await APIService.addProblem({
    title: 'Problem Title',
    difficulty: 'Easy',  // Easy, Medium, Hard
    description: 'Problem description...',
    input: 'Input format...',
    output: 'Expected output...'
});
```

#### **Edit Problem** (Admin only)
```javascript
const result = await APIService.editProblem(problemId, {
    title: 'Updated Title',
    difficulty: 'Medium',
    description: '...',
    input: '...',
    output: '...'
});
```

---

## 🔐 Token Management

### Check if User is Logged In
```javascript
if (TokenManager.isAuthenticated()) {
    // User is logged in
} else {
    // Redirect to login
}
```

### Get Token
```javascript
const token = TokenManager.getToken();
```

### Set Token (usually done automatically after login)
```javascript
TokenManager.setToken(tokenString);
```

### Remove Token (usually done on logout)
```javascript
TokenManager.removeToken();
```

---

## 📋 Response Format

All API calls return a standardized response object:

### Success Response
```javascript
{
    success: true,
    data: {
        // API response data
    }
}
```

### Error Response
```javascript
{
    success: false,
    error: 'Error message',
    status: 401  // HTTP status code
}
```

---

## 🔑 Authentication

All protected endpoints (except login/signup) require the JWT token:

### Automatic Token Handling
The `api.js` automatically includes the token from localStorage in all requests:

```javascript
headers: {
    'Authorization': 'your_jwt_token',
    'Content-Type': 'application/json'
}
```

### Manual Header Setup (if needed)
```javascript
const headers = TokenManager.getAuthHeader();
// Returns: {
//     Authorization: 'token_string_or_empty',
//     Content-Type: 'application/json'
// }
```

---

## 💡 Usage Examples

### Example 1: User Login Flow
```javascript
import APIService from './api/api.js';

async function handleLogin(email, password) {
    const result = await APIService.login(email, password);
    
    if (result.success) {
        console.log('Login successful!');
        // Redirect to dashboard
        window.location.href = '/dashboard';
    } else {
        console.error('Login failed:', result.error);
        // Show error message to user
        alert(result.error);
    }
}
```

### Example 2: Load Problems and Display
```javascript
async function loadProblems() {
    const result = await APIService.getAllProblems();
    
    if (result.success) {
        const problems = result.data;
        problems.forEach(problem => {
            console.log(`${problem.title} (${problem.difficulty}) - ${problem.action}`);
        });
    }
}
```

### Example 3: Submit Solution
```javascript
async function submitSolution(slug, code, language) {
    const result = await APIService.checkProblem(slug, language, code);
    
    if (result.success) {
        if (result.data === "All Test Case Passed") {
            console.log('✅ Problem solved!');
            // Update UI, show success animation, etc.
        } else {
            console.log('❌ Test cases failed');
        }
    } else {
        console.error('Submission error:', result.error);
    }
}
```

### Example 4: Run Code and Display Output
```javascript
async function executeCode(code, input) {
    const result = await APIService.runCode('cpp', code, input);
    
    if (result.success) {
        document.getElementById('output').textContent = result.data;
    } else {
        alert('Error: ' + result.error);
    }
}
```

---

## 🎨 Integration in HTML

### Using ES6 Modules
```html
<script type="module">
    import APIService from './api/api.js';
    
    async function handleSubmit() {
        const result = await APIService.login('user@example.com', 'pass123');
        console.log(result);
    }
</script>
```

### Event Handlers in HTML
```html
<button onclick="loginHandler()">Login</button>

<script type="module">
    import APIService from './api/api.js';
    
    window.loginHandler = async function() {
        const result = await APIService.login('user@example.com', 'pass123');
        console.log(result);
    };
</script>
```

---

## ⚠️ Error Handling

All API calls may fail. Always check the `success` field:

```javascript
const result = await APIService.login(email, password);

if (result.success) {
    // Handle success
    console.log(result.data);
} else {
    // Handle error
    console.error('Error:', result.error);
    console.error('Status:', result.status);
}
```

### Common Error Status Codes
| Status | Meaning |
|--------|---------|
| 401 | Unauthorized - Invalid credentials or missing token |
| 403 | Forbidden - User doesn't have permission (admin) |
| 404 | Not found - Resource doesn't exist |
| 500 | Server error |

---

## 🔧 Configuration

Edit `config.js` to change API base URL if needed:

```javascript
const API_CONFIG = {
    BASE_URL: 'http://localhost:8000',  // Change this
    API_PREFIX: '/api',
    ADMIN_PREFIX: '/admin',
    TOKEN_KEY: 'auth_token'
};
```

---

## 📝 Supported Code Languages

- **C++** (`cpp`)
- **Python** (`py`)

---

## 🧪 Testing

Use the included `index.html` demo page to test all endpoints:

1. Open `index.html` in browser
2. Use the interactive cards to test each endpoint
3. Check the output for responses
4. Monitor browser console for detailed logs

---

## 🐛 Debugging

Enable console logs for debugging:

```javascript
// In api.js, console.error is already set up
// Open browser DevTools (F12) to see all API calls and responses
```

---

## ✅ Checklist for Integration

- [ ] Backend server running on `localhost:8000`
- [ ] Copy API files to frontend folder
- [ ] Import APIService in your JavaScript
- [ ] Test login endpoint
- [ ] Handle token storage/retrieval
- [ ] Implement error handling
- [ ] Create UI for all endpoints
- [ ] Test all workflows

---

## 📞 Support

If you encounter issues:

1. **Check backend logs** - Ensure backend is running
2. **Open browser DevTools** - Check network tab and console
3. **Verify CORS** - Backend has CORS enabled for localhost:3000
4. **Check tokens** - Use localStorage to verify token is saved
5. **Test endpoint directly** - Use Postman or cURL to isolate issues

---

## 🎯 Next Steps

1. **Integrate API service** into your frontend application
2. **Create login page** using `loginController` example
3. **Build problems view** using `getAllProblems` endpoint
4. **Create code editor** with execution using `runCode` endpoint
5. **Add solution submission** using `checkProblem` endpoint
6. **Display leaderboard** using `getLeaderboard` endpoint

---

Happy coding! 🚀
