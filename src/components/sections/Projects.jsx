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
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
    { key: 'idea', label: 'Idea & Requirements', desc: project.idea },
    { key: 'think', label: 'Architecture & Strategy', desc: project.think },
    { key: 'design', label: 'UI/UX Design', desc: project.design },
    { key: 'engineer', label: 'Engineering & Implementation', desc: project.engineer },
    { key: 'ship', label: 'Delivery & Live Result', desc: project.ship },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl p-6 md:p-8 border border-white/10 shadow-2xl"
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2"
          aria-label="Close"
        >
          <HiXMark className="w-6 h-6" />
        </button>

        <span className="text-xs font-mono text-blue-400 uppercase tracking-wider">
          Project Case Study
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-1">{project.title}</h3>
        <p className="text-zinc-400 text-sm mt-1">{project.subtitle}</p>

        {/* Project image / active screenshot */}
        <div className="mt-5 rounded-xl overflow-hidden border border-white/10 aspect-video bg-zinc-900 relative">
          <ProjectMedia
            src={activeImage}
            alt={project.title}
            isActive={true}
          />
        </div>

        {/* Screenshots thumbnail strip */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-4">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
              App Screenshots ({project.screenshots.length})
            </span>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(shot)}
                  className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === shot ? 'border-blue-500 scale-105' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={shot} alt={`Screenshot ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-zinc-300 mt-6 text-sm md:text-base leading-relaxed">{project.description}</p>

        {/* Build stages */}
        <div className="mt-8 space-y-5 pt-6 border-t border-white/10">
          <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Development Process</h4>
          {stages.map((stage) => (
            <div key={stage.key} className="bg-white/5 p-4 rounded-xl border border-white/5">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-wide font-medium">
                {stage.label}
              </span>
              <p className="text-zinc-300 mt-1.5 text-xs md:text-sm leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 text-xs rounded-lg bg-white/5 text-zinc-300 border border-white/5">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-white/10">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-medium text-xs md:text-sm rounded-xl hover:bg-zinc-200 transition-colors"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 glass text-zinc-300 font-medium text-xs md:text-sm rounded-xl hover:text-white transition-colors"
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
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <GlassCard className="overflow-hidden h-full flex flex-col rounded-2xl border border-white/10 bg-zinc-900/60 backdrop-blur-md">
        {/* Project image */}
        <div className="h-52 relative overflow-hidden bg-zinc-950">
          <ProjectMedia
            src={project.image}
            alt={project.title}
            isActive={isHovered}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Live badge */}
          {project.demo && (
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider">Live</span>
            </div>
          )}

          {/* Category badge */}
          <div className="absolute top-3 right-3">
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-zinc-300 uppercase font-mono border border-white/10">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>0{index + 1}</span>
              <span>{project.tech[0]}</span>
            </div>
            <h3 className="font-display text-xl font-bold text-white mt-1.5 group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-zinc-400 mt-1">{project.subtitle}</p>
            <p className="text-zinc-300 text-sm mt-3 line-clamp-2 leading-relaxed">{project.description}</p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5">
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-2.5 py-1 rounded-lg bg-white/5 text-zinc-400 border border-white/5"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <HiArrowTopRightOnSquare className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              ) : <span />}
              <span className="text-zinc-400 group-hover:text-white font-medium flex items-center gap-1 transition-colors">
                View Details &rarr;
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
              className={`px-4 py-2 rounded-xl text-xs md:text-sm capitalize font-medium transition-all ${
                projectFilter === f
                  ? 'bg-white text-black'
                  : 'glass text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              {f === 'all' ? 'All Projects' : f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
