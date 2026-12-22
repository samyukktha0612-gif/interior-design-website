import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/studioData';

const PILLARS = [
  {
    number: '01',
    title: 'Aesthetics & Function',
    text: 'Every line serves a purpose. We balance serene visual composure with intelligent layouts built for real everyday comfort.',
  },
  {
    number: '02',
    title: 'Detail-Driven Craft',
    text: 'Material transitions, timber grains, stone joints, and warm lighting temperatures are carefully choreographed down to the millimeter.',
  },
  {
    number: '03',
    title: 'Client-Centered Process',
    text: 'We listen deeply before drawing—translating how you live, work, and gather into enduring spaces that feel unmistakably yours.',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);
  const accentY = useTransform(scrollYProgress, [0, 1], ['8%', '-6%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF8F5] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetrical Editorial Text Column */}
          <div className="lg:col-span-5 lg:pr-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="h-[1px] w-9 bg-[#B48A4E]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#B48A4E] font-medium">
                About Our Studio
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(2.4rem,4.4vw,3.9rem)] font-light leading-[1.08] tracking-[-0.01em] text-[#1C1917]"
            >
              We Create Spaces{' '}
              <span className="italic text-[#78716C]">That Inspire.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.16 }}
              className="mt-7 text-[15px] leading-[1.88] text-[#44403C] font-light"
            >
              <strong className="font-medium text-[#1C1917]">
                B-Tree Interior and Exteriors
              </strong>{' '}
              is a dedicated architectural interior and exterior design studio based in
              Erode, Tamil Nadu. We partner with homeowners, architects, and business
              leaders to conceive cohesive environments—inside and out.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-5 text-[15px] leading-[1.88] text-[#57534E] font-light"
            >
              Rooted in timeless proportion, natural light, and honest materiality, our
              philosophy rejects fleeting trends in favor of calm, functional spaces
              crafted to age gracefully. Every project receives quiet architectural
              rigor—from initial spatial sketches and bespoke joinery to final facade
              and landscape harmony.
            </motion.p>

            {/* Core Philosophy Pillars */}
            <div className="mt-10 divide-y divide-[#E5DED4] border-y border-[#E5DED4]">
              {PILLARS.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.12 + idx * 0.08 }}
                  className="flex gap-5 py-5"
                >
                  <span className="font-serif text-lg text-[#B48A4E] shrink-0 pt-0.5">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#57534E] font-light">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9"
            >
              <a
                href="#services"
                className="editorial-link text-[11px] font-medium uppercase tracking-[0.24em] text-[#1C1917] hover:text-[#B48A4E] transition-colors"
              >
                <span>Discover Our Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Asymmetrical Layered Architectural Image Composition */}
          <div className="relative lg:col-span-7">
            <motion.div
              initial={{ clipPath: 'inset(8% 0% 0% 0%)', opacity: 0 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden bg-[#E8DFD3] aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/4.6] lg:ml-10"
            >
              <motion.img
                style={{ y: imageY }}
                src={BRAND.aboutImage}
                alt="Warm minimalist interior architectural study by B-Tree Interior and Exteriors"
                className="h-[112%] w-full object-cover object-center -mt-[6%]"
                loading="lazy"
              />
            </motion.div>

            {/* Secondary Inset Architectural Detail Frame */}
            <motion.div
              style={{ y: accentY }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:block absolute -bottom-10 left-0 w-56 md:w-64 bg-[#FAF8F5] p-2.5 shadow-[0_24px_60px_rgba(18,18,18,0.12)]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E8DFD3]">
                <img
                  src={BRAND.aboutSecondaryImage}
                  alt="Refined interior material palette and furniture composition"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between pt-3 px-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#78716C]">
                  Erode Studio
                </span>
                <span className="font-serif italic text-xs text-[#B48A4E]">
                  Craft &amp; Calm
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
