'use client';

// These two frames retain the collage's existing position and parallax hooks.
function SearchStudy() {
  function track(event: React.PointerEvent<SVGSVGElement>) {
    if (event.pointerType !== 'mouse') return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    frame.style.setProperty('--lens-x', (x - 0.5) * 164 + 'px');
    frame.style.setProperty('--lens-y', (y - 0.5) * 154 + 'px');
  }

  return (
    <svg viewBox="0 0 320 320" aria-hidden="true" className="search-study" onPointerMove={track}>
      <defs>
        <clipPath id="lens-window"><circle cx="158" cy="151" r="84" /></clipPath>
        <g id="type-poster" fontFamily="Archivo, sans-serif" fontSize="70" fontWeight="800" letterSpacing="-5">
          {['signal', 'people', 'design', 'words', 'ideas'].map((word, index) => (
            <text key={word} x="160" y={52 + index * 61} textAnchor="middle">{word}</text>
          ))}
        </g>
      </defs>
      <rect width="320" height="320" fill="#243bec" />
      <use href="#type-poster" fill="#94aaff" />
      <g className="lens">
        <path d="M212 209L310 307" stroke="#141417" strokeWidth="30" strokeLinecap="round" />
        <circle cx="158" cy="151" r="90" fill="#fffaca" stroke="#141417" strokeWidth="10" />
        <g clipPath="url(#lens-window)">
          <g className="magnified">
            <use href="#type-poster" fill="#181716" transform="translate(160 151) scale(1.36) translate(-160 -151)" />
          </g>
        </g>
        <path d="M91 139Q96 106 125 94" stroke="white" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

function CheckoutStudy() {
  return (
    <svg viewBox="0 0 512 320" aria-hidden="true" className="checkout-study">
      <rect width="512" height="320" fill="#ffbfc4" />
      <path d="M-40 32 Q165 204 300 80 T600 25" fill="none" stroke="#ff4b09" strokeWidth="83" />
      <path d="M-20 185 Q118 117 308 182 T550 82 V340 H-20Z" fill="#ffdc42" />
      <path d="M-10 265Q127 205 277 258T530 191" stroke="#151515" strokeWidth="92" fill="none" />
      <path className="road" d="M-10 265Q127 205 277 258T530 191" stroke="#fffbe6" strokeWidth="6" strokeDasharray="43 28" fill="none" />
      <g className="trolley">
        <g stroke="#151515" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path className="trails" d="M54 151H120 M97 171H136 M35 191H118" fill="none" />
          <path className="slip" d="M232 139 L186 62 201 65 210 50 223 53 230 37 263 127Z" fill="#fffbe6" />
          <g className="parcel">
            <path d="M263 143L276 74 352 89 340 160Z" fill="#fffbe6" />
            <path d="M294 77 C301 24 348 41 331 84" fill="none" />
          </g>
          <path d="M109 91H157L198 214H342 M219 214V231 M321 214V231" fill="none" />
          <path d="M167 118H374L339 193H192Z" fill="#2645fa" />
          <path d="M250 154Q266 178 287 154 M245 138V141 M297 138V141" stroke="#fffbe6" fill="none" />
          {[219, 321].map(x => (
            <g key={x} transform={'translate(' + x + ' 231)'}>
              <circle r="17" fill="#fffbe6" />
              <path className="spoke" d="M0 0V-8" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

export default function MotionStudies({ children }: { children: React.ReactNode }) {
  return (
    <div className="second">
      <div className="center">
        <div className="works1 --parallax">
          <a className="motion-frame" href="#search" data-taxi-ignore="">
            <SearchStudy />
            <span>A word finds its reader. ↘</span>
          </a>
        </div>
        {children}
        <div className="works2 --parallax" data-parallax="-85">
          <a className="motion-frame" href="#sales" data-taxi-ignore="">
            <CheckoutStudy />
            <span>A shorter way to checkout. ↘</span>
          </a>
        </div>
      </div>
    </div>
  );
}
