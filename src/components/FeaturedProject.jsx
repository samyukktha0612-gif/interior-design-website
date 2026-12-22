import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/studioData';

export default function FeaturedProject({ onViewProject }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-[#121212] py-24 text-[#FAF8F5]"
    >
      {/* Parallax Full-Width Architectural Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={FEATURED_PROJECT.image}
          alt={FEATURED_PROJECT.title}
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Dark Wash */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121212]/94 via-[#121212]/76 to-[#121212]/38" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/80 via-[#121212]/18 to-[#121212]/52" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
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
              Featured Monograph
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(2.6rem,5.2vw,4.6rem)] font-light leading-[1.05] text-[#FAF8F5]"
          >
            {FEATURED_PROJECT.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.14 }}
            className="mt-3 text-[11px] uppercase tracking-[0.26em] text-[#E8DFD3]/75"
          >
            {FEATURED_PROJECT.category}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-xl text-[15px] font-light leading-[1.85] text-[#E8DFD3]/85"
          >
            {FEATURED_PROJECT.description}
          </motion.p>

          {/* Architectural Specs Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-y border-white/15 py-5"
          >
            {FEATURED_PROJECT.highlights.map((item) => (
              <div key={item.label}>
                <span className="block text-[9.5px] uppercase tracking-[0.22em] text-[#B48A4E]">
                  {item.label}
                </span>
                <span className="mt-1.5 block font-serif text-lg md:text-xl font-light text-[#FAF8F5]">
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="mt-9"
          >
            <button
              type="button"
              onClick={() => onViewProject(FEATURED_PROJECT)}
              className="group inline-flex items-center gap-3 bg-[#FAF8F5] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#121212] transition-all duration-300 hover:bg-[#B48A4E] cursor-pointer"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
