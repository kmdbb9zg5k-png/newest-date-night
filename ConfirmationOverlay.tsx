import { motion } from 'framer-motion';
import type { Activity } from '../App';

interface Props {
  activities: Activity[];
  onReset: () => void;
}

export default function ConfirmationOverlay({ activities, onReset }: Props) {
  return (
    <div className="min-h-[100svh] flex items-center justify-center px-5 py-16 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-pink-600/[0.06] blur-[120px]"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-purple-600/[0.04] blur-[100px]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-md w-full text-center"
      >
        {/* Celebration emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="text-6xl sm:text-7xl mb-8 inline-block"
        >
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block"
          >
            💜
          </motion.span>
        </motion.div>

        {/* Confirmation message */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-playfair text-3xl sm:text-4xl font-semibold mb-3 leading-tight"
        >
          Your Saturday night is
          <br />
          <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">
            officially set
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-white/30 font-inter font-light text-[15px] mb-10 leading-relaxed"
        >
          Your Saturday night is officially submitted ❤️
        </motion.p>

        {/* Selected items recap */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5 sm:p-6 mb-8 text-left"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm">🌙</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/25 font-inter font-medium">
              Tonight's lineup
            </span>
          </div>
          <div className="space-y-2">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.08, duration: 0.3 }}
                className="flex items-center gap-3 py-1.5"
              >
                <span className="text-[11px] text-white/15 font-inter font-medium w-5 text-right flex-shrink-0">
                  {i + 1}.
                </span>
                <span className="text-base">{activity.emoji}</span>
                <span className="text-[13px] text-white/50 font-inter font-light">
                  {activity.title}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Start over link */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={onReset}
          className="text-[13px] text-white/20 hover:text-white/40 font-inter font-light transition-colors duration-300 underline underline-offset-4 decoration-white/10 hover:decoration-white/20"
        >
          Start over with new choices
        </motion.button>
      </motion.div>
    </div>
  );
}
