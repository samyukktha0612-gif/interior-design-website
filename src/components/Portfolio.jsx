import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/studioData';

export default function Portfolio({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="portfolio"
      className="relative bg-[#121212] py-24 md:py-32 lg:py-40 text-[#FAF8F5]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="h-[1px] w-9 bg-[#B48A4E]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#B48A4E]">
                Selected Portfolio
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="font-serif text-[clamp(2.45rem,4.7vw,4.15rem)] font-light leading-[1.06] text-[#FAF8F5]"
            >
              Architectural{' '}
              <span className="italic text-[#E8DFD3]/80">Gallery &amp; Works</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.14 }}
            className="max-w-md text-[14px] font-light leading-[1.8] text-[#E8DFD3]/68"
          >
            Curated interior and exterior design concepts illustrating our spatial
            language, tactile material layering, and architectural clarity. Select any
            project to view full monograph details.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-b border-white/12 pb-5"
          role="tablist"
          aria-label="Filter portfolio projects"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-2 text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 cursor-pointer ${
                  isActive ? 'text-[#FAF8F5]' : 'text-[#E8DFD3]/55 hover:text-[#E8DFD3]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-[-21px] left-0 right-0 h-[1.5px] bg-[#B48A4E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Masonry-Style Gallery Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 md:auto-rows-[290px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isAllView = activeCategory === 'All Projects';
              const spanClass = isAllView
                ? project.span
                : 'md:col-span-1 md:row-span-1';

              return (
                <motion.button
                  key={project.id}
                  layout
                  type="button"
                  onClick={() => onOpenProject(project, filteredProjects)}
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: isAllView ? Math.min(index * 0.04, 0.25) : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative w-full overflow-hidden bg-[#1C1917] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B48A4E] cursor-pointer ${spanClass} min-h-[280px]`}
                  aria-label={`Open ${project.title} project preview`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />

                  {/* Subtle Default Bottom Vignette + Stronger Hover Dark Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/92 via-[#121212]/42 to-transparent opacity-82 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 bg-[#121212]/28 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Top-right expand cue */}
                  <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#121212]/45 text-[#FAF8F5] opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:opacity-100 group-hover:border-[#B48A4E]">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>

                  {/* Project Info Reveal */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <span className="block text-[10px] uppercase tracking-[0.26em] text-[#B48A4E] transition-transform duration-400 md:translate-y-2 md:group-hover:translate-y-0">
                      {project.category}
                    </span>
                    <div className="mt-1.5 flex items-end justify-between gap-4">
                      <h3 className="font-serif text-[23px] md:text-[26px] font-light leading-tight text-[#FAF8F5] transition-transform duration-400 md:translate-y-1 md:group-hover:translate-y-0">
                        {project.title}
                      </h3>
                      <span className="hidden sm:inline-block text-[10px] tracking-[0.2em] text-[#E8DFD3]/75 shrink-0 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                        {project.area}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-[11px] tracking-[0.12em] text-[#E8DFD3]/45">
          * Gallery images represent curated architectural design references and spatial
          studies illustrating B-Tree&rsquo;s design aesthetic across project categories.
        </p>
      </div>
    </section>
  );
}
