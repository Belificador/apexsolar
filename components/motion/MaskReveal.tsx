"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import type { ReactNode } from "react";

interface MaskRevealProps {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  priority?: boolean;
  sizes?: string;
}

export default function MaskReveal({
  src,
  alt,
  className = "",
  children,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: MaskRevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={reduced ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      {children}
    </motion.div>
  );
}
