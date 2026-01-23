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
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('error-msg');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    errorMsg.style.display = 'none';
    errorMsg.textContent = '';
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
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing In...';
    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('user', JSON.stringify(data.user));
            window.location.href = 'dashboard.html';
        } else {
            const errorText = data.message || data.error || 'Login failed';
            showError(errorText);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign In';
        }
    } catch (err) {
        showError('Network error. Please try again.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
    }
    function showError(message) {
        errorMsg.textContent = message;
        errorMsg.style.display = 'block';
    }
});
