// Clear error messages when user types
document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('error-msg');

    [emailInput, passwordInput].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                if (errorMsg) {
                    errorMsg.style.display = 'none';
                    errorMsg.textContent = '';
                }
            });
        }
    });
});

// Login form handler
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form elements
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('error-msg');
    const submitBtn = e.target.querySelector('button[type="submit"]');

    // Get and trim values
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Clear error message
    errorMsg.style.display = 'none';
    errorMsg.textContent = '';

    // Simple client-side validation
    if (!email) {
        showError('Email is required');
        return;
    }

    if (!password) {
        showError('Password is required');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing In...';

    try {
        // Send login request
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Success - save user info
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = 'dashboard.html';
        } else {
            // Error from server
            const errorText = data.message || data.error || 'Login failed';
            showError(errorText);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In';
        }
    } catch (err) {
        // Network error
        showError('Network error. Please try again.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
    }

    function showError(message) {
        errorMsg.textContent = message;
        errorMsg.style.display = 'block';
    }
});
