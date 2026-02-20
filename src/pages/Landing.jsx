import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { HiFilm, HiMicrophone, HiCollection, HiArrowRight } from 'react-icons/hi';
import { moviesByCategory } from '../data/movies';
import PosterImage from '../components/PosterImage';
import { getPosterUrl } from '../data/posters';

const categoryIcons = [
  { label: 'Movies', icon: HiFilm },
  { label: 'Podcasts', icon: HiMicrophone },
  { label: 'Series', icon: HiCollection },
];

// Preview items for horizontal strip (movies + placeholder podcast/series)
const previewItems = [
  ...(moviesByCategory.Trending || []).slice(0, 4),
  { id: 'pod-1', title: 'Creator Talks', year: 2024, poster: '', genre: 'Podcast', type: 'podcast' },
  { id: 'ser-1', title: 'Limited Series', year: 2024, poster: '', genre: 'Drama', type: 'series' },
  ...(moviesByCategory.Adventure || []).slice(0, 2),
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Landing() {
  const { isLoggedIn } = useAuth();
  if (isLoggedIn) return <Navigate to="/browse" replace />;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Top bar */}
      <header className="fixed left-0 right-0 top-0 z-20 flex items-center justify-between px-4 py-4 sm:px-8">
        <motion.span
          className="text-xl font-bold tracking-tight text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Serivia
        </motion.span>
        <Link
          to="/login"
          className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10"
        >
          Sign in
        </Link>
      </header>

      {/* Background: deep navy + blue radial gradient + spotlight + blur */}
      <div className="fixed inset-0 -z-10 bg-[#060818]" />
      <div
        className="fixed inset-0 -z-10 opacity-90"
        style={{
          background: `
            radial-gradient(ellipse 120% 100% at 50% -10%, rgba(30, 58, 138, 0.5) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 80% 20%, rgba(37, 99, 235, 0.25) 0%, transparent 45%),
            radial-gradient(ellipse 70% 50% at 20% 60%, rgba(30, 64, 175, 0.2) 0%, transparent 45%),
            radial-gradient(ellipse 100% 80% at 50% 100%, rgba(15, 23, 42, 0.9) 0%, transparent 60%)
          `,
        }}
      />
      {/* Subtle animated light streaks */}
      <div className="fixed inset-0 -z-10 overflow-hidden opacity-30">
        <motion.div
          className="absolute -left-1/2 top-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
          animate={{ x: ['0%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, repeatDelay: 2 }}
        />
        <motion.div
          className="absolute -right-1/2 top-1/3 h-px w-1/2 bg-gradient-to-l from-transparent via-indigo-400/30 to-transparent"
          animate={{ x: ['100%', '0%'] }}
          transition={{ duration: 10, repeat: Infinity, repeatDelay: 3 }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>
      {/* Soft blur overlay for cinematic feel */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-[#060818]/80 backdrop-blur-[1px]" />

      {/* Hero: full-screen centered */}
      <section className="flex min-h-screen flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl"
        >
          <motion.div variants={item}>
            <span className="inline-block rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-blue-300">
              Streaming for Independent Creators
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{
              textShadow: '0 0 60px rgba(59, 130, 246, 0.35), 0 0 120px rgba(59, 130, 246, 0.15)',
            }}
          >
            New Generation
            <br />
            <span className="bg-gradient-to-r from-blue-200 to-indigo-300 bg-clip-text text-transparent">
              Streaming Platform
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-2xl text-base text-gray-400 sm:text-lg"
          >
            Where every story finds its stage, and greatness is an ongoing journey of revelation.
            Get started today to check out our one of a kind content!
          </motion.p>

          {/* Category quick icons */}
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10"
          >
            {categoryIcons.map(({ label, icon: Icon }) => (
              <motion.div
                key={label}
                className="flex flex-col items-center gap-2 text-gray-400"
                whileHover={{ scale: 1.05, color: '#93c5fd' }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <Icon className="h-8 w-8 sm:h-10 sm:w-10" />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Rounded pill CTA: Get Started → Login */}
          <motion.div
            variants={item}
            className="mt-12 flex w-full max-w-md flex-col gap-3 sm:mx-auto sm:flex-row sm:items-center sm:justify-center sm:rounded-full sm:border sm:border-white/10 sm:bg-white/5 sm:py-1.5 sm:pl-5 sm:pr-1.5"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-white placeholder-gray-500 outline-none transition focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/30 sm:border-0 sm:bg-transparent sm:py-3 sm:focus:ring-0"
              aria-label="Email for early access"
            />
            <Link to="/login" className="block shrink-0 sm:rounded-full">
              <motion.span
                className="flex items-center justify-center gap-2 rounded-full bg-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/40 transition sm:py-3"
                whileHover={{
                  boxShadow: '0 0 40px rgba(59, 130, 246, 0.6), 0 0 80px rgba(59, 130, 246, 0.3)',
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
                <HiArrowRight className="h-5 w-5" />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Content preview strip */}
      <section className="relative border-t border-white/5 bg-black/20 py-16">
        <div className="px-4">
          <motion.h2
            className="mb-6 text-center text-2xl font-bold text-white sm:text-3xl"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Explore what&apos;s on Serivia
          </motion.h2>
          <div className="scrollbar-hide scroll-smooth-x flex gap-5 overflow-x-auto pb-4 pt-2">
            {previewItems.map((m, i) => (
              <motion.div
                key={m.id}
                className="flex shrink-0 flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative h-48 w-32 overflow-hidden rounded-xl border border-white/10 bg-cinematic-card shadow-lg sm:h-56 sm:w-36">
                  {m.type === 'podcast' || m.type === 'series' ? (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-900/40 to-indigo-900/40">
                      {m.type === 'podcast' ? (
                        <HiMicrophone className="h-16 w-16 text-blue-400/60" />
                      ) : (
                        <HiCollection className="h-16 w-16 text-indigo-400/60" />
                      )}
                    </div>
                  ) : (
                    <PosterImage
                      src={getPosterUrl(m)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <p className="mt-2 max-w-[8rem] truncate text-sm font-medium text-white">
                  {m.title}
                </p>
                {m.year && (
                  <p className="text-xs text-gray-500">{m.year}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
