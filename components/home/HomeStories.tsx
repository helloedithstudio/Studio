'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const examples = ['Search', 'Sales', 'Product design'];
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

function Comparison() {
  const [choice, setChoice] = useState(0);
  const [orders, setOrders] = useState(3);
  return (
    <section className="proof" aria-labelledby="proof-title">
      <div>
        <small>Under the hood</small>
        <h2 id="proof-title">What changes<br />for your customer?</h2>
        <div className="proof-switch" role="group" aria-label="Compare examples">
          {examples.map((label, index) => (
            <button key={label} type="button" aria-pressed={choice === index}
              onClick={() => setChoice(index)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="comparison" key={choice} aria-label={examples[choice] + ' example'} role="group">
        {choice === 0 ? (
          <>
            <small>Our own page title · Before</small>
            <p>Edith Studio: where AI agents and curious minds work in unison</p>
            <small>Today</small>
            <p>{site.title}</p>
            <span>Someone looking for web design can see what we do before they click.</span>
          </>
        ) : choice === 1 ? (
          <>
            <small>Illustration only · Monthly gross sales</small>
            <p>20 orders at ₹2,000 each.</p>
            <span>What if a clearer checkout helped a few more people finish their order?</span>
            <label>Extra orders · {orders}
              <input type="range" value={orders} min="0" max="10" onChange={event => setOrders(event.target.valueAsNumber)} />
            </label>
            <div className="sales-line" aria-hidden="true"><span style={{ width: (20 + orders) / 30 * 100 + '%' }} /></div>
            <output>₹40,000 → {money.format((20 + orders) * 2000)}</output>
            <span>Hypothetical figures. Actual changes need checkout data.</span>
          </>
        ) : (
          <>
            <small>One way to install a tool</small>
            <p>Open the docs. Find setup. Copy the command.</p>
            <small>What we did on Etch</small>
            <p>Put the command on the first screen.</p>
            <a data-taxi-ignore="" href="/work/etch">See the design decision ↗</a>
          </>
        )}
      </div>
    </section>
  );
}

function MonthlyStudy() {
  const [loud, setLoud] = useState(false);
  return (
    <section className="monthly" aria-labelledby="monthly-title">
      <div>
        <small>Experiment of the month · 01</small>
        <h2 id="monthly-title">Can a whisper shout?</h2>
        <a href="/unfolded#study" data-taxi-ignore="">Play with type in Unfolded ↗</a>
      </div>
      <div className="specimen">
        <span className={loud ? 'loud' : ''}>quiet, please.</span>
        <button type="button" onClick={() => setLoud(!loud)}>{loud ? 'Whisper again' : 'Turn it up'} ↗</button>
      </div>
    </section>
  );
}

export default function HomeStories() {
  return (
    <div className="home-stories">
      <Comparison />
      <MonthlyStudy />
      <section className="byline" aria-labelledby="byline-title">
        <h2 id="byline-title">You’ll know who’s building it.</h2>
        <div>
          <p>I’m Kevin. I’ll be the one reading your first email. If someone from the Edith community joins us, I’ll introduce you and explain what they’ll be working on.</p>
          <a className="meet-studio" href="/studio" data-taxi-ignore="">Meet the studio ↗</a>
        </div>
      </section>
    </div>
  );
}
