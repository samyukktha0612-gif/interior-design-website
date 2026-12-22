import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  ShieldCheck,
  SlidersHorizontal,
  Ruler,
  Sparkles,
  Handshake,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/studioData';

const ICON_MAP = {
  Compass,
  ShieldCheck,
  SlidersHorizontal,
  Ruler,
  Sparkles,
  Handshake,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="bg-[#FAF8F5] py-24 md:py-32 border-b border-[#E5DED4]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
                Why Choose B-Tree
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="font-serif text-[clamp(2.3rem,4.3vw,3.75rem)] font-light leading-[1.08] text-[#1C1917]"
            >
              Built on Restraint,{' '}
              <span className="italic text-[#78716C]">Precision &amp; Trust</span>
            </motion.h2>
          </div>
          <p className="max-w-xs text-[13.5px] font-light leading-[1.8] text-[#57534E]">
            Six enduring commitments that guide every drawing, site decision, and
            handover across interior and exterior commissions.
          </p>
        </div>

        {/* Hairline Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 border-t border-l border-[#E5DED4] sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Compass;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: (idx % 3) * 0.08 }}
                className="group relative border-r border-b border-[#E5DED4] bg-[#FAF8F5] p-8 md:p-10 transition-colors duration-400 hover:bg-[#F2ECE3]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#D9CFC0] text-[#B48A4E] transition-colors duration-300 group-hover:border-[#B48A4E] group-hover:bg-[#1C1917]">
                    <Icon className="h-5 w-5" strokeWidth={1.35} />
                  </div>
                  <span className="font-serif text-lg text-[#78716C]/50 transition-colors group-hover:text-[#B48A4E]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-[25px] font-normal leading-snug text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13.5px] font-light leading-[1.8] text-[#57534E]">
                  {item.description}
                </p>

                <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#B48A4E] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
