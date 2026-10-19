import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { useForm } from '@formspree/react';
import { PERSONAL_INFO } from '../constants';
import { playClickSound, playSuccessSound } from '../utils/sound';

const ContactSection = () => {
  const [formState, handleSubmit] = useForm('xdknbgve');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    playSuccessSound();
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    playSuccessSound();
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleFormSubmit = async (e) => {
    playClickSound();
    await handleSubmit(e);
    if (!formState.errors || formState.errors.length === 0) {
      playSuccessSound();
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="mb-14">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
          06 / Contact
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Get in Touch
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          Have an engineering challenge, an open role, or a project? Reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info */}
        <div className="md:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/[0.06] space-y-4 text-xs font-mono">
            <span className="text-zinc-500 block uppercase tracking-wider text-[11px]">Direct Contact</span>

            <div className="flex items-center justify-between gap-2 text-zinc-300">
              <span className="flex items-center gap-2 truncate">
                <Mail size={14} className="text-zinc-400 shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </span>
              <button
                onClick={handleCopyEmail}
                className="text-zinc-400 hover:text-white p-1 transition-colors"
                title="Copy email"
              >
                {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-zinc-300">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-zinc-400 shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </span>
              <button
                onClick={handleCopyPhone}
                className="text-zinc-400 hover:text-white p-1 transition-colors"
                title="Copy phone"
              >
                {copiedPhone ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>

            <div className="flex items-center gap-2 text-zinc-400 pt-2 border-t border-zinc-800">
              <MapPin size={14} className="text-zinc-400 shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/40 border border-white/[0.06] text-xs space-y-2 text-zinc-400">
            <span className="text-zinc-300 font-medium block">Profiles</span>
            <div className="flex flex-col space-y-1.5 font-mono">
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center justify-between py-1 border-b border-zinc-850"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center justify-between py-1 border-b border-zinc-850"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PERSONAL_INFO.socials.blog}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center justify-between py-1"
              >
                <span>Hashnode Blog</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Form */}
        <div className="md:col-span-7">
          <div className="p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-white/[0.06]">
            {formState.succeeded ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check size={24} />
                </div>
                <h3 className="text-lg font-bold text-white">Message Sent</h3>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-zinc-400">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-white/[0.08] focus:border-zinc-500 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-zinc-400">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-white/[0.08] focus:border-zinc-500 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-zinc-400">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="How can I help you?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-white/[0.08] focus:border-zinc-500 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState.submitting}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-medium bg-white text-zinc-950 hover:bg-zinc-200 transition-colors font-sans cursor-pointer disabled:opacity-50"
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
