'use client';

import { useState } from 'react';

export default function TypeStudy() {
  const [weight, setWeight] = useState(500);
  const [spacing, setSpacing] = useState(0);

  return (
    <section id="study" className="edition type-study" aria-labelledby="study-title">
      <small>Study 01 · Type</small>
      <h2 id="study-title">How loud is a whisper?</h2>
      <p>Keep the words. Change the way they sound. Try a heavy weight, then pull the letters apart.</p>
      <div className="type-sample" style={{ fontWeight: weight, letterSpacing: spacing / 100 + 'em' }}>
        quiet, please.
      </div>
      <div className="type-controls">
        <label>Weight · {weight}
          <input type="range" min="400" max="700" step="100" value={weight}
            onChange={event => setWeight(event.currentTarget.valueAsNumber)} />
        </label>
        <label>Spacing · {spacing / 100} em
          <input type="range" min="-5" max="15" value={spacing}
            onChange={event => setSpacing(event.currentTarget.valueAsNumber)} />
        </label>
        <button type="button" onClick={() => { setWeight(500); setSpacing(0); }}>Reset</button>
      </div>
    </section>
  );
}
