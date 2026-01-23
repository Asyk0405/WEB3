require('dotenv').config();
const { connect: connectMongo, RequestLog } = require('./mongo');
const { query: pgQuery } = require('./postgres');
const initDatabases = async () => {
    try {
        await connectMongo();
        console.log('All databases initialized');
    } catch (err) {
        console.error('Database initialization failed:', err);
        process.exit(1);
    }
};
module.exports = { initDatabases, pgQuery, RequestLog };