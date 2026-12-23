import Image from "next/image";

export function Sun({ className, preload = false }: { className: string; preload?: boolean }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-[14%] -z-10 animate-sun rounded-full bg-sun/35" aria-hidden />
      <div className="absolute -inset-[6%] -z-10 animate-sun rounded-full bg-sun/50" aria-hidden />
      <Image
        src="/icon.png"
        alt={preload ? "Sumaya’s puppy meditating on a purple cushion" : ""}
        width={1024}
        height={1024}
        sizes="(min-width: 1024px) 384px, 320px"
        preload={preload}
        className="h-auto w-full rounded-full"
      />
    </div>
  );
}

export function Hills() {
  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full md:h-40"
      aria-hidden
    >
      <path fill="#7a5596" d="M0 110 C220 30 420 40 660 100 S1150 150 1440 50 V200 H0Z" />
      <path fill="#533f88" d="M0 150 C260 90 520 170 800 130 S1240 90 1440 130 V200 H0Z" />
      <path fill="#33276b" d="M0 185 C340 130 640 200 960 170 S1320 160 1440 180 V200 H0Z" />
    </svg>
  );
}

export function Sparkles() {
  const sparkles = [
    ["2%", "42%", 20, "0s"],
    ["47%", "7%", 18, "1.4s"],
    ["92%", "16%", 26, "0.8s"],
    ["95%", "56%", 16, "3.4s"],
  ] as const;
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block" aria-hidden>
      {sparkles.map(([left, top, size, delay]) => (
        <svg
          key={left}
          viewBox="0 0 24 24"
          width={size}
          height={size}
          className="absolute animate-twinkle fill-sun"
          style={{ left, top, animationDelay: delay }}
        >
          <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" />
        </svg>
      ))}
    </div>
  );
}
