const authService = require('../services/authService');

class AuthController {
    async register(req, res, next) {
        try {
            const { username, email, password } = req.body;
            const user = await authService.registerUser(username, email, password);
            res.status(201).json({ message: 'User registered successfully', user });
        } catch (err) {
            next(err);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const user = await authService.loginUser(email, password);

            // Set session
            req.session.userId = user.id;

            res.status(200).json({ message: 'Login successful', user });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new AuthController();
