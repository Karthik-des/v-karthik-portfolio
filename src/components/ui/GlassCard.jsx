import { motion } from 'framer-motion';
import { useSpotlight } from '../../hooks/useSpotlight';

export function GlassCard({ children, className = '', hover = true, ...props }) {
  const onMouseMove = useSpotlight();

  return (
    <motion.div
      className={`glass rounded-2xl spotlight-card ${hover ? 'transition-transform duration-500 hover:scale-[1.02]' : ''} ${className}`}
      onMouseMove={hover ? onMouseMove : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
