import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiHome,
  HiHeart,
  HiClock,
  HiFire,
  HiCog,
  HiSupport,
} from 'react-icons/hi';

const menuItems = [
  { label: 'Home', icon: HiHome, path: '/browse' },
  { label: 'Favorites', icon: HiHeart, path: '/browse/favorites' },
  { label: 'Coming Soon', icon: HiClock, path: '/browse/coming-soon' },
  { label: 'Trending', icon: HiFire, path: '/browse/trending' },
  { label: 'Settings', icon: HiCog, path: '/browse/settings' },
  { label: 'Support', icon: HiSupport, path: '/browse/support' },
];

export default function Sidebar({ isOpen = false }) {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/5 bg-cinematic-dark/95 backdrop-blur-xl transition-transform duration-300 ease-out lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-white/5 px-6">
        <motion.span
          className="text-2xl font-bold tracking-tight text-white"
          whileHover={{ scale: 1.02 }}
        >
          Serivia
        </motion.span>
      </div>

      {/* Nav menu */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          const isActive = pathname === item.path || (item.path !== '/browse' && pathname.startsWith(item.path));
          return (
            <Link key={item.label} to={item.path}>
              <motion.span
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {item.label}
              </motion.span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
