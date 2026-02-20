import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiStar, HiPlay, HiCheck, HiTicket } from 'react-icons/hi';
import PosterImage from './PosterImage';
import { getPosterUrl } from '../data/posters';

const PREMIUM_PLANS = [
  { id: 'basic', name: 'Basic', price: 4.99, screens: 1, quality: 'SD', popular: false },
  { id: 'standard', name: 'Standard', price: 9.99, screens: 2, quality: 'HD', popular: true },
  { id: 'premium', name: 'Premium', price: 14.99, screens: 4, quality: '4K + HDR', popular: false },
];

export default function MovieDetailModal({ movie, onClose }) {
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const [showPremiumOptions, setShowPremiumOptions] = useState(false);

  if (!movie) return null;

  const poster = getPosterUrl(movie);
  const { title, year, rating, genre, description } = movie;
  const hasTrailer = !!movie.trailerVideoUrl;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-cinematic-card shadow-2xl ${showPremiumOptions ? 'max-w-5xl min-h-[75vh]' : 'max-w-xl'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 rounded-lg bg-black/60 p-2 text-white hover:bg-black/80"
            aria-label="Close"
          >
            <HiX className="h-5 w-5" />
          </button>

          <div className="flex flex-col sm:flex-row">
            <div className="w-full shrink-0 sm:w-48 sm:min-h-[280px]">
              <PosterImage
                src={poster}
                alt={title}
                className="aspect-[2/3] w-full object-cover sm:aspect-auto sm:h-full sm:min-h-[320px]"
                fallbackIcon={true}
              />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h2 className="pr-10 text-xl font-bold text-white sm:text-2xl">
                {title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-400">
                {year != null && <span>{year}</span>}
                {rating != null && (
                  <span className="flex items-center gap-1 text-amber-400">
                    <HiStar className="h-4 w-4" />
                    {rating}
                  </span>
                )}
                {genre && (
                  <span className="rounded bg-white/10 px-2 py-0.5 text-white/90">
                    {genre}
                  </span>
                )}
              </div>
              {description && (
                <p className="mt-4 text-sm leading-relaxed text-gray-300">
                  {description}
                </p>
              )}
              {!description && (
                <p className="mt-4 text-sm italic text-gray-500">
                  No description available.
                </p>
              )}
              {hasTrailer && !playingTrailer && (
                <button
                  type="button"
                  onClick={() => setPlayingTrailer(true)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cinematic-accent py-3 text-sm font-semibold text-white hover:opacity-95 sm:w-auto sm:px-6"
                >
                  <HiPlay className="h-5 w-5" />
                  Play Trailer
                </button>
              )}
              {hasTrailer && playingTrailer && (
                <div className="mt-4 overflow-hidden rounded-xl bg-black">
                  <video
                    src={movie.trailerVideoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="aspect-video w-full"
                  />
                  <button
                    type="button"
                    onClick={() => setPlayingTrailer(false)}
                    className="mt-2 w-full py-2 text-sm text-gray-400 hover:text-white"
                  >
                    Close trailer
                  </button>
                </div>
              )}

              {/* Watch Now – opens premium options */}
              <button
                type="button"
                onClick={() => setShowPremiumOptions(true)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-cinematic-accent bg-cinematic-accent/10 py-3 text-sm font-semibold text-white hover:bg-cinematic-accent/20 sm:w-auto sm:px-6"
              >
                <HiTicket className="h-5 w-5" />
                Watch Now
              </button>
            </div>
          </div>

          {/* Premium options overlay – large size */}
          <AnimatePresence>
            {showPremiumOptions && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex min-h-0 flex-col overflow-y-auto rounded-2xl bg-cinematic-dark/98 p-8 md:p-10 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white md:text-3xl">Choose a plan to watch</h3>
                  <button
                    type="button"
                    onClick={() => setShowPremiumOptions(false)}
                    className="rounded-lg p-2.5 text-gray-400 hover:bg-white/10 hover:text-white"
                    aria-label="Back"
                  >
                    <HiX className="h-6 w-6" />
                  </button>
                </div>
                <p className="mt-2 text-base text-gray-400 md:text-lg">
                  Stream {title} and everything on Serivia. Cancel anytime.
                </p>
                <div className="mt-8 grid flex-1 items-start gap-6 sm:grid-cols-3 md:mt-10 md:gap-8">
                  {PREMIUM_PLANS.map((plan) => (
                    <motion.div
                      key={plan.id}
                      className={`relative flex min-h-[280px] flex-col rounded-2xl border-2 p-6 transition md:p-8 ${
                        plan.popular
                          ? 'border-cinematic-accent bg-cinematic-accent/10'
                          : 'border-white/10 bg-white/5 hover:border-white/20'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {plan.popular && (
                        <span className="absolute -top-3 left-6 rounded-lg bg-cinematic-accent px-3 py-1 text-sm font-semibold text-white">
                          Most popular
                        </span>
                      )}
                      <p className="text-xl font-semibold text-white md:text-2xl">{plan.name}</p>
                      <p className="mt-2 text-3xl font-bold text-white md:text-4xl">
                        ${plan.price}
                        <span className="text-base font-normal text-gray-400 md:text-lg">/month</span>
                      </p>
                      <ul className="mt-5 space-y-3 text-base text-gray-300 md:mt-6 md:space-y-4 md:text-lg">
                        <li className="flex items-center gap-3">
                          <HiCheck className="h-5 w-5 shrink-0 text-green-400" />
                          {plan.screens} screen{plan.screens > 1 ? 's' : ''}
                        </li>
                        <li className="flex items-center gap-3">
                          <HiCheck className="h-5 w-5 shrink-0 text-green-400" />
                          {plan.quality}
                        </li>
                        <li className="flex items-center gap-3">
                          <HiCheck className="h-5 w-5 shrink-0 text-green-400" />
                          Cancel anytime
                        </li>
                      </ul>
                      <div className="mt-auto shrink-0 pt-5 md:pt-6">
                        <button
                          type="button"
                          onClick={(e) => e.stopPropagation()}
                          className={`w-full rounded-xl py-3.5 text-center text-base font-bold text-white md:py-4 md:text-lg ${
                            plan.id === 'premium'
                              ? 'bg-red-600 shadow-lg ring-2 ring-red-400/60 hover:bg-red-500'
                              : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          Buy Now
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
