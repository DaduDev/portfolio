import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Twitter, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound } from '../utils/sound';

const Hero = () => {
  const scrollToSection = (id) => {
    playClickSound();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-center items-center pt-32 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        {/* Availability Status */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-white/[0.08] mb-8 text-xs font-mono text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Software Engineer at Capgemini • Bangalore, India</span>
        </div>

        {/* Dadapeer Portrait Avatar */}
        <div className="relative mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white/[0.12] shadow-xl">
            <img
              src="/Amogha.jpg"
              alt="Shaik Dadapeer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Name Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4">
          Shaik Dadapeer
        </h1>

        {/* Role Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-zinc-300 font-medium max-w-2xl mb-6 tracking-tight">
          Engineering scalable distributed systems, .NET Core microservices, and modern web architectures.
        </p>

        {/* Narrative */}
        <p className="max-w-xl text-zinc-400 text-sm sm:text-base mb-10 leading-relaxed font-normal">
          Building high-throughput enterprise platforms using <span className="text-zinc-200">.NET Core</span>, asynchronous low-latency messaging with <span className="text-zinc-200">RabbitMQ &amp; gRPC</span>, and responsive frontends with <span className="text-zinc-200">React &amp; AngularJS</span>.
        </p>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white text-zinc-950 hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer font-sans"
          >
            <span>View Projects</span>
            <ArrowDown size={14} />
          </button>

          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Shaik_Dadapeer_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.1] hover:border-white/[0.2] transition-colors flex items-center gap-1.5 cursor-pointer font-sans"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} className="text-zinc-400" />
          </a>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-transparent hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>

        {/* Social Icons Strip */}
        <div className="flex items-center gap-4 text-zinc-400 mb-14">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition-colors p-1"
          >
            <Github size={18} />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition-colors p-1"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={PERSONAL_INFO.socials.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter / X"
            className="hover:text-white transition-colors p-1"
          >
            <Twitter size={18} />
          </a>
          <a
            href={PERSONAL_INFO.socials.blog}
            target="_blank"
            rel="noreferrer"
            aria-label="Hashnode Tech Blog"
            className="hover:text-white transition-colors p-1"
          >
            <BookOpen size={18} />
          </a>
        </div>

        {/* Clean Metrics Line */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl pt-8 border-t border-zinc-800/80">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500 font-normal mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
