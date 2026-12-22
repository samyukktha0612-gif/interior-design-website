import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND, NAV_LINKS } from '../data/studioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#121212]/94 backdrop-blur-md border-b border-white/10 py-3'
            : 'bg-gradient-to-b from-[#121212]/75 via-[#121212]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Official Brand Logo */}
          <a
            href="#top"
            className="group flex items-center gap-3.5 focus:outline-none"
            aria-label="B-Tree Interior and Exteriors Home"
          >
            <div className="border border-white/15 bg-[#393B31] transition-colors duration-300 group-hover:border-[#B48A4E]/60">
              <BrandLogo size="sm" />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-[19px] tracking-[0.06em] text-[#FAF8F5] font-medium">
                B-TREE
              </span>
              <span className="mt-1 text-[9.5px] uppercase tracking-[0.26em] text-[#E8DFD3]/75">
                Interior &amp; Exteriors
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-9"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5]/85 transition-colors duration-300 hover:text-[#B48A4E] after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[#B48A4E] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#E8DFD3]/85 transition-colors hover:text-[#B48A4E]"
            >
              <Phone className="h-3.5 w-3.5 text-[#B48A4E]" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 border border-[#B48A4E]/75 px-5 py-2.5 text-[10.5px] uppercase tracking-[0.22em] text-[#FAF8F5] transition-all duration-300 hover:bg-[#B48A4E] hover:text-[#121212]"
            >
              <span>Consult</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex lg:hidden h-10 w-10 items-center justify-center border border-white/20 text-[#FAF8F5] transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#121212] px-7 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.4 }}
                  className="flex items-baseline justify-between border-b border-white/10 pb-4 font-serif text-3xl font-light tracking-wide text-[#FAF8F5] hover:text-[#B48A4E]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-[10px] tracking-[0.25em] text-[#B48A4E]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="flex flex-col gap-4 border-t border-white/10 pt-6"
            >
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2.5 text-sm tracking-wider text-[#E8DFD3]"
              >
                <Phone className="h-4 w-4 text-[#B48A4E]" />
                {BRAND.phoneDisplay}
              </a>
              <p className="text-xs leading-relaxed text-[#E8DFD3]/60">
                {BRAND.addressShort}
              </p>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#B48A4E] py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#121212]"
              >
                Get a Free Consultation
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
