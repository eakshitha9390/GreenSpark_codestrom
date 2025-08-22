// Authentication utility functions for GreenSpark

// Check if user is authenticated
function isAuthenticated() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return !!(token && user);
}

// Get current user data
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    try {
        return JSON.parse(userStr);
    } catch (error) {
        console.error('Error parsing user data:', error);
        return null;
    }
}

// Get authentication token
function getAuthToken() {
    return localStorage.getItem('token');
}

// Check if user has specific role
function hasRole(role) {
    const user = getCurrentUser();
    return user && user.role === role;
}

// Check if user is admin
function isAdmin() {
    return hasRole('admin');
}

// Check if user is farmer
function isFarmer() {
    return hasRole('farmer');
}

// Check if user is investor
function isInvestor() {
    return hasRole('investor');
}

// Check if user is expert
function isExpert() {
    return hasRole('expert');
}

// Logout user - Updated to redirect to home page
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isDemo');
    window.location.href = 'home.html';
}

// Redirect to login if not authenticated
function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Redirect to login if not admin
function requireAdmin() {
    if (!requireAuth()) return false;
    if (!isAdmin()) {
        alert('Access denied. Admin privileges required.');
        window.location.href = 'dashboard.html';
        return false;
    }
    return true;
}

// Redirect to login if not farmer
function requireFarmer() {
    if (!requireAuth()) return false;
    if (!isFarmer()) {
        alert('Access denied. Farmer privileges required.');
        window.location.href = 'dashboard.html';
        return false;
    }
    return true;
}

// Redirect to login if not investor
function requireInvestor() {
    if (!requireAuth()) return false;
    if (!isInvestor()) {
        alert('Access denied. Investor privileges required.');
        window.location.href = 'dashboard.html';
        return false;
    }
    return true;
}

// Redirect to login if not expert
function requireExpert() {
    if (!requireAuth()) return false;
    if (!isExpert()) {
        alert('Access denied. Expert privileges required.');
        window.location.href = 'dashboard.html';
        return false;
    }
    return true;
}

// Make authenticated API request
async function authenticatedRequest(url, options = {}) {
    const token = getAuthToken();
    if (!token) {
        throw new Error('No authentication token');
    }

    const defaultOptions = {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            ...options.headers
        }
    };

    try {
        const response = await fetch(url, { ...defaultOptions, ...options });
        
        if (response.status === 401) {
            // Token expired or invalid
            logout();
            return null;
        }
        
        return response;
    } catch (error) {
        console.error('API request error:', error);
        throw error;
    }
}

// Update user profile in localStorage
function updateUserProfile(updates) {
    const user = getCurrentUser();
    if (user) {
        const updatedUser = { ...user, ...updates };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return updatedUser;
    }
    return null;
}

// Check if running in demo mode
function isDemoMode() {
    return localStorage.getItem('isDemo') === 'true';
}

// Export functions to global scope
window.auth = {
    isAuthenticated,
    getCurrentUser,
    getAuthToken,
    hasRole,
    isAdmin,
    isFarmer,
    isInvestor,
    isExpert,
    logout,
    requireAuth,
    requireAdmin,
    requireFarmer,
    requireInvestor,
    requireExpert,
    authenticatedRequest,
    updateUserProfile,
    isDemoMode
};
