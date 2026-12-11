/**
 * Puffy 3D clay sun with slowly rotating rays. Pure CSS, no client JS.
 */
export default function ClaySun({
  className = "",
  rays = 12,
}: {
  className?: string;
  rays?: number;
}) {
  return (
    <div aria-hidden className={`pointer-events-none relative aspect-square ${className}`}>
      <div className="spin-slow absolute inset-0">
        {Array.from({ length: rays }).map((_, index) => (
          <span
            key={index}
            className="sun-ray"
            style={{
              transform: `translate(-50%, -50%) rotate(${(360 / rays) * index}deg) translateY(-185%)`,
            }}
          />
        ))}
      </div>
      <div className="tone-sun-strong clay-sphere absolute inset-[22%]">
        <span className="absolute left-[22%] top-[16%] h-[18%] w-[26%] rotate-[-28deg] rounded-full bg-white/70 blur-[2px]" />
      </div>
    </div>
  );
}
