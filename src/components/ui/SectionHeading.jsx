import { motion } from 'framer-motion';

export function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-16 max-w-3xl">
      <motion.span
        className="inline-block font-display text-xs font-semibold uppercase tracking-[0.3em] text-theme-accent mb-4"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        {label}
      </motion.span>
      <motion.h2
        className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient leading-tight"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 0.1 }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="mt-4 text-lg text-theme-secondary leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
