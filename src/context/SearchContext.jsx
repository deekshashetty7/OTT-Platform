import { createContext, useContext, useState, useCallback } from 'react';
import { searchByTitle } from '../api/omdb';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  const handleSearchSubmit = useCallback(async () => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      setSearchError(null);
      setSearchAttempted(false);
      return;
    }
    setSearchAttempted(true);
    setSearchLoading(true);
    setSearchError(null);
    try {
      const results = await searchByTitle(q);
      setSearchResults(results);
    } catch (err) {
      setSearchError(err.message || 'Search failed');
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, [searchQuery]);

  const value = {
    searchQuery,
    setSearchQuery,
    searchResults,
    searchLoading,
    searchError,
    searchAttempted,
    handleSearchSubmit,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
}
