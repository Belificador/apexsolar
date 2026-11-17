"use client";

import { useEffect, useRef, useState } from "react";

interface SunBurst {
  id: number;
  x: number;
  y: number;
}

/**
 * Global solar click transition: a sun blooms from the pointer on every click.
 * Purely decorative, pointer-events-none, and disabled for reduced motion.
 */
export default function SunClickEffect() {
  const [bursts, setBursts] = useState<SunBurst[]>([]);
  const idRef = useRef(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = query.matches;
    const onMotionChange = () => {
      reducedRef.current = query.matches;
    };
    query.addEventListener("change", onMotionChange);

    const onClick = (event: MouseEvent) => {
      if (reducedRef.current) return;
      const target = event.target as Element | null;
      if (target?.closest("[disabled], [aria-disabled='true'], [data-no-sun]")) return;

      // Keyboard activation has no coordinates: bloom from the element center.
      let x = event.clientX;
      let y = event.clientY;
      if (event.detail === 0 || (x === 0 && y === 0)) {
        const rect = target?.getBoundingClientRect();
        if (!rect) return;
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      const id = idRef.current++;
      setBursts((previous) => [...previous, { id, x, y }]);
      window.setTimeout(() => {
        setBursts((previous) => previous.filter((burst) => burst.id !== id));
      }, 1000);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      query.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {bursts.map((burst) => (
        <span key={burst.id} className="sun-click" style={{ left: burst.x, top: burst.y }}>
          <span className="sun-click-glow" />
          <span className="sun-click-rays" />
          <span className="sun-click-core" />
        </span>
      ))}
    </div>
  );
}
