'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { kevin } from '@/lib/projects';
import { dollars, exampleOrderValue } from '@/lib/sales';
import { site } from '@/lib/site';

const examples = [
  { id: 'search', label: 'Search' },
  { id: 'sales', label: 'Sales' },
  { id: 'product', label: 'Product design' },
];

function Comparison() {
  const [choice, setChoice] = useState(0);
  const [orders, setOrders] = useState(3);
  useEffect(() => {
    const selectExample = () => {
      const index = examples.findIndex(example => '#' + example.id === location.hash);
      if (index !== -1) setChoice(index);
    };
    selectExample();
    const followStudy = (event: MouseEvent) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('.motion-frame');
      if (!link) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      history.pushState(null, '', link.hash);
      selectExample();
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      document.getElementById('proof-title')?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', selectExample);
    document.addEventListener('click', followStudy, true);
    return () => {
      window.removeEventListener('hashchange', selectExample);
      document.removeEventListener('click', followStudy, true);
    };
  }, []);

  return (
    <section className="proof" aria-labelledby="proof-title">
      <div>
        {examples.map(({ id }) => <span className="example-anchor" id={id} key={id} />)}
        <small>Under the hood</small>
        <h2 id="proof-title" tabIndex={-1}>What changes<br />for your customer?</h2>
        <noscript>Sales illustration · At {dollars.format(exampleOrderValue)} per order, three additional orders would add {dollars.format(3 * exampleOrderValue)} in gross sales (USD). These are hypothetical figures.</noscript>
        <div className="proof-switch" role="group" aria-label="Compare examples">
          {examples.map(({ label }, index) => (
            <button key={label} type="button" aria-pressed={choice === index}
              onClick={() => {
                setChoice(index);
                history.replaceState(history.state, '', '#' + examples[index].id);
              }}>{label}</button>
          ))}
        </div>
      </div>
      <div className="comparison" key={choice} aria-label={examples[choice].label + ' example'} role="group">
        {choice === 0 ? (
          <>
            <small>Our own page title · Before</small>
            <p>Edith Studio: where AI agents and curious minds work in unison</p>
            <small>Today</small>
            <p className="search-result">{site.title}</p>
            <span>Someone looking for web design can see what we do before they click.</span>
          </>
        ) : choice === 1 ? (
          <>
            <small>Illustration only · Monthly gross sales (USD)</small>
            <p>20 orders at {dollars.format(exampleOrderValue)} each.</p>
            <span>What if a clearer checkout helped a few more people finish their order?</span>
            <label>Extra orders · {orders}
              <input type="range" value={orders} min="0" max="10" onChange={event => setOrders(event.target.valueAsNumber)} />
            </label>
            <div className="sales-line" aria-hidden="true"><span style={{ width: (20 + orders) / 30 * 100 + '%' }} /></div>
            <output>{dollars.format(20 * exampleOrderValue)} → {dollars.format((20 + orders) * exampleOrderValue)}</output>
            <span>Hypothetical figures. Actual changes need checkout data.</span>
          </>
        ) : (
          <>
            <small>One way to install a tool</small>
            <p className="path-steps"><span>Open the docs.</span> <span>Find setup.</span> <span>Copy the command.</span></p>
            <small>What we did on Etch</small>
            <p>Put the command on the <em>first screen.</em></p>
            <a data-taxi-ignore="" href="/work/etch">See the design decision ↗</a>
          </>
        )}
      </div>
    </section>
  );
}

const weights = [400, 500, 700, 800];

function TypeStudy() {
  const [sample, setSample] = useState('quiet, please.');
  const [weight, setWeight] = useState(500);
  const [spacing, setSpacing] = useState(0);

  return (
    <details className="type-study" onToggle={event => {
      const study = event.currentTarget;
      if (study.open) study.scrollIntoView({
        block: 'nearest',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }}>
      <summary>Play with type</summary>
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
    </details>
  );
}

const issue = [
  {
    label: 'Design pick',
    title: 'Can a whisper shout?',
    credit: 'Edith Studio · Type study',
    body: 'Two words, four weights. Listen to the pause after the comma as the letters move apart.',
  },
  {
    label: 'Idea of the month',
    title: 'A receipt for your time.',
    credit: 'From the studio sketchbook',
    body: 'What if a booking form showed the work left to do? Two dates, one address, no account. Let people see the whole errand before they start.',
  },
  {
    label: 'Developer note',
    title: 'After the click.',
    credit: kevin.name + ' · Developer',
    body: '“' + kevin.note + '”',
    href: 'https://github.com/' + kevin.github,
    action: 'Kevin on GitHub',
  },
  {
    label: 'Agent dispatch',
    title: 'Read it without the picture.',
    credit: 'Written by Codex · AI agent',
    body: 'Read a page as a list of links. Imagine hearing “Learn more” three times in a row. Give each link a destination you can hear. “See the first sketch” tells a much better story.',
  },
];

function MonthlyEdition() {
  const [page, setPage] = useState(0);
  const entry = issue[page];
  return (
    <section id="study" className="monthly" aria-labelledby="monthly-title">
      <div className="issue-index">
        <small>December 2026 · Issue 01</small>
        <h2 id="monthly-title">Experiments<br />of the month.</h2>
        <div className="contents" role="group" aria-label="In this issue">
          {issue.map(({ label }, index) => (
            <button type="button" key={label} aria-pressed={page === index} aria-controls="issue-page"
              onClick={() => {
                setPage(index);
                if (window.innerWidth <= 760) {
                  document.getElementById('issue-page')?.scrollIntoView({
                    block: 'nearest',
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                  });
                }
              }}>
              <small>0{index + 1}</small>{label}<span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
      <div className="issue-stack" id="issue-page" aria-live="polite">
        <article key={page} data-page={page}>
          <small>{entry.credit}</small>
          <h3>{entry.title}</h3>
          <p>{entry.body}</p>
          {page === 0 && <TypeStudy />}
          {entry.href && <a href={entry.href} data-taxi-ignore="">{entry.action} ↗</a>}
          <span className="folio" aria-hidden="true">0{page + 1} / 04</span>
        </article>
      </div>
    </section>
  );
}

export default function HomeStories() {
  return (
    <div className="home-stories">
      <Comparison />
      <MonthlyEdition />
      <section className="byline" aria-labelledby="byline-title">
        <Image sizes="(max-width: 700px) 76vw, (max-width: 1800px) 41vw, 740px" src="/work/handoff.webp" alt="Two hands passing a folded paper cursor" width="1536" height="1024" loading="lazy" />
        <div>
          <h2 id="byline-title">You’ll know who’s building it.</h2>
          <p>Before the first sketch, we’ll introduce you to the people on your project. You’ll know who’s drawing the screens, who’s writing the code and who to call when something changes.</p>
          <a className="meet-studio" href="/studio" data-taxi-ignore="">Meet the studio ↗</a>
        </div>
      </section>
    </div>
  );
}
