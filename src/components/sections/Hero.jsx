import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiArrowDownTray, HiArrowRight, HiBolt, HiCodeBracket, HiGlobeAlt } from 'react-icons/hi2';
import { personal, techStack } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { ProfileAvatar } from '../ui/ProfileAvatar';
import { scrollToSection } from '../../utils/scroll';

function AnimatedName({ name }) {
  const letters = name.split('');

  return (
    <span className="block">
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block text-gradient"
          initial={{ y: 100, opacity: 0, rotateX: -90 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.3 + i * 0.06,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          style={{ transformOrigin: 'bottom' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  );
}

function HighlightBadge({ icon: Icon, text, color, delay }) {
  return (
    <motion.div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full"
      style={{
        background: `${color}12`,
        border: `1px solid ${color}25`,
      }}
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
    >
      <Icon size={14} style={{ color }} />
      <span className="text-xs font-medium" style={{ color }}>{text}</span>
    </motion.div>
  );
}

function TechRotator() {
  const [techIndex, setTechIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTechIndex((i) => (i + 1) % techStack.length), 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-theme-muted">Built with</span>
      <span className="text-theme-muted/50">·</span>
      <div className="relative h-6 overflow-hidden">
        <motion.span
          key={techIndex}
          className="absolute font-medium text-theme-accent whitespace-nowrap"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          {techStack[techIndex]}
        </motion.span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section-padding overflow-hidden"
    >
      <motion.div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <div>
            {/* Status badge */}
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-sm font-medium text-theme-secondary">
                {personal.status}
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              className="text-sm font-medium uppercase tracking-[0.2em] text-theme-muted mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hello, I&apos;m
            </motion.p>

            {/* Name — letter by letter */}
            <div className="overflow-hidden pb-2">
              <h1 className="font-display text-5xl sm:text-7xl lg:text-7xl xl:text-8xl font-bold tracking-tight">
                <AnimatedName name={personal.name} />
              </h1>
            </div>

            {/* Role */}
            <motion.div
              className="mt-4 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <h2 className="font-display text-2xl sm:text-4xl lg:text-4xl font-semibold text-theme-secondary">
                {personal.role}
              </h2>
            </motion.div>

            {/* Highlight badges */}
            <motion.div
              className="mt-6 flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
            >
              <HighlightBadge
                icon={HiBolt}
                text="Actively Looking for Full-Time Roles"
                color="#f59e0b"
                delay={0.9}
              />
              <HighlightBadge
                icon={HiCodeBracket}
                text="Freelancing · 1.5+ Yrs Client Work"
                color="#3b82f6"
                delay={1.0}
              />
              <HighlightBadge
                icon={HiGlobeAlt}
                text="12+ Projects Delivered"
                color="#10b981"
                delay={1.1}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="mt-6 text-lg sm:text-xl text-theme-secondary max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              {personal.tagline}
            </motion.p>

            {/* Tech rotator */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              <TechRotator />
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15 }}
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

            {/* Social links */}
            <motion.div
              className="mt-12 flex gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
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

          {/* Avatar */}
          <motion.div
            className="flex justify-center lg:justify-end order-first lg:order-last pb-4 lg:pb-0"
            initial={{ opacity: 0, scale: 0.8, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <ProfileAvatar size="xl" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
