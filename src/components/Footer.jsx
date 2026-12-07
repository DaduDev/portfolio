import React from 'react';
import { ArrowUp, Github, Linkedin, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound } from '../utils/sound';

const Footer = () => {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.07] py-8 px-5 sm:px-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="text-zinc-800 dark:text-zinc-300 font-medium">
            {PERSONAL_INFO.name}
          </span>
          <span>·</span>
          <span>Press ⌘K for commands</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-zinc-900 dark:hover:text-white transition-colors p-1"
          >
            <Github size={15} />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-zinc-900 dark:hover:text-white transition-colors p-1"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={PERSONAL_INFO.socials.blog}
            target="_blank"
            rel="noreferrer"
            aria-label="Hashnode Tech Blog"
            className="hover:text-zinc-900 dark:hover:text-white transition-colors p-1"
          >
            <BookOpen size={15} />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="hover:text-zinc-900 dark:hover:text-white transition-colors ml-1 p-1.5 rounded-lg border border-zinc-200 dark:border-white/[0.08]"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
