import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound } from '../utils/sound';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'certifications', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    playClickSound();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto transition-all duration-300 flex items-center justify-between gap-4 px-5 py-2.5 rounded-full border ${
          isScrolled
            ? 'bg-zinc-900/85 backdrop-blur-xl border-white/[0.12] shadow-xl shadow-black/40'
            : 'bg-zinc-900/60 backdrop-blur-md border-white/[0.08]'
        } max-w-4xl w-full`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <span className="font-semibold text-sm tracking-tight text-white group-hover:text-zinc-300 transition-colors">
            Shaik Dadapeer
          </span>
          <span className="text-[11px] text-zinc-500 font-mono hidden sm:inline">
            / Capgemini
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center space-x-1">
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
                className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white bg-white/[0.08]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        {/* Resume Action */}
        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Shaik_Dadapeer_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-medium rounded-full bg-white text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer font-sans"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle Navigation Menu"
            className="md:hidden p-1.5 rounded-full text-zinc-400 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden fixed inset-x-4 top-16 bg-zinc-900/95 backdrop-blur-2xl border border-white/[0.1] rounded-2xl p-5 shadow-2xl space-y-3 animate-in fade-in duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3.5 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-all flex items-center justify-between"
              >
                <span>{item.name}</span>
                <span className="text-xs text-zinc-600 font-mono">→</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Shaik_Dadapeer_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium rounded-xl bg-white text-zinc-950 font-sans"
            >
              <span>Download Resume PDF</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
