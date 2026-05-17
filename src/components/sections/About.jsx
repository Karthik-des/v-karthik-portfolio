import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { ProfileAvatar } from '../ui/ProfileAvatar';
import { stats } from '../../data/portfolio';
import { useGsapReveal } from '../../hooks/useGsapReveal';

function AnimatedStat({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 50, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(value);
  }, [inView, value, motionVal]);

  useEffect(() => {
    return spring.on('change', (v) => setDisplay(Math.round(v)));
  }, [spring]);

  return (
    <motion.div ref={ref}>
      <GlassCard className="p-6 text-center">
        <div className="font-display text-4xl sm:text-5xl font-bold text-gradient-accent">
          {display}
          {suffix}
        </div>
        <p className="mt-2 text-sm text-theme-muted">{label}</p>
      </GlassCard>
    </motion.div>
  );
}

const timeline = [
  {
    year: '2024',
    title: 'Full Stack Foundations',
    desc: 'Learned React, Node.js, and database design end-to-end',
  },
  {
    year: '2025',
    title: 'SaaS Product Builder',
    desc: 'Shipped school management & AI resume platforms as full stack',
  },
  {
    year: '2025',
    title: 'DPC Ride Sharing Intern',
    desc: 'Full stack APIs, PostgreSQL, GPS & real-time systems',
  },
  {
    year: '2025',
    title: 'Scaling as Full Stack Developer',
    desc: 'AI products, enterprise architecture & polished UX',
  },
];

export function About() {
  const revealRef = useGsapReveal();

  return (
    <section id="about" className="section-padding section-surface relative">
      <motion.div ref={revealRef} className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="My Journey"
          title="Full Stack Developer at heart"
          subtitle="From frontend craft to backend systems — I build complete products that scale."
        />

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-12" data-reveal>
          <ProfileAvatar size="md" showBadge={false} />
          <div className="text-center sm:text-left">
            <h3 className="font-display text-2xl font-bold text-theme-heading">V Karthik</h3>
            <p className="text-theme-accent font-medium mt-1">Full Stack Developer</p>
            <p className="text-theme-muted text-sm mt-2 max-w-md">
              Building end-to-end products with React, Node.js, Spring Boot & PostgreSQL.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div data-reveal className="space-y-6 text-theme-secondary text-lg leading-relaxed">
            <p>
              I&apos;m <span className="text-theme-heading font-semibold">V Karthik</span>, a{' '}
              <span className="text-theme-accent font-medium">Full Stack Developer</span> who designs
              and ships complete digital products — from responsive UIs to robust APIs and databases.
            </p>
            <p>
              My journey spans modern frontend experiences with React & Tailwind, scalable backends
              with Node.js and Spring Boot, and data layers with PostgreSQL and MySQL. I focus on
              real-world impact through clean architecture and thoughtful UX.
            </p>
            <p>
              I&apos;m passionate about <span className="text-theme-accent">SaaS architecture</span>,{' '}
              <span className="text-theme-accent-2">AI-powered products</span>, and{' '}
              <span className="text-fuchsia-400">system design</span> — building software that
              performs in production and impresses users.
            </p>
          </div>

          <div
            data-reveal
            className="relative pl-8 border-l border-[var(--border-subtle)] space-y-8"
          >
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                className="relative"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.12 }}
              >
                <div className="absolute -left-[37px] w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]" />
                <span className="text-xs font-mono text-theme-accent">{item.year}</span>
                <h3 className="font-display text-xl font-semibold text-theme-heading mt-1">
                  {item.title}
                </h3>
                <p className="text-theme-muted text-sm mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mt-16">
          {stats.map((stat) => (
            <div key={stat.label} data-reveal>
              <AnimatedStat {...stat} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
