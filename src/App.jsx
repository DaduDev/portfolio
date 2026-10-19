import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AmbientBackground from './components/AmbientBackground';

const App = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll restoration for URL hashes or direct subroutes
    const path = location.pathname.replace('/', '');
    if (path) {
      const target = document.getElementById(path === 'skills' ? 'skills' : path);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 200);
      }
    }
  }, [location]);

  return (
    <div className="relative min-h-screen bg-[#07080b] text-slate-100 selection:bg-amber-400 selection:text-black">
      {/* Ambient Stardust & Solar Amber Nebula Background */}
      <AmbientBackground />

      {/* Floating Glassmorphic Navigation Bar */}
      <Navbar />

      {/* Main Single Page Editorial Experience */}
      <main className="relative z-10 flex flex-col space-y-4">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      {/* Minimal Luxury Footer */}
      <Footer />
    </div>
  );
};

export default App;
