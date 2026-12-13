'use client';

import { useEffect, useState } from 'react';
import { CurrencyPicker, usePreferences } from '@/components/shared/Preferences';
import { packages } from '@/lib/packages';

const groups = [
  { title: 'Design & content', rows: [
    ['Scope', 'One page', 'Up to five pages', 'One product flow'],
    ['Mobile and desktop layouts', true, true, true],
    ['Copy', 'Page copy', 'Site copy', 'Interface text'],
    ['Visual direction', 'Existing brand', 'Type and colour guide', 'UI components'],
    ['Interactive prototype', false, false, true],
  ] },
  { title: 'Development', rows: [
    ['Responsive build', true, true, true],
    ['Search titles and descriptions', true, true, true],
    ['Enquiry or signup form', true, true, true],
    ['Content editor', false, true, 'Optional'],
    ['Custom business integration', false, false, 'One tool'],
    ['AI workflow', false, false, 'Optional'],
  ] },
  { title: 'Launch & handover', rows: [
    ['Typical timeline', ...packages.map(plan => plan.time)],
    ['Review rounds', 'One', 'Two', 'Three'],
    ['Keyboard and browser checks', true, true, true],
    ['Deployment and source files', true, true, true],
    ['Handover', 'Written guide', 'Editor walkthrough', 'Technical walkthrough'],
  ] },
];

type Rates = Record<string, { rate: number; date: string }>;

export default function Pricing() {
  const { currency } = usePreferences();
  const [rates, setRates] = useState<Rates>();
  const convert = currency !== 'USD';
  useEffect(() => {
    if (!convert || rates) return;
    const controller = new AbortController();
    fetch('/api/rates', { signal: controller.signal })
      .then(response => response.json())
      .then(setRates)
      .catch(() => { if (!controller.signal.aborted) setRates({}); });
    return () => controller.abort();
  }, [convert, rates]);

  const quote = convert ? rates?.[currency] : undefined;
  const display = quote ? currency : 'USD';
  const format = new Intl.NumberFormat(display === 'INR' ? 'en-IN' : 'en-US',
    { style: 'currency', currency: display, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 });

  return (
    <section id="pricing" className="edition pricing" aria-labelledby="packages-title">
      <small>Pricing</small>
      <h2 id="packages-title">Project packages.</h2>
      <div className="price-tools">
        <p>We’ll agree on the scope and price before work begins.</p>
        <CurrencyPicker />
      </div>
      <div className="plans">
        {packages.map((plan, index) => (
          <article className="plan" key={plan.id}>
            <div className="plan-header">
              <img src={'/studio/' + plan.print + '.webp'} alt="" width="96" height="96" loading="lazy" />
              <span>0{index + 1} <span aria-hidden="true">/</span> {plan.time}</span>
            </div>
            <h3>{plan.title}</h3>
            <p>{plan.pitch}</p>
            <div className="plan-price">
              <small>From · {display}</small>
              <strong>{format.format(plan.usd * (quote?.rate ?? 1))}</strong>
            </div>
            <ul>{plan.includes.map(item => <li key={item}>{item}</li>)}</ul>
            <a href={'/start-a-project?package=' + plan.id} data-taxi-ignore="">
              {plan.action} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
      <p className="price-note" role="status">
        {quote ? 'Estimated in ' + currency + ' using Frankfurter rates from ' + quote.date + '. '
          : convert ? rates ? 'Local rate unavailable. Showing USD. ' : 'Checking local rates… ' : ''}
        Quotes are in USD. Hosting, domains and paid services are separate. <a href="#compare-plans" data-taxi-ignore="">Compare features</a>
      </p>
      <section className="comparison-plans" aria-labelledby="compare-plans">
        <h3 id="compare-plans">Compare features.</h3>
        {groups.map(group => (
          <details open key={group.title}>
            <summary>{group.title}</summary>
            <table aria-label={group.title}>
              <thead><tr><th scope="col">Included</th>{packages.map(plan => <th scope="col" key={plan.id}>{plan.title}</th>)}</tr></thead>
              <tbody>{group.rows.map(([label, ...values]) => (
                <tr key={String(label)}>
                  <th scope="row">{label}</th>
                  {values.map((value, i) => <td key={packages[i].id}>
                    {typeof value === 'boolean'
                      ? <span role="img" aria-label={value ? 'Included' : 'Not included'}>{value ? '✓' : '—'}</span>
                      : value}
                  </td>)}
                </tr>
              ))}</tbody>
            </table>
          </details>
        ))}
      </section>
      <p className="price-note">Optional items are quoted separately. Timelines depend on content and feedback.</p>
      <a className="edition-link" href="/start-a-project" data-taxi-ignore="">Need a different mix? Tell us about it.</a>
    </section>
  );
}
