const mongoose = require('mongoose');

// 1. Профиль пользователя (расширенные данные)
const userProfileSchema = new mongoose.Schema({
    userId: { type: Number, required: true, unique: true }, // Ссылка на ID из Postgres
    bio: { type: String, default: '' },
    profilePicture: {
        data: Buffer,
        contentType: String
    },
    phoneNumber: String
});

// 2. Избранные города (для погоды)
const favoriteCitySchema = new mongoose.Schema({
    userId: { type: Number, required: true }, // Ссылка на ID из Postgres
    city: { type: String, required: true },
    addedAt: { type: Date, default: Date.now }
});

const UserProfile = mongoose.model('UserProfile', userProfileSchema);
const FavoriteCity = mongoose.model('FavoriteCity', favoriteCitySchema);

module.exports = { UserProfile, FavoriteCity };