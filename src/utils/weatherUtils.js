// Weather utility functions

/**
 * Convert temperature between Celsius and Fahrenheit
 */
export const convertTemperature = (temp, unit) => {
    if (unit === 'fahrenheit') {
        return Math.round((temp * 9 / 5) + 32);
    }
    return Math.round(temp);
};

/**
 * Format temperature with unit symbol
 */
export const formatTemperature = (temp, unit) => {
    const converted = convertTemperature(temp, unit);
    return `${converted}`;
};

/**
 * Get unit symbol
 */
export const getUnitSymbol = (unit) => {
    return unit === 'fahrenheit' ? '°F' : '°C';
};

/**
 * Convert Unix timestamp to formatted time
 */
export const formatTime = (timestamp, timezone = 0) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC'
    });
};

/**
 * Format date from timestamp
 */
export const formatDate = (timestamp, timezone = 0) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
    });
};

/**
 * Get day name from timestamp
 */
export const getDayName = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
};

/**
 * Determine weather theme based on conditions
 */
export const getWeatherTheme = (weatherCode, isNight = false) => {
    if (isNight) return 'night';

    // Weather condition codes: https://openweathermap.org/weather-conditions
    if (weatherCode >= 200 && weatherCode < 300) return 'rainy'; // Thunderstorm
    if (weatherCode >= 300 && weatherCode < 400) return 'rainy'; // Drizzle
    if (weatherCode >= 500 && weatherCode < 600) return 'rainy'; // Rain
    if (weatherCode >= 600 && weatherCode < 700) return 'snow';  // Snow
    if (weatherCode >= 700 && weatherCode < 800) return 'cloudy'; // Atmosphere
    if (weatherCode === 800) return 'sunny'; // Clear
    if (weatherCode > 800) return 'cloudy'; // Clouds

    return 'sunny';
};

/**
 * Check if it's night time based on sunrise/sunset
 */
export const isNightTime = (currentTime, sunrise, sunset) => {
    return currentTime < sunrise || currentTime > sunset;
};

/**
 * Get wind direction from degrees
 */
export const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
};

/**
 * Format visibility
 */
export const formatVisibility = (meters) => {
    if (meters >= 1000) {
        return `${(meters / 1000).toFixed(1)} km`;
    }
    return `${meters} m`;
};

/**
 * Get weather icon component based on weather code
 */
export const getWeatherEmoji = (code, isNight = false) => {
    if (isNight && code === 800) return '🌙';
    if (code >= 200 && code < 300) return '⛈️';
    if (code >= 300 && code < 400) return '🌧️';
    if (code >= 500 && code < 600) return '🌧️';
    if (code >= 600 && code < 700) return '❄️';
    if (code >= 700 && code < 800) return '🌫️';
    if (code === 800) return '☀️';
    if (code === 801) return '🌤️';
    if (code === 802) return '⛅';
    if (code >= 803) return '☁️';
    return '🌡️';
};

/**
 * Process forecast data to get daily summaries
 */
export const processForecastData = (forecastList) => {
    const dailyData = {};

    forecastList.forEach(item => {
        const date = new Date(item.dt * 1000).toDateString();

        if (!dailyData[date]) {
            dailyData[date] = {
                dt: item.dt,
                temps: [],
                weather: item.weather[0],
                icon: item.weather[0].icon
            };
        }

        dailyData[date].temps.push(item.main.temp);
    });

    return Object.values(dailyData).slice(0, 5).map(day => ({
        dt: day.dt,
        temp_max: Math.max(...day.temps),
        temp_min: Math.min(...day.temps),
        weather: day.weather,
        icon: day.icon
    }));
};
