import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO } from '../constants';
import SectionHeader from './SectionHeader';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 px-5 sm:px-10">
      <SectionHeader
        index="03"
        label="Experience & Education"
        title="Engineering Record"
      />

      {/* Professional Timeline */}
      <div className="relative border-l border-zinc-200 dark:border-white/[0.1] ml-2.5 pl-6 sm:pl-8 space-y-10">
        {EXPERIENCES.map((exp) => (
          <div key={exp.id} className="relative group">
            <div
              className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full border-2 border-zinc-50 dark:border-[#07080a] transition-colors ${
                exp.active ? 'bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-600 group-hover:bg-sky-500'
              }`}
            />

            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {exp.company}
                  </div>
                </div>
                <div className="text-xs font-mono text-zinc-500">
                  {exp.duration} · {exp.location}
                </div>
              </div>

              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {exp.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex gap-2.5">
                    <span className="text-sky-500 font-mono text-xs mt-1 shrink-0">→</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.06] text-[11px] font-mono text-zinc-600 dark:text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Education Block */}
      <div className="mt-12 p-5 sm:p-6 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 shrink-0">
            <GraduationCap size={18} />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
              {PERSONAL_INFO.education.institution}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
              {PERSONAL_INFO.education.degree}
            </p>
          </div>
        </div>

        <div className="text-xs font-mono text-zinc-600 dark:text-zinc-400 sm:text-right shrink-0">
          <div className="text-zinc-900 dark:text-white font-semibold">
            GPA: {PERSONAL_INFO.education.gpa}
          </div>
          <div className="mt-0.5">
            {PERSONAL_INFO.education.graduation} · {PERSONAL_INFO.education.location}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
