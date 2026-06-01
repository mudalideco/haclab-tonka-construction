"use client";

import { useEffect, useRef, useState } from "react";

function CountUp({
  end,
  suffix = "",
  duration = 2000,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref} className="text-center">
      <span className="text-4xl md:text-5xl font-heading font-bold text-accent">
        {count}
        {suffix}
      </span>
    </div>
  );
}

const stats = [
  { label: "Years in Business", end: 8, suffix: "+" },
  { label: "Projects Completed", end: 120, suffix: "+" },
  { label: "Happy Clients", end: 95, suffix: "+" },
  { label: "Services Offered", end: 4 },
];

export function StatsBar() {
  return (
    <section className="bg-primary py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <CountUp end={stat.end} suffix={stat.suffix} />
              <p className="text-sm md:text-base text-primary-foreground/70 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
