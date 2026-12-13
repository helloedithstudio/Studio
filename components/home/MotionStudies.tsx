'use client';

import { useEffect, useState } from 'react';
import { preload } from 'react-dom';
import poster from './type-640.avif';

// These two frames retain the collage's existing position and parallax hooks.
function SearchStudy() {
  const [source, setSource] = useState(poster.src);
  preload(poster.src, { as: 'image', type: 'image/avif', fetchPriority: 'high' });
  useEffect(() => {
    // SVG image errors can fire before hydration. Reuse the preloaded resource to check decoding.
    const probe = new Image();
    probe.onerror = () => setSource('/work/type.webp');
    probe.src = poster.src;
    return () => { probe.onerror = null; };
  }, []);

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
        <linearGradient id="rim" x2=".8" y2="1">
          {['#12131a','#fcfcff','#555866','#12131a','#c8cde1','#fff','#16161a'].map((color,i) => (
            <stop key={i} offset={i / 6} stopColor={color} />
          ))}
        </linearGradient>
        <radialGradient id="glass" cx=".42" cy=".42" r=".6">
          <stop offset=".55" stopColor="white" stopOpacity="0" />
          <stop offset=".88" stopColor="#364a94" stopOpacity=".18" />
          <stop offset=".97" stopColor="white" stopOpacity=".65" />
          <stop offset="1" stopColor="#131739" stopOpacity=".8" />
        </radialGradient>
      </defs>
      <image id="type-poster" href={source} width="320" height="320" />
      <g className="lens">
        <circle cx="161" cy="157" r="90" fill="#0005" />
        <circle cx="158" cy="151" r="87" fill="white" stroke="url(#rim)" strokeWidth="7" />
        <g clipPath="url(#lens-window)">
          <g className="magnified">
            <use href="#type-poster" transform="translate(160 151) scale(1.36) translate(-160 -151)" />
          </g>
        </g>
        <circle cx="158" cy="151" r="84" fill="url(#glass)" />
        <path d="M91 139Q96 106 125 94" stroke="white" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

function CheckoutStudy() {
  return (
    <svg viewBox="0 0 512 320" aria-hidden="true" className="checkout-study">
      <image href="/work/chute.webp" width="512" height="320" />
      <g className="parcel">
        <ellipse cy="-4" rx="60" ry="10" fill="#130d35" opacity=".6" style={{ filter: 'blur(4px)' }} />
        <image href="/work/parcel.webp" x="-66" y="-119" width="132" height="132" />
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
