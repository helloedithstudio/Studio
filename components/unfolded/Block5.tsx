'use client';

import { useState } from 'react';

const weights = [400, 500, 700, 800];

export default function TypeStudy() {
  const [sample, setSample] = useState('quiet, please.');
  const [weight, setWeight] = useState(500);
  const [spacing, setSpacing] = useState(0);

  return (
    <section id="study" className="edition type-study" aria-labelledby="study-title">
      <small>Study 01 · Type</small>
      <h2 id="study-title">How loud is a whisper?</h2>
      <p>Keep the words. Change the way they sound. Try a heavy weight, then pull the letters apart.</p>
      <label className="type-entry">Try your own line
        <input value={sample} maxLength={28} onChange={event => setSample(event.target.value)} />
      </label>
      <div className="type-sample" style={{ fontWeight: weight, letterSpacing: spacing / 100 + 'em' }}>
        {sample || 'quiet, please.'}
      </div>
      <div className="type-controls">
        <label>Weight · {weight}
          <input type="range" min="0" max="3" value={weights.indexOf(weight)} aria-valuetext={String(weight)}
            onChange={event => setWeight(weights[event.currentTarget.valueAsNumber])} />
        </label>
        <label>Spacing · {spacing / 100} em
          <input type="range" min="-5" max="15" value={spacing}
            onChange={event => setSpacing(event.currentTarget.valueAsNumber)} />
        </label>
        <button type="button" onClick={() => { setSample('quiet, please.'); setWeight(500); setSpacing(0); }}>Reset</button>
      </div>
    </section>
  );
}
