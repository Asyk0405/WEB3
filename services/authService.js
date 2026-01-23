const bcrypt = require('bcryptjs');
const db = require('../models/postgres');

class AuthService {
    async registerUser(username, email, password) {
        try {
            // Check for duplicates
            const checkQuery = 'SELECT * FROM users WHERE email = $1 OR username = $2';
            const existingUser = await db.query(checkQuery, [email, username]);

            if (existingUser.rows.length > 0) {
                throw { statusCode: 409, message: 'User with this email or username already exists' };
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // Insert new user
            const insertQuery = 'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email, created_at';
            const result = await db.query(insertQuery, [username, email, hashedPassword]);

            return result.rows[0];
        } catch (err) {
            // If it's already a formatted error, rethrow it
            if (err.statusCode) {
                throw err;
            }
            // Otherwise, it's a database error
            console.error('Registration error:', err);
            throw { 
                statusCode: 500, 
                message: 'Database error. Please try again later.' 
            };
        }
    }

    async loginUser(email, password) {
        try {
            // Find user
            const query = 'SELECT * FROM users WHERE email = $1';
            const result = await db.query(query, [email]);

            if (result.rows.length === 0) {
                throw { statusCode: 401, message: 'Invalid credentials' };
            }

            const user = result.rows[0];

            // Verify password
            const isMatch = await bcrypt.compare(password, user.password_hash);
            if (!isMatch) {
                throw { statusCode: 401, message: 'Invalid credentials' };
            }

            // Return user info (excluding password)
            const { password_hash, ...userInfo } = user;
            return userInfo;
        } catch (err) {
            // If it's already a formatted error, rethrow it
            if (err.statusCode) {
                throw err;
            }
            // Otherwise, it's a database error
            console.error('Login error:', err);
            throw { 
                statusCode: 500, 
                message: 'Database error. Please try again later.' 
            };
        }
    }

    async getUserById(userId) {
        try {
            const query = 'SELECT id, username, email, created_at FROM users WHERE id = $1';
            const result = await db.query(query, [userId]);

            if (result.rows.length === 0) {
                throw { statusCode: 404, message: 'User not found' };
            }

            return result.rows[0];
        } catch (err) {
            if (err.statusCode) {
                throw err;
            }
            console.error('Get user error:', err);
            throw { 
                statusCode: 500, 
                message: 'Database error. Please try again later.' 
            };
        }
    }
}

module.exports = new AuthService();
