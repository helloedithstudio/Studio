import { projects, type Project } from '@/lib/projects';

export function ProjectLink({ project }: { project: Project }) {
  return (
    <a className="project-link" href={project.url ?? project.image} target="_blank"
      rel="noopener noreferrer" data-taxi-ignore="" aria-label={(project.url ? 'Visit live site for ' : 'Full-size preview of ') + project.title}>
      {project.url ? 'Visit live site' : 'Full-size preview'} <span aria-hidden="true">↗</span>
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
            <a href={'/work/' + project.slug} data-taxi-ignore="" aria-label={'View ' + project.title + ' case study'}>
              <div className="work-cover" data-cover={project.slug} aria-hidden="true">
                <img src={project.image} alt="" width={project.width} height={project.height}
                  style={{ viewTransitionName: 'cover-' + project.slug }} />
                {project.slug === 'kaigen' && <span>Kai<br />gen.</span>}
                {project.slug === 'warifu' && <span>Warifu</span>}
                {project.slug === 'etch' && <span>etch<span>.</span></span>}
              </div>
              <h3>{project.title} <span aria-hidden="true">→</span></h3>
            </a>
            <ProjectLink project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
