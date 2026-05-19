// src/utils/time.ts
export function formatRelativeTime(date: Date, locale: string) {
  const now = Date.now();
  const diffMs = date.getTime() - now;

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  const sec = Math.round(diffMs / 1000);
  const min = Math.round(sec / 60);
  const hr  = Math.round(min / 60);
  const day = Math.round(hr / 24);
  const wk  = Math.round(day / 7);
  const mon = Math.round(day / 30);
  const yr  = Math.round(day / 365);

  if (Math.abs(sec) < 60) return rtf.format(sec, 'second');
  if (Math.abs(min) < 60) return rtf.format(min, 'minute');
  if (Math.abs(hr)  < 24) return rtf.format(hr,  'hour');
  if (Math.abs(day) < 7)  return rtf.format(day, 'day');
  if (Math.abs(wk)  < 5)  return rtf.format(wk,  'week');
  if (Math.abs(mon) < 12) return rtf.format(mon, 'month');
  return rtf.format(yr, 'year');
}

