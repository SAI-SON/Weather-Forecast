const ToggleControls = ({ unit, onUnitChange, darkMode, onDarkModeChange }) => {
    return (
        <div className="controls-container">
            <button
                className={`toggle-btn ${unit === 'celsius' ? 'active' : ''}`}
                onClick={() => onUnitChange('celsius')}
            >
                °C
            </button>
            <button
                className={`toggle-btn ${unit === 'fahrenheit' ? 'active' : ''}`}
                onClick={() => onUnitChange('fahrenheit')}
            >
                °F
            </button>
        </div>
    );
};

export default ToggleControls;
