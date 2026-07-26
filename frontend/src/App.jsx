import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import Forecast from './components/Forecast';
import SearchHistory from './components/SearchHistory';
import { getWeather, logSearch, getHistory } from './services/api';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    try {
      const data = await getWeather(city);
      setWeather(data);

      await logSearch({
        city: data.city,
        country: data.country,
        temperature: data.current.temp,
      });

      // Refresh history list after logging
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="main-content">
        <div className="weather-section">
          {weather && (
            <>
              <div className="current-weather">
                <h2>{weather.city}, {weather.country}</h2>
                <img
                  src={`https://openweathermap.org/img/wn/${weather.current.icon}@2x.png`}
                  alt={weather.current.description}
                />
                <p className="current-temp">{Math.round(weather.current.temp)}°C</p>
                <p>{weather.current.description}</p>
                <p className="details">
                 Feels like {Math.round(weather.current.feels_like)}°C · 
                 Humidity {weather.current.humidity}% · 
                 Wind {weather.current.wind_speed} m/s
                 </p>
              </div>
              <Forecast forecast={weather.forecast} />
            </>
          )}
        </div>

        <div className="sidebar">
          <SearchHistory history={history} onSelectCity={handleSearch} />
        </div>
      </div>
    </div>
  );
}

export default App;