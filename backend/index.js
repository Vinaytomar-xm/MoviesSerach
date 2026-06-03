import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

/* ── CORS ─────────────────────────────────────────────────────────────────
   In production: only your Vercel frontend URL is allowed.
   In dev: localhost:3000 is also allowed.
   Set ALLOWED_ORIGIN in Railway env vars to your Vercel URL.
   ──────────────────────────────────────────────────────────────────────── */
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  process.env.ALLOWED_ORIGIN, // e.g. https://cine-search.vercel.app
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (curl, Postman, Railway health checks)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS: Origin ${origin} not allowed`));
  },
  credentials: true,
}));

app.use(express.json());

/* ── API Key check (warn, don't crash — Railway sets env vars after deploy) */
if (!process.env.OMDB_API_KEY) {
  console.warn('⚠️  WARNING: OMDB_API_KEY not set. Movie requests will fail.');
}

/* ── Health check ─────────────────────────────────────────────────────── */
app.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    apiKeySet: !!process.env.OMDB_API_KEY,
  });
});

/* ── Search movies ───────────────────────────────────────────────────── */
app.get('/api/movies/search', async (req, res) => {
  try {
    if (!process.env.OMDB_API_KEY) {
      return res.status(503).json({ error: 'OMDB_API_KEY not configured on server.' });
    }

    const { s, type, y, page } = req.query;
    if (!s) return res.status(400).json({ error: 'Search query is required.' });

    const params = {
      apikey: process.env.OMDB_API_KEY,
      s,
      ...(type && { type }),
      ...(y    && { y }),
      ...(page && { page }),
    };

    const { data } = await axios.get('https://www.omdbapi.com/', { params });

    if (data.Response === 'False') {
      return res.status(404).json({ error: data.Error });
    }

    res.json(data);
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ error: 'Failed to fetch movies. Please try again.' });
  }
});

/* ── Get movie by IMDB ID ─────────────────────────────────────────────── */
app.get('/api/movies/:id', async (req, res) => {
  try {
    if (!process.env.OMDB_API_KEY) {
      return res.status(503).json({ error: 'OMDB_API_KEY not configured on server.' });
    }

    const { id } = req.params;
    const { data } = await axios.get('https://www.omdbapi.com/', {
      params: { apikey: process.env.OMDB_API_KEY, i: id, plot: 'full' },
    });

    if (data.Response === 'False') {
      return res.status(404).json({ error: data.Error });
    }

    res.json(data);
  } catch (error) {
    console.error('Movie fetch error:', error.message);
    res.status(500).json({ error: 'Failed to fetch movie details.' });
  }
});

/* ── 404 catch-all ────────────────────────────────────────────────────── */
app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));

/* ── Start ────────────────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🎬  CineSearch Backend  →  http://localhost:${PORT}`);
  console.log(`🔑  OMDB API Key:        ${process.env.OMDB_API_KEY ? '✅ Set' : '❌ Missing'}`);
  console.log(`🌐  Allowed Origins:     ${allowedOrigins.join(', ')}\n`);
});
