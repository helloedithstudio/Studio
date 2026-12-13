'use client';

import { useState } from 'react';
import { dollars, exampleOrderValue } from '@/lib/sales';

const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

export default function SalesScenario() {
  const [baseline, setBaseline] = useState({ checkouts: 100, orders: 60, value: exampleOrderValue });
  const [extra, setExtra] = useState(6);
  const [editing, setEditing] = useState(false);
  const { checkouts, orders, value } = baseline;
  const lost = checkouts - orders;
  const total = orders + extra;
  const rate = total / checkouts;
  const revenue = dollars.format(total * value);
  const gain = dollars.format(extra * value);
  // Compare two totals, with a small margin below the baseline. No invented time series.
  const endY = 102 - 82 * extra / Math.max(extra, orders * 0.15, 1);
  const middleY = (102 + endY) / 2;

  return (
    <section className="sales-study" aria-labelledby="sales-title">
      <div className="sales-copy">
        <small>Checkout example · USD</small>
        <h1 id="sales-title">More orders.<br />Same traffic.</h1>
        <p>Do shoppers leave when shipping costs appear? We can test showing the total before they type their address.</p>
        <noscript>Example with six extra orders per month.</noscript>
        <label className="sales-slider">
          <span>Extra orders per month <strong aria-hidden="true">+{extra}</strong></span>
          <input type="range" min="0" max={lost} value={extra} disabled={!lost}
            onChange={event => setExtra(event.currentTarget.valueAsNumber)} />
        </label>
        <p className="sales-assumptions">
          {orders} of {checkouts} checkouts completed · {dollars.format(value)} per order
          <br />Assumes checkout attempts and order value stay fixed.
        </p>
        {!lost && <p className="sales-assumptions">Every checkout already ends in an order.</p>}
        <button type="button" aria-expanded={editing} aria-controls="sales-inputs"
          onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : 'Edit numbers'}</button>
        <div id="sales-inputs">
          {editing && (
            <form onSubmit={event => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const checkouts = Number(form.get('checkouts'));
              const orders = Number(form.get('orders'));
              setBaseline({ checkouts, orders, value: Number(form.get('value')) });
              setExtra(Math.min(extra, checkouts - orders));
              setEditing(false);
            }}>
              <label>Checkouts started
                <input type="number" name="checkouts" min="1" max="1000000" required defaultValue={checkouts}
                  onChange={event => {
                    const field = event.currentTarget.form?.elements.namedItem('orders');
                    if (field instanceof HTMLInputElement) field.max = event.currentTarget.value;
                  }} />
              </label>
              <label>Orders placed
                <input type="number" name="orders" min="0" max={checkouts} required defaultValue={orders} />
              </label>
              <label>Average order (USD)
                <input type="number" name="value" min="1" max="10000000" required defaultValue={value} />
              </label>
              <button type="submit">Apply numbers →</button>
            </form>
          )}
        </div>
      </div>
      <div className="sales-figures">
        <div className="sales-cards">
          <div className="order-card">
            <svg style={{ transform: `translateY(${(1 - rate) * 45}%)` }} viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 12 Q50 -3 100 11 T200 10 V200 H0Z" fill="#b8ee9b" stroke="#7bcc57" strokeWidth="1.5" />
            </svg>
            <span>Monthly orders</span>
            <strong style={total >= 10000 ? { fontSize: '6cqw' } : undefined}>{total}</strong>
            <span>{orders ? '+' + percent.format(extra / orders) : '+' + extra + ' orders'}</span>
          </div>
          <div className="completion-card">
            <span>Checkout completion</span>
            <div className="completion-dial">
              <svg viewBox="0 0 220 120" aria-hidden="true">
                <path d="M10 110 A100 100 0 0 1 210 110" stroke="#1916121c" strokeWidth="4" fill="none" />
                <path d="M10 110 A100 100 0 0 1 210 110" stroke="#ffad38" strokeWidth="13" strokeLinecap="round"
                  fill="none" pathLength="100" strokeDasharray="100" strokeDashoffset={100 * (1 - rate)} />
              </svg>
              <strong>{percent.format(rate)}</strong>
            </div>
          </div>
          <div className="revenue-card">
            <span>Extra gross sales per month</span>
            <strong data-long={gain.length > 12}>+{gain}</strong>
            <svg viewBox="0 0 480 128" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="sales-fill" x2="0" y2="1">
                  <stop stopColor="#9c62ff" stopOpacity=".42" />
                  <stop offset="1" stopColor="#9c62ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`M12 102 C125 102 125 ${middleY} 240 ${middleY} S355 ${endY} 468 ${endY} V128 H12 Z`} fill="url(#sales-fill)" />
              <path d="M12 102 H468" stroke="#6c5a95" strokeDasharray="5 6" />
              <path d={`M468 ${endY} V128`} stroke="#7242cb" strokeDasharray="5 6" />
              <path d={`M12 102 C125 102 125 ${middleY} 240 ${middleY} S355 ${endY} 468 ${endY}`} stroke="#9257f4" strokeWidth="3" fill="none" />
              <circle cx="12" cy="102" r="6" stroke="#9257f4" strokeWidth="3" fill="white" />
              <circle cx="468" cy={endY} r="6" stroke="#9257f4" strokeWidth="3" fill="white" />
            </svg>
            <div className="sales-axis"><span>Current sales<br />{dollars.format(orders * value)}</span><span>With {extra} extra {extra === 1 ? 'order' : 'orders'}<br />{revenue}</span></div>
          </div>
        </div>
        <span className="sr-only" role="status">{total} orders, {percent.format(rate)} completion, {gain} additional monthly gross sales.</span>
      </div>
    </section>
  );
}
