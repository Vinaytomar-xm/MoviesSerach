import axios from 'axios';

/*
  In development: VITE_API_URL is not set → falls back to '' → Vite proxy handles /api/*
  In production:  VITE_API_URL = 'https://your-backend.up.railway.app' (set in Vercel)
*/
const API_BASE = `${import.meta.env.VITE_API_URL || ''}/api/movies`;

export const searchMovies = async (query, type = '', year = '', page = 1) => {
  try {
    const params = { s: query, page };
    if (type) params.type = type;
    if (year)  params.y    = year;

    const response = await axios.get(`${API_BASE}/search`, { params });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to search movies');
  }
};

export const getMovieById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to fetch movie details');
  }
};
