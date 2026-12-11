"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";

interface MaskRevealProps {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  priority?: boolean;
  sizes?: string;
}

/**
 * Wipes an image in from the bottom. The unclipped outer box is what gets
 * observed, so the reveal fires reliably even though the inner layer starts
 * fully clipped.
 */
export default function MaskReveal({
  src,
  alt,
  className = "",
  children,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: MaskRevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const hidden = reduced ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" };
  const shown = reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" };
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={hidden}
        animate={inView ? shown : hidden}
        transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduced ? undefined : { scale: 1.18 }}
          animate={reduced ? undefined : { scale: inView ? 1 : 1.18 }}
          transition={{ duration: 1.4, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        </motion.div>
        {children}
      </motion.div>
    </div>
  );
}
