import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon, Volume2, VolumeX, Music, Command } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound } from '../utils/sound';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Activity', href: '#github' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Stack', href: '#skills' },
  { name: 'Certs', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
  musicPlaying,
  onToggleMusic,
  onOpenPalette
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ['home', 'about', 'github', 'projects', 'experience', 'skills', 'certifications', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    playClickSound();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-3.5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto transition-all duration-300 flex items-center justify-between gap-2 px-4 py-2 rounded-full border max-w-4xl w-full ${
          isScrolled
            ? 'bg-white/85 dark:bg-[#0d0f13]/85 backdrop-blur-xl border-zinc-200 dark:border-white/[0.12] shadow-lg shadow-black/5 dark:shadow-black/50'
            : 'bg-white/70 dark:bg-[#0d0f13]/65 backdrop-blur-md border-zinc-200/80 dark:border-white/[0.08]'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2 group cursor-pointer shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-subtle-pulse" />
          <span className="font-display font-semibold text-sm tracking-tight text-zinc-900 dark:text-white">
            dadudev
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-0.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 dark:text-white bg-zinc-200/75 dark:bg-white/[0.1]'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.05]'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1">
          {/* Ambient Music Toggle */}
          <button
            data-music-toggle="true"
            onClick={onToggleMusic}
            aria-label={musicPlaying ? 'Pause Ambient Music' : 'Play Ambient Music'}
            title={musicPlaying ? 'Ambient Music: Playing (Click to Pause)' : 'Ambient Music: Paused (Click to Play)'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-mono border transition-colors cursor-pointer ${
              musicPlaying
                ? 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                : 'border-zinc-200 dark:border-white/[0.08] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <Music size={12} className={musicPlaying && soundOn ? 'animate-pulse' : ''} />
            <span className="hidden sm:inline">{musicPlaying ? 'BGM' : 'Play'}</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              playClickSound();
              onOpenPalette();
            }}
            aria-label="Open Command Palette"
            title="Command Palette (Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 rounded-full text-[11px] font-mono text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.2] hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <Command size={11} />
            <span>K</span>
          </button>

          {/* Audio Mute / Unmute Toggle */}
          <button
            data-sound-toggle="true"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute Audio' : 'Unmute Audio'}
            title={soundOn ? 'Audio: On (Click to Mute)' : 'Audio: Muted (Click to Unmute)'}
            className="p-1.5 rounded-full text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => {
              playClickSound();
              onToggleTheme();
            }}
            aria-label="Toggle Dark or Light Mode"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-1.5 rounded-full text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Resume CTA */}
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClickSound()}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle Navigation Menu"
            className="md:hidden p-1.5 rounded-full text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden fixed inset-x-4 top-16 bg-white/95 dark:bg-[#0d0f13]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/[0.1] rounded-2xl p-4 shadow-2xl space-y-2">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3.5 py-2 rounded-lg text-sm text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.05] transition-all flex items-center justify-between"
              >
                <span>{item.name}</span>
                <span className="text-xs text-zinc-400 font-mono">→</span>
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.08] flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPalette();
              }}
              className="flex-1 py-2 text-xs font-mono rounded-xl border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-300"
            >
              ⌘K Commands
            </button>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1 py-2 text-xs font-medium rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
