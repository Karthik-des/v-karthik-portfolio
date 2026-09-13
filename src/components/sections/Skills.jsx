import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiSpringboot,
  SiExpress,
  SiLaravel,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiLinux,
  SiRedux,
  SiPostman,
  SiPython,
  SiPhp,
  SiHtml5,
  SiOpenjdk,
} from 'react-icons/si';
import { SectionHeading } from '../ui/SectionHeading';
import { skills } from '../../data/portfolio';
import { useGsapReveal } from '../../hooks/useGsapReveal';
import { useTheme } from '../../context/ThemeContext';

const iconMap = {
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  'React Native': SiReact,
  'Tailwind CSS': SiTailwindcss,
  'Bootstrap': null,
  'Redux': SiRedux,
  'JavaScript': SiJavascript,
  'TypeScript': SiTypescript,
  'Java': SiOpenjdk,
  'Python': SiPython,
  'PHP': SiPhp,
  'HTML5': SiHtml5,
  'CSS3': null,
  'SQL': null,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'Spring Boot': SiSpringboot,
  'Hibernate': null,
  'Laravel': SiLaravel,
  'REST APIs': null,
  'MySQL': SiMysql,
  'PostgreSQL': SiPostgresql,
  'Git': SiGit,
  'Linux': SiLinux,
  'VS Code': null,
  'IntelliJ IDEA': null,
  'Postman': SiPostman,
};

const categoryMeta = {
  languages: { label: 'Languages', color: '#e11d7c' },
  frontend: { label: 'Frontend', color: '#2563eb' },
  backend: { label: 'Backend', color: '#059669' },
  database: { label: 'Database', color: '#7c3aed' },
  devops: { label: 'Tools & DevOps', color: '#d97706' },
};

const categoryMetaLight = {
  languages: { label: 'Languages', color: '#be185d' },
  frontend: { label: 'Frontend', color: '#1d4ed8' },
  backend: { label: 'Backend', color: '#047857' },
  database: { label: 'Database', color: '#6d28d9' },
  devops: { label: 'Tools & DevOps', color: '#b45309' },
};

const allCategories = ['all', ...Object.keys(skills)];

function SkillOrb({ skill, color, index, isLight }) {
  const [hovered, setHovered] = useState(false);
  const Icon = iconMap[skill.name];
  const radius = 52;
  const stroke = 5;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  const iconColor = isLight ? '#1e293b' : 'rgba(255,255,255,0.85)';
  const iconColorHover = color;
  const ringBg = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const centerBg = isLight
    ? 'radial-gradient(circle, rgba(0,0,0,0.04) 0%, transparent 100%)'
    : 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 100%)';
  const centerBgHover = `radial-gradient(circle, ${color}18 0%, ${color}05 100%)`;
  const levelBg = isLight ? `${color}15` : `${color}20`;
  const levelBorder = isLight ? `${color}30` : `${color}40`;

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.7, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="relative cursor-pointer"
        whileHover={{ scale: 1.12, y: -6 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      >
        {/* Outer glow on hover */}
        <div
          className="absolute inset-[-10px] rounded-full transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle, ${color}25 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* SVG Ring */}
        <svg width={128} height={128} className="relative z-10 -rotate-90">
          <circle
            cx={64}
            cy={64}
            r={radius}
            fill="none"
            stroke={ringBg}
            strokeWidth={stroke}
          />
          <motion.circle
            cx={64}
            cy={64}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: index * 0.04 }}
            style={{
              filter: `drop-shadow(0 0 8px ${color}80)`,
            }}
          />
        </svg>

        {/* Icon center */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: hovered ? centerBgHover : centerBg,
            }}
          >
            {Icon ? (
              <Icon
                size={36}
                className="transition-all duration-300"
                style={{
                  color: hovered ? iconColorHover : iconColor,
                  filter: hovered ? `drop-shadow(0 0 12px ${color})` : 'none',
                }}
              />
            ) : (
              <span
                className="text-lg font-mono font-bold transition-all duration-300"
                style={{
                  color: hovered ? iconColorHover : iconColor,
                  textShadow: hovered ? `0 0 12px ${color}` : 'none',
                }}
              >
                {skill.name.split(' ').map(w => w[0]).join('')}
              </span>
            )}
          </div>
        </div>

        {/* Pulse ring on hover */}
        {hovered && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full border-2 z-30"
              style={{ borderColor: `${color}60` }}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 1.25 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border z-30"
              style={{ borderColor: `${color}30` }}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 1.4 }}
              transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
            />
          </>
        )}

        {/* Level badge */}
        <div
          className="absolute left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold z-30 whitespace-nowrap"
          style={{
            bottom: '-14px',
            background: levelBg,
            color: color,
            border: `1px solid ${levelBorder}`,
            boxShadow: `0 0 12px ${color}25`,
          }}
        >
          {skill.level}%
        </div>
      </motion.div>

      <span
        className="mt-6 text-sm font-medium text-center max-w-[100px] leading-tight"
        style={{ color: isLight ? '#334155' : '#d4d4d8' }}
      >
        {skill.name}
      </span>
    </motion.div>
  );
}

