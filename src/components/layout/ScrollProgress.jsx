import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [percent, setPercent] = useState(0);
  const { modalOpen } = useApp();

  useEffect(() => {
    return scrollYProgress.on('change', (v) => setPercent(Math.round(v * 100)));
  }, [scrollYProgress]);

  if (modalOpen) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 origin-left z-[200]"
        style={{ scaleX }}
      />
      <div className="fixed bottom-6 right-6 z-[150] glass rounded-full px-3 py-1.5 text-xs font-mono text-zinc-400 hidden sm:block">
        {percent}%
      </div>
    </>
  );
}
