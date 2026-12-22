import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';

export default function Services({ onSelectService }) {
  return (
    <section
      id="services"
      className="relative bg-[#F2ECE3] py-24 md:py-32 lg:py-36 border-t border-[#E5DED4]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#D9CFC0] pb-12">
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
                Our Expertise · 12 Disciplines
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.95rem)] font-light leading-[1.08] text-[#1C1917]"
            >
              Comprehensive Interior{' '}
              <span className="italic text-[#78716C]">&amp; Exterior Services</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="max-w-sm text-[14px] leading-[1.8] text-[#57534E] font-light"
          >
            From intimate bedroom sanctuaries and precision modular kitchens to striking
            building facades and landscapes—every discipline executed under one roof.
          </motion.p>
        </div>

        {/* 12 Services Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col border-b border-[#D9CFC0] pb-7 transition-colors duration-300 hover:border-[#B48A4E]"
            >
              {/* Image Container with Smooth Architectural Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DED4]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute top-4 left-4 bg-[#121212]/72 backdrop-blur-sm px-2.5 py-1 text-[10px] tracking-[0.22em] text-[#E8DFD3]">
                  {service.number}
                </span>
              </div>

              {/* Card Content */}
              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-serif text-[25px] font-normal leading-snug text-[#1C1917] transition-colors duration-300 group-hover:text-[#B48A4E]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.78] text-[#57534E] font-light">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#1C1917] transition-colors duration-300 group-hover:text-[#B48A4E] cursor-pointer"
                  >
                    <span>Enquire Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
