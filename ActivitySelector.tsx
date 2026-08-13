import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import type { Activity } from '../App';

const activities: Activity[] = [
  // Romantic
  { id: 'massage', title: 'Sensual Massage', emoji: '💆‍♀️', description: 'Slow, full-body relaxation with warm oils and soft music', category: 'Romantic', intensity: 'gentle', color: 'from-rose-500/20 to-pink-600/20' },
  { id: 'candles', title: 'Candlelit Vibes', emoji: '🕯️', description: 'Dim the lights, set the mood, let the warmth do the talking', category: 'Romantic', intensity: 'gentle', color: 'from-amber-500/20 to-orange-600/20' },
  { id: 'bath', title: 'Shared Bath', emoji: '🛁', description: 'Bubbles, warm water, wine — the ultimate wind-down', category: 'Romantic', intensity: 'gentle', color: 'from-sky-500/20 to-cyan-600/20' },
  { id: 'slowdance', title: 'Slow Dancing', emoji: '💃', description: 'Body to body, swaying to whatever makes you feel something', category: 'Romantic', intensity: 'gentle', color: 'from-purple-500/20 to-violet-600/20' },
  { id: 'feeding', title: 'Feed Each Other', emoji: '🍓', description: 'Strawberries, chocolate, whipped cream — playful and sweet', category: 'Romantic', intensity: 'gentle', color: 'from-red-500/20 to-rose-600/20' },

  // Playful
  { id: 'stripgame', title: 'Strip Card Game', emoji: '🃏', description: 'Lose a hand, lose a layer — anticipation is the whole point', category: 'Playful', intensity: 'moderate', color: 'from-emerald-500/20 to-teal-600/20' },
  { id: 'roleplay', title: 'Role Play', emoji: '🎭', description: 'Be someone else for the night — pick your fantasy scenario', category: 'Playful', intensity: 'moderate', color: 'from-fuchsia-500/20 to-pink-600/20' },
  { id: 'dice', title: 'Intimacy Dice', emoji: '🎲', description: 'Roll and let fate decide the next move — trust the dice', category: 'Playful', intensity: 'moderate', color: 'from-indigo-500/20 to-blue-600/20' },
  { id: 'blindfold', title: 'Blindfold Exploration', emoji: '🙈', description: 'Remove sight, amplify every other sensation', category: 'Playful', intensity: 'moderate', color: 'from-violet-500/20 to-purple-600/20' },
  { id: 'truth', title: 'Naughty Truth or Dare', emoji: '🔮', description: 'Escalating dares that push the comfort zone — playfully', category: 'Playful', intensity: 'moderate', color: 'from-pink-500/20 to-rose-600/20' },

  // Adventurous
  { id: 'toys', title: 'Toy Exploration', emoji: '🎀', description: 'Introduce something new — curiosity is encouraged', category: 'Adventurous', intensity: 'adventurous', color: 'from-rose-500/20 to-red-600/20' },
  { id: 'photoshoot', title: 'Private Photoshoot', emoji: '📸', description: 'Capture the mood — artistic, empowering, just for you', category: 'Adventurous', intensity: 'adventurous', color: 'from-amber-500/20 to-yellow-600/20' },
  { id: 'fantasy', title: 'Fantasy Sharing', emoji: '💭', description: 'Say the quiet things out loud — open up about what you really want', category: 'Adventurous', intensity: 'adventurous', color: 'from-cyan-500/20 to-blue-600/20' },
  { id: 'tease', title: 'Extended Teasing', emoji: '🌡️', description: 'Slow build — no rushing allowed, just anticipation', category: 'Adventurous', intensity: 'adventurous', color: 'from-orange-500/20 to-red-600/20' },
  { id: 'location', title: 'Surprise Location', emoji: '🗺️', description: 'Not the bedroom — somewhere unexpected', category: 'Adventurous', intensity: 'adventurous', color: 'from-teal-500/20 to-emerald-600/20' },
];

const categories = ['All', 'Romantic', 'Playful', 'Adventurous'];

