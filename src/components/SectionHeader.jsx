import React from 'react';

/**
 * Shared architectural section header with hairline divider and corner crosshair markers.
 */
const SectionHeader = ({ index, label, title, subtitle }) => {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400 mb-2.5">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-500" />
        <span>
          {index} / {label}
        </span>
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
