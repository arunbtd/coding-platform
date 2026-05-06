// ============ USAGE EXAMPLES ============
// Import the API service in your HTML file
// <script type="module" src="path-to/examples.js"></script>

import APIService from './api.js';
import TokenManager from './tokenManager.js';

// ============ AUTHENTICATION EXAMPLES ============

// Example 1: User Login
async function handleLogin() {
    console.log('Attempting login...');
    const result = await APIService.login('user@example.com', 'password123');
    
    if (result.success) {
        console.log('Login successful!');
        console.log('Token:', TokenManager.getToken());
        console.log('User data:', result.data);
        // Redirect to dashboard
    } else {
        console.error('Login failed:', result.error);
        // Show error message to user
    }
}

// Example 2: User Signup
async function handleSignup() {
    console.log('Attempting signup...');
    const result = await APIService.signup('John Doe', 'john@example.com', 'password123');
    
    if (result.success) {
        console.log('Signup successful!');
        // Auto login or redirect to login page
    } else {
        console.error('Signup failed:', result.error);
    }
}

// Example 3: User Logout
function handleLogout() {
    APIService.logout();
    console.log('Logged out successfully');
    // Redirect to login page
}

// ============ PROBLEM ENDPOINTS EXAMPLES ============

// Example 4: Get all problems
async function loadAllProblems() {
    console.log('Fetching all problems...');
    const result = await APIService.getAllProblems();
    
    if (result.success) {
        console.log('Problems:', result.data);
        // Display problems in your UI
        // Example: result.data.forEach(problem => displayProblem(problem))
    } else {
        console.error('Failed to fetch problems:', result.error);
    }
}

// Example 5: Get specific problem
async function loadProblem(slug) {
    console.log(`Fetching problem: ${slug}`);
    const result = await APIService.getProblem(slug);
    
    if (result.success) {
        console.log('Problem details:', result.data);
        // Display problem details (title, description, input/output format)
        // result.data contains: slug, title, difficulty, description, input, output
    } else {
        console.error('Failed to fetch problem:', result.error);
    }
}

// Example 6: Get current user info
async function loadCurrentUser() {
    console.log('Fetching current user...');
    const result = await APIService.getUser();
    
    if (result.success) {
        console.log('User info:', result.data);
        // Display user profile
        // result.data contains: _id, name, email, score, solvedProblems, role
    } else {
        console.error('Failed to fetch user:', result.error);
    }
}

// ============ CODE EXECUTION EXAMPLES ============

// Example 7: Run code with custom input
async function handleRunCode(language, code, input) {
    console.log('Running code...');
    const result = await APIService.runCode(language, code, input);
    
    if (result.success) {
        console.log('Code output:', result.data);
        // Display output in console/editor
    } else {
        console.error('Failed to run code:', result.error);
    }
}

// Example 8: Check problem solution
async function handleSubmitSolution(slug, language, code) {
    console.log(`Submitting solution for: ${slug}`);
    const result = await APIService.checkProblem(slug, language, code);
    
    if (result.success) {
        console.log('Result:', result.data);
        // result.data will be either:
        // "All Test Case Passed" - Success!
        // "Failing in Hidden Test Case" - Failed
        
        if (result.data === "All Test Case Passed") {
            console.log('✅ Problem solved!');
            // Update UI, show success message, add to solved problems
        } else {
            console.log('❌ Solution failed test cases');
        }
    } else {
        console.error('Failed to submit solution:', result.error);
    }
}

// ============ LEADERBOARD EXAMPLE ============

// Example 9: Get leaderboard
async function loadLeaderboard() {
    console.log('Fetching leaderboard...');
    const result = await APIService.getLeaderboard();
    
    if (result.success) {
        console.log('Leaderboard:', result.data);
        // result.data is an array of users sorted by score
        // Each entry: { name, score, rank }
        // Display leaderboard table
    } else {
        console.error('Failed to fetch leaderboard:', result.error);
    }
}

// ============ ADMIN EXAMPLES ============

// Example 10: Add new problem (Admin only)
async function handleAddProblem(problemData) {
    console.log('Adding new problem...');
    
    const problemPayload = {
        title: problemData.title,
        difficulty: problemData.difficulty, // 'Easy', 'Medium', or 'Hard'
        description: problemData.description,
        input: problemData.input,
        output: problemData.output
    };
    
    const result = await APIService.addProblem(problemPayload);
    
    if (result.success) {
        console.log('Problem added successfully!', result.data);
    } else {
        console.error('Failed to add problem:', result.error);
    }
}

// Example 11: Edit problem (Admin only)
async function handleEditProblem(problemId, problemData) {
    console.log('Editing problem...');
    
    const result = await APIService.editProblem(problemId, problemData);
    
    if (result.success) {
        console.log('Problem updated successfully!');
    } else {
        console.error('Failed to edit problem:', result.error);
    }
}

// ============ AUTHENTICATION CHECK ============

// Example 12: Check if user is authenticated
function checkAuth() {
    if (TokenManager.isAuthenticated()) {
        console.log('User is logged in');
        // Show authenticated UI
    } else {
        console.log('User is not logged in');
        // Redirect to login page
    }
}

// Export functions for use in HTML
export {
    handleLogin,
    handleSignup,
    handleLogout,
    loadAllProblems,
    loadProblem,
    loadCurrentUser,
    handleRunCode,
    handleSubmitSolution,
    loadLeaderboard,
    handleAddProblem,
    handleEditProblem,
    checkAuth
};
