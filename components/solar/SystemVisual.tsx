import { Sun } from "lucide-react";

export default function SystemVisual({
  paneles,
  kwp,
  dark = true,
  compact = false,
}: {
  paneles: number;
  kwp: number;
  dark?: boolean;
  compact?: boolean;
}) {
  const visible = Math.min(paneles, compact ? 8 : 16);
  const remaining = Math.max(paneles - visible, 0);

  return (
    <div
      className={`solar-panel-scan relative overflow-hidden rounded-[24px] ${
        dark ? "clay-dark-inset" : "clay-inset"
      } ${compact ? "p-4" : "p-5 sm:p-6"}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.35),transparent_68%)] blur-xl"
      />
      <div className="relative flex items-center justify-between gap-3">
        <div>
          <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${dark ? "text-solar-400" : "text-solar-600"}`}>
            Sistema fotovoltaico
          </p>
          <p className={`mt-1 text-lg font-bold ${dark ? "text-white" : "text-navy-950"}`}>
            {kwp} kWp
          </p>
        </div>
        <span className={`grid h-9 w-9 place-items-center rounded-full ${dark ? "bg-solar-500/15 text-solar-400" : "bg-solar-500/15 text-solar-600"}`}>
          <Sun className="h-4 w-4" aria-hidden />
        </span>
      </div>

      <div className={`relative mt-5 grid grid-cols-4 gap-1.5 rounded-2xl p-2.5 ${dark ? "bg-[#0b1220]" : "bg-clay-surface-2"}`}>
        {Array.from({ length: visible }).map((_, index) => (
          <span
            key={index}
            className="panel-cell aspect-[1.55/1] rounded-[5px] border border-sky-300/25"
          >
          </span>
        ))}
        {remaining > 0 ? (
          <span className={`col-span-4 mt-1 text-center text-[10px] font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>
            + {remaining} paneles adicionales
          </span>
        ) : null}
      </div>

      <p className={`mt-3 text-[11px] leading-relaxed ${dark ? "text-slate-500" : "text-slate-500"}`}>
        {paneles} paneles de 550 W · visualización de referencia del arreglo.
      </p>
    </div>
  );
}
