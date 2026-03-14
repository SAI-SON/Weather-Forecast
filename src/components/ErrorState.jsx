const ErrorState = ({ error, onRetry }) => {
    const getErrorInfo = (error) => {
        if (error.includes('city not found') || error.includes('404')) {
            return {
                icon: '🏙️',
                title: 'City Not Found',
                message: 'We couldn\'t find that city. Please check the spelling and try again.'
            };
        }
        if (error.includes('network') || error.includes('Failed to fetch')) {
            return {
                icon: '📡',
                title: 'Connection Error',
                message: 'Unable to connect. Please check your internet connection.'
            };
        }
        if (error.includes('API key')) {
            return {
                icon: '🔑',
                title: 'API Configuration',
                message: 'Please add your OpenWeatherMap API key in src/config/api.js'
            };
        }
        return {
            icon: '⚠️',
            title: 'Something Went Wrong',
            message: error || 'An unexpected error occurred. Please try again.'
        };
    };

    const errorInfo = getErrorInfo(error);

    return (
        <div className="error-container glass-card">
            <span className="error-icon">{errorInfo.icon}</span>
            <h3 className="error-title">{errorInfo.title}</h3>
            <p className="error-message">{errorInfo.message}</p>
            {onRetry && (
                <button className="error-btn" onClick={onRetry}>
                    Try Again
                </button>
            )}
        </div>
    );
};

export default ErrorState;
