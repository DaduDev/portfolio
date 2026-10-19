import React from 'react';
import { ExternalLink, BookOpen, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, PUBLICATIONS } from '../constants';
import TiltCard from './TiltCard';

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
          05 / Credentials
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Publications &amp; Certifications
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          Peer-reviewed research and accredited industry cloud &amp; AI credentials.
        </p>
      </div>

      {/* Published Research Card */}
      {PUBLICATIONS.map((pub, idx) => (
        <div key={idx} className="mb-10">
          <div className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-white/[0.08] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
                <BookOpen size={14} className="text-zinc-400" /> {pub.type}
              </span>
              <span>{pub.journal} • {pub.date}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              "{pub.title}"
            </h3>

            <p className="text-sm text-zinc-400 leading-relaxed">
              {pub.abstract}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-800/80">
              <div className="flex flex-wrap gap-1.5">
                {pub.keywords.map((kw, kIdx) => (
                  <span
                    key={kIdx}
                    className="px-2 py-0.5 rounded bg-zinc-950 border border-white/[0.05] text-[11px] font-mono text-zinc-400"
                  >
                    #{kw}
                  </span>
                ))}
              </div>

              <a
                href={pub.link}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>Reference link</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Certifications 2-Column Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CERTIFICATIONS.map((cert) => (
          <TiltCard
            key={cert.id}
            className="p-5 bg-zinc-900/40 border border-white/[0.06] hover:border-white/[0.16] transition-colors rounded-xl flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                <span className="text-zinc-400 font-medium">{cert.issuer}</span>
                <span>{cert.category}</span>
              </div>

              <h4 className="text-sm sm:text-base font-semibold text-white tracking-tight">
                {cert.title}
              </h4>

              <p className="text-xs text-zinc-400 leading-relaxed">
                {cert.skillsLearned}
              </p>
            </div>

            <div className="pt-4 mt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
              <span className="flex items-center gap-1 text-zinc-400 text-[11px]">
                <ShieldCheck size={13} className="text-zinc-400" /> Verified
              </span>
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>Verify credential</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;
