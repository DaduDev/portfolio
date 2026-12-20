import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GitHubActivitySection from './components/GitHubActivitySection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AmbientBackground from './components/AmbientBackground';
import CommandPalette from './components/CommandPalette';
import {
  setSoundEnabled,
  playClickSound,
  startAmbientMusic,
  stopAmbientMusic,
  isAmbientMusicPlaying
} from './utils/sound';

const App = () => {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });
  const [soundOn, setSoundOn] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const userPausedMusicRef = useRef(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Auto-start subtle futuristic ambient music on first user gesture unless explicitly paused
  useEffect(() => {
    const unlockAndStartMusic = (e) => {
      if (
        e.target &&
        typeof e.target.closest === 'function' &&
        e.target.closest('[data-music-toggle="true"], [data-sound-toggle="true"]')
      ) {
        return;
      }
      if (userPausedMusicRef.current || isAmbientMusicPlaying()) return;
      const started = startAmbientMusic();
      if (started) {
        setMusicPlaying(true);
      }
    };

    window.addEventListener('pointerdown', unlockAndStartMusic, { once: true });
    window.addEventListener('keydown', unlockAndStartMusic, { once: true });

    return () => {
      window.removeEventListener('pointerdown', unlockAndStartMusic);
      window.removeEventListener('keydown', unlockAndStartMusic);
      stopAmbientMusic();
    };
  }, []);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll restoration for subroutes
  useEffect(() => {
    const path = location.pathname.replace('/', '');
    if (path) {
      const target = document.getElementById(path);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, [location]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleSound = useCallback(() => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playClickSound();
  }, [soundOn]);

  const toggleMusic = useCallback((e) => {
    if (e) e.stopPropagation();
    if (isAmbientMusicPlaying()) {
      userPausedMusicRef.current = true;
      stopAmbientMusic();
      setMusicPlaying(false);
    } else {
      userPausedMusicRef.current = false;
      const started = startAmbientMusic();
      setMusicPlaying(started);
    }
  }, []);

  return (
    <div className="relative min-h-screen text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <AmbientBackground />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        musicPlaying={musicPlaying}
        onToggleMusic={toggleMusic}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        soundOn={soundOn}
        onToggleSound={toggleSound}
        musicPlaying={musicPlaying}
        onToggleMusic={toggleMusic}
      />

      {/* Architectural Hairline Frame */}
      <div className="relative z-10 max-w-4xl mx-auto border-x border-zinc-200/80 dark:border-white/[0.07] bg-white/40 dark:bg-[#07080a]/55 backdrop-blur-[2px]">
        <main className="flex flex-col divide-y divide-zinc-200/80 dark:divide-white/[0.07]">
          <Hero onOpenPalette={() => setPaletteOpen(true)} />
          <AboutSection />
          <div className="h-6 sm:h-7 bg-hatch-band" aria-hidden="true" />
          <GitHubActivitySection />
          <div className="h-6 sm:h-7 bg-hatch-band" aria-hidden="true" />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
