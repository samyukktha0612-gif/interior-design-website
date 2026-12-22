import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { BRAND, SERVICES } from '../data/studioData';

export default function Contact({ prefilledSubject = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    requirements: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setFormData((prev) => ({
        ...prev,
        service: prefilledSubject,
        requirements:
          prev.requirements ||
          `I would like to enquire about ${prefilledSubject}.`,
      }));
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  };

  const handleWhatsAppForward = () => {
    const lines = [
      'Hello B-Tree Interior and Exteriors,',
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      formData.email ? `Email: ${formData.email}` : null,
      formData.service ? `Service / Reference: ${formData.service}` : null,
      `Project Requirements: ${formData.requirements || 'Consultation request'}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contact" className="bg-[#FAF8F5] py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Heading */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="mb-5 flex items-center gap-4"
          >
            <span className="h-[1px] w-9 bg-[#B48A4E]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#B48A4E] font-medium">
              Start A Conversation
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-light leading-[1.06] text-[#1C1917]"
          >
            Let&rsquo;s Create Something{' '}
            <span className="italic text-[#78716C]">Beautiful Together.</span>
          </motion.h2>
        </div>

        {/* Main Split Grid */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Official Business Info + Actions + Map */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-8 border-t border-[#E5DED4] pt-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#B48A4E]">
                  Studio Name
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#1C1917]">
                  {BRAND.name}
                </h3>
              </div>

              <div className="flex gap-4">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#B48A4E]" strokeWidth={1.6} />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#78716C]">
                    Official Address
                  </span>
                  <p className="mt-1.5 text-[14.5px] leading-[1.78] text-[#292524] font-light">
                    {BRAND.address}
                  </p>
                  <a
                    href={BRAND.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.2em] text-[#B48A4E] transition-colors hover:text-[#1C1917]"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#B48A4E]" strokeWidth={1.6} />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#78716C]">
                    Phone &amp; Consultation
                  </span>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-1.5 block font-serif text-2xl text-[#1C1917] transition-colors hover:text-[#B48A4E]"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Direct Call & WhatsApp Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-4 text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5] transition-colors hover:bg-[#B48A4E] hover:text-[#121212]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2.5 border border-[#1C1917] px-6 py-4 text-[11px] uppercase tracking-[0.2em] text-[#1C1917] transition-colors hover:border-[#B48A4E] hover:bg-[#B48A4E] hover:text-[#121212]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="overflow-hidden border border-[#E5DED4] bg-[#E8DFD3]">
              <iframe
                title="B-Tree Interior and Exteriors Location Map — Edayankattuvalasu, Erode"
                src={BRAND.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full grayscale-[28%] contrast-[1.03] transition-all duration-500 hover:grayscale-0"
              />
            </div>
          </div>

          {/* Interactive Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#E5DED4] bg-[#F2ECE3] p-8 md:p-12 lg:p-14 h-full flex flex-col justify-center">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#B48A4E]">
                      Project Enquiry Form
                    </span>
                    <h3 className="mt-2 font-serif text-3xl md:text-[34px] font-light text-[#1C1917]">
                      Book a Free Design Consultation
                    </h3>
                    <p className="mt-2 text-[13.5px] font-light text-[#57534E]">
                      Share your project details below. Our team will connect with you
                      promptly to schedule a studio or site consultation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[10.5px] uppercase tracking-[0.2em] text-[#57534E]"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="mt-2 w-full border-b border-[#C9BFAE] bg-transparent py-3 text-[14.5px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[10.5px] uppercase tracking-[0.2em] text-[#57534E]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="mt-2 w-full border-b border-[#C9BFAE] bg-transparent py-3 text-[14.5px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10.5px] uppercase tracking-[0.2em] text-[#57534E]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-2 w-full border-b border-[#C9BFAE] bg-transparent py-3 text-[14.5px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-[10.5px] uppercase tracking-[0.2em] text-[#57534E]"
                      >
                        Service Interest
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="mt-2 w-full border-b border-[#C9BFAE] bg-transparent py-3 text-[14.5px] text-[#1C1917] focus:border-[#B48A4E] focus:outline-none"
                      >
                        <option value="">Select a service (optional)</option>
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="Full Turnkey Interior & Exterior">
                          Full Turnkey Interior &amp; Exterior
                        </option>
                        {prefilledSubject &&
                          !SERVICES.some((s) => s.title === prefilledSubject) && (
                            <option value={prefilledSubject}>
                              {prefilledSubject}
                            </option>
                          )}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-requirements"
                      className="block text-[10.5px] uppercase tracking-[0.2em] text-[#57534E]"
                    >
                      Project Requirements *
                    </label>
                    <textarea
                      id="contact-requirements"
                      name="requirements"
                      rows={4}
                      required
                      value={formData.requirements}
                      onChange={handleChange}
                      placeholder="Tell us about your property type, approximate area, location, timeline, and design goals..."
                      className="mt-2 w-full resize-none border-b border-[#C9BFAE] bg-transparent py-3 text-[14.5px] text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-3">
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-3 bg-[#1C1917] px-9 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF8F5] transition-colors duration-300 hover:bg-[#B48A4E] hover:text-[#121212] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Submit Enquiry</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (formData.name.trim() && formData.phone.trim()) {
                          handleWhatsAppForward();
                        } else {
                          window.open(BRAND.whatsappHref, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-4 text-[11px] uppercase tracking-[0.2em] text-[#57534E] transition-colors hover:text-[#1C1917] cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 text-[#B48A4E]" />
                      <span>Send Directly via WhatsApp</span>
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 text-center space-y-5"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#B48A4E] bg-[#FAF8F5]">
                    <CheckCircle2 className="h-8 w-8 text-[#B48A4E]" strokeWidth={1.5} />
                  </div>
                  <span className="block text-[10.5px] uppercase tracking-[0.28em] text-[#B48A4E]">
                    Enquiry Received
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl font-light text-[#1C1917]">
                    Thank You, {formData.name}.
                  </h3>
                  <p className="mx-auto max-w-md text-[14.5px] font-light leading-[1.82] text-[#57534E]">
                    Your enquiry summary is ready. Forward it directly to{' '}
                    <strong className="font-medium text-[#1C1917]">
                      {BRAND.phoneDisplay}
                    </strong>{' '}
                    on WhatsApp for the fastest response from our Erode design studio.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                    <button
                      type="button"
                      onClick={handleWhatsAppForward}
                      className="inline-flex items-center justify-center gap-2.5 bg-[#1C1917] px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] transition-colors hover:bg-[#B48A4E] hover:text-[#121212] cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Forward on WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          service: '',
                          requirements: '',
                        });
                      }}
                      className="inline-flex items-center justify-center border border-[#C9BFAE] px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#1C1917] transition-colors hover:border-[#1C1917] cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
