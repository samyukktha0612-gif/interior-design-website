import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, MessageSquarePlus, X, Send, CheckCircle2 } from 'lucide-react';
import { BRAND, CLIENT_STANDARDS } from '../data/studioData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', project: '', rating: 5, message: '' });

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CLIENT_STANDARDS.length);
  };
  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + CLIENT_STANDARDS.length) % CLIENT_STANDARDS.length
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  const openWhatsAppReview = () => {
    const text = `Hello B-Tree Interior and Exteriors, here is my client feedback:\nName: ${form.name}\nProject: ${form.project || 'Interior / Exterior Design'}\nRating: ${form.rating}/5\nFeedback: ${form.message}`;
    window.open(
      `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const current = CLIENT_STANDARDS[activeIndex];

  return (
    <section
      id="testimonials"
      className="bg-[#FAF8F5] py-24 md:py-32 border-b border-[#E5DED4]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65 }}
              className="mb-5 flex items-center gap-4"
            >
              <span className="h-[1px] w-9 bg-[#B48A4E]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#B48A4E] font-medium">
                Client Perspectives
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.1] text-[#1C1917]"
            >
              Authentic Stories,{' '}
              <span className="italic text-[#78716C]">Built Together.</span>
            </motion.h2>

            <p className="mt-5 text-[14.5px] font-light leading-[1.82] text-[#57534E]">
              At B-Tree, integrity shapes how we design and how we communicate. Customer
              names, ratings, and testimonials are featured here strictly from verified,
              submitted client experiences—never synthetic placeholders.
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setReviewOpen(true);
              }}
              className="group mt-8 inline-flex items-center gap-2.5 border border-[#1C1917] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#1C1917] transition-all duration-300 hover:bg-[#1C1917] hover:text-[#FAF8F5] cursor-pointer"
            >
              <MessageSquarePlus className="h-4 w-4 text-[#B48A4E]" />
              <span>Share Your Experience</span>
            </button>
          </div>

          {/* Right Column: Serene Editorial Slider */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#E5DED4] bg-[#F2ECE3] p-8 md:p-12 lg:p-14">
              <div className="flex items-center justify-between border-b border-[#D9CFC0] pb-5">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#B48A4E] font-medium">
                  {current.tag}
                </span>
                <span className="font-serif text-sm tracking-widest text-[#78716C]">
                  0{activeIndex + 1} / 0{CLIENT_STANDARDS.length}
                </span>
              </div>

              <div className="relative min-h-[190px] py-8 md:py-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="font-serif text-[28px] md:text-[34px] font-light leading-[1.2] text-[#1C1917]">
                      &ldquo;{current.title}&rdquo;
                    </h3>
                    <p className="mt-5 text-[15px] font-light leading-[1.85] text-[#44403C]">
                      {current.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between border-t border-[#D9CFC0] pt-6">
                <div className="flex items-center gap-2">
                  {CLIENT_STANDARDS.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`h-[2px] transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? 'w-10 bg-[#B48A4E]'
                          : 'w-5 bg-[#C9BFAE] hover:bg-[#78716C]'
                      }`}
                      aria-label={`Show slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex h-10 w-10 items-center justify-center border border-[#D9CFC0] text-[#1C1917] transition-colors hover:border-[#B48A4E] hover:bg-[#1C1917] hover:text-[#FAF8F5] cursor-pointer"
                    aria-label="Previous perspective"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex h-10 w-10 items-center justify-center border border-[#D9CFC0] text-[#1C1917] transition-colors hover:border-[#B48A4E] hover:bg-[#1C1917] hover:text-[#FAF8F5] cursor-pointer"
                    aria-label="Next perspective"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Your Experience Modal */}
      <AnimatePresence>
        {reviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReviewOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#121212]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Share your client feedback"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg border border-[#E5DED4] bg-[#FAF8F5] p-8 md:p-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-[#E5DED4] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917] cursor-pointer"
                aria-label="Close feedback dialog"
              >
                <X className="h-4 w-4" />
              </button>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#B48A4E]">
                      Verified Client Review
                    </span>
                    <h3 className="mt-1.5 font-serif text-3xl font-light text-[#1C1917]">
                      Share Your Experience
                    </h3>
                  </div>

                  <div>
                    <label className="block text-[10.5px] uppercase tracking-[0.18em] text-[#57534E]">
                      Your Rating
                    </label>
                    <div className="mt-2 flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, rating: star }))}
                          className="p-1 cursor-pointer"
                          aria-label={`Rate ${star} out of 5`}
                        >
                          <Star
                            className={`h-5 w-5 transition-colors ${
                              star <= form.rating
                                ? 'fill-[#B48A4E] text-[#B48A4E]'
                                : 'text-[#C9BFAE]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="review-name"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#57534E]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Full name"
                      className="mt-2 w-full border-b border-[#C9BFAE] bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="review-project"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#57534E]"
                    >
                      Project Type (Optional)
                    </label>
                    <input
                      id="review-project"
                      type="text"
                      value={form.project}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, project: e.target.value }))
                      }
                      placeholder="e.g., Modular Kitchen, Full Home Interior"
                      className="mt-2 w-full border-b border-[#C9BFAE] bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="review-message"
                      className="block text-[10.5px] uppercase tracking-[0.18em] text-[#57534E]"
                    >
                      Your Feedback *
                    </label>
                    <textarea
                      id="review-message"
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="Tell us about your design & handover experience..."
                      className="mt-2 w-full resize-none border-b border-[#C9BFAE] bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#B48A4E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#1C1917] py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] transition-colors hover:bg-[#B48A4E] hover:text-[#121212] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Prepare Feedback</span>
                  </button>
                </form>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#B48A4E]" />
                  <h3 className="font-serif text-3xl font-light text-[#1C1917]">
                    Thank You, {form.name}
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-[#57534E]">
                    Forward your verified feedback directly to our Erode studio on
                    WhatsApp so our team can publish it after project verification.
                  </p>
                  <button
                    type="button"
                    onClick={openWhatsAppReview}
                    className="inline-flex items-center justify-center gap-2 bg-[#1C1917] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] transition-colors hover:bg-[#B48A4E] hover:text-[#121212] cursor-pointer"
                  >
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
