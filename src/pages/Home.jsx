import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HeroBanner from '../components/HeroBanner';
import CategoryFilter from '../components/CategoryFilter';
import MovieRow from '../components/MovieRow';
import MovieDetailModal from '../components/MovieDetailModal';
import { useSearch } from '../context/SearchContext';
import { categories, moviesByCategory } from '../data/movies';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Trending');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const {
    searchQuery,
    searchResults,
    searchLoading,
    searchError,
    searchAttempted,
  } = useSearch();

  const currentMovies = moviesByCategory[activeCategory] || [];
  const showSearchResults = searchAttempted && (searchResults.length > 0 || searchError || !searchLoading);

  return (
    <>
      <HeroBanner />
      {showSearchResults && (
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Search results {searchQuery.trim() && `for "${searchQuery.trim()}"`}
          </h2>
          {searchError && (
            <p className="mb-4 text-sm text-red-400">{searchError}</p>
          )}
          {searchResults.length > 0 ? (
            <MovieRow title="OMDB results" movies={searchResults} onMovieSelect={setSelectedMovie} />
          ) : !searchLoading && searchQuery.trim() && (
            <p className="text-sm text-gray-400">No titles found. Try another search.</p>
          )}
        </section>
      )}
      <CategoryFilter
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />
      <MovieRow title={activeCategory} movies={currentMovies} onMovieSelect={setSelectedMovie} />
      {categories.filter((c) => c !== activeCategory).slice(0, 2).map((cat) => (
        <MovieRow
          key={cat}
          title={cat}
          movies={moviesByCategory[cat] || []}
          onMovieSelect={setSelectedMovie}
        />
      ))}
      <AnimatePresence>
        {selectedMovie && (
          <MovieDetailModal
            key={selectedMovie.id}
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
