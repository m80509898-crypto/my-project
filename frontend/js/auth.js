/**
 * auth.js - Handles login and registration functionality
 * Manages user authentication, form toggling, and token storage
 */

// Redirect to dashboard if user is already logged in
(function checkAuth() {
  const token = localStorage.getItem('token');
  if (token) {
    window.location.href = 'dashboard.html';
  }
})();

/**
 * Toggle between login and register forms with smooth animation
 * @param {string} form - 'login' or 'register'
 */
function toggleAuth(form) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (form === 'register') {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
  } else {
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  }
  // Clear any previous messages
  document.getElementById('loginMessage').textContent = '';
  document.getElementById('registerMessage').textContent = '';
}

/**
 * Display a message (error or success) in the specified container
 * @param {string} elementId - ID of the message container
 * @param {string} message - Message text to display
 * @param {string} type - 'error' or 'success'
 */
function showMessage(elementId, message, type) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.className = `auth-message ${type}`;
  // Auto-clear message after 5 seconds
  setTimeout(() => {
    el.textContent = '';
    el.className = 'auth-message';
  }, 5000);
}

/**
 * Handle login form submission
 * Sends credentials to API and stores JWT token on success
 */
async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      // Store token and user info in localStorage to keep user logged in
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      showMessage('loginMessage', 'Login successful! Redirecting...', 'success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } else {
      showMessage('loginMessage', data.message, 'error');
    }
  } catch (error) {
    showMessage('loginMessage', 'Network error. Please check your connection.', 'error');
  }
}

/**
 * Handle registration form submission
 * Creates new user account and auto-logs them in on success
 */
async function handleRegister(e) {
  e.preventDefault();

  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      // Auto-login after successful registration
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      showMessage('registerMessage', 'Account created! Redirecting...', 'success');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } else {
      showMessage('registerMessage', data.message, 'error');
    }
  } catch (error) {
    showMessage('registerMessage', 'Network error. Please check your connection.', 'error');
  }
}
