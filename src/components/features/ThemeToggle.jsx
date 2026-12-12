import { motion } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi2';
import { useTheme } from '../../context/ThemeContext';
import { useApp } from '../../context/AppContext';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const { modalOpen } = useApp();

  if (modalOpen) return null;

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-[160] w-11 h-11 glass rounded-full flex items-center justify-center text-theme-muted hover:text-theme-heading transition-colors cursor-pointer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
    </motion.button>
  );
}
