"use client";

import { motion, useReducedMotion } from "motion/react";

interface KineticTitleProps {
  text: string;
  className?: string;
  delay?: number;
  highlight?: string;
  highlightClassName?: string;
}

/**
 * Word-by-word reveal. The wrapper is what gets observed: the words start
 * translated inside overflow-hidden masks, so observing them directly would
 * never report them as visible.
 */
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
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      {words.map((word, index) => {
        const isHighlight = highlight && !highlightConsumed && word === highlight;
        if (isHighlight) highlightConsumed = true;
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
            aria-hidden
          >
            <motion.span
              className={`inline-block ${isHighlight ? highlightClassName : ""}`}
              variants={{
                hidden: reduced ? { opacity: 0 } : { y: "110%", opacity: 0, rotate: 6 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  rotate: 0,
                  transition: {
                    duration: 0.7,
                    delay: delay + index * 0.07,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  },
                },
              }}
            >
              {word}
              {index < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
