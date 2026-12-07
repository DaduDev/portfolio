import React from 'react';
import { MapPin, Mail, GraduationCap, BookOpen, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import SectionHeader from './SectionHeader';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-20 px-5 sm:px-10">
      <SectionHeader
        index="01"
        label="About"
        title="Engineering Focus & Background"
      />

      <div className="space-y-4 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
        <p>
          I am a Software Engineer at <span className="text-zinc-950 dark:text-white font-medium">Capgemini</span> in Bangalore, working on legacy-to-Siemens Teamcenter data migrations and technical documentation rendering pipelines for a global aerospace client—troubleshooting file-level ingestion failures and debugging custom Java processing workflows.
        </p>
        <p>
          Outside of enterprise delivery, I design and benchmark <span className="text-zinc-950 dark:text-white font-medium">deterministic AI systems</span>: async MCP execution control planes with FastAPI, PostgreSQL idempotency leases, single-roundtrip Redis Lua circuit breakers, and multi-agent Google ADK / A2A pipelines backed by DuckDB and OpenTelemetry.
        </p>
      </div>

      {/* Modular Bento Metadata */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
        <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02] flex items-center gap-3 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          <MapPin size={15} className="text-sky-500 shrink-0" />
          <span>{PERSONAL_INFO.location}</span>
        </div>

        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="p-4 rounded-xl border border-zinc-200/80 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02] hover:border-sky-500/40 flex items-center justify-between gap-3 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
        >
          <span className="flex items-center gap-3 truncate">
            <Mail size={15} className="text-sky-500 shrink-0" />
            <span className="truncate">{PERSONAL_INFO.email}</span>
          </span>
          <ArrowUpRight size={13} className="shrink-0 opacity-60" />
        </a>

        <div className="p-4 rounded-xl border border-zinc-200/80 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02] flex items-center gap-3 text-xs font-mono text-zinc-600 dark:text-zinc-400">
          <GraduationCap size={15} className="text-sky-500 shrink-0" />
          <span>
            {PERSONAL_INFO.education.shortName} · B.Tech CSE &amp; BS ({PERSONAL_INFO.education.gpa} GPA)
          </span>
        </div>

        <a
          href={PERSONAL_INFO.socials.blog}
          target="_blank"
          rel="noreferrer"
          className="p-4 rounded-xl border border-zinc-200/80 dark:border-white/[0.07] bg-white/60 dark:bg-white/[0.02] hover:border-sky-500/40 flex items-center justify-between gap-3 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
        >
          <span className="flex items-center gap-3">
            <BookOpen size={15} className="text-sky-500 shrink-0" />
            <span>dadudev.hashnode.dev</span>
          </span>
          <ArrowUpRight size={13} className="shrink-0 opacity-60" />
        </a>
      </div>
    </section>
  );
};

export default AboutSection;
