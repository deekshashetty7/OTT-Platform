/**
 * OMDB API client – https://www.omdbapi.com/
 * Search: ?s=query&apikey=KEY
 * By ID:  ?i=tt3896198&apikey=KEY
 */

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || '';
const BASE = 'https://www.omdbapi.com/';

function buildUrl(params) {
  const search = new URLSearchParams({ ...params, apikey: API_KEY });
  return `${BASE}?${search.toString()}`;
}

/**
 * Map OMDB search result to our app's movie shape.
 */
function mapSearchItem(item) {
  return {
    id: item.imdbID,
    title: item.Title,
    year: item.Year ? parseInt(item.Year, 10) : null,
    rating: item.imdbRating ? parseFloat(item.imdbRating) : null,
    poster: item.Poster && item.Poster !== 'N/A' ? item.Poster : null,
    genre: item.Genre ? item.Genre.split(',')[0].trim() : '',
    type: item.Type,
  };
}

/**
 * Search by title (movies/series).
 * @param {string} query - Search term
 * @param {string} [type] - Optional: 'movie' | 'series' | 'episode'
 * @returns {Promise<{ id, title, year, rating, poster, genre }[]>}
 */
export async function searchByTitle(query, type = '') {
  if (!API_KEY) {
    const msg = 'OMDB API key not set. Add VITE_OMDB_API_KEY to your .env file.';
    console.warn(msg);
    throw new Error(msg);
  }
  const q = (query || '').trim();
  if (!q) return [];

  const params = { s: q };
  if (type) params.type = type;

  const res = await fetch(buildUrl(params));
  const data = await res.json();

  if (data.Response === 'False') {
    const msg = data.Error || 'OMDB request failed';
    throw new Error(msg);
  }
  if (!Array.isArray(data.Search)) return [];
  return data.Search.map(mapSearchItem).filter((m) => m.poster);
}

/**
 * Get single title by IMDB ID (full details).
 * @param {string} imdbId - e.g. 'tt3896198'
 * @returns {Promise<object|null>} Full OMDB object or null
 */
export async function getById(imdbId) {
  if (!API_KEY) return null;
  if (!imdbId) return null;

  const res = await fetch(buildUrl({ i: imdbId }));
  const data = await res.json();

  if (data.Response !== 'True') return null;

  return {
    id: data.imdbID,
    title: data.Title,
    year: data.Year ? parseInt(data.Year, 10) : null,
    rating: data.imdbRating ? parseFloat(data.imdbRating) : null,
    poster: data.Poster && data.Poster !== 'N/A' ? data.Poster : null,
    backdrop: data.Poster && data.Poster !== 'N/A' ? data.Poster : null,
    genre: data.Genre || '',
    genres: data.Genre ? data.Genre.split(',').map((g) => g.trim()) : [],
    plot: data.Plot,
    runtime: data.Runtime,
    rated: data.Rated,
    type: data.Type,
  };
}
