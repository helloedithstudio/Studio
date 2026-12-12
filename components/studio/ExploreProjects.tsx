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
      <h1 id="stories-title">Selected work.</h1>
      {projects.map((project, index) => (
        <article className="case-row" key={project.slug}>
          <a className="case-preview" href={'/work/' + project.slug} data-taxi-ignore=""
            aria-label={'View ' + project.title + ' case study'}>
            <div className="case-sheet">
              <img src={project.image} alt="" width={project.width} height={project.height}
                style={{ viewTransitionName: 'cover-' + project.slug }} loading={index ? 'lazy' : 'eager'} />
              <span className="case-lens" aria-hidden="true" style={{ backgroundImage: 'url(' + project.image + ')' }} />
            </div>
          </a>
          <div className="case-copy">
            <small>{String(index + 1).padStart(2, '0')} &nbsp; / &nbsp; {project.type}</small>
            <h2>{project.title}</h2>
            <p>{project.caption}</p>
            <div className="case-actions">
              <a href={'/work/' + project.slug} aria-label={'Case study for ' + project.title} data-taxi-ignore="">Case study <span aria-hidden="true">→</span></a>
              <ProjectLink project={project} />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
