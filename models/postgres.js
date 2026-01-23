const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: process.env.PG_USER || 'postgres',
    host: process.env.PG_HOST || 'localhost',
    database: process.env.PG_DATABASE || 'assignment3',
    password: process.env.PG_PASSWORD || '123456',
    port: process.env.PG_PORT || 5432,
});

pool.on('connect', () => {
    console.log('Connected to PostgreSQL');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

// Create Users Table if not exists
const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

const initDb = async () => {
    try {
        await pool.query(createTableQuery);
        console.log('Users table ensured in PostgreSQL');
    } catch (err) {
        console.error('Error creating table:', err);
    }
};

initDb();

module.exports = {
    query: (text, params) => pool.query(text, params),
};
