import { motion } from 'framer-motion';

export function LightBeams() {
  return (
    <motion.div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden>
      <div className="absolute -top-1/2 left-1/4 w-[1px] h-[150%] bg-gradient-to-b from-transparent via-blue-500/20 to-transparent rotate-[25deg] blur-sm" />
      <div className="absolute -top-1/2 right-1/3 w-[1px] h-[150%] bg-gradient-to-b from-transparent via-violet-500/15 to-transparent -rotate-[15deg] blur-sm" />
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-violet-600/10 rounded-full blur-[100px]"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
      />
    </motion.div>
  );
}
