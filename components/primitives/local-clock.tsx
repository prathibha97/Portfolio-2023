'use client';

import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
});

export default function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const initial = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(initial); window.clearInterval(interval); };
  }, []);
  return (
    <p className="mt-5 text-sm text-[#c6cad0]">
      My local time · <time dateTime={now?.toISOString()} className="tabular inline-block min-w-[8ch]">{now ? formatter.format(now) : '––:––:––'}</time>
      <span className="block text-xs text-[#9ba0a8]">Sri Lanka · UTC+5:30</span>
    </p>
  );
}