const categoryEmojis: Record<string, string> = {
  All: '✨',
  Romantic: '🌹',
  Playful: '🎲',
  Adventurous: '🔥',
};

interface Props {
  selectedActivities: Activity[];
  onToggle: (activity: Activity) => void;
}

export default function ActivitySelector({ selectedActivities, onToggle }: Props) {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const filtered = activeCategory === 'All'
    ? activities
    : activities.filter(a => a.category === activeCategory);

  const isSelected = (id: string) => selectedActivities.some(a => a.id === id);

  return (
    <section id="activities" ref={ref} className="relative py-20 sm:py-28 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.25em] text-pink-400/60 font-inter font-medium mb-4">
            Curate Your Evening
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 leading-tight">
            Pick what{' '}
            <span className="bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400 bg-clip-text text-transparent">
              excites you
            </span>
          </h2>
          <p className="max-w-md mx-auto text-white/30 font-inter font-light text-[15px] leading-relaxed">
            Tap anything that sounds good. Select as many as you want — this is all about what <span className="text-white/50">you</span> feel like tonight.
          </p>
        </motion.div>

        {/* Category pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-inter font-medium transition-all duration-400 ${
                activeCategory === cat
                  ? 'bg-white/[0.08] text-white border border-white/[0.12] shadow-lg shadow-white/[0.02]'
                  : 'text-white/35 border border-white/[0.04] hover:border-white/[0.08] hover:text-white/55 bg-white/[0.015]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-sm">{categoryEmojis[cat]}</span>
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Activity cards grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((activity, i) => {
              const selected = isSelected(activity.id);
              return (
                <motion.button
                  key={activity.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onToggle(activity)}
                  className={`group relative text-left p-5 sm:p-6 rounded-2xl border transition-all duration-400 cursor-pointer ${
                    selected
                      ? 'border-pink-500/30 bg-gradient-to-br from-pink-500/[0.07] to-purple-500/[0.05] shadow-xl shadow-pink-500/[0.04] ring-1 ring-pink-500/10'
                      : 'border-white/[0.04] bg-white/[0.015] hover:border-white/[0.08] hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Check circle */}
                  <div className={`absolute top-4 right-4 w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all duration-300 ${
                    selected
                      ? 'bg-gradient-to-br from-pink-500 to-purple-600 scale-100 shadow-md shadow-pink-500/30'
                      : 'border border-white/[0.08] scale-[0.85] group-hover:scale-100 group-hover:border-white/[0.15]'
                  }`}>
                    {selected && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                        width="10" height="10" viewBox="0 0 12 12" fill="none"
                      >
                        <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    )}
                  </div>

                  {/* Emoji icon */}
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-105`}>
                    {activity.emoji}
                  </div>

                  {/* Text */}
                  <h3 className="font-inter font-semibold text-[15px] text-white/85 mb-1 pr-8 leading-snug">
                    {activity.title}
                  </h3>
                  <p className="text-[13px] text-white/30 font-inter font-light leading-relaxed mb-3">
                    {activity.description}
                  </p>

                  {/* Intensity badge */}
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-inter font-medium uppercase tracking-wider ${
                    activity.intensity === 'gentle'
                      ? 'bg-emerald-500/[0.07] text-emerald-400/60'
                      : activity.intensity === 'moderate'
                      ? 'bg-amber-500/[0.07] text-amber-400/60'
                      : 'bg-red-500/[0.07] text-red-400/60'
                  }`}>
                    {activity.intensity}
                  </span>

                  {/* Hover glow */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${activity.color} opacity-0 group-hover:opacity-30 transition-opacity duration-600 -z-10 blur-2xl`} />
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Selection counter */}
        <AnimatePresence>
          {selectedActivities.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mt-10 text-center"
            >
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.05] backdrop-blur-sm">
                <span className="text-sm">✨</span>
                <span className="text-[13px] text-white/40 font-inter font-light">
                  <span className="text-white/70 font-medium">{selectedActivities.length}</span>
                  {' '}picked for tonight
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
