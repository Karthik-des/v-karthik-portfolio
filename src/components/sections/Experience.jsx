import { motion } from 'framer-motion';
import {
  HiAcademicCap,
  HiCloud,
  HiCodeBracket,
  HiServerStack,
  HiBriefcase,
  HiCalendarDays,
  HiMapPin,
  HiWrenchScrewdriver,
  HiCommandLine,
  HiRocketLaunch,
  HiCheckBadge,
} from 'react-icons/hi2';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { experience, certifications } from '../../data/portfolio';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { useTheme } from '../../context/ThemeContext';

const badgeIcons = {
  fullstack: HiServerStack,
  frontend: HiCodeBracket,
  web: HiAcademicCap,
  cloud: HiCloud,
};

const badgeGradients = {
  fullstack: { from: '#3b82f6', to: '#06b6d4' },
  frontend: { from: '#8b5cf6', to: '#a855f7' },
  web: { from: '#10b981', to: '#14b8a6' },
  cloud: { from: '#f59e0b', to: '#f97316' },
};

const highlightIcons = [HiCommandLine, HiWrenchScrewdriver, HiRocketLaunch, HiMapPin, HiCheckBadge];

function TimelineNode({ index, isLight }) {
  const color = isLight ? '#1d4ed8' : '#3b82f6';

  return (
    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 z-20">
      {/* Outer ring */}
      <motion.div
        className="relative w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: isLight ? '#eef1f6' : '#0a0a0f',
          border: `2px solid ${color}`,
          boxShadow: `0 0 20px ${color}40, 0 0 40px ${color}20`,
        }}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
      >
        {/* Inner dot */}
        <motion.div
          className="w-5 h-5 rounded-full"
          style={{ background: color }}
          animate={{
            boxShadow: [
              `0 0 8px ${color}80`,
              `0 0 20px ${color}60`,
              `0 0 8px ${color}80`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Pulse rings */}
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{ borderColor: `${color}40` }}
          animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: `${color}20` }}
          animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
      </motion.div>
    </div>
  );
}

