'use client';

import { useRef, useState } from 'react';

import { projects, type Developer } from '@/lib/projects';

function Credit({ maker }: { maker: Developer }) {
  return (
    <a className="work-credit" href={`https://github.com/${maker.github}`} target="_blank" rel="noopener noreferrer">
      <span className="work-avatar" aria-hidden="true">
        {maker.name.split(' ').slice(0, 2).map(part => part[0]).join('')}
        <img src={`https://github.com/${maker.github}.png?size=96`} alt="" width="44" height="44"
          loading="lazy" onError={event => { event.currentTarget.hidden = true; }} />
      </span>
      <span>{maker.name}<small>@{maker.github} ↗</small></span>
    </a>
  );
}

type Props = { standalone?: boolean; homepage?: boolean; children?: React.ReactNode };

export default function ExploreProjects({ standalone = false, homepage = false, children }: Props) {
  const selection = projects.slice(0, homepage ? 2 : 4);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(projects[0]);
  const email = `mailto:${active.maker.email}?subject=${encodeURIComponent('For ' + active.maker.name + ' about ' + active.title)}`;

  function show(project: typeof active) {
    setActive(project);
    const panel = dialog.current;
    if (!panel) return;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    panel.querySelector('button')?.focus({ preventScroll: true });
  }

  const detail = (
    <dialog className="work-detail" ref={dialog} aria-labelledby="project-title" data-lenis-prevent="">
      <div className="work-bar">
        <Credit key={active.maker.github} maker={active.maker} />
        <a className="work-email" href={email} data-taxi-ignore="">Email {active.maker.name.split(' ')[0]} ↗</a>
        <button aria-label="Close project" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <div className="work-story" key={active.title}>
        <small>{active.type}</small>
        <h2 id="project-title">{active.title}</h2>
        <img src={active.image} alt={active.title + ' interface'} loading="lazy" />
        <div className="work-notes">
          <div>
            <p>{active.description}</p>
            <a className="work-live" href={'/work/' + active.slug} data-taxi-ignore="">Read the case study ↗</a>
            {active.url && (
              <a className="work-live" href={active.url} target="_blank" rel="noopener noreferrer" data-taxi-ignore="">
                Visit {active.title} ↗
              </a>
            )}
          </div>
          <aside aria-label="About the developer">
            <Credit key={active.maker.github} maker={active.maker} />
            {active.maker.bio && <small>{active.maker.bio}</small>}
            {active.maker.note && <p>“{active.maker.note}”</p>}
            <a className="work-email" href={email} data-taxi-ignore="">Ask {active.maker.name.split(' ')[0]} about {active.title} ↗</a>
          </aside>
        </div>
        {selection.length > 1 && <h3>More from Edith</h3>}
        <div className="work-related">
          {selection.filter(item => item !== active).map(item => (
            <button key={item.title} onClick={() => show(item)}>
              <img src={item.image} alt="" loading="lazy" />{item.title} ↗
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );

  if (homepage) {
    function card(slot: number) {
      const project = selection.length === 1 ? selection[0] : selection[slot - 1];
      if (!project) return null;
      return (
        <div className={`works${slot} --parallax`} data-parallax={slot === 2 ? '-85' : undefined}>
          <a href={'/work/' + project.slug} className="--delta --more" data-taxi-ignore="" aria-haspopup="dialog"
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              show(project);
            }}>
            <div className="link">View project</div>
            <div className="image">
              <img src={project.image} data-src={project.image} alt="" />
            </div>
            <div className="content">
              <div className="wysiwyg --xxsmall">{project.title} ↗</div>
              <div className="labels"><div className="wysiwyg --xxsmall">{project.caption}</div></div>
            </div>
          </a>
        </div>
      );
    }

    return (
      <>
        <div className="second">
          <div className="center">
            {selection.length > 1 && card(1)}
            {children}
            {card(2)}
          </div>
        </div>
        <div className="studio-work home-work-dialog">{detail}</div>
      </>
    );
  }

  if (standalone) {
    return (
      <section className="studio-work work-page" aria-labelledby="stories-title">
        <h1 id="stories-title">Project stories</h1>
        {projects.map(project => (
          <article className="case-row" key={project.title}>
            <img src={project.image} alt={project.title + ' landing page'} loading="lazy" />
            <div>
              <small>{project.title} · {project.type}</small>
              <h2>{project.decision}</h2>
              <p>{project.rationale}</p>
              <a href={'/work/' + project.slug} className="work-live" data-taxi-ignore="">Open {project.title} ↗</a>
            </div>
          </article>
        ))}
        {detail}
      </section>
    );
  }

  return (
    <section className="studio-work" aria-labelledby="work-heading">
      <div className="work-intro">
        <h2 id="work-heading">Selected work</h2>
        <p>We start with the moment someone hesitates. Then we design the smallest step that helps them decide.</p>
      </div>
      <div className="work-grid">
        {selection.map(project => (
          <article key={project.title}>
            <button onClick={() => show(project)} aria-haspopup="dialog">
              <span className="work-cover"><img src={project.image} alt="" loading="lazy" /></span>
              {project.title} ↗
              <small>{project.caption}</small>
            </button>
            <Credit maker={project.maker} />
          </article>
        ))}
      </div>
      <div className="work-invite">
        <h3>A place on our wall of designs.</h3>
        <p>What would you put here? Tell us what you’re building. When it’s ready, we’ll ask before sharing it.</p>
        <a href="/start-a-project" data-taxi-ignore="">Start a project ↗</a>
        <a href="/contact" data-contact-page="" data-taxi-ignore="">Contact the studio ↗</a>
      </div>
      {detail}
    </section>
  );
}
