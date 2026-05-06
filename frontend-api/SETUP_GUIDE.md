# 🚀 Frontend Integration Setup Guide

## 📂 Your Complete Frontend API Kit

```
frontend-api/
├── config.js              # API endpoints configuration
├── tokenManager.js        # JWT token management
├── api.js                 # Main API service (USE THIS)
├── examples.js            # Code examples for all endpoints
├── QUICK_REFERENCE.js     # Copy-paste snippets
├── index.html             # Interactive testing dashboard
├── README.md              # Full API documentation
└── SETUP_GUIDE.md         # This file
```

---

## ⚡ 5-Minute Quick Start

### Step 1: Copy Files
Copy the entire `frontend-api` folder to your project:
```
your-frontend-project/
├── index.html
├── styles.css
├── script.js
└── api/                    ← Copy frontend-api folder here
    ├── config.js
    ├── api.js
    ├── tokenManager.js
    └── ... (other files)
```

### Step 2: Test with Interactive Dashboard
Open `frontend-api/index.html` in your browser:
- ✅ Login with test credentials
- ✅ View all problems
- ✅ Run code
- ✅ Submit solutions

### Step 3: Integrate into Your App
```html
<script type="module">
    import APIService from './api/api.js';
    
    // Login example
    async function handleLogin(email, password) {
        const result = await APIService.login(email, password);
        if (result.success) {
            console.log('✅ Logged in!');
        }
    }
</script>
```

---

## 🎯 Common Integration Patterns

### Pattern 1: Login Form
```html
<form id="loginForm">
    <input type="email" id="email" placeholder="Email" />
    <input type="password" id="password" placeholder="Password" />
    <button type="submit">Login</button>
</form>

<script type="module">
    import APIService from './api/api.js';
    import TokenManager from './api/tokenManager.js';
    
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        const result = await APIService.login(email, password);
        
        if (result.success) {
            alert('Login successful!');
            window.location.href = '/dashboard';
        } else {
            alert('Login failed: ' + result.error);
        }
    });
</script>
```

### Pattern 2: Problems List
```html
<div id="problemsList"></div>

<script type="module">
    import APIService from './api/api.js';
    
    async function loadProblems() {
        const result = await APIService.getAllProblems();
        
        if (result.success) {
            const html = result.data.map(p => `
                <div class="problem-card">
                    <h3>${p.title}</h3>
                    <p>Difficulty: ${p.difficulty}</p>
                    <p>Status: ${p.action}</p>
                    <button onclick="solveProblem('${p.slug}')">Solve</button>
                </div>
            `).join('');
            
            document.getElementById('problemsList').innerHTML = html;
        }
    }
    
    loadProblems();
</script>
```

### Pattern 3: Code Editor with Execution
```html
<textarea id="code" placeholder="Write your code..."></textarea>
<textarea id="input" placeholder="Test input..."></textarea>
<button onclick="runCode()">Run</button>
<pre id="output"></pre>

<script type="module">
    import APIService from './api/api.js';
    
    window.runCode = async function() {
        const code = document.getElementById('code').value;
        const input = document.getElementById('input').value;
        const language = 'cpp'; // or 'py'
        
        const result = await APIService.runCode(language, code, input);
        
        if (result.success) {
            document.getElementById('output').textContent = result.data;
        } else {
            document.getElementById('output').textContent = 'Error: ' + result.error;
        }
    };
</script>
```

### Pattern 4: Submit Solution
```html
<button onclick="submitSolution('two-sum')">Submit Solution</button>

<script type="module">
    import APIService from './api/api.js';
    
    window.submitSolution = async function(slug) {
        const code = document.getElementById('code').value;
        const language = 'cpp';
        
        const result = await APIService.checkProblem(slug, language, code);
        
        if (result.success) {
            if (result.data === "All Test Case Passed") {
                alert('✅ All test cases passed!');
            } else {
                alert('❌ Failed some test cases');
            }
        } else {
            alert('Error: ' + result.error);
        }
    };
</script>
```

---

## 📋 API Endpoints Quick Reference

| Method | Endpoint | Function | Auth Required |
|--------|----------|----------|---------------|
| POST | `/api/login` | `APIService.login(email, password)` | ❌ No |
| POST | `/api/signup` | `APIService.signup(name, email, password)` | ❌ No |
| GET | `/api/user` | `APIService.getUser()` | ✅ Yes |
| GET | `/api/problem` | `APIService.getAllProblems()` | ✅ Yes |
| GET | `/api/problem/:slug` | `APIService.getProblem(slug)` | ✅ Yes |
| POST | `/api/run` | `APIService.runCode(lang, code, input)` | ✅ Yes |
| POST | `/api/check/:slug` | `APIService.checkProblem(slug, lang, code)` | ✅ Yes |
| GET | `/api/leader-board` | `APIService.getLeaderboard()` | ✅ Yes |
| POST | `/admin/problem` | `APIService.addProblem(data)` | ✅ Yes (Admin) |
| PUT | `/admin/problem/:id` | `APIService.editProblem(id, data)` | ✅ Yes (Admin) |

