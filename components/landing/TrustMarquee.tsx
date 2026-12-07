"use client";

import { Zap, ShieldCheck, BatteryCharging, Wallet, Leaf, Clock } from "lucide-react";

const ITEMS = [
  { icon: Wallet, text: "Ahorro de hasta el 80 %" },
  { icon: ShieldCheck, text: "25 años de garantía" },
  { icon: BatteryCharging, text: "Respaldo energético" },
  { icon: Clock, text: "Contacto en menos de 24 h" },
  { icon: Leaf, text: "Energía limpia y silenciosa" },
  { icon: Zap, text: "Visita técnica sin costo" },
];

export default function TrustMarquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div
      className="overflow-hidden border-y border-clay-shadow/15 bg-clay-surface/70 py-4 backdrop-blur-sm"
      aria-hidden
    >
      <div className="marquee-track flex w-max items-center gap-12 px-6">
        {doubled.map((item, index) => (
          <span
            key={index}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 whitespace-nowrap"
          >
            <item.icon className="h-4 w-4 text-solar-600" aria-hidden />
            {item.text}
          </span>
        ))}
      </div>
      <style jsx>{`
        .marquee-track {
          animation: marquee 30s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
