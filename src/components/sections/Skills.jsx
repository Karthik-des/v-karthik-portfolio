import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiReact,
  SiNodedotjs,
  SiSpringboot,
  SiPostgresql,
  SiTailwindcss,
  SiJavascript,
  SiGithub,
} from 'react-icons/si';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { skills } from '../../data/portfolio';
import { useGsapReveal } from '../../hooks/useGsapReveal';

const categoryMeta = {
  frontend: { label: 'Frontend', icon: SiReact, color: '#60a5fa' },
  backend: { label: 'Backend', icon: SiNodedotjs, color: '#34d399' },
  database: { label: 'Database', icon: SiPostgresql, color: '#a78bfa' },
  tools: { label: 'Tools', icon: SiGithub, color: '#f472b6' },
};

const floatingIcons = [SiReact, SiTailwindcss, SiJavascript, SiNodedotjs, SiSpringboot, SiPostgresql];

function SkillBar({ name, level }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="text-xs font-mono text-zinc-500">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            boxShadow: hovered ? '0 0 20px rgba(96,165,250,0.5)' : 'none',
          }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  const revealRef = useGsapReveal();

  return (
    <section id="skills" className="section-padding section-surface relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map((Icon, i) => (
          <motion.div
            key={i}
            className="absolute text-white/5"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity }}
          >
            <Icon size={48 + i * 8} />
          </motion.div>
        ))}
      </div>

      <div ref={revealRef} className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Skills"
          title="Technology arsenal"
          subtitle="A curated stack for building production-grade digital products."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([key, items]) => {
            const meta = categoryMeta[key];
            const Icon = meta.icon;

            return (
              <div key={key} data-reveal>
                <GlassCard className="p-8 glow-border h-full">
                  <div className="flex items-center gap-3 mb-8">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${meta.color}20`, color: meta.color }}
                    >
                      <Icon size={24} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-theme-heading">{meta.label}</h3>
                  </div>
                  <div className="space-y-6">
                    {items.map((skill) => (
                      <SkillBar key={skill.name} {...skill} />
                    ))}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
