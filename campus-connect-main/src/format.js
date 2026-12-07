export function fmt(d) {
  const x = new Date(d + 'T00:00:00');
  return { day: x.getDate(), mon: x.toLocaleString('en', { month: 'short' }), year: x.getFullYear(), full: x.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) };
}
