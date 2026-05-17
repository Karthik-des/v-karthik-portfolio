import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function MouseGradient() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const move = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden
      animate={{
        background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(59,130,246,0.12), transparent 50%),
          radial-gradient(500px circle at ${100 - pos.x}% ${100 - pos.y}%, rgba(139,92,246,0.1), transparent 50%)`,
      }}
      transition={{ type: 'tween', duration: 0.3 }}
    />
  );
}
