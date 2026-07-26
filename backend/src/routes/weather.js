const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

router.get('/:city', async (req, res) => {
  const { city } = req.params;

  try {
    // 1. Get current weather
    const currentRes = await axios.get(`${BASE_URL}/weather`, {
      params: { q: city, appid: API_KEY, units: 'metric' },
    });

    // 2. Get 5-day forecast (3-hour intervals)
    const forecastRes = await axios.get(`${BASE_URL}/forecast`, {
      params: { q: city, appid: API_KEY, units: 'metric' },
    });

    // 3. Reduce forecast to one entry per day (around midday)
    const dailyForecast = forecastRes.data.list.filter((item) =>
      item.dt_txt.includes('12:00:00')
    );

    // 4. Shape the response
    const result = {
      city: currentRes.data.name,
      country: currentRes.data.sys.country,
      current: {
        temp: currentRes.data.main.temp,
        feels_like: currentRes.data.main.feels_like,
        description: currentRes.data.weather[0].description,
        icon: currentRes.data.weather[0].icon,
        humidity: currentRes.data.main.humidity,
        wind_speed: currentRes.data.wind.speed,
      },
      forecast: dailyForecast.map((item) => ({
        date: item.dt_txt.split(' ')[0],
        temp: item.main.temp,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      })),
    };

    res.json(result);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res.status(404).json({ error: 'City not found' });
    }
    console.error(err.message);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

module.exports = router;