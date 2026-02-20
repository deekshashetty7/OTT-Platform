import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSearch, HiBell, HiChevronDown, HiMenu, HiLogout } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

const dropdownOptions = ['Movies', 'TV Shows', 'Documentaries', 'Kids'];

export default function Navbar({ onMenuClick, searchQuery = '', onSearchQueryChange, onSearchSubmit, searchLoading = false }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [searchFocused, setSearchFocused] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState('Movies');
  const displayName = user?.name ? String(user.name).trim() || 'User' : 'User';
  const initial = displayName.charAt(0).toUpperCase();

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && onSearchSubmit) {
        onSearchSubmit(searchQuery);
      }
    },
    [searchQuery, onSearchSubmit]
  );

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/5 bg-cinematic-dark/80 px-6 backdrop-blur-xl">
      {/* Left: Dropdown + optional mobile menu */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="lg:hidden rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <HiMenu className="h-6 w-6" />
        </button>
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            {activeDropdown}
            <HiChevronDown
              className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>
          <AnimatePresence>
            {dropdownOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute left-0 top-full z-50 mt-2 min-w-[180px] rounded-xl border border-white/10 bg-cinematic-card/95 py-2 shadow-xl backdrop-blur-xl"
              >
                {dropdownOptions.map((opt) => (
                  <li key={opt}>
                    <button
                      type="button"
                      className={`w-full px-4 py-2 text-left text-sm transition-colors hover:bg-white/10 ${
                        activeDropdown === opt ? 'text-white' : 'text-gray-400'
                      }`}
                      onClick={() => {
                        setActiveDropdown(opt);
                        setDropdownOpen(false);
                      }}
                    >
                      {opt}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Center: Search */}
      <div className="relative flex-1 max-w-xl">
        <HiSearch
          className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${
            searchFocused ? 'text-white' : 'text-gray-500'
          }`}
        />
        <input
          type="text"
          placeholder="Movies, series, shows..."
          value={searchQuery}
          onChange={(e) => onSearchQueryChange?.(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-12 pr-4 text-sm text-white placeholder-gray-500 outline-none transition-all focus:border-white/20 focus:bg-white/10 focus:ring-2 focus:ring-white/10"
        />
        {searchLoading && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">Searching…</span>
        )}
      </div>

      {/* Right: Notifications + User */}
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          className="relative rounded-xl p-2.5 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Notifications"
        >
          <HiBell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-cinematic-accent" />
        </motion.button>
        <div className="relative">
          <button
            type="button"
            onClick={() => setUserMenuOpen((o) => !o)}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 pl-2 pr-3 py-1.5 hover:bg-white/10"
          >
            <div className="h-8 w-8 overflow-hidden rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <div className="flex h-full w-full items-center justify-center text-sm font-bold text-white">
                {initial}
              </div>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-white">{displayName}</p>
              <span className="inline-flex items-center rounded bg-amber-500/20 px-1.5 py-0.5 text-xs font-semibold text-amber-400">
                Premium
              </span>
            </div>
          </button>
          <AnimatePresence>
            {userMenuOpen && (
              <>
                <button
                  type="button"
                  className="fixed inset-0 z-40"
                  aria-label="Close menu"
                  onClick={() => setUserMenuOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 top-full z-50 mt-2 min-w-[160px] rounded-xl border border-white/10 bg-cinematic-card/95 py-2 shadow-xl backdrop-blur-xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setUserMenuOpen(false);
                      navigate('/login');
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-300 hover:bg-white/10 hover:text-white"
                  >
                    <HiLogout className="h-4 w-4" />
                    Sign out
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
