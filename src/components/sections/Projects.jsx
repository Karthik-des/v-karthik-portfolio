import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowTopRightOnSquare, HiXMark } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { projects } from '../../data/portfolio';
import { useApp } from '../../context/AppContext';
import { useGsapReveal } from '../../hooks/useGsapReveal';

const filters = ['all', 'saas', 'mobile', 'enterprise'];

function getCategory(project) {
  return project.category || 'enterprise';
}

function ProjectMedia({ src, alt, isActive }) {
  const isVideo = src?.endsWith('.mp4') || src?.endsWith('.webm') || src?.endsWith('.mov');
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && isVideo) {
      if (isActive) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive, isVideo]);

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover"
      loading="lazy"
    />
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const stages = [
    { key: 'idea', label: 'IDEA', desc: project.idea },
    { key: 'think', label: 'THINK', desc: project.think },
    { key: 'design', label: 'DESIGN', desc: project.design },
    { key: 'engineer', label: 'ENGINEER', desc: project.engineer },
    { key: 'ship', label: 'SHIP', desc: project.ship },
  ];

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
          Build Process
        </span>
        <h3 className="font-display text-3xl font-bold text-white mt-2">{project.title}</h3>
        <p className="text-zinc-400 mt-2">{project.subtitle}</p>

        {/* Project image */}
        <div className="mt-6 rounded-2xl overflow-hidden border border-white/10 aspect-video bg-zinc-900">
          <ProjectMedia
            src={project.image}
            alt={project.title}
            isActive={true}
          />
        </div>

        <p className="text-zinc-300 mt-6 leading-relaxed">{project.description}</p>

        {/* Build stages */}
        <div className="mt-8 space-y-6">
          {stages.map((stage) => (
            <div key={stage.key}>
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                {stage.label}
              </span>
              <p className="text-zinc-400 mt-2 text-sm leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 text-xs rounded-full glass text-zinc-300">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-medium text-sm rounded-lg hover:bg-zinc-200 transition-colors"
            >
              <HiArrowTopRightOnSquare className="w-4 h-4" />
              Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 glass text-zinc-300 font-medium text-sm rounded-lg hover:text-white transition-colors"
            >
              <FaGithub className="w-4 h-4" />
              GitHub
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onOpen, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      layout
      data-reveal
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpen(project)}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <GlassCard className="overflow-hidden h-full glow-border">
        {/* Project image */}
        <div className="h-56 relative overflow-hidden bg-zinc-900">
          <ProjectMedia
            src={project.image}
            alt={project.title}
            isActive={isHovered}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Live badge */}
          {project.demo && (
            <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase">Live</span>
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-4 right-4">
            <span className="text-[10px] px-2.5 py-1 rounded-full glass text-zinc-300 uppercase font-mono">
              {project.category}
            </span>
          </div>

          {/* Arrow icon on hover */}
          <motion.div
            className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <HiArrowTopRightOnSquare className="w-5 h-5 text-black" />
            </div>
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
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-zinc-400"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex gap-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <HiArrowTopRightOnSquare className="w-3.5 h-3.5" />
                Live Demo
              </a>
            )}
            <button
              type="button"
              className="text-xs text-zinc-500 hover:text-white flex items-center gap-1"
            >
              View Build &rarr;
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export function Projects() {
  const revealRef = useGsapReveal();
  const { projectFilter, setProjectFilter } = useApp();
  const [selected, setSelected] = useState(null);

  const filtered =
    projectFilter === 'all'
      ? projects
      : projects.filter((p) => getCategory(p) === projectFilter);

  return (
    <section id="projects" className="section-padding section-surface relative">
      <div ref={revealRef} className="max-w-7xl mx-auto">
        <SectionHeading
          label="Projects"
          title="Products that ship impact"
          subtitle="Real projects with live demos — from e-commerce to mobile apps."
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
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
