'use client';

import { useEffect, useRef, useState } from 'react';

export default function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done) {
        setDone(true);
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / 1400);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value, done]);
  return (
    <div ref={ref} className="card p-5 text-center">
      <p className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">{n.toLocaleString()}{suffix}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

export function Particles({ count = 18 }: { count?: number }) {
  const parts = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 53) % 100}%`,
    size: 4 + ((i * 7) % 8),
    delay: `${(i * 1.3) % 12}s`,
    duration: `${10 + ((i * 3) % 10)}s`,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {parts.map((p, i) => (
        <span key={i} className="particle" style={{ left: p.left, width: p.size, height: p.size, animationDelay: p.delay, animationDuration: p.duration }} />
      ))}
    </div>
  );
}
