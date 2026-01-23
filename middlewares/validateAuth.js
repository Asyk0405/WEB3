const validateAuthRequest = (req, res, next) => {
    const path = req.path;
    let email = req.body.email;
    let password = req.body.password;
    let username = req.body.username;
    email = String(email || '').trim();
    password = String(password || '').trim();
    username = String(username || '').trim();
    req.body.email = email;
    req.body.password = password;
    req.body.username = username;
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
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email format',
                message: 'Invalid email format'
            });
        }
        if (password.length < 6) {
            return res.status(400).json({ 
                error: 'Password must be at least 6 characters long',
                message: 'Password must be at least 6 characters long'
            });
        }
    }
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
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email format',
                message: 'Invalid email format'
            });
        }
        if (password.length < 6) {
            return res.status(400).json({ 
                error: 'Password must be at least 6 characters long',
                message: 'Password must be at least 6 characters long'
            });
        }
    }
    next();
};
module.exports = validateAuthRequest;
