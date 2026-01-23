const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

/**
 * Middleware to check if user is authenticated via session.
 */
function ensureAuthenticated(req, res, next) {
    if (req.session && req.session.userId) {
        return next();
    }
    res.status(401).json({
        error: 'Unauthorized',
        message: 'Please login to access weather data'
    });
}

// Protected weather routes
router.get('/weather', ensureAuthenticated, weatherController.getFavoritesWeather);
router.post('/weather', ensureAuthenticated, weatherController.addFavorite);
router.delete('/weather/:city', ensureAuthenticated, weatherController.removeFavorite);

module.exports = router;
