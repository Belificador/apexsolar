"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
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

interface Spark {
  id: number;
  sx: number;
  sy: number;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  size: number;
  sparks: Spark[];
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-solar-gradient text-navy-950 shadow-lg shadow-solar-500/30 hover:shadow-xl hover:shadow-solar-500/40",
  dark: "bg-navy-950 text-white hover:bg-navy-900",
  ghost: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

/** How many sparks fan out from the click point. */
const SPARK_COUNT = 9;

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
  const idRef = useRef(0);
  const [bursts, setBursts] = useState<Burst[]>([]);

  function spawnBurst(event: MouseEvent<HTMLElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Keyboard activation reports 0,0 — burst from the center instead.
    const isKeyboard = event.detail === 0;
    const x = isKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = isKeyboard ? rect.height / 2 : event.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 2;
    const id = idRef.current++;

    const sparks: Spark[] = Array.from({ length: SPARK_COUNT }, (_, index) => {
      const angle = (index / SPARK_COUNT) * Math.PI * 2;
      const distance = 26 + (index % 3) * 11;
      return {
        id: index,
        sx: Math.round(Math.cos(angle) * distance),
        sy: Math.round(Math.sin(angle) * distance),
      };
    });

    setBursts((previous) => [...previous.slice(-2), { id, x, y, size, sparks }]);
    window.setTimeout(() => {
      setBursts((previous) => previous.filter((burst) => burst.id !== id));
    }, 760);
  }

  const sharedClass = `solar-sheen-host group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-semibold transition-colors ${VARIANTS[variant]} ${SIZES[size]} disabled:opacity-50 disabled:pointer-events-none ${className}`;

  const effects = (
    <>
      <span className="solar-sheen" aria-hidden />
      {bursts.map((burst) => (
        <span key={burst.id} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <span
            className="solar-ripple absolute rounded-full bg-white/70"
            style={{
              left: burst.x - burst.size / 2,
              top: burst.y - burst.size / 2,
              width: burst.size,
              height: burst.size,
            }}
          />
          {burst.sparks.map((spark) => (
            <span
              key={spark.id}
              className="solar-spark absolute h-1.5 w-1.5 rounded-full bg-gold-200 shadow-[0_0_6px_2px_rgba(251,191,36,0.55)]"
              style={
                {
                  left: burst.x - 3,
                  top: burst.y - 3,
                  "--sx": `${spark.sx}px`,
                  "--sy": `${spark.sy}px`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      ))}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        onClick={spawnBurst}
        className={sharedClass}
        whileHover={reduced ? undefined : { scale: 1.03, y: -1 }}
        whileTap={reduced ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        {effects}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={(event) => {
        spawnBurst(event);
        onClick?.();
      }}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClass}
      whileHover={reduced || disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={reduced || disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {effects}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
