"use client";

import { motion, useReducedMotion } from "motion/react";

interface KineticTitleProps {
  text: string;
  className?: string;
  delay?: number;
  highlight?: string;
  highlightClassName?: string;
}

export default function KineticTitle({
  text,
  className,
  delay = 0,
  highlight,
  highlightClassName = "text-solar-500",
}: KineticTitleProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  let highlightConsumed = false;
  return (
    <span className={className} aria-label={text}>
      {words.map((word, index) => {
        const isHighlight = highlight && !highlightConsumed && word === highlight;
        if (isHighlight) highlightConsumed = true;
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-1 align-bottom"
            aria-hidden
          >
            <motion.span
              className={`inline-block ${isHighlight ? highlightClassName : ""}`}
              initial={reduced ? { opacity: 0 } : { y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: delay + index * 0.08,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
