import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

export default function LightboxModal({
  project,
  projects = [],
  onClose,
  onNavigate,
  onEnquire,
}) {
  const currentIndex = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;
  const hasMultiple = projects.length > 1 && currentIndex !== -1;

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        const next = projects[(currentIndex + 1) % projects.length];
        onNavigate(next);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        const prev =
          projects[(currentIndex - 1 + projects.length) % projects.length];
        onNavigate(prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, projects, currentIndex, hasMultiple, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0C0C0C]/92 p-4 md:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#121212]/80 text-[#FAF8F5] transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E] cursor-pointer"
            aria-label="Close project preview"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Modal Frame */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-6xl grid-cols-1 overflow-hidden border border-white/12 bg-[#161412] lg:grid-cols-12 max-h-[90vh]"
          >
            {/* Large Architectural Photograph */}
            <div className="relative bg-[#121212] lg:col-span-8 aspect-[16/10] lg:aspect-auto lg:min-h-[540px] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover object-center"
              />

              {/* Prev / Next Navigation Arrows */}
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        projects[
                          (currentIndex - 1 + projects.length) % projects.length
                        ]
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#121212]/65 text-[#FAF8F5] backdrop-blur-sm transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E] cursor-pointer"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(projects[(currentIndex + 1) % projects.length])
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#121212]/65 text-[#FAF8F5] backdrop-blur-sm transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E] cursor-pointer"
                    aria-label="Next project"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {hasMultiple && (
                <div className="absolute bottom-4 left-4 bg-[#121212]/70 px-3 py-1 text-[10px] tracking-[0.22em] text-[#E8DFD3] backdrop-blur-sm">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </div>
              )}
            </div>

            {/* Project Monograph Details Panel */}
            <div className="flex flex-col justify-between overflow-y-auto p-7 md:p-9 lg:col-span-4">
              <div>
                <span className="text-[10.5px] uppercase tracking-[0.28em] text-[#B48A4E]">
                  {project.category}
                </span>
                <h3 className="mt-2 font-serif text-3xl md:text-[34px] font-light leading-[1.12] text-[#FAF8F5]">
                  {project.title}
                </h3>

                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-xs">
                  <div>
                    <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#E8DFD3]/50">
                      Scope
                    </span>
                    <span className="mt-1 block text-[#E8DFD3]/90 font-light">
                      {project.scope || project.category}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#E8DFD3]/50">
                      Scale
                    </span>
                    <span className="mt-1 block text-[#E8DFD3]/90 font-light">
                      {project.area}
                    </span>
                  </div>
                  {project.style && (
                    <div className="col-span-2">
                      <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#E8DFD3]/50">
                        Design Language
                      </span>
                      <span className="mt-1 block text-[#E8DFD3]/90 font-light">
                        {project.style}
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-6 text-[13.5px] leading-[1.82] text-[#E8DFD3]/75 font-light">
                  {project.description}
                </p>

                {project.materials && project.materials.length > 0 && (
                  <div className="mt-6">
                    <span className="block text-[9.5px] uppercase tracking-[0.24em] text-[#B48A4E]">
                      Key Material Palette
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.materials.map((mat) => (
                        <span
                          key={mat}
                          className="border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] font-light text-[#E8DFD3]/85"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEnquire(project.title);
                  }}
                  className="group flex w-full items-center justify-center gap-2.5 bg-[#B48A4E] py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#121212] transition-colors hover:bg-[#FAF8F5] cursor-pointer"
                >
                  <span>Discuss Similar Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
