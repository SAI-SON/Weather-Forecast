// OpenWeatherMap API Configuration
// Get your free API key at: https://openweathermap.org/api

export const API_CONFIG = {
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  // Loaded from .env as VITE_OPENWEATHER_API_KEY
  API_KEY: import.meta.env.VITE_OPENWEATHER_API_KEY || '',
  ICON_URL: 'https://openweathermap.org/img/wn',
};

// API Endpoints
export const ENDPOINTS = {
  CURRENT_WEATHER: '/weather',
  FORECAST: '/forecast',
};

// Build API URL for current weather
export const buildCurrentWeatherUrl = (city) => {
  return `${API_CONFIG.BASE_URL}${ENDPOINTS.CURRENT_WEATHER}?q=${encodeURIComponent(city)}&appid=${API_CONFIG.API_KEY}&units=metric`;
};

// Build API URL for weather by coordinates
export const buildWeatherByCoords = (lat, lon) => {
  return `${API_CONFIG.BASE_URL}${ENDPOINTS.CURRENT_WEATHER}?lat=${lat}&lon=${lon}&appid=${API_CONFIG.API_KEY}&units=metric`;
};

// Build API URL for 5-day forecast
export const buildForecastUrl = (city) => {
  return `${API_CONFIG.BASE_URL}${ENDPOINTS.FORECAST}?q=${encodeURIComponent(city)}&appid=${API_CONFIG.API_KEY}&units=metric`;
};

// Build API URL for forecast by coordinates
export const buildForecastByCoords = (lat, lon) => {
  return `${API_CONFIG.BASE_URL}${ENDPOINTS.FORECAST}?lat=${lat}&lon=${lon}&appid=${API_CONFIG.API_KEY}&units=metric`;
};

// Build weather icon URL
export const getWeatherIconUrl = (iconCode, size = '4x') => {
  return `${API_CONFIG.ICON_URL}/${iconCode}@${size}.png`;
};
