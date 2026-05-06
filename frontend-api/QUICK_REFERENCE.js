/**
 * QUICK REFERENCE - Code Geass Frontend API Integration
 * Copy-paste ready snippets for common tasks
 */

// ============ SETUP ============

// Import in your JavaScript file (top of file):
// import APIService from './api/api.js';
// import TokenManager from './api/tokenManager.js';

// ============ AUTHENTICATION ============

// Login
async function login(email, password) {
    const result = await APIService.login(email, password);
    if (result.success) {
        console.log('Logged in! Token:', TokenManager.getToken());
    } else {
        console.error('Login failed:', result.error);
    }
    return result;
}

// Signup
async function signup(name, email, password) {
    return await APIService.signup(name, email, password);
}

// Check if logged in
function isLoggedIn() {
    return TokenManager.isAuthenticated();
}

// Logout
function logout() {
    APIService.logout();
    console.log('Logged out');
}

// ============ PROBLEMS ============

// Get all problems
async function getAllProblems() {
    const result = await APIService.getAllProblems();
    if (result.success) {
        console.log('Problems:', result.data);
        return result.data;
    }
}

// Get single problem
async function getProblem(slug) {
    const result = await APIService.getProblem(slug);
    if (result.success) {
        console.log('Problem:', result.data);
        return result.data;
    }
}

// ============ CODE EXECUTION ============

// Run code with test input
async function runUserCode(language, code, input) {
    // language: 'cpp' or 'py'
    const result = await APIService.runCode(language, code, input);
    if (result.success) {
        console.log('Output:', result.data);
        return result.data;
    }
}

// Submit and check solution
async function submitSolution(problemSlug, language, code) {
    // language: 'cpp' or 'py'
    const result = await APIService.checkProblem(problemSlug, language, code);
    if (result.success) {
        const isPassed = result.data === "All Test Case Passed";
        console.log(isPassed ? '✅ Passed!' : '❌ Failed');
        return isPassed;
    }
}

// ============ USER ============

// Get current user profile
async function getUserProfile() {
    const result = await APIService.getUser();
    if (result.success) {
        console.log('User:', result.data);
        return result.data;
    }
}

// ============ LEADERBOARD ============

// Get leaderboard
async function getLeaderboard() {
    const result = await APIService.getLeaderboard();
    if (result.success) {
        console.log('Leaderboard:', result.data);
        return result.data;
    }
}

// ============ ADMIN ============

// Add new problem (admin only)
async function createProblem(title, difficulty, description, input, output) {
    const result = await APIService.addProblem({
        title,
        difficulty, // 'Easy', 'Medium', 'Hard'
        description,
        input,
        output
    });
    if (result.success) {
        console.log('Problem created:', result.data);
        return result.data;
    }
}

// Edit problem (admin only)
async function updateProblem(problemId, updates) {
    const result = await APIService.editProblem(problemId, updates);
    if (result.success) {
        console.log('Problem updated');
        return result.data;
    }
}

// ============ COMMON PATTERNS ============

// Pattern 1: Display error toast/alert
async function apiCallWithErrorHandling(apiFunction) {
    const result = await apiFunction();
    if (!result.success) {
        alert(`Error: ${result.error}`);
        return null;
    }
    return result.data;
}

// Usage:
// const data = await apiCallWithErrorHandling(() => APIService.getAllProblems());

// Pattern 2: Load data with loading state
async function loadDataWithLoader(apiFunction, loadingElement) {
    loadingElement.style.display = 'block';
    const result = await apiFunction();
    loadingElement.style.display = 'none';
    return result;
}

// Usage:
// const loader = document.getElementById('loader');
// await loadDataWithLoader(() => APIService.getAllProblems(), loader);

// Pattern 3: Retry failed API call
async function retryApiCall(apiFunction, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        const result = await apiFunction();
        if (result.success) return result;
        console.warn(`Attempt ${i + 1} failed, retrying...`);
    }
    throw new Error('Max retries exceeded');
}

// Usage:
// try {
//     const result = await retryApiCall(() => APIService.login(email, pass));
// } catch (error) {
//     console.error(error);
// }

// ============ HTML EVENT HANDLERS ============

// Add to script tag with type="module"
/*

<button onclick="handleLoginClick()">Login</button>
<input id="email" type="email" />
<input id="password" type="password" />

<script type="module">
    import APIService from './api/api.js';
    
    window.handleLoginClick = async function() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        const result = await APIService.login(email, password);
        if (result.success) {
            alert('Login successful!');
            // Redirect to dashboard
        } else {
            alert(result.error);
        }
    };
</script>

*/

// ============ DEBUGGING ============

// Log all API calls (add to api.js if needed)
function enableAPILogging() {
    const originalFetch = window.fetch;
    window.fetch = function(...args) {
        console.log('API Call:', args[0]);
        return originalFetch.apply(this, args);
    };
}

// Check authentication state
function debugAuthState() {
    const token = TokenManager.getToken();
    console.log('Token:', token);
    console.log('Is authenticated:', TokenManager.isAuthenticated());
    console.log('Header would be:', TokenManager.getAuthHeader());
}

// ============ RESPONSE EXAMPLES ============

/*

LOGIN Response:
{
    success: true,
    data: {
        token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
}

GET ALL PROBLEMS Response:
{
    success: true,
    data: [
        {
            _id: "...",
            slug: "two-sum",
            title: "Two Sum",
            difficulty: "Easy",
            action: "Unsolved"
        },
        ...
    ]
}

GET PROBLEM Response:
{
    success: true,
    data: {
        _id: "...",
        slug: "two-sum",
        title: "Two Sum",
        difficulty: "Easy",
        description: "Given an array of integers...",
        input: "First line: n (number of integers)...",
        output: "Output the indices..."
    }
}

RUN CODE Response:
{
    success: true,
    data: "output_string_here"
}

CHECK PROBLEM Response:
{
    success: true,
    data: "All Test Case Passed" // or "Failing in Hidden Test Case"
}

LEADERBOARD Response:
{
    success: true,
    data: [
        { rank: 1, name: "John", score: 100 },
        { rank: 2, name: "Jane", score: 90 },
        ...
    ]
}

USER Response:
{
    success: true,
    data: {
        _id: "...",
        name: "John Doe",
        email: "john@example.com",
        score: 100,
        role: "user",
        solvedProblems: ["problem_id_1", "problem_id_2"]
    }
}

*/

// ============ ENVIRONMENT SETUP ============

/*

1. Ensure backend is running on http://localhost:8000
2. Copy the frontend-api folder to your project
3. In your HTML, use modules:
   
   <script type="module">
       import APIService from './frontend-api/api.js';
       // Your code here
   </script>

4. For production, change API_CONFIG.BASE_URL in config.js

*/

export {
    login,
    signup,
    logout,
    isLoggedIn,
    getAllProblems,
    getProblem,
    runUserCode,
    submitSolution,
    getUserProfile,
    getLeaderboard,
    createProblem,
    updateProblem,
    enableAPILogging,
    debugAuthState
};
