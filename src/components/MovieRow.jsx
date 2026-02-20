import { useRef } from 'react';
import { motion } from 'framer-motion';
import MovieCard from './MovieCard';

export default function MovieRow({ title, movies, onMovieSelect }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = 320;
    scrollRef.current.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  if (!movies?.length) return null;

  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between px-1">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth-x pb-2"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onMovieSelect} />
        ))}
      </div>
    </section>
  );
}
