import React from 'react';
import { MapPin, Phone, MessageCircle, ArrowUp } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND, NAV_LINKS, SERVICES } from '../data/studioData';

export default function Footer({ onSelectService }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#121212] text-[#E8DFD3]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          {/* Official Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#top" className="inline-flex items-center gap-4 group">
              <div className="border border-white/15 bg-[#393B31] p-1 transition-colors group-hover:border-[#B48A4E]/60">
                <BrandLogo size="lg" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.06em] text-[#FAF8F5]">
                  B-TREE
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#B48A4E]">
                  Interior &amp; Exteriors
                </span>
              </div>
            </a>

            <p className="max-w-sm text-[13.5px] font-light leading-[1.85] text-[#E8DFD3]/68">
              Transforming ordinary spaces into extraordinary living experiences
              through thoughtful interior and exterior design—crafted with precision in
              Erode, Tamil Nadu.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.phoneHref}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#E8DFD3]/80 transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E]"
                aria-label="Call B-Tree Interior and Exteriors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#E8DFD3]/80 transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E]"
                aria-label="Chat with B-Tree on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#E8DFD3]/80 transition-colors hover:border-[#B48A4E] hover:text-[#B48A4E]"
                aria-label="View B-Tree Studio on Google Maps"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[10.5px] uppercase tracking-[0.26em] text-[#B48A4E]">
              Navigation
            </h4>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] font-light text-[#E8DFD3]/72 transition-colors hover:text-[#FAF8F5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links (2 balanced columns covering all 12) */}
          <div className="lg:col-span-4">
            <h4 className="text-[10.5px] uppercase tracking-[0.26em] text-[#B48A4E]">
              Services
            </h4>
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.title)}
                    className="text-left text-[13px] font-light text-[#E8DFD3]/68 transition-colors hover:text-[#B48A4E] cursor-pointer"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-2">
            <h4 className="text-[10.5px] uppercase tracking-[0.26em] text-[#B48A4E]">
              Visit Studio
            </h4>
            <p className="mt-6 text-[13px] font-light leading-[1.82] text-[#E8DFD3]/72">
              {BRAND.address}
            </p>
            <a
              href={BRAND.phoneHref}
              className="mt-4 block text-[13.5px] tracking-wider text-[#FAF8F5] transition-colors hover:text-[#B48A4E]"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[11.5px] font-light text-[#E8DFD3]/50 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-[#E8DFD3]/70 transition-colors hover:text-[#B48A4E]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