function SkillCard({ skill, color, index, isLight }) {
  const [hovered, setHovered] = useState(false);
  const Icon = iconMap[skill.name];
  const iconColor = isLight ? '#475569' : 'rgba(255,255,255,0.5)';
  const textColor = isLight ? '#1e293b' : '#d4d4d8';
  const barBg = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.05)';
  const mutedColor = isLight ? '#94a3b8' : '#52525b';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="glass rounded-xl p-4 flex items-center gap-4 cursor-pointer overflow-hidden relative"
        whileHover={{ x: 8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, ${color}10 0%, transparent 100%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        <div
          className="relative w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
          style={{
            background: hovered ? `${color}18` : (isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)'),
          }}
        >
          {Icon ? (
            <Icon
              size={22}
              style={{
                color: hovered ? color : iconColor,
                transition: 'all 0.3s',
              }}
            />
          ) : (
            <span
              className="text-xs font-mono font-bold"
              style={{ color: hovered ? color : iconColor }}
            >
              {skill.name.split(' ').map(w => w[0]).join('')}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 relative z-10">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium" style={{ color: textColor }}>
              {skill.name}
            </span>
            <span className="text-xs font-mono font-bold" style={{ color }}>
              {skill.level}%
            </span>
          </div>

          <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: barBg }}>
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${color}, ${color}cc)`,
                boxShadow: `0 0 10px ${color}50`,
              }}
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: index * 0.04 }}
            />
          </div>

          {skill.since && (
            <span className="text-[10px] mt-1 block" style={{ color: mutedColor }}>
              Since {skill.since}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function FloatingIcons({ isLight }) {
  const icons = useMemo(() => [
    SiReact, SiJavascript, SiNodedotjs, SiSpringboot, SiPostgresql,
    SiTailwindcss, SiTypescript, SiNextdotjs, SiGit, SiMysql,
  ], []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${8 + (i * 9.5) % 85}%`,
            top: `${10 + (i * 17) % 80}%`,
          }}
          animate={{
            y: [0, -12 - (i % 3) * 4, 0],
            x: [0, (i % 2 === 0 ? 6 : -6), 0],
          }}
          transition={{
            duration: 6 + i * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Icon
            size={18 + (i % 3) * 6}
            style={{ color: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)' }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function StatsBar({ isLight }) {
  const stats = [
    { label: 'Technologies', value: '30+' },
    { label: 'Years Coding', value: '4+' },
    { label: 'Projects', value: '12+' },
    { label: 'Frameworks', value: '8+' },
  ];

  return (
    <motion.div
      className="flex flex-wrap justify-center gap-8 md:gap-16 mb-14"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <div
            className="text-4xl md:text-5xl font-display font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: isLight
                ? 'linear-gradient(135deg, #1d4ed8, #7c3aed, #059669)'
                : 'linear-gradient(135deg, #60a5fa, #a78bfa, #34d399)',
            }}
          >
            {stat.value}
          </div>
          <div
            className="text-xs mt-1 uppercase tracking-wider"
            style={{ color: isLight ? '#64748b' : '#71717a' }}
          >
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function Skills() {
  const revealRef = useGsapReveal();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState('orbs');

  const meta = isLight ? categoryMetaLight : categoryMeta;

  const pillActiveBg = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const pillActiveBorder = isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)';
  const pillInactiveBg = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)';
  const pillInactiveColor = isLight ? '#64748b' : 'rgba(255,255,255,0.5)';
  const toggleBg = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
  const toggleActiveBg = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const toggleActiveColor = isLight ? '#0f172a' : '#ffffff';
  const toggleInactiveColor = isLight ? '#94a3b8' : '#52525b';

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') {
      return Object.entries(skills).flatMap(([cat, items]) =>
        items.map((skill) => ({ ...skill, category: cat }))
      );
    }
    return (skills[activeCategory] || []).map((skill) => ({
      ...skill,
      category: activeCategory,
    }));
  }, [activeCategory]);

  return (
    <section id="skills" className="section-padding section-surface relative overflow-hidden">
      <FloatingIcons isLight={isLight} />

      <div ref={revealRef} className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Skills"
          title="Technology arsenal"
          subtitle="A curated stack for building production-grade digital products."
        />

        <StatsBar isLight={isLight} />

        {/* Filters + view toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {allCategories.map((cat) => {
              const catMeta = meta[cat];
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 rounded-full text-sm font-medium capitalize transition-all"
                  style={{
                    background: isActive
                      ? (catMeta ? `${catMeta.color}18` : pillActiveBg)
                      : pillInactiveBg,
                    color: isActive
                      ? (catMeta?.color || toggleActiveColor)
                      : pillInactiveColor,
                    border: `1px solid ${isActive
                      ? (catMeta ? `${catMeta.color}35` : pillActiveBorder)
                      : 'transparent'}`,
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {cat === 'all' ? 'All Skills' : (catMeta?.label || cat)}
                </motion.button>
              );
            })}
          </div>

          <div
            className="flex items-center gap-1 rounded-lg p-1"
            style={{ background: toggleBg }}
          >
            <button
              type="button"
              onClick={() => setViewMode('orbs')}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{
                background: viewMode === 'orbs' ? toggleActiveBg : 'transparent',
                color: viewMode === 'orbs' ? toggleActiveColor : toggleInactiveColor,
              }}
            >
              Orbs
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={{
                background: viewMode === 'list' ? toggleActiveBg : 'transparent',
                color: viewMode === 'list' ? toggleActiveColor : toggleInactiveColor,
              }}
            >
              List
            </button>
          </div>
        </div>

        {/* Skills display */}
        <AnimatePresence mode="wait">
          {viewMode === 'orbs' ? (
            <motion.div
              key="orbs"
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-x-6 gap-y-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredSkills.map((skill, i) => (
                <SkillOrb
                  key={skill.name}
                  skill={skill}
                  color={meta[skill.category]?.color || '#60a5fa'}
                  index={i}
                  isLight={isLight}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              className="grid md:grid-cols-2 gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredSkills.map((skill, i) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  color={meta[skill.category]?.color || '#60a5fa'}
                  index={i}
                  isLight={isLight}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="mt-16 h-px w-full"
          style={{
            background: isLight
              ? 'linear-gradient(90deg, transparent, rgba(29,78,216,0.2), rgba(124,58,237,0.2), rgba(5,150,105,0.2), transparent)'
              : 'linear-gradient(90deg, transparent, rgba(96,165,250,0.3), rgba(167,139,250,0.3), rgba(52,211,153,0.3), transparent)',
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />
      </div>
    </section>
  );
}
