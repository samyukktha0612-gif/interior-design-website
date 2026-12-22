import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROCESS_STEPS } from '../data/studioData';

export default function DesignProcess() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative overflow-hidden bg-[#F2ECE3] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="mb-5 flex items-center gap-4"
          >
            <span className="h-[1px] w-9 bg-[#B48A4E]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#B48A4E] font-medium">
              Our Design Process
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="font-serif text-[clamp(2.35rem,4.4vw,3.85rem)] font-light leading-[1.08] text-[#1C1917]"
          >
            From First Dialogue{' '}
            <span className="italic text-[#78716C]">to Final Handover</span>
          </motion.h2>
        </div>

        {/* Desktop Horizontal Connecting Line Timeline */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop Animated Horizontal Line */}
          <div className="hidden lg:block absolute top-[23px] left-6 right-6 h-[1px] bg-[#D9CFC0]">
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="h-full w-full origin-left bg-[#B48A4E]"
            />
          </div>

          {/* Mobile / Tablet Vertical Animated Line */}
          <div className="lg:hidden absolute top-4 bottom-4 left-[23px] w-[1px] bg-[#D9CFC0]">
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="h-full w-full origin-top bg-[#B48A4E]"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-6 lg:gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex gap-6 lg:flex-col lg:gap-6"
              >
                {/* Numbered Node Indicator */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-[#B48A4E] bg-[#FAF8F5] font-serif text-lg text-[#1C1917] shadow-sm transition-colors duration-300 hover:bg-[#1C1917] hover:text-[#B48A4E]">
                  {step.number}
                </div>

                {/* Stage Copy */}
                <div className="pt-1 lg:pt-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#B48A4E]">
                    Phase {step.number}
                  </span>
                  <h3 className="mt-1.5 font-serif text-[23px] font-normal leading-snug text-[#1C1917]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] font-light leading-[1.78] text-[#57534E]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
