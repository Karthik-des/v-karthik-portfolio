import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowTopRightOnSquare, HiXMark } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { projects } from '../../data/portfolio';
import { useApp } from '../../context/AppContext';
import { useGsapReveal } from '../../hooks/useGsapReveal';

const filters = ['all', 'saas', 'mobile', 'enterprise'];

function getCategory(id) {
  if (id.includes('ride') || id.includes('dpc')) return 'mobile';
  if (id.includes('school') || id.includes('resume')) return 'saas';
  return 'enterprise';
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-strong rounded-3xl p-8"
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 40 }}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-400 hover:text-white"
          aria-label="Close"
        >
          <HiXMark className="w-6 h-6" />
        </button>

        <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
          Case Study
        </span>
        <h3 className="font-display text-3xl font-bold text-white mt-2">{project.title}</h3>
        <p className="text-zinc-400 mt-2">{project.subtitle}</p>
        <p className="text-zinc-300 mt-6 leading-relaxed">{project.description}</p>

        <div className={`mt-8 h-48 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center border border-white/10`}>
          <span className="font-display text-6xl font-bold opacity-20">{project.title[0]}</span>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {Object.entries(project.metrics).map(([key, val]) => (
            <div key={key} className="glass rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-gradient-accent">{val}</div>
              <div className="text-xs text-zinc-500 uppercase mt-1">{key}</div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h4 className="font-semibold text-white mb-3">Key Features</h4>
          <ul className="grid sm:grid-cols-2 gap-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 text-xs rounded-full glass text-zinc-300">
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 text-blue-400 hover:text-blue-300"
        >
          <FaGithub /> View on GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.article
      layout
      data-reveal
      className="group cursor-pointer"
      onClick={() => onOpen(project)}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <GlassCard className="overflow-hidden h-full glow-border">
        <div
          className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <span
              className="font-display text-7xl font-bold opacity-30"
              style={{ color: project.accent }}
            >
              {project.title.charAt(0)}
            </span>
          </motion.div>
          <motion.div
            className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <HiArrowTopRightOnSquare className="w-5 h-5 text-white" />
          </motion.div>
        </div>

        <div className="p-6">
          <span className="text-xs text-zinc-500 font-mono">0{index + 1}</span>
          <h3 className="font-display text-xl font-bold text-white mt-1 group-hover:text-gradient transition-all">
            {project.title}
          </h3>
          <p className="text-sm text-zinc-500 mt-1">{project.subtitle}</p>
          <p className="text-zinc-400 text-sm mt-3 line-clamp-2">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-zinc-400"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex gap-4">
            {Object.entries(project.metrics)
              .slice(0, 2)
              .map(([k, v]) => (
                <div key={k}>
                  <span className="text-lg font-bold text-white">{v}</span>
                  <span className="text-xs text-zinc-500 ml-1 uppercase">{k}</span>
                </div>
              ))}
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export function Projects() {
  const revealRef = useGsapReveal();
  const { projectFilter, setProjectFilter, setModalOpen } = useApp();
  const [selected, setSelected] = useState(null);

  const handleOpen = (project) => {
    setSelected(project);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
    if (window.lenis) window.lenis.stop();
  };

  const handleClose = () => {
    setSelected(null);
    setModalOpen(false);
    document.body.style.overflow = '';
    if (window.lenis) window.lenis.start();
  };

  const filtered =
    projectFilter === 'all'
      ? projects
      : projects.filter((p) => getCategory(p.id) === projectFilter);

  return (
    <section id="projects" className="section-padding section-surface relative">
      <div ref={revealRef} className="max-w-7xl mx-auto">
        <SectionHeading
          label="Projects"
          title="Products that ship impact"
          subtitle="Startup-grade builds — from AI SaaS to real-time mobility platforms."
        />

        <div data-reveal className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setProjectFilter(f)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-all ${
                projectFilter === f
                  ? 'bg-white text-black font-medium'
                  : 'glass text-zinc-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={handleOpen}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={handleClose} />
        )}
      </AnimatePresence>
    </section>
  );
}
