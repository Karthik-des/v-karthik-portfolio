import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { experience } from '../../data/portfolio';
import { useGsapReveal } from '../../hooks/useGsapReveal';

export function Experience() {
  const revealRef = useGsapReveal();

  return (
    <section id="experience" className="section-padding section-surface relative">
      <div ref={revealRef} className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          subtitle="Full stack development with real-world impact — APIs, databases, and product delivery."
        />

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-violet-500/40 to-transparent" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              data-reveal
              className="relative pl-16 pb-16 last:pb-0"
              initial={{ opacity: 1, x: 0 }}
            >
              <div className="absolute left-4 w-5 h-5 rounded-full bg-[var(--page-bg-soft)] border-2 border-blue-500 shadow-[0_0_24px_rgba(59,130,246,0.5)] z-10">
                <div className="absolute inset-1 rounded-full bg-blue-500" />
              </div>

              <div className="glass rounded-2xl p-8 glow-border">
                <span className="text-xs font-mono text-theme-accent font-medium">{exp.period}</span>
                <h3 className="font-display text-2xl font-bold text-theme-heading mt-2">
                  {exp.role}
                </h3>
                <p className="text-theme-accent-2 font-medium">{exp.company}</p>

                <ul className="mt-6 space-y-3">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-theme-secondary text-sm leading-relaxed"
                    >
                      <span className="text-theme-accent mt-1.5 shrink-0 font-bold">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
