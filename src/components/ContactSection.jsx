import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { useForm } from '@formspree/react';
import { PERSONAL_INFO } from '../constants';
import SectionHeader from './SectionHeader';
import { playClickSound, playSuccessSound } from '../utils/sound';

const ContactSection = () => {
  const [formState, handleSubmit] = useForm('xdknbgve');
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (field, value) => {
    navigator.clipboard?.writeText(value);
    playSuccessSound();
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFormSubmit = async (e) => {
    playClickSound();
    await handleSubmit(e);
    if (!formState.errors || formState.errors.length === 0) {
      playSuccessSound();
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 px-5 sm:px-10">
      <SectionHeader
        index="06"
        label="Contact"
        title="Initiate a Conversation"
        subtitle="Open to AI systems engineering, backend architecture discussions, and building."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Info Rail */}
        <div className="md:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] space-y-4 text-xs font-mono">
            <span className="text-zinc-500 block uppercase tracking-wider text-[11px]">
              Direct Channels
            </span>

            <div className="flex items-center justify-between gap-2 text-zinc-700 dark:text-zinc-300">
              <span className="flex items-center gap-2 truncate">
                <Mail size={14} className="text-sky-500 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </span>
              <button
                onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                aria-label="Copy email address"
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white p-1 transition-colors"
                title="Copy email"
              >
                {copiedField === 'email' ? (
                  <Check size={14} className="text-emerald-500" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-zinc-700 dark:text-zinc-300">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-sky-500 shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </span>
              <button
                onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                aria-label="Copy phone number"
                className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white p-1 transition-colors"
                title="Copy phone"
              >
                {copiedField === 'phone' ? (
                  <Check size={14} className="text-emerald-500" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 text-zinc-500 pt-2 border-t border-zinc-200/80 dark:border-white/[0.07]">
              <MapPin size={14} className="text-sky-500 shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] text-xs space-y-2">
            <span className="text-zinc-500 font-mono uppercase tracking-wider text-[11px] block">
              Digital Footprint
            </span>
            <div className="flex flex-col divide-y divide-zinc-200/80 dark:divide-white/[0.06] font-mono text-zinc-700 dark:text-zinc-300">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-950 dark:hover:text-white flex items-center justify-between py-2 transition-colors"
              >
                <span>GitHub (@DaduDev)</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-950 dark:hover:text-white flex items-center justify-between py-2 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PERSONAL_INFO.socials.blog}
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-950 dark:hover:text-white flex items-center justify-between py-2 transition-colors"
              >
                <span>Hashnode Blog</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="md:col-span-7">
          <div className="p-6 rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02]">
            {formState.succeeded ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
                  <Check size={22} />
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                  Transmission Received
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto">
                  Thanks for reaching out. I will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#07080a] border border-zinc-200 dark:border-white/[0.09] focus:border-sky-500 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#07080a] border border-zinc-200 dark:border-white/[0.09] focus:border-sky-500 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your team, architecture challenge, or idea..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#07080a] border border-zinc-200 dark:border-white/[0.09] focus:border-sky-500 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState.submitting}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {formState.submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
