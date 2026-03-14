import { getDayName, formatTemperature, getUnitSymbol } from '../utils/weatherUtils';
import { getWeatherIconUrl } from '../config/api';

const ForecastCard = ({ forecast, unit }) => {
    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="forecast-section glass-card">
            <h3 className="forecast-title">5-Day Forecast</h3>
            <div className="forecast-container">
                {forecast.map((day, index) => (
                    <div key={index} className="forecast-card">
                        <span className="forecast-day">{getDayName(day.dt)}</span>
                        <img
                            src={getWeatherIconUrl(day.icon, '2x')}
                            alt={day.weather.description}
                            className="forecast-icon"
                        />
                        <div className="forecast-temp">
                            <span className="forecast-temp-high">
                                {formatTemperature(day.temp_max, unit)}°
                            </span>
                            <span className="forecast-temp-low">
                                / {formatTemperature(day.temp_min, unit)}°
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastCard;
