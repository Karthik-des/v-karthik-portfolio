import { motion } from 'framer-motion';
import { HiAcademicCap, HiCloud, HiCodeBracket, HiServerStack } from 'react-icons/hi2';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { certifications } from '../../data/portfolio';
import { useGsapReveal } from '../../hooks/useGsapReveal';

const badgeIcons = {
  fullstack: HiServerStack,
  frontend: HiCodeBracket,
  web: HiAcademicCap,
  cloud: HiCloud,
};

const badgeColors = {
  fullstack: 'from-blue-500 to-cyan-500',
  frontend: 'from-violet-500 to-purple-500',
  web: 'from-emerald-500 to-teal-500',
  cloud: 'from-amber-500 to-orange-500',
};

export function Certifications() {
  const revealRef = useGsapReveal();

  return (
    <section id="certs" className="section-padding section-surface relative">
      <div ref={revealRef} className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Certifications"
          title="Validated expertise"
          subtitle="Credentials that reflect continuous learning and full stack mastery."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => {
            const Icon = badgeIcons[cert.badge] || HiAcademicCap;
            const gradient = badgeColors[cert.badge] || 'from-blue-500 to-violet-500';

            return (
              <motion.div
                key={cert.title}
                data-reveal
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <GlassCard className="p-6 h-full text-center group">
                  <div
                    className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-theme-heading text-sm leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-theme-muted mt-2">{cert.issuer}</p>
                  {cert.issuer.includes('Silver') && (
                    <span className="inline-block mt-3 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-500/20 text-amber-500 border border-amber-500/40">
                      Silver Medal
                    </span>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
