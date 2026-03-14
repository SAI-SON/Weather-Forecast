import { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import InitialState from './components/InitialState';
import ToggleControls from './components/ToggleControls';
import {
  buildCurrentWeatherUrl,
  buildWeatherByCoords,
  buildForecastUrl,
  buildForecastByCoords
} from './config/api';
import { getWeatherTheme, isNightTime, processForecastData } from './utils/weatherUtils';
import './index.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('celsius');
  const [theme, setTheme] = useState('sunny');
  const [lastCity, setLastCity] = useState('');

  const updateTheme = useCallback((weatherData) => {
    if (weatherData) {
      const isNight = isNightTime(
        weatherData.dt,
        weatherData.sys.sunrise,
        weatherData.sys.sunset
      );
      const newTheme = getWeatherTheme(weatherData.weather[0].id, isNight);
      setTheme(newTheme);
    }
  }, []);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    setLastCity(city);

    try {
      const response = await fetch(buildCurrentWeatherUrl(city));
      if (!response.ok) {
        if (response.status === 404) throw new Error('city not found');
        if (response.status === 401) throw new Error('API key invalid');
        throw new Error('Failed to fetch weather');
      }
      const data = await response.json();
      setWeather(data);
      updateTheme(data);

      // Fetch forecast
      const forecastRes = await fetch(buildForecastUrl(city));
      if (forecastRes.ok) {
        const forecastData = await forecastRes.json();
        setForecast(processForecastData(forecastData.list));
      }
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByLocation = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(buildWeatherByCoords(latitude, longitude));
          if (!response.ok) throw new Error('Failed to fetch weather');
          const data = await response.json();
          setWeather(data);
          setLastCity(data.name);
          updateTheme(data);

          const forecastRes = await fetch(buildForecastByCoords(latitude, longitude));
          if (forecastRes.ok) {
            const forecastData = await forecastRes.json();
            setForecast(processForecastData(forecastData.list));
          }
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Unable to get your location');
        setLoading(false);
      }
    );
  };

  const handleUnitToggle = () => {
    setUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const handleRetry = () => {
    if (lastCity) fetchWeather(lastCity);
  };

  return (
    <div className={`app-container ${theme}`}>
      <header className="app-header">
        <h1 className="app-title">🌤️ Weather App</h1>
        <p className="app-subtitle">Real-time weather, beautifully presented</p>
      </header>

      <SearchBar
        onSearch={fetchWeather}
        onLocationRequest={fetchWeatherByLocation}
        isLoading={loading}
      />

      {weather && !loading && !error && (
        <ToggleControls
          unit={unit}
          onUnitChange={setUnit}
        />
      )}

      {loading && <LoadingState />}

      {error && !loading && (
        <ErrorState error={error} onRetry={lastCity ? handleRetry : null} />
      )}

      {!weather && !loading && !error && <InitialState />}

      {weather && !loading && !error && (
        <>
          <WeatherCard
            weather={weather}
            unit={unit}
            onUnitToggle={handleUnitToggle}
          />
          <ForecastCard forecast={forecast} unit={unit} />
        </>
      )}

      <footer className="app-footer">
        <p>Powered by <a href="https://openweathermap.org/" target="_blank" rel="noopener noreferrer">OpenWeatherMap</a></p>
      </footer>
    </div>
  );
}

export default App;
