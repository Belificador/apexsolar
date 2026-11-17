"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Variant = "primary" | "dark" | "ghost";
type Size = "sm" | "md" | "lg";

interface SolarButtonProps {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  variant?: Variant;
  size?: Size;
  className?: string;
  "aria-label"?: string;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-solar-gradient text-navy-950 shadow-lg shadow-solar-500/30 hover:shadow-xl hover:shadow-solar-500/40",
  dark: "bg-navy-950 text-white hover:bg-navy-900",
  ghost: "border border-solar-500/25 bg-white text-gray-700 hover:bg-solar-500/5",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

/**
 * Solar-styled button/link. Its press animation is the global SunClickEffect;
 * here we add the spring micro-interaction and the light sheen on hover.
 */
export default function SolarButton({
  children,
  href,
  type = "button",
  onClick,
  disabled,
  variant = "primary",
  size = "md",
  className = "",
  "aria-label": ariaLabel,
}: SolarButtonProps) {
  const reduced = useReducedMotion();
  const sharedClass = `solar-sheen-host group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-semibold transition-colors ${VARIANTS[variant]} ${SIZES[size]} disabled:opacity-50 disabled:pointer-events-none ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        className={sharedClass}
        whileHover={reduced ? undefined : { scale: 1.03, y: -1 }}
        whileTap={reduced ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <span className="solar-sheen" aria-hidden />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClass}
      whileHover={reduced || disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={reduced || disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <span className="solar-sheen" aria-hidden />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
