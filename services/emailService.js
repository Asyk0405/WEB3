const nodemailer = require('nodemailer');
const cron = require('node-cron');
const weatherService = require('./weatherService');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const favoritesFilePath = path.join(__dirname, '../data/favorites.json');

const getFavorites = () => {
    try {
        const data = fs.readFileSync(favoritesFilePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || 'gmail',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

const getRecommendation = (temp, weatherId, rainVolume) => {
    let recommendation = [];

    if (temp < 10) {
        recommendation.push('Dress warmly, it is cold.');
    } else if (temp > 20) {
        recommendation.push('Wear light clothing, it is warm.');
    } else {
        recommendation.push('The weather is moderate, a light jacket might be good.');
    }

    if (rainVolume > 0 || (weatherId >= 200 && weatherId < 600)) {
        recommendation.push('Don\'t forget your umbrella, it might rain.');
    }

    return recommendation.join(' ');
};

const sendWeatherEmail = async (isNextDayForecast = false) => {
    const favorites = getFavorites();
    if (favorites.length === 0) return;

    const userMap = {};
    favorites.forEach(fav => {
        if (!userMap[fav.email]) {
            userMap[fav.email] = [];
        }
        userMap[fav.email].push(fav.city);
    });

    for (const email in userMap) {
        let emailContent = `<h2>Personal Weather Update for ${email}</h2>`;
        const cities = userMap[email];

        for (const city of cities) {
            try {
                const data = await weatherService.getWeatherData(city);
                const recommendation = getRecommendation(data.temperature, 800, data.rain_volume_3h);

                emailContent += `
                    <h3>${city}</h3>
                    <p>Temperature: ${data.temperature}°C</p>
                    <p>Condition: ${data.description}</p>
                    <p>Recommendation: ${recommendation}</p>
                    <hr>
                `;
            } catch (error) {
                console.error(`Failed to get weather for ${city} for ${email}:`, error.message);
            }
        }

        const mailOptions = {
            from: process.env.SMTP_USER,
            to: email,
            subject: isNextDayForecast ? 'Your Weather Forecast for Tomorrow' : 'Your Weather Update',
            html: emailContent
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log(`Error sending email to ${email}:`, error);
            } else {
                console.log(`Email sent to ${email}: ` + info.response);
            }
        });
    }
};

const startScheduler = () => {
    cron.schedule('0 9 * * *', () => {
        console.log('Running 09:00 weather task');
        sendWeatherEmail();
    });

    cron.schedule('0 13 * * *', () => {
        console.log('Running 13:00 weather task');
        sendWeatherEmail();
    });

    cron.schedule('0 20 * * *', () => {
        console.log('Running 20:00 weather task');
        sendWeatherEmail();
    });

    cron.schedule('0 22 * * *', () => {
        console.log('Running 22:00 weather task');
        sendWeatherEmail(true);
    });

    console.log('Weather email scheduler started.');
};

module.exports = { startScheduler };
