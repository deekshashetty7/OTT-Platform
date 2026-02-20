import { motion } from 'framer-motion';
import { categories } from '../data/movies';

export default function CategoryFilter({ activeCategory, onSelect }) {
  return (
    <div className="mb-6 overflow-x-auto scrollbar-hide scroll-smooth-x">
      <div className="flex gap-2 pb-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <motion.button
              key={cat}
              type="button"
              onClick={() => onSelect(cat)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white text-cinematic-dark'
                  : 'bg-white/10 text-gray-400 hover:bg-white/15 hover:text-white'
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
