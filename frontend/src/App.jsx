import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import Pagination from './components/Pagination';
import { searchMovies } from './api/movies';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchParams, setSearchParams] = useState({ query: '', type: '', year: '' });

  const handleSearch = async (query, type, year, page = 1) => {
    setLoading(true);
    setError('');
    setSearchParams({ query, type, year });
    setCurrentPage(page);

    try {
      const data = await searchMovies(query, type, year, page);
      setMovies(data.Search || []);
      setTotalResults(parseInt(data.totalResults) || 0);
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    handleSearch(searchParams.query, searchParams.type, searchParams.year, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container">
      <header>
        <div className="header-content">
          <div className="logo">C</div>
          <div>
            <h1>CineSearch</h1>
            <p className="tagline">Discover the magic of cinema</p>
          </div>
        </div>
      </header>

      <section className="search-section">
        <SearchBar onSearch={handleSearch} loading={loading} />
      </section>

      <section className="results-section">
        <MovieGrid movies={movies} loading={loading} error={error} />
        <Pagination
          currentPage={currentPage}
          totalResults={totalResults}
          onPageChange={handlePageChange}
        />
      </section>
      <footer>
        <div >
        <div className="footer">Made with ❤️ Vinay Singh Tomar</div>
      </div>
      </footer>
    </div>
  );
}

export default App;
