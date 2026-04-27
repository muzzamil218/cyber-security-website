import React from "react";

export const PageHero: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
}> = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative overflow-hidden border-b border-[rgba(34,255,136,0.1)]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/3 w-96 h-96 bg-[var(--color-neon)]/10 rounded-full blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(34,255,136,0.3)] bg-[rgba(34,255,136,0.05)] px-3 py-1 mb-5">
            <span className="text-xs font-mono text-[var(--color-neon)]">
              {eyebrow}
            </span>
          </div>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white max-w-4xl mx-auto leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-lg text-emerald-100/60 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
