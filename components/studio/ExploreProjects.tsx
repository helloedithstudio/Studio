import { projects, type Project } from '@/lib/projects';

export function ProjectLink({ project }: { project: Project }) {
  const label = (project.url ? 'Visit live site for ' : 'Full-size preview of ') + project.title;
  return (
    <a className="project-link" href={project.url ?? project.image} target="_blank"
      rel="noopener noreferrer" data-taxi-ignore="" aria-label={label} title={label}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-4M14 3h7v7M21 3 9 15" />
      </svg>
    </a>
  );
}

export default function ExploreProjects() {
  return (
    <section className="edition work-page" aria-labelledby="stories-title">
      <h2 id="stories-title">Selected work.</h2>
      <div className="work-grid">
        {projects.map(project => (
          <article className="work-card" key={project.slug}>
            <a href={'/work/' + project.slug} data-taxi-ignore="">
              <div className="work-cover" data-cover={project.slug} aria-hidden="true">
                <img src={project.artwork ?? project.image} alt=""
                  style={{ viewTransitionName: 'cover-' + project.slug }} />
                {project.slug === 'kaigen' && <span>Kai<br />gen.</span>}
                {project.slug === 'warifu' && <span>Warifu</span>}
                {project.slug === 'etch' && <span>etch<span>.</span></span>}
              </div>
              <h3>{project.title}</h3>
            </a>
            <ProjectLink project={project} />
          </article>
        ))}
      </div>
      <p className="work-invite">
        More work is on the way. <a href="/start-a-project" data-taxi-ignore="">What could we build with you?</a>
      </p>
    </section>
  );
}
