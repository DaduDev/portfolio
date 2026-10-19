import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound } from '../utils/sound';

const Footer = () => {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-800/80 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="text-zinc-400 font-medium">{PERSONAL_INFO.name}</span>
          <span>•</span>
          <span>Capgemini SE</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-zinc-300 transition-colors"
          >
            <Github size={15} />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-zinc-300 transition-colors"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={PERSONAL_INFO.socials.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter / X"
            className="hover:text-zinc-300 transition-colors"
          >
            <Twitter size={15} />
          </a>
          <a
            href={PERSONAL_INFO.socials.blog}
            target="_blank"
            rel="noreferrer"
            aria-label="Hashnode Tech Blog"
            className="hover:text-zinc-300 transition-colors"
          >
            <BookOpen size={15} />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="hover:text-zinc-300 transition-colors ml-2 p-1"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;