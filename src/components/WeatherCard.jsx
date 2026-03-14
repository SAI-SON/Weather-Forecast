import WeatherIcon from './WeatherIcon';
import { formatTemperature, getUnitSymbol, formatTime, formatDate, isNightTime } from '../utils/weatherUtils';

const WeatherCard = ({ weather, unit, onUnitToggle }) => {
    const isNight = isNightTime(weather.dt, weather.sys.sunrise, weather.sys.sunset);

    return (
        <div className="weather-card glass-card fade-in">
            <div className="weather-main">
                <div className="weather-location">
                    <h2 className="weather-city">{weather.name}</h2>
                    <span className="weather-country">{weather.sys.country}</span>
                </div>

                <p className="weather-datetime">
                    {formatDate(weather.dt, weather.timezone)} • {formatTime(weather.dt, weather.timezone)}
                </p>

                <div className="weather-icon-container">
                    <WeatherIcon code={weather.weather[0].id} isNight={isNight} size={150} />
                </div>

                <div className="temperature-display">
                    <span className="temperature-value">{formatTemperature(weather.main.temp, unit)}</span>
                    <span className="temperature-unit" onClick={onUnitToggle} title="Click to toggle unit">{getUnitSymbol(unit)}</span>
                </div>

                <p className="weather-condition">{weather.weather[0].description}</p>
                <p className="feels-like">Feels like {formatTemperature(weather.main.feels_like, unit)}{getUnitSymbol(unit)}</p>
            </div>

            <div className="weather-details">
                <div className="detail-card">
                    <span className="detail-icon">💧</span>
                    <span className="detail-value">{weather.main.humidity}%</span>
                    <span className="detail-label">Humidity</span>
                </div>
                <div className="detail-card">
                    <span className="detail-icon">💨</span>
                    <span className="detail-value">{Math.round(weather.wind.speed * 3.6)} km/h</span>
                    <span className="detail-label">Wind Speed</span>
                </div>
                <div className="detail-card">
                    <span className="detail-icon">🌅</span>
                    <span className="detail-value">{formatTime(weather.sys.sunrise, weather.timezone)}</span>
                    <span className="detail-label">Sunrise</span>
                </div>
                <div className="detail-card">
                    <span className="detail-icon">🌇</span>
                    <span className="detail-value">{formatTime(weather.sys.sunset, weather.timezone)}</span>
                    <span className="detail-label">Sunset</span>
                </div>
                <div className="detail-card">
                    <span className="detail-icon">🌡️</span>
                    <span className="detail-value">{weather.main.pressure} hPa</span>
                    <span className="detail-label">Pressure</span>
                </div>
                <div className="detail-card">
                    <span className="detail-icon">👁️</span>
                    <span className="detail-value">{(weather.visibility / 1000).toFixed(1)} km</span>
                    <span className="detail-label">Visibility</span>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
