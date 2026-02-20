/**
 * Resolves poster/backdrop URL: prefer OMDB poster when available, else fallback.
 */
import { omdbPosters } from './omdbPosters.js';

export function getPosterUrl(movie) {
  if (!movie) return null;
  const id = movie.id;
  if (id && omdbPosters[id]) return omdbPosters[id];
  return movie.poster || movie.backdrop || null;
}

export function getBackdropUrl(movie) {
  const poster = getPosterUrl(movie);
  if (poster) return poster;
  return movie?.backdrop || movie?.poster || null;
}
