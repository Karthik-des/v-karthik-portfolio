import { motion } from 'framer-motion';
import { useMagnetic } from '../../hooks/useMagnetic';

export function MagneticButton({
  children,
  className = '',
  variant = 'primary',
  href,
  onClick,
  ...props
}) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic(0.25);

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40',
    secondary:
      'glass text-theme-heading hover:opacity-90 border border-[var(--border-subtle)]',
    ghost: 'text-theme-secondary hover:text-theme-heading hover:bg-black/5',
  };

  const base =
    'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 cursor-pointer';

  const content = (
    <motion.span
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`${base} ${variants[variant]} ${className}`}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="border-0 bg-transparent p-0 cursor-pointer">
      {content}
    </button>
  );
}
