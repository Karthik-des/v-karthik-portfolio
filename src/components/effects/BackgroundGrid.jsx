import { motion } from 'framer-motion';

export function BackgroundGrid() {
  return (
    <motion.div
      className="fixed inset-0 z-0 grid-bg opacity-40"
      aria-hidden
      animate={{ backgroundPosition: ['0px 0px', '60px 60px'] }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
    />
  );
}
