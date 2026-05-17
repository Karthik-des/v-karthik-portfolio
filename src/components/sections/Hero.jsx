import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiArrowDownTray, HiArrowRight } from 'react-icons/hi2';
import { personal, techStack } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { ProfileAvatar } from '../ui/ProfileAvatar';
import { scrollToSection } from '../../utils/scroll';

export function Hero() {
  const [techIndex, setTechIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTechIndex((i) => (i + 1) % techStack.length), 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding overflow-hidden"
    >
      <motion.div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-sm font-medium text-theme-secondary">
                Open to opportunities
              </span>
            </motion.div>

            <motion.p
              className="text-sm font-medium uppercase tracking-[0.2em] text-theme-muted mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              Hello, I&apos;m
            </motion.p>

            <div className="overflow-hidden">
              <motion.h1
                className="font-display text-5xl sm:text-7xl lg:text-7xl xl:text-8xl font-bold tracking-tight"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
              >
                <span className="block text-gradient">{personal.name}</span>
              </motion.h1>
            </div>

            <motion.div
              className="mt-4 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="font-display text-2xl sm:text-4xl lg:text-4xl font-semibold text-theme-secondary">
                {personal.role}
              </h2>
            </motion.div>

            <motion.p
              className="mt-6 text-lg sm:text-xl text-theme-secondary max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              {personal.tagline}
            </motion.p>

            <motion.div
              className="mt-6 flex items-center gap-2 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="text-theme-muted">Tech focus</span>
              <span className="text-theme-muted/50">·</span>
              <motion.span
                key={techIndex}
                className="font-medium text-theme-accent"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {techStack[techIndex]}
              </motion.span>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95 }}
            >
              <MagneticButton
                variant="primary"
                onClick={() => scrollToSection('projects')}
              >
                View Projects <HiArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton variant="secondary" href={personal.resumeUrl}>
                <HiArrowDownTray className="w-4 h-4" /> Download Resume
              </MagneticButton>
              <MagneticButton variant="ghost" onClick={() => scrollToSection('contact')}>
                Contact Me
              </MagneticButton>
            </motion.div>

            <motion.div
              className="mt-12 flex gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              {[
                { icon: FaGithub, href: personal.github, label: 'GitHub' },
                { icon: FaLinkedin, href: personal.linkedin, label: 'LinkedIn' },
                { icon: FaEnvelope, href: `mailto:${personal.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 glass rounded-full flex items-center justify-center text-theme-muted hover:text-theme-heading hover:border-blue-500/40 transition-all hover:scale-105"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="flex justify-center lg:justify-end order-first lg:order-last pb-4 lg:pb-0"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <ProfileAvatar size="xl" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-theme-muted pointer-events-none"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* <span className="text-[10px] tracking-[0.25em] uppercase font-medium">Scroll</span> */}
        <div className="w-px h-10 bg-gradient-to-b from-blue-500/40 to-transparent" />
      </motion.div>
    </section>
  );
}
