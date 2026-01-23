let isSubmitting = false;
document.addEventListener('DOMContentLoaded', () => {
    const inputs = ['username', 'email', 'password'].map(id => document.getElementById(id));
    const errorMsg = document.getElementById('error-msg');
    const successMsg = document.getElementById('success-msg');
    inputs.forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                if (errorMsg) {
                    errorMsg.style.display = 'none';
                    errorMsg.textContent = '';
                }
                if (successMsg) {
                    successMsg.style.display = 'none';
                    successMsg.textContent = '';
                }
            });
        }
    });
});
const form = document.getElementById('registerForm');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isSubmitting) {
            return;
        }
        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const errorMsg = document.getElementById('error-msg');
        const successMsg = document.getElementById('success-msg');
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        errorMsg.style.display = 'none';
        errorMsg.textContent = '';
        successMsg.style.display = 'none';
        successMsg.textContent = '';
        if (!username) {
            showError('Username is required');
            return;
        }
        if (!email) {
            showError('Email is required');
            return;
        }
        if (!password) {
            showError('Password is required');
            return;
        }
        if (password.length < 6) {
            showError(`Password must be at least 6 characters long`);
            return;
        }
        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';
        try {
            const response = await fetch('/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, email, password })
            });
            const data = await response.json();
            if (response.ok) {
                successMsg.textContent = 'Account created successfully! Redirecting...';
                successMsg.style.display = 'block';
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                const errorText = data.message || data.error || 'Registration failed';
                showError(errorText);
                isSubmitting = false;
                submitBtn.disabled = false;
                submitBtn.textContent = 'Sign Up';
            }
        } catch (err) {
            showError('Network error. Please try again.');
            isSubmitting = false;
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign Up';
        }
        function showError(message) {
            errorMsg.textContent = message;
            errorMsg.style.display = 'block';
        }
    });
}
