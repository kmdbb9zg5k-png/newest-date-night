import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Props {
  selectedCount: number;
  onOpenDrawer: () => void;
}

export default function FinalCTA({ selectedCount, onOpenDrawer }: Props) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-20 sm:py-28 px-5">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-white/[0.06] bg-gradient-to-br from-pink-500/[0.05] via-[#08080d] to-purple-500/[0.05] p-10 sm:p-14 text-center overflow-hidden"
        >
          {/* Background glows */}
          <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-pink-500/[0.06] blur-[80px]" />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-purple-500/[0.06] blur-[80px]" />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 200 }}
              className="text-4xl mb-6 inline-block"
            >
              🌙
            </motion.div>

            <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-semibold mb-3 leading-tight">
              {selectedCount > 0 ? (
                <>
                  You've got{' '}
                  <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                    {selectedCount} pick{selectedCount !== 1 ? 's' : ''}
                  </span>
                </>
              ) : (
                <>
                  Ready to{' '}
                  <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                    decide
                  </span>
                  ?
                </>
              )}
            </h2>

            <p className="max-w-sm mx-auto text-white/30 font-inter font-light text-[15px] mb-8 leading-relaxed">
              {selectedCount > 0
                ? 'Review your selections and confirm when you\'re ready. This is going to be a good night.'
                : 'Scroll back up and tap everything that sounds good. Take your time — no rush.'}
            </p>

            {selectedCount > 0 ? (
              <motion.button
                onClick={onOpenDrawer}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-[15px] font-inter font-medium bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl shadow-pink-500/20 hover:shadow-pink-500/30 transition-all duration-500"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>❤️</span>
                Review My Picks
              </motion.button>
            ) : (
              <motion.a
                href="#activities"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-[15px] font-inter font-medium bg-gradient-to-r from-pink-500 to-purple-600 shadow-2xl shadow-pink-500/20 hover:shadow-pink-500/30 transition-all duration-500"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>✨</span>
                Start Choosing
              </motion.a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
