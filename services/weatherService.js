const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const getWeatherData = async (city) => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric'
            }
        });

        const data = response.data;

        const weatherInfo = {
            city: data.name,
            country: data.sys.country,
            temperature: data.main.temp,
            feels_like: data.main.feels_like,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            coordinates: {
                lat: data.coord.lat,
                lon: data.coord.lon
            },
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            wind_speed: data.wind.speed,
            rain_volume_3h: data.rain ? data.rain['3h'] || 0 : 0
        };

        return weatherInfo;
    } catch (error) {
        if (error.response) {
            console.error(`Error fetching weather for ${city}:`, error.response.status, error.response.data);
            throw new Error(error.response.data.message || 'Failed to fetch weather data');
        } else if (error.request) {
            console.error(`Error fetching weather for ${city}: No response received`);
            throw new Error('No response from weather service');
        } else {
            console.error(`Error fetching weather for ${city}:`, error.message);
            throw new Error('Error setting up weather request');
        }
    }
};

module.exports = {
    getWeatherData
};
