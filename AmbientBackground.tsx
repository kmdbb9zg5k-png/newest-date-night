import { motion } from 'framer-motion';

export default function AmbientBackground({ scrollY }: { scrollY: number }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div
        className="absolute w-[900px] h-[900px] rounded-full opacity-[0.06]"
        style={{
          background: 'radial-gradient(circle, #db2777 0%, transparent 65%)',
          top: '-300px',
          right: '-300px',
          y: scrollY * 0.08,
        }}
        animate={{ scale: [1, 1.08, 1], x: [0, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full opacity-[0.04]"
        style={{
          background: 'radial-gradient(circle, #7c3aed 0%, transparent 65%)',
          bottom: '10%',
          left: '-200px',
          y: scrollY * -0.04,
        }}
        animate={{ scale: [1, 1.12, 1], y: [0, -30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-[0.035]"
        style={{
          background: 'radial-gradient(circle, #ec4899 0%, transparent 65%)',
          top: '40%',
          left: '50%',
          y: scrollY * 0.06,
        }}
        animate={{ scale: [1, 1.15, 1], x: [0, -15, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Subtle grain */}
      <div
        className="absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
