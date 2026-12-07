import React, { useState } from 'react';
import { Github, ArrowUpRight, Layers, Activity } from 'lucide-react';
import { FEATURED_PROJECTS, PAST_PROJECTS } from '../constants';
import SectionHeader from './SectionHeader';
import { playClickSound } from '../utils/sound';

const pastCategories = ['All', 'Microservices', 'Full-Stack', 'AI & ML', 'Web Apps'];

const ProjectCard = ({ project }) => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <article className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/75 dark:bg-[#0b0d11]/85 overflow-hidden transition-colors hover:border-sky-500/35">
      {/* Header Bar */}
      <div className="p-5 sm:p-7 border-b border-zinc-200/80 dark:border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 text-[11px] font-mono">
            <span className="text-zinc-400 dark:text-zinc-500">[{project.index}]</span>
            <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
              {project.status}
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            {project.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-white/[0.25] transition-colors"
            >
              <Github size={14} />
              <span>Source</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              onClick={() => playClickSound()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Benchmark / System Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80 dark:divide-white/[0.07] border-b border-zinc-200/80 dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.015]">
        {project.benchmarks.map((item, idx) => (
          <div key={idx} className="px-5 py-3.5 flex items-center justify-between sm:block">
            <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
              <Activity size={11} className="text-sky-500" />
              <span>{item.metric}</span>
            </div>
            <div className="sm:mt-1 flex items-baseline gap-2">
              <span className="font-display text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                {item.after}
              </span>
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                {item.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Body: Highlights + Interactive Pipeline */}
      <div className="p-5 sm:p-7 space-y-6">
        <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {project.highlights.map((point, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="font-mono text-xs text-sky-500 mt-1 shrink-0">→</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Interactive Architecture Explorer */}
        <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.07] bg-zinc-50/80 dark:bg-[#07080a]/70 p-4 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
            <Layers size={12} className="text-sky-500" />
            <span>Interactive System Flow</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {project.pipelineSteps.map((step, idx) => {
              const selected = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    playClickSound();
                    setActiveStep(idx);
                  }}
                  className={`px-3 py-2 rounded-lg text-left text-[11px] font-mono transition-all cursor-pointer border ${
                    selected
                      ? 'bg-zinc-900 dark:bg-sky-500/15 text-white dark:text-sky-200 border-zinc-900 dark:border-sky-400/40'
                      : 'bg-white dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/[0.07] hover:border-zinc-400 dark:hover:border-white/[0.2]'
                  }`}
                >
                  {step.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-zinc-700 dark:text-zinc-300 pt-1 leading-relaxed">
            {project.pipelineSteps[activeStep].detail}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.07] text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPast =
    selectedCategory === 'All'
      ? PAST_PROJECTS
      : PAST_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 px-5 sm:px-10">
      <SectionHeader
        index="02"
        label="Systems & Projects"
        title="Flagship Architecture"
        subtitle="Production AI control planes, multi-agent A2A workflows, and distributed full-stack systems."
      />

      <div className="space-y-8">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Past Projects Grid */}
      <div className="mt-14 pt-12 border-t border-zinc-200/80 dark:border-white/[0.07]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400 block mb-1.5">
              Archive &amp; Earlier Builds
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Past Projects &amp; Research
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {pastCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playClickSound();
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-medium'
                    : 'bg-white/70 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredPast.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/75 dark:bg-[#0b0d11]/80 overflow-hidden flex flex-col justify-between hover:border-sky-500/35 transition-colors group"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-200">
                      {project.category}
                    </span>
                    {project.publicationBadge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-400/30 text-[10px] font-mono text-sky-200">
                        Published Research
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-white tracking-tight">
                      {project.title}
                    </h4>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => playClickSound()}
                          title="GitHub"
                          className="p-1 text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                          <Github size={15} />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => playClickSound()}
                          title="Live Demo"
                          className="p-1 text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors"
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-xs font-mono text-sky-600 dark:text-sky-400">
                    {project.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-zinc-200/70 dark:border-white/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.06] text-[10px] font-mono text-zinc-600 dark:text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
