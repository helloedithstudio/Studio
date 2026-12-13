import { dollars, exampleOrderValue } from '@/lib/sales';

const current = 60;
const extra = 6;
const curve = 'M0 186 C115 186 130 140 210 140 S302 141 375 126 S462 92 536 92 S630 92 705 76 S813 15 900 15 S971 5 1000 5';

export default function SalesScenario() {
  return (
    <section className="sales-study" aria-labelledby="sales-title">
      <div className="sales-intro">
        <h1 id="sales-title">From curious<br />to customer.</h1>
        <p>We build sites and demos that help people see what your product does, try it for themselves and buy it without getting stuck.</p>
      </div>
      <figure className="sales-chart">
        <figcaption>
          <span>Monthly sales · USD example</span>
          <strong>+{dollars.format(extra * exampleOrderValue)}</strong>
          {extra} more orders at {dollars.format(exampleOrderValue)} each
        </figcaption>
        <div className="sales-plot" aria-hidden="true">
          <svg viewBox="0 0 1000 230" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sales-fill" x2="0" y2="1">
                <stop stopColor="#9361ff" stopOpacity=".38" />
                <stop offset="1" stopColor="#9361ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={curve + ' V230 H0Z'} fill="url(#sales-fill)" />
            <path className="sales-stroke" pathLength="1" d={curve} stroke="currentColor" strokeWidth="3.5" fill="none" />
            <path className="sales-tracer" d={curve} pathLength="1" stroke="currentColor" strokeLinecap="round"
              strokeWidth="10" strokeDasharray="0 1" fill="none" />
          </svg>
          <i /><i />
        </div>
        <div className="sales-axis">
          <span>{current} orders <b>{dollars.format(current * exampleOrderValue)}</b></span>
          <span>{current + extra} orders <b>{dollars.format((current + extra) * exampleOrderValue)}</b></span>
        </div>
      </figure>
    </section>
  );
}
