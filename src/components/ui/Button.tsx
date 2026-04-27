import React from "react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

type Variant = "primary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 font-medium tracking-wide rounded-md transition-all duration-300 ease-out select-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-neon)] text-black hover:bg-[#5dffa6] hover:shadow-[0_0_24px_rgba(34,255,136,0.55)] hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-[var(--color-neon)] hover:bg-[rgba(34,255,136,0.08)]",
  outline:
    "border border-[rgba(34,255,136,0.4)] text-[var(--color-neon)] hover:border-[var(--color-neon)] hover:shadow-[0_0_18px_rgba(34,255,136,0.35)] hover:-translate-y-0.5",
  danger:
    "bg-red-500/90 text-white hover:bg-red-500 hover:shadow-[0_0_22px_rgba(255,80,80,0.45)]",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

interface ButtonProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  as?: "button";
}

interface LinkButtonProps extends BaseProps {
  as: "link";
  to: string;
}

type Props = ButtonProps | LinkButtonProps;

export const Button: React.FC<Props> = (props) => {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("as" in props && props.as === "link") {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  const { as: _as, ...rest } = props as ButtonProps;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
};