function ExperienceCard({ exp, index, isLight }) {
  const cardBg = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.04)';
  const borderColor = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const headingColor = isLight ? '#0f172a' : '#f4f4f5';
  const secondaryColor = isLight ? '#475569' : '#a1a1aa';
  const accentColor = isLight ? '#1d4ed8' : '#60a5fa';
  const accentColor2 = isLight ? '#7c3aed' : '#a78bfa';
  const tagBg = isLight ? 'rgba(29,78,216,0.08)' : 'rgba(96,165,250,0.1)';
  const tagColor = isLight ? '#1d4ed8' : '#60a5fa';

  const techTags = ['React.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'Git'];

  return (
    <motion.div
      className="relative pb-16 last:pb-0"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      {/* Desktop: left or right */}
      <div className="hidden md:block">
        <div className={`flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
          {/* Card side */}
          <div className="w-[calc(50%-40px)]">
            <motion.div
              className="rounded-2xl p-7 relative overflow-hidden group"
              style={{
                background: cardBg,
                border: `1px solid ${borderColor}`,
                backdropFilter: 'blur(12px)',
              }}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${accentColor}08, transparent 40%)`,
                }}
              />

              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, ${accentColor}, ${accentColor2})`,
                }}
              />

              {/* Period badge */}
              <div className="flex items-center gap-2 mb-4">
                <HiCalendarDays size={14} style={{ color: accentColor }} />
                <span
                  className="text-xs font-mono font-medium px-2.5 py-1 rounded-full"
                  style={{ background: tagBg, color: tagColor }}
                >
                  {exp.period}
                </span>
              </div>

              {/* Role & Company */}
              <h3 className="font-display text-xl font-bold" style={{ color: headingColor }}>
                {exp.role}
              </h3>
              <div className="flex items-center gap-2 mt-1.5">
                <HiBriefcase size={13} style={{ color: accentColor2 }} />
                <span className="text-sm font-medium" style={{ color: accentColor2 }}>
                  {exp.company}
                </span>
              </div>

              {/* Highlights */}
              <ul className="mt-5 space-y-2.5">
                {exp.highlights.map((item, i) => {
                  const HIcon = highlightIcons[i % highlightIcons.length];
                  return (
                    <motion.li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed"
                      style={{ color: secondaryColor }}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <div
                        className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: tagBg }}
                      >
                        <HIcon size={11} style={{ color: tagColor }} />
                      </div>
                      {item}
                    </motion.li>
                  );
                })}
              </ul>

              {/* Tech tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {techTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium"
                    style={{ background: tagBg, color: tagColor }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Center spacer for timeline */}
          <div className="w-20 relative">
            <TimelineNode index={index} isLight={isLight} />
          </div>

          {/* Empty side */}
          <div className="w-[calc(50%-40px)]" />
        </div>
      </div>

      {/* Mobile: full width */}
      <div className="md:hidden relative pl-14">
        <div className="absolute left-0 top-0 z-20">
          <motion.div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: isLight ? '#eef1f6' : '#0a0a0f',
              border: `2px solid ${isLight ? '#1d4ed8' : '#3b82f6'}`,
              boxShadow: `0 0 16px ${isLight ? '#1d4ed8' : '#3b82f6'}40`,
            }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: isLight ? '#1d4ed8' : '#3b82f6' }}
            />
          </motion.div>
        </div>

        <motion.div
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: cardBg,
            border: `1px solid ${borderColor}`,
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{
              background: `linear-gradient(90deg, ${accentColor}, ${accentColor2})`,
            }}
          />

          <div className="flex items-center gap-2 mb-3">
            <HiCalendarDays size={13} style={{ color: accentColor }} />
            <span
              className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full"
              style={{ background: tagBg, color: tagColor }}
            >
              {exp.period}
            </span>
          </div>

          <h3 className="font-display text-lg font-bold" style={{ color: headingColor }}>
            {exp.role}
          </h3>
          <span className="text-sm font-medium" style={{ color: accentColor2 }}>
            {exp.company}
          </span>

          <ul className="mt-4 space-y-2">
            {exp.highlights.map((item, i) => (
              <li
                key={i}
                className="flex gap-2 text-xs leading-relaxed"
                style={{ color: secondaryColor }}
              >
                <span style={{ color: tagColor }}>▸</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[9px] font-mono"
                style={{ background: tagBg, color: tagColor }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CertCard({ cert, index, isLight }) {
  const Icon = badgeIcons[cert.badge] || HiAcademicCap;
  const colors = badgeGradients[cert.badge] || badgeGradients.fullstack;
  const headingColor = isLight ? '#0f172a' : '#f4f4f5';
  const secondaryColor = isLight ? '#64748b' : '#71717a';
  const cardBg = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.04)';
  const borderColor = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const isSilver = cert.issuer.includes('Silver');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.03 }}
    >
      <div
        className="rounded-2xl p-6 h-full relative overflow-hidden group cursor-pointer"
        style={{
          background: cardBg,
          border: `1px solid ${borderColor}`,
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Top gradient accent */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
          }}
        />

        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${colors.from}15, transparent 60%)`,
          }}
        />

        {/* Badge icon */}
        <div className="relative mb-5">
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto relative"
            style={{
              background: `linear-gradient(135deg, ${colors.from}20, ${colors.to}20)`,
              border: `1px solid ${colors.from}30`,
            }}
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5 }}
          >
            <Icon size={28} style={{ color: colors.from }} />

            {/* Shimmer effect */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: `linear-gradient(105deg, transparent 40%, ${colors.from}15 50%, transparent 60%)`,
              }}
            />
          </motion.div>
        </div>

        {/* Title */}
        <h3
          className="font-display font-semibold text-sm leading-snug text-center"
          style={{ color: headingColor }}
        >
          {cert.title}
        </h3>

        {/* Issuer */}
        <p className="text-xs text-center mt-2" style={{ color: secondaryColor }}>
          {cert.issuer}
        </p>

        {/* Silver Medal badge */}
        {isSilver && (
          <motion.div
            className="mt-4 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30">
              <HiCheckBadge size={12} className="text-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                Silver Medal
              </span>
            </div>
          </motion.div>
        )}

        {/* Bottom decorative dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ background: `${colors.from}40` }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const revealRef = useGsapReveal();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const lineColor = isLight ? 'rgba(29,78,216,0.3)' : 'rgba(59,130,246,0.4)';

  return (
    <>
      {/* Experience Section */}
      <section id="experience" className="section-padding section-surface relative">
        <div ref={revealRef} className="max-w-5xl mx-auto relative z-10">
          <SectionHeading
            label="Experience"
            title="Professional journey"
            subtitle="Full stack development with real-world impact — APIs, databases, and product delivery."
          />

          {/* Timeline line */}
          <div className="relative">
            <div
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{
                background: `linear-gradient(180deg, ${lineColor} 0%, transparent 100%)`,
              }}
            />

            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} isLight={isLight} />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certs" className="section-padding section-surface relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading
            label="Certifications"
            title="Validated expertise"
            subtitle="Credentials that reflect continuous learning and full stack mastery."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => (
              <CertCard key={cert.title} cert={cert} index={i} isLight={isLight} />
            ))}
          </div>

          {/* Bottom accent */}
          <motion.div
            className="mt-16 h-px w-full"
            style={{
              background: isLight
                ? 'linear-gradient(90deg, transparent, rgba(29,78,216,0.2), rgba(124,58,237,0.2), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(96,165,250,0.3), rgba(167,139,250,0.3), transparent)',
            }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          />
        </div>
      </section>
    </>
  );
}
