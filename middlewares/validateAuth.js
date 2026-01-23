const validateAuthRequest = (req, res, next) => {
    const path = req.path;
    
    // Get and normalize input values
    let email = req.body.email;
    let password = req.body.password;
    let username = req.body.username;

    // Convert to string and trim
    email = String(email || '').trim();
    password = String(password || '').trim();
    username = String(username || '').trim();

    // Update req.body with normalized values
    req.body.email = email;
    req.body.password = password;
    req.body.username = username;

    // Validate registration
    if (path === '/register') {
        if (!username) {
            return res.status(400).json({ 
                error: 'Username is required',
                message: 'Username is required'
            });
        }

        if (!email) {
            return res.status(400).json({ 
                error: 'Email is required',
                message: 'Email is required'
            });
        }

        if (!password) {
            return res.status(400).json({ 
                error: 'Password is required',
                message: 'Password is required'
            });
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email format',
                message: 'Invalid email format'
            });
        }

        // Password length validation
        if (password.length < 6) {
            return res.status(400).json({ 
                error: 'Password must be at least 6 characters long',
                message: 'Password must be at least 6 characters long'
            });
        }
    }

    // Validate login
    if (path === '/login') {
        if (!email) {
            return res.status(400).json({ 
                error: 'Email is required',
                message: 'Email is required'
            });
        }

        if (!password) {
            return res.status(400).json({ 
                error: 'Password is required',
                message: 'Password is required'
            });
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email format',
                message: 'Invalid email format'
            });
        }

        // Password length validation
        if (password.length < 6) {
            return res.status(400).json({ 
                error: 'Password must be at least 6 characters long',
                message: 'Password must be at least 6 characters long'
            });
        }
    }

    // Validation passed
    next();
};

module.exports = validateAuthRequest;
