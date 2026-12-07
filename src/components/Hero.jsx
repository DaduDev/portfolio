import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Copy,
  Check,
  Github,
  Linkedin,
  BookOpen,
  Terminal
} from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound, playSuccessSound } from '../utils/sound';

const Hero = ({ onOpenPalette }) => {
  const [istTime, setIstTime] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    playSuccessSound();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="home" className="relative pt-28 sm:pt-32 pb-16 px-5 sm:px-10">
      {/* Top Telemetry Rail */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-10 border-b border-zinc-200/80 dark:border-white/[0.07] text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
        <div className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-zinc-800 dark:text-zinc-200 font-medium">
            Software Engineer @ Capgemini
          </span>
          <span className="hidden sm:inline text-zinc-400 dark:text-zinc-600">•</span>
          <span className="hidden sm:inline">Bangalore, IN</span>
        </div>

        <div className="flex items-center gap-3">
          {istTime && (
            <span className="tabular-nums">
              BLR {istTime} IST
            </span>
          )}
          <button
            onClick={() => {
              playClickSound();
              onOpenPalette();
            }}
            className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded border border-zinc-200 dark:border-white/[0.1] hover:border-sky-500/40 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <Terminal size={11} />
            <span>⌘K</span>
          </button>
        </div>
      </div>

      {/* Main Editorial Intro */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-8 mb-10">
        <div className="space-y-5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-[11px] font-mono text-sky-700 dark:text-sky-300">
            <span>AI Systems · Control Planes · Multi-Agent Tooling</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.035em] leading-[1.05] text-zinc-950 dark:text-white">
            {PERSONAL_INFO.name}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
            {PERSONAL_INFO.headline}
          </p>

          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
            Building async <span className="text-zinc-900 dark:text-zinc-100 font-medium">MCP execution gateways</span> in FastAPI + Redis Lua, multi-agent <span className="text-zinc-900 dark:text-zinc-100 font-medium">Google ADK &amp; A2A</span> telemetry workflows with DuckDB, and enterprise <span className="text-zinc-900 dark:text-zinc-100 font-medium">Siemens Teamcenter</span> migration pipelines at Capgemini.
          </p>
        </div>

        {/* Minimalist Avatar Frame */}
        <div className="shrink-0">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.15] bg-zinc-100 dark:bg-zinc-900 shadow-md">
            <img
              src={PERSONAL_INFO.avatarUrl}
              alt={PERSONAL_INFO.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Tactile Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-12">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => {
              playClickSound();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            <span>Explore Systems</span>
            <ArrowDownRight size={15} />
          </button>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClickSound()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-zinc-200 dark:border-white/[0.12] bg-white/70 dark:bg-white/[0.03] text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/[0.25] transition-colors"
          >
            <span>Resume PDF</span>
            <ArrowUpRight size={14} className="text-zinc-400" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-zinc-200/80 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] transition-colors"
          >
            {copiedEmail ? (
              <>
                <Check size={13} className="text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied email</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <Github size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socials.blog}
            target="_blank"
            rel="noreferrer"
            aria-label="Hashnode Tech Blog"
            className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/[0.06] hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <BookOpen size={17} />
          </a>
        </div>
      </div>

      {/* Telemetry Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border border-zinc-200/90 dark:border-white/[0.08] rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/90 dark:divide-white/[0.08] bg-white/60 dark:bg-white/[0.02]">
        {PERSONAL_INFO.telemetryStats.map((stat, idx) => (
          <div key={idx} className="p-4 sm:p-5">
            <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {stat.value}
            </div>
            <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mt-0.5">
              {stat.label}
            </div>
            <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-500 mt-1">
              {stat.detail}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
