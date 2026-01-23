const express = require('express');
const router = express.Router();
const multer = require('multer');
const userController = require('../controllers/userController');
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
    }
});
function ensureAuthenticated(req, res, next) {
    if (req.session && req.session.userId) {
        return next();
    }
    res.status(401).json({
        error: 'Unauthorized',
        message: 'Please login to access this resource'
    });
}
router.get('/profile', ensureAuthenticated, userController.getProfile);
router.post('/profile/picture', ensureAuthenticated, upload.single('photo'), userController.updateProfilePicture);
module.exports = router;
