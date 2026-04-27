import React from "react";
import { cn } from "../../utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  glow = true,
  className,
  children,
  ...rest
}) => {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-[rgba(34,255,136,0.15)] bg-gradient-to-b from-[rgba(10,20,16,0.7)] to-[rgba(3,16,10,0.5)] backdrop-blur-md p-6 transition-all duration-300",
        glow &&
          "hover:border-[rgba(34,255,136,0.55)] hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(34,255,136,0.18)]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

export const SectionTitle: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}> = ({ eyebrow, title, subtitle, center }) => (
  <div className={cn("mb-12", center && "text-center")}>
    {eyebrow && (
      <div className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--color-neon)]">
        <span className="h-px w-8 bg-[var(--color-neon)]" />
        {eyebrow}
      </div>
    )}
    <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-base md:text-lg text-emerald-100/60 max-w-2xl">
        {subtitle}
      </p>
    )}
  </div>
);
