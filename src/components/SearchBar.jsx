import { useState } from 'react';

const SearchBar = ({ onSearch, onLocationRequest, isLoading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    return (
        <div className="search-container">
            <form className="search-wrapper" onSubmit={handleSubmit}>
                <button
                    type="button"
                    className="location-btn"
                    onClick={onLocationRequest}
                    title="Use my location"
                    disabled={isLoading}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                        <path d="M12 2a10 10 0 1 0 10 10" strokeDasharray="31.4" strokeDashoffset="31.4" opacity="0.3" />
                    </svg>
                </button>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search for a city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                />

                <button
                    type="submit"
                    className="search-btn"
                    disabled={isLoading || !query.trim()}
                >
                    {isLoading ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="spin">
                            <circle cx="12" cy="12" r="10" strokeDasharray="31.4" strokeDashoffset="10" />
                        </svg>
                    ) : (
                        <>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                            </svg>
                            <span style={{ marginLeft: '8px' }}>Search</span>
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default SearchBar;
