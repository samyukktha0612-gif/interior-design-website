import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/studioData';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={BRAND.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 border border-[#B48A4E]/60 bg-[#121212]/92 px-4 py-3 text-[#FAF8F5] shadow-[0_14px_40px_rgba(0,0,0,0.38)] backdrop-blur-md transition-colors duration-300 hover:bg-[#B48A4E] hover:text-[#121212]"
      aria-label="Enquire with B-Tree Interior and Exteriors on WhatsApp"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
      </span>
      <MessageCircle className="h-4.5 w-4.5" strokeWidth={1.7} />
      <span className="hidden sm:inline text-[10.5px] font-medium uppercase tracking-[0.2em]">
        WhatsApp
      </span>
    </motion.a>
  );
}
