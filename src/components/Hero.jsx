import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/studioData';

export default function Hero({ ready }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#121212]"
    >
      {/* Background Architectural Photograph with Smooth Reveal & Subtle Zoom */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        <motion.img
          src={BRAND.heroImage}
          alt="Luxury modern architectural living space designed by B-Tree Interior and Exteriors"
          initial={{ scale: 1.14, opacity: 0.25 }}
          animate={
            ready
              ? { scale: 1.03, opacity: 1 }
              : { scale: 1.14, opacity: 0.25 }
          }
          transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Architectural Dark Tonal Overlay for Crisp Readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121212]/82 via-[#121212]/48 to-[#121212]/28" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/78 via-transparent to-[#121212]/42" />

      {/* Subtle Framing Lines */}
      <div className="pointer-events-none absolute inset-x-6 md:inset-x-10 lg:inset-x-14 top-24 bottom-8 border-x border-white/[0.06]" />

      {/* Main Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14 pt-28 pb-24"
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-[1px] w-10 bg-[#B48A4E]" />
            <span className="text-[11px] uppercase tracking-[0.34em] text-[#E8DFD3]/90">
              Architectural Interior &amp; Exterior Studio · Erode
            </span>
          </motion.div>

          {/* Masked Editorial Headline */}
          <h1 className="font-serif text-[clamp(2.85rem,6.5vw,5.65rem)] font-light leading-[1.03] tracking-[-0.01em] text-[#FAF8F5]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                Designing Spaces.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block italic text-[#E8DFD3]"
                initial={{ y: '108%' }}
                animate={ready ? { y: '0%' } : { y: '108%' }}
                transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                Creating Experiences.
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.85, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-[15px] md:text-[16px] font-light leading-[1.8] text-[#E8DFD3]/85"
          >
            {BRAND.subtitle}
          </motion.p>

          {/* Primary & Secondary Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.85, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center justify-center gap-3 bg-[#FAF8F5] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#121212] transition-all duration-300 hover:bg-[#B48A4E] hover:text-[#121212]"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 border border-[#E8DFD3]/45 bg-[#121212]/25 backdrop-blur-sm px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] transition-all duration-300 hover:border-[#B48A4E] hover:bg-[#B48A4E]/15"
            >
              <span>Get a Free Consultation</span>
              <ArrowDownRight className="h-4 w-4 text-[#B48A4E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Metadata & Smooth Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.15, duration: 0.8 }}
        className="absolute bottom-8 left-0 right-0 z-10 mx-auto flex max-w-[1440px] items-end justify-between px-6 md:px-10 lg:px-14"
      >
        <div className="hidden md:flex items-center gap-8 text-[10.5px] uppercase tracking-[0.26em] text-[#E8DFD3]/70">
          <span>Residential</span>
          <span className="h-1 w-1 rounded-full bg-[#B48A4E]" />
          <span>Commercial</span>
          <span className="h-1 w-1 rounded-full bg-[#B48A4E]" />
          <span>Exterior Architecture</span>
        </div>

        <a
          href="#about"
          className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#E8DFD3]/80 transition-colors hover:text-[#B48A4E]"
          aria-label="Scroll to About Us section"
        >
          <span>Scroll</span>
          <span className="relative flex h-11 w-[1px] overflow-hidden bg-white/25">
            <motion.span
              animate={{ y: ['-100%', '220%'] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-4 w-full bg-[#B48A4E]"
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
