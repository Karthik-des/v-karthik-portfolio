import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { commandItems, personal } from '../../data/portfolio';
import { scrollToSection } from '../../utils/scroll';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';

export function CommandPalette() {
  const { commandOpen, closeCommand, openCommand } = useApp();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState('');

  const filtered = commandItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const execute = useCallback(
    (item) => {
      if (item.action === 'theme') toggleTheme();
      else if (item.action === 'resume') window.open(personal.resumeUrl, '_blank');
      else scrollToSection(item.id);
      closeCommand();
      setQuery('');
    },
    [closeCommand, toggleTheme]
  );

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommand();
      }
      if (e.key === 'Escape') closeCommand();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [closeCommand, openCommand]);

  return (
    <AnimatePresence>
      {commandOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[400] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCommand}
          />
          <motion.div
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[401] w-full max-w-lg mx-4 glass-strong rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            role="dialog"
            aria-label="Command palette"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <HiMagnifyingGlass className="text-zinc-500 w-5 h-5" />
              <input
                autoFocus
                type="text"
                placeholder="Search commands..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white placeholder:text-zinc-500"
                data-lenis-prevent
              />
              <kbd className="text-xs text-zinc-500 glass px-2 py-0.5 rounded">ESC</kbd>
            </div>
            <ul className="max-h-64 overflow-y-auto py-2" data-lenis-prevent>
              {filtered.map((item) => (
                <li key={item.id + (item.action || '')}>
                  <button
                    type="button"
                    onClick={() => execute(item)}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-left text-zinc-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <kbd className="text-xs text-zinc-500">{item.shortcut}</kbd>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
