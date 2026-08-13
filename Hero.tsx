import { motion } from 'framer-motion';

interface HeroProps {
  selectedCount: number;
}

export default function Hero({ selectedCount }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center pt-20 pb-20 px-5 overflow-hidden">
      {/* Hero glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-pink-600/[0.08] via-purple-600/[0.04] to-transparent blur-[100px]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#08080d] to-transparent" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.06] bg-white/[0.03] backdrop-blur-md mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500" />
          </span>
          <span className="text-[13px] text-white/50 font-inter font-light tracking-wide">
            Curated for Melissa
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-playfair text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.02em] mb-7"
        >
          <span className="block text-white/95">What do you</span>
          <span className="block mt-1">
            <span className="relative">
              <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">
                want tonight
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-pink-500/60 via-rose-400/60 to-purple-500/60 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
              />
            </span>
            <span className="font-playfair italic font-normal text-white/30">?</span>
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="max-w-md mx-auto text-base sm:text-lg text-white/35 font-inter font-light leading-relaxed mb-12"
        >
          Browse. Select what excites you.
          <br className="hidden sm:block" />{' '}
          No rules — just what <span className="text-white/60 font-normal">you</span> feel like.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          <motion.a
            href="#activities"
            className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-[15px] font-inter font-medium bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl shadow-pink-500/20 hover:shadow-pink-500/30 transition-all duration-500"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-lg">🌙</span>
            {selectedCount > 0
              ? `${selectedCount} selected — keep going`
              : 'Start choosing'}
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/40 to-purple-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl -z-10" />
          </motion.a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[11px] text-white/20 font-inter font-light tracking-widest uppercase">
              scroll to explore
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/15">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
