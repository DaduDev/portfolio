import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
          04 / Skills
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Technical Arsenal
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          Languages, distributed architectures, cloud platforms, and engineering tools.
        </p>
      </div>

      {/* Categorized Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((cat, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-zinc-900/40 border border-white/[0.06] space-y-4"
          >
            <h3 className="text-sm font-semibold font-mono text-zinc-300 uppercase tracking-wider flex items-center justify-between">
              <span>{cat.name}</span>
              <span className="text-zinc-600 text-xs">[{cat.skills.length}]</span>
            </h3>

            <div className="flex flex-wrap gap-2 pt-1">
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-white/[0.06] text-xs font-mono text-zinc-300 flex items-center justify-between gap-3 group hover:border-white/[0.2] transition-colors"
                >
                  <span>{skill.name}</span>
                  <span className="text-zinc-500 text-[11px]">{skill.level}%</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
