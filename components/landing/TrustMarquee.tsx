import { BatteryCharging, Clock, Leaf, ShieldCheck, Sun, Wallet, Wrench, Zap } from "lucide-react";

const ROW_A = [
  { icon: Wallet, text: "Ahorro de hasta el 80 %", tone: "tone-sun-strong" },
  { icon: ShieldCheck, text: "25 años de garantía", tone: "tone-lilac-strong" },
  { icon: BatteryCharging, text: "Respaldo energético", tone: "tone-mint-strong" },
  { icon: Clock, text: "Contacto en menos de 24 h", tone: "tone-sky-strong" },
];

const ROW_B = [
  { icon: Leaf, text: "Energía limpia y silenciosa", tone: "tone-mint-strong" },
  { icon: Zap, text: "Visita técnica sin costo", tone: "tone-coral-strong" },
  { icon: Wrench, text: "Instalación en 1 a 3 días", tone: "tone-sky-strong" },
  { icon: Sun, text: "Caracas · Valencia · Maracaibo", tone: "tone-sun-strong" },
];

function Row({ items, reverse }: { items: typeof ROW_A; reverse?: boolean }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className={`${reverse ? "marquee-reverse" : "marquee"} flex w-max items-center gap-4 px-2`}>
      {repeated.map((item, index) => (
        <span
          key={index}
          className="clay-pill flex items-center gap-2.5 whitespace-nowrap py-1.5 pl-1.5 pr-5 text-sm font-extrabold text-navy-950"
        >
          <span className={`clay-sphere ${item.tone} grid h-8 w-8 place-items-center`}>
            <item.icon className="h-4 w-4 text-navy-950" aria-hidden />
          </span>
          {item.text}
        </span>
      ))}
    </div>
  );
}

export default function TrustMarquee() {
  return (
    <div className="marquee-host relative -my-4 overflow-hidden py-10" aria-hidden>
      <div className="tone-sun clay -rotate-2 scale-105 rounded-none py-4">
        <Row items={ROW_A} />
      </div>
      <div className="tone-lilac clay relative mt-3 rotate-1 scale-105 rounded-none py-4">
        <Row items={ROW_B} reverse />
      </div>
    </div>
  );
}
