'use client';

import { useEffect, useState } from 'react';
import { describeOffset, homeTime } from '@/lib/time';

/** Live time in Erode, with the 24 hours of the day as a row of ticks. */
export function ClockWidget() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const time = now && homeTime(now);
  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <article className="widget widget-clock">
      <h3>My local time in Erode, India</h3>
      <p className="widget-figure">
        {time ? <time dateTime={`${pad(time.hour)}:${pad(time.minute)}`}>{pad(time.hour)}:{pad(time.minute)}</time> : '--:--'}
      </p>
      <div className="clock-day" aria-hidden="true">
        {Array.from({ length: 24 }, (_, hour) => (
          <i key={hour} className={time ? (hour === time.hour ? 'is-now' : hour < time.hour ? 'is-past' : '') : ''} />
        ))}
      </div>
      <p>{now ? describeOffset(now.getTimezoneOffset()) : 'Local time'}</p>
    </article>
  );
}
