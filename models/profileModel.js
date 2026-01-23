// models/profileModel.js
const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true }, // reference to PostgreSQL user id
    photo: { type: Buffer }, // store image binary data
    bio: { type: String },
    favorites: [{ type: String }], // list of city names for weather dashboard
});

module.exports = mongoose.model('Profile', profileSchema);
