import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  selectedCount: number;
  onOpenDrawer: () => void;
}

export default function Navbar({ selectedCount, onOpenDrawer }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-[#08080d]/70 backdrop-blur-2xl border-b border-white/[0.04] shadow-2xl shadow-black/20'
          : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2.5"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/25">
              <span className="text-sm">✨</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-playfair text-lg font-semibold tracking-tight">
                Saturday Night
              </span>
            </div>
          </motion.a>

          {/* My Picks Button */}
          <motion.button
            onClick={onOpenDrawer}
            className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-inter font-medium bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] hover:border-white/[0.14] transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="text-white/70">My Picks</span>
            <AnimatePresence mode="wait">
              {selectedCount > 0 && (
                <motion.span
                  key={selectedCount}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="flex items-center justify-center w-5.5 h-5.5 min-w-[22px] rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-[11px] font-semibold text-white shadow-lg shadow-pink-500/30"
                >
                  {selectedCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
