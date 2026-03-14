const WeatherIcon = ({ code, isNight = false, size = 150 }) => {
    // Animated SVG weather icons based on weather code

    // Clear sky - Sun or Moon
    if (code === 800) {
        if (isNight) {
            return (
                <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon">
                    <defs>
                        <radialGradient id="moonGradient" cx="30%" cy="30%">
                            <stop offset="0%" stopColor="#ffeaa7" />
                            <stop offset="100%" stopColor="#dfe6e9" />
                        </radialGradient>
                    </defs>
                    <circle cx="50" cy="50" r="35" fill="url(#moonGradient)">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="38" cy="40" r="8" fill="#b2bec3" opacity="0.3" />
                    <circle cx="55" cy="55" r="5" fill="#b2bec3" opacity="0.2" />
                    <circle cx="60" cy="35" r="4" fill="#b2bec3" opacity="0.25" />
                    {/* Stars */}
                    <circle cx="15" cy="20" r="1.5" fill="#fff">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="85" cy="15" r="1" fill="#fff">
                        <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="80" cy="75" r="1.5" fill="#fff">
                        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                </svg>
            );
        }
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon sun-icon">
                <defs>
                    <radialGradient id="sunGradient" cx="50%" cy="50%">
                        <stop offset="0%" stopColor="#FFD93D" />
                        <stop offset="100%" stopColor="#FF9500" />
                    </radialGradient>
                    <filter id="sunGlow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>
                {/* Sun rays */}
                <g filter="url(#sunGlow)">
                    {[...Array(8)].map((_, i) => (
                        <line
                            key={i}
                            x1="50"
                            y1="10"
                            x2="50"
                            y2="20"
                            stroke="#FFD93D"
                            strokeWidth="3"
                            strokeLinecap="round"
                            transform={`rotate(${i * 45} 50 50)`}
                        >
                            <animate
                                attributeName="opacity"
                                values="0.5;1;0.5"
                                dur="2s"
                                begin={`${i * 0.2}s`}
                                repeatCount="indefinite"
                            />
                        </line>
                    ))}
                </g>
                {/* Sun body */}
                <circle cx="50" cy="50" r="25" fill="url(#sunGradient)" filter="url(#sunGlow)">
                    <animate attributeName="r" values="24;26;24" dur="3s" repeatCount="indefinite" />
                </circle>
            </svg>
        );
    }

    // Few clouds
    if (code === 801) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon">
                <defs>
                    <radialGradient id="sun2Gradient">
                        <stop offset="0%" stopColor="#FFD93D" />
                        <stop offset="100%" stopColor="#FF9500" />
                    </radialGradient>
                    <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#fff" />
                        <stop offset="100%" stopColor="#e0e0e0" />
                    </linearGradient>
                </defs>
                {/* Sun behind */}
                <circle cx="65" cy="35" r="18" fill="url(#sun2Gradient)">
                    <animate attributeName="opacity" values="0.9;1;0.9" dur="3s" repeatCount="indefinite" />
                </circle>
                {/* Cloud */}
                <g>
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0,0;3,0;0,0"
                        dur="4s"
                        repeatCount="indefinite"
                    />
                    <ellipse cx="40" cy="60" rx="25" ry="15" fill="url(#cloudGradient)" />
                    <ellipse cx="55" cy="55" rx="20" ry="12" fill="url(#cloudGradient)" />
                    <ellipse cx="30" cy="55" rx="18" ry="12" fill="url(#cloudGradient)" />
                    <ellipse cx="45" cy="50" rx="15" ry="10" fill="#fff" />
                </g>
            </svg>
        );
    }

    // Scattered/broken clouds
    if (code === 802 || code === 803) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon cloud-icon">
                <defs>
                    <linearGradient id="cloudGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f5f5f5" />
                        <stop offset="100%" stopColor="#bdbdbd" />
                    </linearGradient>
                </defs>
                <g>
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0,0;5,0;0,0"
                        dur="5s"
                        repeatCount="indefinite"
                    />
                    <ellipse cx="50" cy="50" rx="30" ry="18" fill="url(#cloudGrad2)" />
                    <ellipse cx="70" cy="45" rx="22" ry="14" fill="url(#cloudGrad2)" />
                    <ellipse cx="35" cy="45" rx="20" ry="13" fill="url(#cloudGrad2)" />
                    <ellipse cx="55" cy="40" rx="18" ry="12" fill="#f5f5f5" />
                    <ellipse cx="42" cy="42" rx="15" ry="10" fill="#fff" />
                </g>
            </svg>
        );
    }

    // Overcast clouds
    if (code === 804) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon cloud-icon">
                <defs>
                    <linearGradient id="darkCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#90a4ae" />
                        <stop offset="100%" stopColor="#607d8b" />
                    </linearGradient>
                </defs>
                {/* Back cloud */}
                <g opacity="0.6">
                    <ellipse cx="60" cy="40" rx="25" ry="15" fill="#78909c" />
                    <ellipse cx="45" cy="35" rx="20" ry="12" fill="#78909c" />
                </g>
                {/* Front cloud */}
                <g>
                    <animateTransform
                        attributeName="transform"
                        type="translate"
                        values="0,0;3,0;0,0"
                        dur="6s"
                        repeatCount="indefinite"
                    />
                    <ellipse cx="50" cy="55" rx="32" ry="18" fill="url(#darkCloudGrad)" />
                    <ellipse cx="72" cy="50" rx="22" ry="14" fill="url(#darkCloudGrad)" />
                    <ellipse cx="32" cy="50" rx="20" ry="13" fill="url(#darkCloudGrad)" />
                    <ellipse cx="55" cy="45" rx="18" ry="12" fill="#90a4ae" />
                </g>
            </svg>
        );
    }

    // Rain
    if ((code >= 500 && code < 600) || (code >= 300 && code < 400)) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon rain-icon">
                <defs>
                    <linearGradient id="rainCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#78909c" />
                        <stop offset="100%" stopColor="#546e7a" />
                    </linearGradient>
                </defs>
                {/* Cloud */}
                <g>
                    <ellipse cx="50" cy="35" rx="28" ry="16" fill="url(#rainCloudGrad)" />
                    <ellipse cx="70" cy="30" rx="20" ry="12" fill="url(#rainCloudGrad)" />
                    <ellipse cx="32" cy="30" rx="18" ry="11" fill="url(#rainCloudGrad)" />
                    <ellipse cx="52" cy="25" rx="15" ry="10" fill="#78909c" />
                </g>
                {/* Rain drops */}
                {[25, 40, 55, 70].map((x, i) => (
                    <g key={i}>
                        <line
                            x1={x}
                            y1="55"
                            x2={x - 5}
                            y2="75"
                            stroke="#4fc3f7"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                        >
                            <animate
                                attributeName="y1"
                                values="50;80;50"
                                dur="0.8s"
                                begin={`${i * 0.15}s`}
                                repeatCount="indefinite"
                            />
                            <animate
                                attributeName="y2"
                                values="60;90;60"
                                dur="0.8s"
                                begin={`${i * 0.15}s`}
                                repeatCount="indefinite"
                            />
                            <animate
                                attributeName="opacity"
                                values="1;0;1"
                                dur="0.8s"
                                begin={`${i * 0.15}s`}
                                repeatCount="indefinite"
                            />
                        </line>
                    </g>
                ))}
            </svg>
        );
    }

    // Thunderstorm
    if (code >= 200 && code < 300) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon thunder-icon">
                <defs>
                    <linearGradient id="stormCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#546e7a" />
                        <stop offset="100%" stopColor="#37474f" />
                    </linearGradient>
                </defs>
                {/* Dark cloud */}
                <g>
                    <ellipse cx="50" cy="30" rx="30" ry="17" fill="url(#stormCloudGrad)" />
                    <ellipse cx="72" cy="25" rx="20" ry="12" fill="url(#stormCloudGrad)" />
                    <ellipse cx="30" cy="25" rx="18" ry="11" fill="url(#stormCloudGrad)" />
                </g>
                {/* Lightning bolt */}
                <polygon points="50,40 42,58 48,58 40,80 60,52 52,52 58,40" fill="#ffc107">
                    <animate
                        attributeName="opacity"
                        values="1;0.3;1;0.3;1"
                        dur="0.5s"
                        repeatCount="indefinite"
                    />
                </polygon>
                {/* Rain */}
                {[30, 65].map((x, i) => (
                    <line
                        key={i}
                        x1={x}
                        y1="50"
                        x2={x - 3}
                        y2="65"
                        stroke="#4fc3f7"
                        strokeWidth="2"
                        strokeLinecap="round"
                    >
                        <animate
                            attributeName="y1"
                            values="45;75;45"
                            dur="0.6s"
                            begin={`${i * 0.2}s`}
                            repeatCount="indefinite"
                        />
                        <animate
                            attributeName="y2"
                            values="55;85;55"
                            dur="0.6s"
                            begin={`${i * 0.2}s`}
                            repeatCount="indefinite"
                        />
                        <animate
                            attributeName="opacity"
                            values="1;0;1"
                            dur="0.6s"
                            begin={`${i * 0.2}s`}
                            repeatCount="indefinite"
                        />
                    </line>
                ))}
            </svg>
        );
    }

    // Snow
    if (code >= 600 && code < 700) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon snow-icon">
                <defs>
                    <linearGradient id="snowCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#b0bec5" />
                        <stop offset="100%" stopColor="#78909c" />
                    </linearGradient>
                </defs>
                {/* Cloud */}
                <g>
                    <ellipse cx="50" cy="32" rx="28" ry="15" fill="url(#snowCloudGrad)" />
                    <ellipse cx="70" cy="28" rx="18" ry="11" fill="url(#snowCloudGrad)" />
                    <ellipse cx="32" cy="28" rx="16" ry="10" fill="url(#snowCloudGrad)" />
                </g>
                {/* Snowflakes */}
                {[
                    { cx: 30, delay: 0 },
                    { cx: 45, delay: 0.3 },
                    { cx: 60, delay: 0.6 },
                    { cx: 75, delay: 0.2 },
                ].map((flake, i) => (
                    <g key={i}>
                        <circle cx={flake.cx} cy="55" r="3" fill="#e3f2fd">
                            <animate
                                attributeName="cy"
                                values="50;85;50"
                                dur="2s"
                                begin={`${flake.delay}s`}
                                repeatCount="indefinite"
                            />
                            <animate
                                attributeName="opacity"
                                values="1;0;1"
                                dur="2s"
                                begin={`${flake.delay}s`}
                                repeatCount="indefinite"
                            />
                        </circle>
                    </g>
                ))}
            </svg>
        );
    }

    // Mist/Fog/Haze (700-799)
    if (code >= 700 && code < 800) {
        return (
            <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon">
                <defs>
                    <linearGradient id="mistGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#b0bec5" stopOpacity="0" />
                        <stop offset="50%" stopColor="#b0bec5" />
                        <stop offset="100%" stopColor="#b0bec5" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {[25, 40, 55, 70].map((y, i) => (
                    <rect key={i} x="10" y={y} width="80" height="6" rx="3" fill="url(#mistGrad)">
                        <animate
                            attributeName="opacity"
                            values="0.4;0.8;0.4"
                            dur={`${2 + i * 0.5}s`}
                            repeatCount="indefinite"
                        />
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values={`${i % 2 === 0 ? '-5' : '5'},0;${i % 2 === 0 ? '5' : '-5'},0;${i % 2 === 0 ? '-5' : '5'},0`}
                            dur={`${4 + i}s`}
                            repeatCount="indefinite"
                        />
                    </rect>
                ))}
            </svg>
        );
    }

    // Default fallback
    return (
        <svg width={size} height={size} viewBox="0 0 100 100" className="weather-icon">
            <circle cx="50" cy="50" r="30" fill="#90a4ae" opacity="0.5" />
            <text x="50" y="55" textAnchor="middle" fill="#fff" fontSize="20">?</text>
        </svg>
    );
};

export default WeatherIcon;
