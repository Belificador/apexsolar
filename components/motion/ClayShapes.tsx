/**
 * Decorative floating clay shapes for section backgrounds.
 * Each preset is a set of absolutely positioned morphing blobs, spheres and rings.
 */
type Preset = "hero" | "warm" | "cool" | "night" | "corner";

const PRESETS: Record<Preset, { className: string }[]> = {
  hero: [
    { className: "clay-blob tone-lilac -left-24 top-24 h-64 w-64 opacity-70" },
    { className: "clay-blob delay-1 tone-sky -right-20 bottom-24 h-72 w-72 opacity-60" },
    { className: "clay-blob delay-2 tone-coral -left-16 bottom-[12%] h-40 w-40 opacity-50" },
    { className: "clay-sphere tone-mint-strong float-c absolute left-[6%] bottom-[18%] h-10 w-10" },
    { className: "clay-sphere tone-coral-strong float-a absolute right-[46%] top-[14%] hidden h-6 w-6 lg:block" },
  ],
  warm: [
    { className: "clay-blob tone-sun -right-28 top-16 h-72 w-72 opacity-60" },
    { className: "clay-blob delay-1 tone-coral -left-28 bottom-16 h-56 w-56 opacity-45" },
    { className: "clay-sphere tone-lilac-strong float-b absolute right-[8%] bottom-[12%] h-12 w-12" },
  ],
  cool: [
    { className: "clay-blob tone-sky -left-28 top-16 h-72 w-72 opacity-60" },
    { className: "clay-blob delay-2 tone-mint -right-28 bottom-16 h-60 w-60 opacity-55" },
    { className: "clay-sphere tone-sun-strong float-a absolute left-[10%] bottom-[14%] h-9 w-9" },
  ],
  night: [
    { className: "clay-blob tone-sun-strong -right-28 top-12 h-64 w-64 opacity-25" },
    { className: "clay-blob delay-1 tone-lilac-strong -left-28 bottom-16 h-72 w-72 opacity-20" },
    { className: "clay-sphere tone-sky-strong float-c absolute right-[12%] bottom-[10%] h-8 w-8 opacity-80" },
  ],
  corner: [
    { className: "clay-blob tone-lilac -right-24 top-10 h-60 w-60 opacity-50" },
    { className: "clay-sphere tone-sun-strong float-b absolute left-[7%] top-[18%] h-8 w-8" },
  ],
};

export default function ClayShapes({ preset }: { preset: Preset }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PRESETS[preset].map((shape, index) => (
        <span key={index} className={shape.className} />
      ))}
    </div>
  );
}
