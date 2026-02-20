import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';
import PosterImage from './PosterImage';
import { getPosterUrl } from '../data/posters';

export default function MovieCard({ movie, onSelect }) {
  const { title, year, rating } = movie;
  const poster = getPosterUrl(movie);

  return (
    <motion.article
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(movie)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.(movie)}
      className="group relative w-40 shrink-0 cursor-pointer rounded-xl overflow-hidden bg-cinematic-card shadow-lg transition-shadow hover:shadow-card-hover md:w-44"
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-gray-800">
        <PosterImage
          src={poster}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none" />
      <div className="p-3">
        <h3 className="truncate text-sm font-semibold text-white">
          {title}
        </h3>
        <div className="mt-1 flex items-center justify-between text-xs text-gray-400">
          <span>{year ?? '—'}</span>
          {rating != null ? (
            <span className="flex items-center gap-1 text-amber-400">
              <HiStar className="h-3.5 w-3.5" />
              {rating}
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
