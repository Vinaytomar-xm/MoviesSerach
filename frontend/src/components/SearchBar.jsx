import React from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = React.useState('');
  const [type, setType] = React.useState('');
  const [year, setYear] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, type, year);
    }
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit}>
        <div className="search-main">
          <input
            type="search"
            className="search-input"
            placeholder="Enter movie title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="btn-search" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>

        <div className="search-filters">
          <div className="filter-group">
            <label className="filter-label">Type</label>
            <select 
              className="filter-select" 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              disabled={loading}
            >
              <option value="">All Types</option>
              <option value="movie">Movies</option>
              <option value="series">Series</option>
              <option value="episode">Episodes</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Year</label>
            <input
              type="number"
              className="filter-input"
              placeholder="e.g., 2023"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="1888"
              max="2100"
              disabled={loading}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
