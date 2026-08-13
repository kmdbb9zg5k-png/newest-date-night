import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const moods = [
  {
    emoji: '🌹',
    title: 'Romantic',
    description: 'Soft touches, warm light, and deep connection',
    gradient: 'from-rose-500/10 to-pink-600/10',
    border: 'border-rose-500/10',
  },
  {
    emoji: '🎲',
    title: 'Playful',
    description: 'Games, laughter, and delicious unpredictability',
    gradient: 'from-amber-500/10 to-orange-600/10',
    border: 'border-amber-500/10',
  },
  {
    emoji: '🔥',
    title: 'Adventurous',
    description: 'Push boundaries, try something you\'ve never done',
    gradient: 'from-purple-500/10 to-violet-600/10',
    border: 'border-purple-500/10',
  },
];

export default function MoodSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-20 sm:py-28 px-5">
      {/* Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gradient-to-r from-pink-600/[0.03] to-purple-600/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-purple-400/50 font-inter font-medium mb-4">
            Set the Mood
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold mb-4">
            Three ways to{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent italic">
              feel
            </span>
          </h2>
          <p className="max-w-sm mx-auto text-white/25 font-inter font-light text-[15px]">
            Every option falls into a mood. Mix them however you like.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {moods.map((mood, i) => (
            <motion.div
              key={mood.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
              className={`group relative p-7 rounded-2xl border ${mood.border} bg-gradient-to-br ${mood.gradient} hover:bg-white/[0.03] transition-all duration-500 text-center`}
            >
              <motion.div
                className="text-4xl mb-4 inline-block"
                whileHover={{ scale: 1.15, rotate: 8 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {mood.emoji}
              </motion.div>
              <h3 className="font-playfair text-xl font-semibold text-white/80 mb-2">
                {mood.title}
              </h3>
              <p className="text-[13px] text-white/30 font-inter font-light leading-relaxed">
                {mood.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
