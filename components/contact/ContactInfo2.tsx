'use client';

import { useEffect, useState } from 'react';

const studioTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit',
});

export default function ContactInfo2() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let timer: number;
    function tick() {
      setNow(new Date());
      timer = window.setTimeout(tick, 60000 - Date.now() % 60000);
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  const localTime = now?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const time = now && studioTime.format(now);
  const [hours, minutes] = time ? time.split(':').map(Number) : [10, 10];

  return (
    <section className="studio-clock">
      <div>
        <h2>Meanwhile, in India.</h2>
        <p>Edith Studio · {time ?? 'UTC +5:30'}</p>
        {localTime && <p>Where you are · {localTime}</p>}
      </div>
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <circle cx="120" cy="120" r="118" fill="#fff8e8" />
        {Array.from({ length: 12 }, (_, i) =>
          <path key={i} d="M120 12v13" stroke="#141414" strokeWidth="4" transform={'rotate(' + i * 30 + ' 120 120)'} />)}
        <path d="M120 120V54" stroke="#121212" strokeWidth="15" transform={'rotate(' + (hours * 30 + minutes / 2) + ' 120 120)'} />
        <path d="M120 141V33" stroke="#ff490d" strokeWidth="8" transform={'rotate(' + minutes * 6 + ' 120 120)'} />
        <circle cx="120" cy="120" r="7" fill="#151515" />
      </svg>
    </section>
  );
}
