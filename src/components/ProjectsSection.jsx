import React, { useState } from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import TiltCard from './TiltCard';
import { playClickSound } from '../utils/sound';

const categories = ['All', 'Microservices', 'Full-Stack', 'AI & ML', 'Web Apps'];

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()) || (selectedCategory === 'Web Apps' && p.category === 'Web Apps'));

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
            03 / Projects
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Selected Works
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Production microservices, real-time architectures, and published research.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 self-start sm:self-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playClickSound();
                setSelectedCategory(cat);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-zinc-950 font-medium'
                  : 'bg-zinc-900/60 border border-white/[0.06] text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <TiltCard
            key={project.id}
            className="flex flex-col h-full bg-zinc-900/40 border border-white/[0.08] hover:border-white/[0.18] transition-colors rounded-2xl overflow-hidden"
          >
            {/* Card Thumbnail */}
            <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/[0.1] text-[11px] font-mono text-zinc-300">
                  {project.category}
                </span>
                {project.publicationBadge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-900/90 border border-white/[0.1] text-[10px] font-mono text-zinc-200 font-medium">
                    Published Research
                  </span>
                )}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1 text-zinc-400 hover:text-white transition-colors"
                        title="GitHub Code"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1 text-zinc-400 hover:text-white transition-colors"
                        title="Live Demo"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs text-zinc-400 font-medium">
                  {project.tagline}
                </p>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-1">
                  {project.description}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="pt-4 border-t border-zinc-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-zinc-950 border border-white/[0.06] text-[11px] font-mono text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
