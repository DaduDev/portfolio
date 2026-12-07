import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../constants';
import SectionHeader from './SectionHeader';

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-16 sm:py-20 px-5 sm:px-10">
      <SectionHeader
        index="05"
        label="Credentials"
        title="Certifications"
        subtitle="Verified cloud, AI architecture, and enterprise service credentials."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="p-5 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] hover:border-sky-500/35 transition-colors flex flex-col justify-between gap-5"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-sky-600 dark:text-sky-400 font-medium">
                  {cert.issuer}
                </span>
                <span className="text-zinc-500">{cert.badge}</span>
              </div>

              <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white leading-snug">
                {cert.title}
              </h3>

              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {cert.description}
              </p>
            </div>

            <div className="pt-3.5 border-t border-zinc-200/80 dark:border-white/[0.07] flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck size={13} />
                <span>Verified</span>
              </span>

              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <span>{cert.verifyLabel}</span>
                  <ArrowUpRight size={12} />
                </a>
              ) : (
                <span className="text-zinc-500">{cert.verifyLabel}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;