---

## 🔐 Authentication Flow

```javascript
import APIService from './api/api.js';
import TokenManager from './api/tokenManager.js';

// 1. User logs in
const loginResult = await APIService.login('user@example.com', 'password');

// 2. Token is automatically saved to localStorage
console.log(TokenManager.getToken()); // Shows the token

// 3. Make authenticated requests (token is auto-included)
const userResult = await APIService.getUser();

// 4. On logout
APIService.logout(); // Token is removed
```

---

## 🛠️ Error Handling

```javascript
const result = await APIService.login(email, password);

if (result.success) {
    // Success! Use result.data
    console.log('User logged in:', result.data);
} else {
    // Error! Show to user
    console.error('Error:', result.error);
    console.error('Status:', result.status);
    
    // Handle specific errors
    if (result.status === 401) {
        // Unauthorized - wrong credentials
    } else if (result.status === 403) {
        // Forbidden - admin only endpoint
    } else if (result.status === 500) {
        // Server error - backend issue
    }
}
```

---

## 🧪 Testing Checklist

- [ ] Backend running on `http://localhost:8000`
- [ ] Open `index.html` in browser
- [ ] Create test account (signup)
- [ ] Login with test account
- [ ] View all problems
- [ ] Load single problem
- [ ] Run sample code
- [ ] Submit solution
- [ ] View leaderboard
- [ ] Check user profile

---

## 🔧 Configuration

### Change Backend URL
Edit `frontend-api/config.js`:
```javascript
const API_CONFIG = {
    BASE_URL: 'https://api.example.com',  // Change this
    API_PREFIX: '/api',
    ADMIN_PREFIX: '/admin',
    TOKEN_KEY: 'auth_token'
};
```

### Change Token Storage Location
Modify `frontend-api/tokenManager.js`:
```javascript
// Use sessionStorage instead of localStorage
static setToken(token) {
    sessionStorage.setItem(API_CONFIG.TOKEN_KEY, token);
}

static getToken() {
    return sessionStorage.getItem(API_CONFIG.TOKEN_KEY);
}
```

---

## 📱 Browser Support

✅ Chrome/Edge  
✅ Firefox  
✅ Safari  
✅ Any modern browser with ES6 modules support

---

## 🐛 Troubleshooting

### "CORS error"
- ✅ Backend CORS is enabled for `localhost:3000`
- ✅ Make sure you're on the correct port

### "Unauthorized" (401)
- ✅ Token expired - User needs to login again
- ✅ Token not sent - Check localStorage

### "Forbidden" (403)
- ✅ User doesn't have admin rights
- ✅ Only admins can add/edit problems

### "Cannot find module"
- ✅ Check file paths are correct
- ✅ Use `<script type="module">` tag

---

## 📚 File Descriptions

### `config.js`
Contains all API endpoint URLs. Edit this if backend URL changes.

### `tokenManager.js`
Manages JWT token in browser localStorage. Handles saving, retrieving, and removing tokens.

### `api.js` ⭐ **USE THIS FILE**
Main API service file. Contains all methods to call the backend. This is what you import in your code.

### `examples.js`
Real-world examples for each endpoint. Great for learning how to use each feature.

### `QUICK_REFERENCE.js`
Copy-paste ready code snippets for common tasks.

### `index.html`
Interactive testing dashboard. Test all endpoints without writing code.

### `README.md`
Complete API documentation with all details.

---

## 🚀 Production Checklist

- [ ] Update `config.js` with production API URL
- [ ] Enable HTTPS
- [ ] Set strong JWT secret in backend `.env`
- [ ] Test all endpoints in production
- [ ] Set up error logging/monitoring
- [ ] Add rate limiting if needed
- [ ] Implement request timeouts
- [ ] Add loading states in UI
- [ ] Add error messages for users
- [ ] Cache responses where appropriate

---

## 💡 Best Practices

1. **Always check `result.success`** before using `result.data`
2. **Show error messages to users** instead of cryptic errors
3. **Add loading indicators** while API calls are in progress
4. **Use try-catch for unexpected errors**
5. **Log API errors** for debugging
6. **Handle token expiration** - redirect to login when needed
7. **Use appropriate HTTP methods** - POST for create, PUT for update, GET for read
8. **Validate inputs** before sending to API
9. **Cache data** to reduce API calls
10. **Use meaningful error messages** in UI

---

## 📞 Quick Support

**Q: How do I use the API in my HTML?**  
A: Use ES6 modules: `<script type="module" src="script.js"></script>`

**Q: How do I call an API function?**  
A: Import APIService and call methods like `APIService.login(email, password)`

**Q: Where does the token go?**  
A: Automatically saved to localStorage after login

**Q: How do I check if user is logged in?**  
A: Use `TokenManager.isAuthenticated()`

**Q: Can I use this with React/Vue?**  
A: Yes! Import APIService in any JavaScript file

---

## ✨ You're Ready!

Start building your frontend with the complete API integration. Use `index.html` to test first, then integrate into your app.

**Happy coding! 🎉**
