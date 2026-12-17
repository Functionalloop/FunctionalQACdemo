const IN = 'en-IN';

export function rupees(n: number) {
  return '₹' + n.toLocaleString(IN);
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? name;
}

/** "Rohan Naik" -> "Rohan N." */
export function shortName(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return parts[0] ?? name;
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

export function timeLabel(iso: string) {
  return new Date(iso)
    .toLocaleTimeString(IN, { hour: 'numeric', minute: '2-digit', hour12: true })
    .replace(/[\u202f\u00a0]/g, ' ')
    .toLowerCase();
}

/** yyyy-mm-dd in local time */
export function ymd(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function parseYmd(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** "Today", "Tomorrow" or "Fri, 18 Dec" */
export function dayLabel(dateOrYmd: string | Date) {
  const d = typeof dateOrYmd === 'string' && dateOrYmd.length === 10 ? parseYmd(dateOrYmd) : new Date(dateOrYmd);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  if (isSameDay(d, today)) return 'Today';
  if (isSameDay(d, tomorrow)) return 'Tomorrow';
  return d.toLocaleDateString(IN, { weekday: 'short', day: 'numeric', month: 'short' });
}

export function longDay(dateOrYmd: string | Date) {
  const d = typeof dateOrYmd === 'string' && dateOrYmd.length === 10 ? parseYmd(dateOrYmd) : new Date(dateOrYmd);
  return d.toLocaleDateString(IN, { weekday: 'long', day: 'numeric', month: 'long' });
}

/** Next n working days (Mon–Sat), starting tomorrow if it's after 4 pm. */
export function nextWorkingDays(n: number, from = new Date()) {
  const days: { date: Date; closed: boolean }[] = [];
  const d = new Date(from);
  if (d.getHours() >= 16) d.setDate(d.getDate() + 1);
  while (days.length < n) {
    days.push({ date: new Date(d), closed: d.getDay() === 0 });
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export function formatReg(raw: string) {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^([A-Z]{2})(\d{1,2})([A-Z]{0,3})(\d{0,4})$/, (_, a, b, c, d) =>
    [a, b, c, d].filter(Boolean).join(' '),
  );
}
