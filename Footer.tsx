import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.03] py-10 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-pink-500/60 to-purple-600/60 flex items-center justify-center">
              <span className="text-[10px]">✨</span>
            </div>
            <span className="font-playfair text-sm font-medium text-white/30">
              Saturday Night
            </span>
          </motion.div>

          {/* Tagline */}
          <p className="text-[11px] text-white/12 font-inter font-light tracking-wide">
            Made with 💜 just for you, Melissa
          </p>
        </div>
      </div>
    </footer>
  );
}
