import { motion } from 'framer-motion';
import { personal } from '../../data/portfolio';

const sizes = {
  sm: 'w-32 h-32 sm:w-36 sm:h-36',
  md: 'w-48 h-48 sm:w-56 sm:h-56',
  lg: 'w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80',
  xl: 'w-72 h-72 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem]',
};

export function ProfileAvatar({ size = 'lg', className = '', showBadge = true }) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Static soft glow — no 3D rotation */}
      <motion.div
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-blue-400/25 via-violet-400/20 to-fuchsia-400/15 blur-3xl"
        animate={{ opacity: [0.6, 0.85, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />
      <div
        className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-blue-500/10 to-violet-500/10"
        aria-hidden
      />

      <div
        className={`relative ${sizes[size]} rounded-[1.75rem] p-[3px] bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 shadow-xl shadow-blue-500/15`}
      >
        <div className="w-full h-full rounded-[1.6rem] overflow-hidden bg-white ring-1 ring-black/5">
          <img
            src={personal.avatar}
            alt={`${personal.name} — ${personal.role}`}
            className="w-full h-full object-cover object-top"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>

      {showBadge && (
        <motion.div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass-strong px-4 py-1.5 rounded-full whitespace-nowrap shadow-md"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <span className="text-xs font-semibold text-theme-primary">{personal.role}</span>
        </motion.div>
      )}
    </motion.div>
  );
}
