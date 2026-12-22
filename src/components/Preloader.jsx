import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from './BrandLogo';

export default function Preloader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#121212]"
          aria-label="Loading B-Tree Interior and Exteriors"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <div className="p-2 border border-[#B48A4E]/35 bg-[#393B31] shadow-2xl">
              <BrandLogo size="xl" />
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.55 }}
                className="text-[11px] uppercase tracking-[0.38em] text-[#E8DFD3]/80 font-light"
              >
                B-Tree Interior &amp; Exteriors
              </motion.span>

              <div className="relative h-[1px] w-44 overflow-hidden bg-white/15">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
                  className="h-full w-full bg-[#B48A4E]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
