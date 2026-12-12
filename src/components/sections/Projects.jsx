import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowTopRightOnSquare, HiXMark, HiSparkles, HiCpuChip } from 'react-icons/hi2';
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
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      loading="lazy"
    />
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const [activeImage, setActiveImage] = useState(project.image);

  useEffect(() => {
    setActiveImage(project.image);
  }, [project]);

  const stages = [
    { key: 'idea', label: '01 / Concept & Requirements', desc: project.idea },
    { key: 'think', label: '02 / Architecture & Strategy', desc: project.think },
    { key: 'design', label: '03 / UI/UX Experience', desc: project.design },
    { key: 'engineer', label: '04 / Full-Stack Engineering', desc: project.engineer },
    { key: 'ship', label: '05 / Production & Deployment', desc: project.ship },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop with smooth blur */}
      <motion.div
        className="absolute inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-xl"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Theme-aware Professional Modal Box */}
      <motion.div
        className="relative w-full max-w-4xl max-h-[85vh] md:max-h-[90vh] overflow-y-auto glass-strong rounded-3xl p-6 sm:p-8 md:p-10 border border-[var(--border-subtle)] shadow-2xl text-[var(--text-primary)] scrollbar-thin my-auto mb-24 md:mb-auto"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header with Badges & Close Button */}
        <div className="sticky top-0 z-20 pb-4 mb-4 bg-[var(--glass-strong-bg)] backdrop-blur-xl border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-500/20 text-blue-500 dark:text-blue-400 border border-blue-500/30 uppercase tracking-widest font-semibold">
              {project.category}
            </span>
            {project.demo && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Production
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--input-bg)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-heading)] hover:opacity-80 transition-all shadow-md cursor-pointer"
            aria-label="Close modal"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">{project.title}</h3>
        <p className="text-[var(--text-secondary)] text-sm sm:text-base md:text-lg mt-1 font-light">{project.subtitle}</p>

        {/* Cinematic Active Preview Box */}
        <div className="mt-6 rounded-2xl overflow-hidden border border-[var(--border-subtle)] aspect-video bg-zinc-900 shadow-2xl relative group">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <ProjectMedia
              src={activeImage}
              alt={project.title}
              isActive={true}
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 pointer-events-none" />
        </div>

        {/* Screenshots Thumbnail Strip (if available) */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest flex items-center gap-2">
                <HiCpuChip className="w-4 h-4 text-blue-500 dark:text-blue-400" /> App Screenshots ({project.screenshots.length})
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">Tap to inspect</span>
            </div>
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(shot)}
                  className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImage === shot
                      ? 'border-blue-500 scale-105 shadow-lg shadow-blue-500/30 ring-2 ring-blue-500/50'
                      : 'border-[var(--border-subtle)] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={shot} alt={`Screenshot ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-[var(--text-primary)] mt-6 text-sm sm:text-base md:text-lg leading-relaxed font-light">{project.description}</p>

        {/* Features list */}
        {project.features && (
          <div className="mt-6 pt-6 border-t border-[var(--border-subtle)]">
            <h4 className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-3">Key Highlights & Modules</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-primary)] bg-[var(--input-bg)] px-4 py-3 rounded-xl border border-[var(--border-subtle)]">
                  <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400 flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Build Stages */}
        <div className="mt-8 space-y-4 pt-6 border-t border-[var(--border-subtle)]">
          <h4 className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-2 font-semibold">
            <HiSparkles className="w-4 h-4" /> End-to-End Execution Roadmap
          </h4>
          <div className="grid gap-3">
            {stages.map((stage) => (
              <div key={stage.key} className="bg-[var(--input-bg)] p-4 sm:p-5 rounded-2xl border border-[var(--border-subtle)]">
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest font-bold">
                  {stage.label}
                </span>
                <p className="text-[var(--text-secondary)] mt-2 text-xs sm:text-sm leading-relaxed font-light">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1.5 text-xs font-mono rounded-xl bg-[var(--input-bg)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
              {t}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-4 pb-4">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-xs sm:text-sm rounded-xl hover:from-blue-500 hover:to-indigo-500 transition-all shadow-xl shadow-blue-500/30"
            >
              <HiArrowTopRightOnSquare className="w-4 h-4" />
              {project.id === 'godavari-pushkaralu' ? 'Download APK from Drive' : 'Visit Live Site'}
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--input-bg)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-medium text-xs sm:text-sm rounded-xl hover:opacity-80 transition-all"
            >
              <FaGithub className="w-4 h-4" />
              Source Code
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
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      <GlassCard className="overflow-hidden h-full flex flex-col rounded-3xl border border-[var(--border-subtle)] bg-[var(--glass-bg)] backdrop-blur-xl group-hover:border-[var(--text-accent)] transition-all shadow-xl">
        {/* Project image */}
        <div className="h-56 relative overflow-hidden bg-zinc-950">
          <ProjectMedia
            src={project.image}
            alt={project.title}
            isActive={isHovered}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />

          {/* Live badge */}
          {project.demo && (
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider">Live</span>
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-4 right-4">
            <span className="text-[10px] px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-zinc-300 uppercase font-mono border border-white/10">
              {project.category}
            </span>
          </div>

          {/* Arrow on hover */}
          <motion.div
            className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-2xl bg-white text-black flex items-center justify-center shadow-lg">
              <HiArrowTopRightOnSquare className="w-5 h-5" />
            </div>
          </motion.div>
        </div>

        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
              <span>0{index + 1}</span>
              <span>{project.tech[0]}</span>
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--text-heading)] mt-2 group-hover:text-[var(--text-accent)] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs md:text-sm text-[var(--text-secondary)] mt-1">{project.subtitle}</p>
            <p className="text-[var(--text-primary)] text-sm mt-3 line-clamp-2 leading-relaxed font-light">{project.description}</p>
          </div>

          <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[var(--input-bg)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-accent)] hover:opacity-85 font-medium flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <HiArrowTopRightOnSquare className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              ) : <span />}
              <span className="text-[var(--text-muted)] group-hover:text-[var(--text-heading)] font-medium flex items-center gap-1.5 transition-colors">
                View Case Study &rarr;
              </span>
            </div>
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
          label="Delivered Projects"
          title="Featured Client Work & SaaS"
          subtitle="Real-world applications delivered to clients and production environments."
        />

        <div data-reveal className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setProjectFilter(f)}
              className={`px-5 py-2.5 rounded-2xl text-xs md:text-sm capitalize font-medium transition-all duration-300 ${
                projectFilter === f
                  ? 'bg-[var(--text-heading)] text-[var(--page-bg)] shadow-lg scale-105'
                  : 'glass text-[var(--text-secondary)] hover:text-[var(--text-heading)] border border-[var(--border-subtle)]'
              }`}
            >
              {f === 'all' ? 'All Projects' : f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
