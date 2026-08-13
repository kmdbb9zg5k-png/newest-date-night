import { motion, AnimatePresence } from 'framer-motion';
import type { Activity } from '../App';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activities: Activity[];
  onRemove: (id: string) => void;
  onConfirm: () => void;
  submitting: boolean;
}

export default function SelectedDrawer({ isOpen, onClose, activities, onRemove, onConfirm, submitting }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />

          {/* Drawer panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-[#0c0c14]/97 backdrop-blur-3xl border-l border-white/[0.04] z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.04]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-sm shadow-lg shadow-pink-500/20">
                  ✨
                </div>
                <div>
                  <h3 className="font-playfair text-base font-semibold text-white/90">My Picks</h3>
                  <p className="text-[11px] text-white/30 font-inter font-light">
                    {activities.length === 0
                      ? 'Nothing yet'
                      : `${activities.length} experience${activities.length !== 1 ? 's' : ''}`}
                  </p>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/25 hover:text-white/60 hover:bg-white/[0.04] border border-white/[0.05] transition-all duration-300"
                whileTap={{ scale: 0.9 }}
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {activities.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <div className="text-5xl mb-6 float">🌙</div>
                  <h4 className="font-playfair text-lg font-semibold mb-2 text-white/60">
                    Nothing picked yet
                  </h4>
                  <p className="text-[13px] text-white/25 font-inter font-light max-w-[240px] leading-relaxed">
                    Go back and tap the activities that catch your eye. They'll show up here.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <AnimatePresence mode="popLayout">
                    {activities.map((activity, i) => (
                      <motion.div
                        key={activity.id}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24, scale: 0.95 }}
                        transition={{ duration: 0.25, delay: i * 0.03 }}
                        className="group flex items-center gap-3.5 p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.015] hover:bg-white/[0.03] transition-all duration-300"
                      >
                        {/* Order number */}
                        <div className="w-6 h-6 rounded-md bg-white/[0.04] flex items-center justify-center text-[10px] font-inter font-semibold text-white/25 flex-shrink-0">
                          {i + 1}
                        </div>

                        {/* Emoji */}
                        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${activity.color} flex items-center justify-center text-lg flex-shrink-0`}>
                          {activity.emoji}
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[13px] font-inter font-semibold text-white/75 truncate">
                            {activity.title}
                          </h4>
                          <span className={`text-[10px] font-inter font-medium uppercase tracking-wider ${
                            activity.intensity === 'gentle'
                              ? 'text-emerald-400/40'
                              : activity.intensity === 'moderate'
                              ? 'text-amber-400/40'
                              : 'text-red-400/40'
                          }`}>
                            {activity.intensity}
                          </span>
                        </div>

                        {/* Remove */}
                        <motion.button
                          onClick={() => onRemove(activity.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white/15 hover:text-rose-400 hover:bg-rose-500/[0.08] transition-all duration-300 opacity-0 group-hover:opacity-100 flex-shrink-0"
                          whileTap={{ scale: 0.85 }}
                          aria-label={`Remove ${activity.title}`}
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                        </motion.button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer with confirm button */}
            {activities.length > 0 && (
              <div className="px-5 py-5 border-t border-white/[0.04]">
                <motion.button
                  onClick={onConfirm}
                  disabled={submitting}
                  className={`w-full relative flex items-center justify-center gap-2.5 py-4 rounded-xl text-[15px] font-inter font-semibold transition-all duration-500 ${
                    submitting
                      ? 'bg-white/[0.06] text-white/30 cursor-wait'
                      : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-2xl shadow-pink-500/20 hover:shadow-pink-500/30'
                  }`}
                  whileHover={submitting ? {} : { scale: 1.02 }}
                  whileTap={submitting ? {} : { scale: 0.98 }}
                >
                  {submitting ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="inline-block w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full"
                      />
                      <span>Confirming...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-base">❤️</span>
                      <span>Confirm My Saturday Night</span>
                    </>
                  )}
                </motion.button>
                <p className="text-[10px] text-white/12 font-inter font-light text-center mt-3 tracking-wide">
                  Your choices are just between us
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
