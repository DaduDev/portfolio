import React from 'react';
import { MapPin, Mail, GraduationCap, BookOpen, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
          01 / About
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Background &amp; Philosophy
        </h2>
      </div>

      <div className="space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed">
        <p>
          I am a Software Engineer at <span className="text-white font-medium">Capgemini</span> based in Bangalore, India. My core focus centers on designing distributed enterprise platforms using <span className="text-white font-medium">.NET Core</span>, decoupling complex business logic into independent microservices, and implementing asynchronous messaging via <span className="text-white font-medium">RabbitMQ</span> and <span className="text-white font-medium">gRPC</span>.
        </p>

        <p>
          Prior to Capgemini, I completed training at <span className="text-white font-medium">Cognizant</span> where I gained practical experience with IT Service Management architectures and earned the <span className="text-white font-medium">ServiceNow Certified System Administrator (CSA)</span> credential. I graduated in May 2025 with an <span className="text-white font-medium">8.3 GPA</span> in Computer Science &amp; Engineering and Business Systems from Rajeev Gandhi Memorial College of Engineering &amp; Technology.
        </p>

        <p>
          Alongside backend architecture, I develop full-stack applications with <span className="text-white font-medium">React, Next.js, and AngularJS</span>, author technical articles on <a href={PERSONAL_INFO.socials.blog} target="_blank" rel="noreferrer" className="text-white hover:underline underline-offset-4 inline-flex items-center gap-0.5">Hashnode <ExternalLink size={12} /></a>, and conduct machine learning research—having co-authored a peer-reviewed publication in <span className="text-zinc-200 italic">Power System Technology</span> on hybrid prescription recommendation systems.
        </p>
      </div>

      {/* Quick Facts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10 pt-10 border-t border-zinc-800 text-xs sm:text-sm font-mono text-zinc-400">
        <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] flex items-center gap-2.5">
          <MapPin size={15} className="text-zinc-400 shrink-0" />
          <span>{PERSONAL_INFO.location}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] flex items-center gap-2.5">
          <Mail size={15} className="text-zinc-400 shrink-0" />
          <a href={`mailto:${PERSONAL_INFO.email}`} className="truncate hover:text-white transition-colors">
            {PERSONAL_INFO.email}
          </a>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] flex items-center gap-2.5">
          <GraduationCap size={15} className="text-zinc-400 shrink-0" />
          <span>B.Tech CSE &amp; Business Systems (8.3 GPA)</span>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] flex items-center gap-2.5">
          <BookOpen size={15} className="text-zinc-400 shrink-0" />
          <a href={PERSONAL_INFO.socials.blog} target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
            dadudev.hashnode.dev
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
