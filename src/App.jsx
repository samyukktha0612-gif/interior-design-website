import React, { useCallback, useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import DesignProcess from './components/DesignProcess';
import FeaturedProject from './components/FeaturedProject';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { FEATURED_PROJECT, PORTFOLIO_PROJECTS } from './data/studioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lightboxState, setLightboxState] = useState({
    project: null,
    projects: PORTFOLIO_PROJECTS,
  });
  const [enquirySubject, setEnquirySubject] = useState('');

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(
      () => setLoading(false),
      prefersReduced ? 150 : 1250
    );
    return () => clearTimeout(timer);
  }, []);

  const handleOpenProject = useCallback(
    (project, list = PORTFOLIO_PROJECTS) => {
      setLightboxState({ project, projects: list });
    },
    []
  );

  const handleViewFeatured = useCallback(() => {
    setLightboxState({
      project: FEATURED_PROJECT,
      projects: [FEATURED_PROJECT],
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, project: null }));
  }, []);

  const handleNavigateLightbox = useCallback((project) => {
    setLightboxState((prev) => ({ ...prev, project }));
  }, []);

  const handleEnquireWithSubject = useCallback((subject) => {
    setEnquirySubject(subject);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      <Preloader isVisible={loading} />
      <Navbar />

      <main>
        <Hero ready={!loading} />
        <About />
        <Services onSelectService={handleEnquireWithSubject} />
        <Portfolio onOpenProject={handleOpenProject} />
        <WhyChooseUs />
        <DesignProcess />
        <FeaturedProject onViewProject={handleViewFeatured} />
        <Testimonials />
        <Contact prefilledSubject={enquirySubject} />
      </main>

      <Footer onSelectService={handleEnquireWithSubject} />
      <FloatingWhatsApp />

      <LightboxModal
        project={lightboxState.project}
        projects={lightboxState.projects}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
        onEnquire={handleEnquireWithSubject}
      />
    </div>
  );
}
