import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiHome,
  HiUser,
  HiCodeBracket,
  HiBriefcase,
  HiAcademicCap,
  HiEnvelope,
  HiCommandLine,
} from 'react-icons/hi2';
import { navLinks } from '../../data/portfolio';
import { scrollToSection } from '../../utils/scroll';
import { useApp } from '../../context/AppContext';

const icons = {
  hero: HiHome,
  about: HiUser,
  skills: HiCodeBracket,
  projects: HiBriefcase,
  experience: HiBriefcase,
  certs: HiAcademicCap,
  contact: HiEnvelope,
};

export function DockNav() {
  const [active, setActive] = useState('hero');
  const { openCommand, modalOpen } = useApp();

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.35, rootMargin: '-20% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  if (modalOpen) return null;

  return (
    <motion.nav
      className="fixed bottom-2 left-1/2 -translate-x-1/2 z-[180] glass-strong rounded-2xl px-1.5 py-1.5 flex items-center gap-0.5 shadow-xl shadow-black/30 w-auto pb-[env(safe-area-inset-bottom)]"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring' }}
      aria-label="Section navigation"
    >
      {navLinks.map((link) => {
        const Icon = icons[link.id] || HiHome;
        const isActive = active === link.id;
        return (
          <button
            key={link.id}
            type="button"
            onClick={() => scrollToSection(link.id)}
            className="relative p-2 sm:p-3 rounded-xl transition-colors group cursor-pointer flex-shrink-0"
            aria-label={link.label}
            aria-current={isActive ? 'true' : undefined}
          >
            <AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="dock-active"
                  className="absolute inset-0 bg-white/10 rounded-xl"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </AnimatePresence>
            <Icon
              className={`relative z-10 w-4 h-4 sm:w-5 sm:h-5 transition-colors ${isActive ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'}`}
            />
          </button>
        );
      })}
      <div className="w-px h-5 sm:h-6 bg-white/10 mx-0.5 sm:mx-1 flex-shrink-0" />
      <button
        type="button"
        onClick={openCommand}
        className="p-2 sm:p-3 rounded-xl text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition-colors cursor-pointer flex-shrink-0"
        aria-label="Open command palette"
      >
        <HiCommandLine className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </motion.nav>
  );
}
