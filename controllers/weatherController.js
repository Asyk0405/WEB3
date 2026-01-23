const weatherService = require('../services/weatherService');
const Profile = require('../models/profileModel');
class WeatherController {
    async getFavoritesWeather(req, res, next) {
        try {
            const userId = req.session.userId;
            const profile = await Profile.findOne({ userId: String(userId) });
            if (!profile || !profile.favorites || profile.favorites.length === 0) {
                return res.json([]);
            }
            const weatherData = await Promise.all(
                profile.favorites.map(async (city) => {
                    try {
                        const data = await weatherService.getWeatherData(city);
                        return { ...data, city }; // Ensure city name matches user input if needed
                    } catch (err) {
                        return { city, error: 'Could not fetch weather' };
                    }
                })
            );
            res.json(weatherData);
        } catch (err) {
            next(err);
        }
    }
    async addFavorite(req, res, next) {
        try {
            const { city } = req.body;
            const userId = req.session.userId;
            if (!city) {
                return res.status(400).json({ message: 'City name is required' });
            }
            try {
                await weatherService.getWeatherData(city);
            } catch (err) {
                return res.status(404).json({ message: `City "${city}" not found` });
            }
            let profile = await Profile.findOne({ userId: String(userId) });
            if (!profile) {
                profile = new Profile({ userId: String(userId), favorites: [city] });
            } else {
                const exists = profile.favorites.some(c => c.toLowerCase() === city.toLowerCase());
                if (exists) {
                    return res.status(400).json({ message: 'City already in favorites' });
                }
                profile.favorites.push(city);
            }
            await profile.save();
            res.status(201).json({ message: 'City added to favorites' });
        } catch (err) {
            next(err);
        }
    }
    async removeFavorite(req, res, next) {
        try {
            const { city } = req.params;
            const userId = req.session.userId;
            const profile = await Profile.findOne({ userId: String(userId) });
            if (profile) {
                profile.favorites = profile.favorites.filter(c => c.toLowerCase() !== city.toLowerCase());
                await profile.save();
            }
            res.json({ message: 'City removed from favorites' });
        } catch (err) {
            next(err);
        }
    }
}
module.exports = new WeatherController();
