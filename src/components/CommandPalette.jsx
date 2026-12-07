import React, { useEffect, useState, useMemo } from 'react';
import {
  Search,
  ArrowUpRight,
  Copy,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  FileText,
  Github,
  Linkedin,
  BookOpen,
  Terminal,
  Music,
  X
} from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound, playSuccessSound } from '../utils/sound';

const CommandPalette = ({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
  musicPlaying,
  onToggleMusic
}) => {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(
    () => [
      {
        id: 'nav-github',
        group: 'Navigate',
        label: 'Jump to GitHub Activity',
        shortcut: '#github',
        icon: Github,
        run: () => {
          document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Jump to Systems & Projects',
        shortcut: '#projects',
        icon: Terminal,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Jump to Experience & Education',
        shortcut: '#experience',
        icon: Terminal,
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Jump to Technical Stack',
        shortcut: '#skills',
        icon: Terminal,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-credentials',
        group: 'Navigate',
        label: 'Jump to Certifications',
        shortcut: '#certifications',
        icon: Terminal,
        run: () => {
          document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Jump to Contact',
        shortcut: '#contact',
        icon: Terminal,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        }
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied shaikdadapeer4488@gmail.com' : 'Copy Email Address',
        shortcut: 'Email',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(PERSONAL_INFO.email);
          playSuccessSound();
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        }
      },
      {
        id: 'open-resume',
        group: 'Actions',
        label: 'Open Resume PDF (SHAIKDADAPEER.pdf)',
        shortcut: 'PDF',
        icon: FileText,
        run: () => {
          window.open(PERSONAL_INFO.resumeUrl, '_blank', 'noreferrer');
          onClose();
        }
      },
      {
        id: 'toggle-theme',
        group: 'Preferences',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        shortcut: theme === 'dark' ? 'Light' : 'Dark',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        }
      },
      {
        id: 'toggle-music',
        group: 'Preferences',
        label: musicPlaying ? 'Pause Background Ambient Music' : 'Play Background Ambient Music',
        shortcut: musicPlaying ? 'Playing' : 'Paused',
        icon: Music,
        run: () => {
          onToggleMusic();
        }
      },
      {
        id: 'toggle-sound',
        group: 'Preferences',
        label: soundOn ? 'Mute Tactile UI Audio' : 'Enable Tactile UI Audio',
        shortcut: soundOn ? 'On' : 'Off',
        icon: soundOn ? VolumeX : Volume2,
        run: () => {
          onToggleSound();
        }
      },
      {
        id: 'ext-github',
        group: 'Links',
        label: 'Open GitHub (@DaduDev)',
        shortcut: 'External',
        icon: Github,
        run: () => {
          window.open(PERSONAL_INFO.socials.github, '_blank', 'noreferrer');
          onClose();
        }
      },
      {
        id: 'ext-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        shortcut: 'External',
        icon: Linkedin,
        run: () => {
          window.open(PERSONAL_INFO.socials.linkedin, '_blank', 'noreferrer');
          onClose();
        }
      },
      {
        id: 'ext-blog',
        group: 'Links',
        label: 'Read Hashnode Tech Blog',
        shortcut: 'External',
        icon: BookOpen,
        run: () => {
          window.open(PERSONAL_INFO.socials.blog, '_blank', 'noreferrer');
          onClose();
        }
      }
    ],
    [copiedEmail, theme, soundOn, musicPlaying, onClose, onToggleTheme, onToggleSound, onToggleMusic]
  );

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#0d0f13] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-white/[0.08]">
          <Search size={16} className="text-zinc-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or link..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none font-sans"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-zinc-500">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    playClickSound();
                    item.run();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={15} className="text-zinc-400 group-hover:text-sky-500 transition-colors" />
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 flex items-center gap-1">
                    {item.shortcut}
                    {item.group === 'Links' && <ArrowUpRight size={12} />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>dadudev // command palette</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
