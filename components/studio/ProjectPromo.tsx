'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/lib/projects';

function Feature({ project }: { project: Project }) {
  switch (project.slug) {
    case 'kaigen':
      return (
        <span className="vault-scene">
          <svg viewBox="0 0 120 128" fill="none" stroke="currentColor" strokeWidth="13">
            <path className="frame" d="M29 72V42a31 31 0 0 1 62 0v30" />
            <rect x="6" y="56" width="108" height="70" rx="18" fill="currentColor" stroke="none" />
            <circle cx="60" cy="90" r="9" fill="#ff642d" stroke="none" />
          </svg>
          <span>One key fails.<br /><em className="frame">The vault locks.</em></span>
        </span>
      );
    case 'warifu':
      return (
        <span className="invoice">
          <span>Last month’s invoice <b>•••• 4821</b></span>
          <span className="frame">Today’s invoice <b>•••• <mark className="frame">4281</mark></b></span>
          <strong className="frame">Check who gets paid.</strong>
        </span>
      );
    case 'etch':
      return (
        <span className="byline">
          <span className="frame">First draft</span>
          <span className="frame">Shared copy</span>
          <span className="frame">Final release</span>
          <strong className="frame">By you.</strong>
        </span>
      );
    default:
      return <span>{project.caption}</span>;
  }
}

export default function ProjectPromo({ project, eager }: { project: Project; eager: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'poster' | 'playing' | 'paused'>();

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMode(preference.matches ? 'poster' : 'playing');
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  function replay() {
    stage.current?.getAnimations({ subtree: true }).forEach(animation => {
      if (animation instanceof CSSAnimation) animation.currentTime = 0;
    });
    setMode('playing');
  }

  const playing = mode === 'playing';
  return (
    <div className="promo" ref={stage} data-project={project.slug} data-mode={mode ?? 'poster'}>
      <a className="case-preview" href={'/work/' + project.slug} data-taxi-ignore=""
        aria-label={'View ' + project.title + ' case study'}>
        <span className="aura frame" aria-hidden="true" />
        <span className="reel-title frame" aria-hidden="true">
          <span className="film-strip frame" style={{ backgroundImage: 'url(' + project.image + ')' }} />
          {project.question ?? project.title}
        </span>
        <span className="reel-label" aria-hidden="true">{project.title}</span>
        <img className="frame" src={project.image} alt="" width={project.width} height={project.height}
          style={{ viewTransitionName: 'cover-' + project.slug }} loading={eager ? 'eager' : 'lazy'} />
        <span className="feature frame" aria-hidden="true"><Feature project={project} /></span>
        <span className="reel-progress frame" aria-hidden="true" />
      </a>
      {mode && <div className="reel-controls">
        <button type="button" aria-label={(playing ? 'Pause ' : 'Play ') + project.title + ' preview'}
          onClick={() => setMode(playing ? 'paused' : 'playing')}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M5 3h3v14H5zM12 3h3v14h-3z' : 'M5 2l13 8-13 8z'} />
          </svg>
        </button>
        <button type="button" aria-label={'Replay ' + project.title + ' preview'} onClick={replay}>
          <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 2v6h6M3 8a7 7 0 1 1 0 5" />
          </svg>
        </button>
      </div>}
    </div>
  );
}
