import React from 'react';
import { EXPERIENCES } from '../constants';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
          02 / Experience
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Professional Record &amp; Education
        </h2>
      </div>

      {/* Clean Vertical Timeline */}
      <div className="relative border-l border-zinc-800 ml-3 sm:ml-4 pl-6 sm:pl-8 space-y-12">
        {EXPERIENCES.map((exp, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-zinc-700 border-2 border-[#09090b] group-hover:bg-white transition-colors" />

            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="text-sm text-zinc-300 font-medium">
                    {exp.company}
                  </div>
                </div>

                <div className="text-xs font-mono text-zinc-500">
                  {exp.duration} • {exp.location}
                </div>
              </div>

              {/* Accomplishments */}
              <ul className="space-y-2 pt-1 text-sm text-zinc-400 leading-relaxed list-disc list-outside ml-4">
                {exp.points.map((point, pIdx) => (
                  <li key={pIdx}>
                    {point}
                  </li>
                ))}
              </ul>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-white/[0.06] text-xs font-mono text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
