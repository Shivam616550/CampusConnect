import { useEffect, useState } from 'react';

export default function StatCard({ label, value }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let f, s;
    const to = Number(value) || 0;
    const step = (t) => {
      s ??= t;
      const p = Math.min((t - s) / 700, 1);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) f = requestAnimationFrame(step);
    };
    f = requestAnimationFrame(step);
    return () => cancelAnimationFrame(f);
  }, [value]);
  return <div className='stat'><b>{n}</b><span>{label}</span></div>;
}
