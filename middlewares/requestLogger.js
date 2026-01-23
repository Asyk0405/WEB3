const { RequestLog } = require('../models/mongo');

const requestLogger = async (req, res, next) => {
    const startTime = Date.now();
    const originalSend = res.send;

    res.send = function (body) {
        const responseTime = Date.now() - startTime;

        // Log to MongoDB asynchronously (don't block the response)
        RequestLog.create({
            method: req.method,
            path: req.path,
            ip: req.ip || req.connection.remoteAddress,
            statusCode: res.statusCode,
            responseTime: responseTime
        }).catch(err => {
            console.error('Error logging request:', err);
        });

        // Also log to console
        console.log(`${req.method} ${req.path} - ${res.statusCode} - ${responseTime}ms`);

        originalSend.call(this, body);
    };

    next();
};

module.exports = requestLogger;
