const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/assignment3';

const connectMongo = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

// Request Log Schema
const requestLogSchema = new mongoose.Schema({
    method: String,
    path: String,
    ip: String,
    timestamp: { type: Date, default: Date.now },
    statusCode: Number,
    responseTime: Number
});

const RequestLog = mongoose.model('RequestLog', requestLogSchema);

module.exports = {
    connect: connectMongo,
    RequestLog
};
