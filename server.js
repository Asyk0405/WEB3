require('dotenv').config();
const express = require('express');
const session = require('express-session');
const MongoStoreModule = require('connect-mongo');
// Handle both CommonJS and ESM exports
const MongoStore = MongoStoreModule.default || MongoStoreModule;
const path = require('path');
const { initDatabases } = require('./models/databases');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const weatherRoutes = require('./routes/weatherRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Инициализация БД
initDatabases();

// Настройка сессий (храним сессии в Mongo для надежности)
app.use(session({
    secret: 'mysecretkey', // Или process.env.SESSION_SECRET
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ // Теперь этот метод должен заработать
        mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/assignment3'
    }),
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24
    }
}));
// Логгер запросов (из задания 2/3)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Роуты
app.use('/', authRoutes);
app.use('/', userRoutes);
app.use('/', weatherRoutes);

// Logout endpoint
app.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: 'Could not log out' });
        res.status(200).json({ message: 'Logged out' });
    });
});

// Отдача статики для HTML страниц
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html')));
app.get('/profile', (req, res) => res.sendFile(path.join(__dirname, 'public', 'profile.html')));
app.get('/game', (req, res) => res.sendFile(path.join(__dirname, 'public', 'game.html')));

// Глобальный обработчик ошибок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));