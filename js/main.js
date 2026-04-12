// ===== Form Validation =====

// Login form validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!email || !password) {
            e.preventDefault();
            showAlert('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            e.preventDefault();
            showAlert('Please enter a valid email address.', 'error');
            return;
        }
    });
}

// Register form validation
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm_password').value;

        if (!username || !email || !phone || !password || !confirmPassword) {
            e.preventDefault();
            showAlert('Please fill in all fields.', 'error');
            return;
        }

        if (username.length < 3 || username.length > 20) {
            e.preventDefault();
            showAlert('Username must be between 3 and 20 characters.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            e.preventDefault();
            showAlert('Please enter a valid email address.', 'error');
            return;
        }

        if (!isValidPhone(phone)) {
            e.preventDefault();
            showAlert('Please enter a valid phone number (e.g., 01012345678).', 'error');
            return;
        }

        if (password.length < 6) {
            e.preventDefault();
            showAlert('Password must be at least 6 characters.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            e.preventDefault();
            showAlert('Passwords do not match.', 'error');
            return;
        }
    });
}

// Diet plan form validation
const dietForm = document.getElementById('dietForm');
if (dietForm) {
    dietForm.addEventListener('submit', function(e) {
        const height = parseFloat(document.getElementById('height').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const age = parseInt(document.getElementById('age').value);

        if (!height || !weight || !age) {
            e.preventDefault();
            showAlert('Please fill in all fields.', 'error');
            return;
        }

        if (height < 50 || height > 250) {
            e.preventDefault();
            showAlert('Please enter a valid height (50-250 cm).', 'error');
            return;
        }

        if (weight < 20 || weight > 300) {
            e.preventDefault();
            showAlert('Please enter a valid weight (20-300 kg).', 'error');
            return;
        }

        if (age < 10 || age > 120) {
            e.preventDefault();
            showAlert('Please enter a valid age (10-120 years).', 'error');
            return;
        }
    });
}

// ===== Helper Functions =====

function isValidEmail(email) {
    var re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}

function isValidPhone(phone) {
    var re = /^(010|011|012|015)[0-9]{8}$/;
    return re.test(phone);
}

function showAlert(message, type) {
    // Remove existing alerts
    var existingAlerts = document.querySelectorAll('.js-alert');
    existingAlerts.forEach(function(alert) { alert.remove(); });

    var alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-' + type + ' js-alert';
    alertDiv.textContent = message;

    var form = document.querySelector('form');
    if (form) {
        form.parentNode.insertBefore(alertDiv, form);
    }

    // Auto-remove after 5 seconds
    setTimeout(function() {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Active nav link highlighting =====
(function() {
    var currentPage = window.location.pathname.split('/').pop();
    var navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(function(link) {
        if (link.getAttribute('href') === currentPage) {
            link.style.background = 'rgba(255,255,255,0.2)';
            link.style.fontWeight = 'bold';
        }
    });
})();
