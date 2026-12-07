import React from 'react';
import { SKILL_GROUPS } from '../constants';
import SectionHeader from './SectionHeader';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 px-5 sm:px-10">
      <SectionHeader
        index="04"
        label="Technical Stack"
        title="Tools, Protocols & Infrastructure"
        subtitle="Core languages, agentic protocols, observability systems, and cloud platforms."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className="p-5 sm:p-6 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] hover:border-sky-500/35 transition-colors space-y-4"
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-900 dark:text-zinc-200 font-semibold uppercase tracking-wider">
                {group.name}
              </span>
              <span className="text-zinc-400 dark:text-zinc-500">[{group.index}]</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-zinc-100/90 dark:bg-[#07080a] border border-zinc-200/80 dark:border-white/[0.08] text-xs font-mono text-zinc-800 dark:text-zinc-200 hover:border-sky-500/40 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
