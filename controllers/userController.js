const authService = require('../services/authService');
const Profile = require('../models/profileModel');

class UserController {
    async getProfile(req, res, next) {
        try {
            const userId = req.session.userId;

            if (!userId) {
                return res.status(401).json({
                    error: 'Unauthorized',
                    message: 'Please login to access your profile'
                });
            }

            // Fetch core user data from PostgreSQL
            const user = await authService.getUserById(userId);

            // Fetch profile data from MongoDB
            let profile = await Profile.findOne({ userId: String(userId) });

            // If profile doesn't exist, create an empty one (or just return empty object)
            if (!profile) {
                profile = { bio: '', favorites: [] };
            }

            res.status(200).json({
                user,
                profile: {
                    bio: profile.bio || '',
                    favorites: profile.favorites || [],
                    photo: profile.photo ? profile.photo.toString('base64') : null
                }
            });
        } catch (err) {
            next(err);
        }
    }

    async updateProfilePicture(req, res, next) {
        try {
            const userId = req.session.userId;

            if (!userId) {
                return res.status(401).json({
                    error: 'Unauthorized',
                    message: 'Please login to upload a profile picture'
                });
            }

            if (!req.file) {
                return res.status(400).json({ message: 'No file uploaded' });
            }

            // Find or create profile
            let profile = await Profile.findOne({ userId: String(userId) });

            if (!profile) {
                profile = new Profile({ userId: String(userId) });
            }

            // Save image as binary data
            profile.photo = req.file.buffer;
            await profile.save();

            res.status(200).json({
                message: 'Profile picture updated successfully',
                photo: profile.photo.toString('base64')
            });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new UserController();
