import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlay, HiX, HiTicket, HiCheck } from 'react-icons/hi';
import { featuredMovie } from '../data/movies';
import PosterImage from './PosterImage';
import { getBackdropUrl } from '../data/posters';

const PREMIUM_PLANS = [
  { id: 'basic', name: 'Basic', price: 4.99, screens: 1, quality: 'SD', popular: false },
  { id: 'standard', name: 'Standard', price: 9.99, screens: 2, quality: 'HD', popular: true },
  { id: 'premium', name: 'Premium', price: 14.99, screens: 4, quality: '4K + HDR', popular: false },
];

export default function HeroBanner() {
  const movie = featuredMovie;
  const backdrop = getBackdropUrl(movie);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoUrl = movie.trailerVideoUrl || null;
  const useVideo = videoUrl && !videoFailed;

  return (
    <motion.section
      className="relative mx-4 mb-8 mt-4 overflow-hidden rounded-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative aspect-[21/9] min-h-[280px] w-full overflow-hidden rounded-2xl bg-gray-900 shadow-2xl md:aspect-[3/1]">
        <AnimatePresence mode="wait">
          {!trailerOpen ? (
            <motion.div
              key="hero-poster"
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Background: small looping video clip, or fallback image */}
              {useVideo && (
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 8, ease: 'easeOut' }}
                >
                  <video
                    src={videoUrl}
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden
                    onError={() => setVideoFailed(true)}
                  />
                </motion.div>
              )}
              <div className={`absolute inset-0 ${useVideo ? '' : 'bg-gray-900'}`}>
                {!useVideo && (
                  <PosterImage
                    src={backdrop}
                    alt={movie.title}
                    className="h-full w-full object-cover"
                    fallbackIcon={true}
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-hero-overlay" aria-hidden />
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                <motion.div
                  className="max-w-2xl"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.5, ease: 'easeOut' }}
                >
                  <motion.h1
                    className="text-3xl font-bold tracking-tight text-white drop-shadow-lg md:text-4xl lg:text-5xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    {movie.title}
                  </motion.h1>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {movie.genres.map((tag, i) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.08, duration: 0.3 }}
                        className="rounded-lg bg-white/15 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      onClick={() => videoUrl && setTrailerOpen(true)}
                      className="flex items-center gap-2 rounded-xl bg-cinematic-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition-shadow hover:opacity-95"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.75, duration: 0.4 }}
                      whileHover={{ scale: 1.05, boxShadow: '0 0 30px -5px rgba(229, 9, 20, 0.6)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.span
                        animate={{ opacity: [1, 0.7, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <HiPlay className="h-5 w-5" />
                      </motion.span>
                      Play Trailer
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => setShowPremiumModal(true)}
                      className="flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.85, duration: 0.4 }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <HiTicket className="h-5 w-5" />
                      Watch Now
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            videoUrl && (
              <motion.div
                key="hero-video"
                className="absolute inset-0 flex items-center justify-center bg-black"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <video
                  src={videoUrl}
                  title={`${movie.title} – Trailer`}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
                <button
                  type="button"
                  onClick={() => setTrailerOpen(false)}
                  className="absolute right-4 top-4 z-10 rounded-lg bg-black/60 p-2 text-white hover:bg-black/80"
                  aria-label="Close trailer"
                >
                  <HiX className="h-6 w-6" />
                </button>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      {/* Premium modal from Watch Now */}
      <AnimatePresence>
        {showPremiumModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setShowPremiumModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-cinematic-card p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Choose a plan to watch</h3>
                <button
                  type="button"
                  onClick={() => setShowPremiumModal(false)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  <HiX className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-1 text-sm text-gray-400">
                Stream {movie.title} and everything on Serivia. Cancel anytime.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {PREMIUM_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative flex min-h-[260px] flex-col rounded-xl border-2 p-4 ${
                      plan.popular ? 'border-cinematic-accent bg-cinematic-accent/10' : 'border-white/10 bg-white/5'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-2.5 left-3 rounded bg-cinematic-accent px-2 py-0.5 text-xs font-semibold text-white">
                        Most popular
                      </span>
                    )}
                    <p className="font-semibold text-white">{plan.name}</p>
                    <p className="mt-1 text-2xl font-bold text-white">
                      ${plan.price}<span className="text-sm font-normal text-gray-400">/month</span>
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-gray-300">
                      <li className="flex items-center gap-2"><HiCheck className="h-4 w-4 text-green-400" />{plan.screens} screen{plan.screens > 1 ? 's' : ''}</li>
                      <li className="flex items-center gap-2"><HiCheck className="h-4 w-4 text-green-400" />{plan.quality}</li>
                      <li className="flex items-center gap-2"><HiCheck className="h-4 w-4 text-green-400" />Cancel anytime</li>
                    </ul>
                    <div className="mt-auto pt-4">
                      <button
                        type="button"
                        className={`w-full rounded-lg py-2.5 text-sm font-semibold text-white ${
                          plan.id === 'premium' ? 'bg-red-600 hover:bg-red-500' : 'bg-white/10 hover:bg-white/20'
                        }`}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
