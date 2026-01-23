// Prevent multiple submissions
let isSubmitting = false;

// Clear error messages when user types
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

// Registration form handler
const form = document.getElementById('registerForm');
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Prevent multiple submissions
        if (isSubmitting) {
            return;
        }

        // Get form elements
        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const errorMsg = document.getElementById('error-msg');
        const successMsg = document.getElementById('success-msg');
        const submitBtn = e.target.querySelector('button[type="submit"]');

        // Get and trim values
        const username = usernameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Clear all messages
        errorMsg.style.display = 'none';
        errorMsg.textContent = '';
        successMsg.style.display = 'none';
        successMsg.textContent = '';

        // Simple client-side validation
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

        // Mark as submitting
        isSubmitting = true;
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';

        try {
            // Send registration request
            const response = await fetch('/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, email, password })
            });

            const data = await response.json();

            if (response.ok) {
                // Success
                successMsg.textContent = 'Account created successfully! Redirecting...';
                successMsg.style.display = 'block';
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                // Error from server
                const errorText = data.message || data.error || 'Registration failed';
                showError(errorText);
                isSubmitting = false;
                submitBtn.disabled = false;
                submitBtn.textContent = 'Sign Up';
            }
        } catch (err) {
            // Network error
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
