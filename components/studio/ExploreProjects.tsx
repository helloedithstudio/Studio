import ProjectPromo from './ProjectPromo';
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
      {projects.map((project, index) => (
        <article className="case-row" key={project.slug}>
          <ProjectPromo project={project} eager={index === 0} />
          <div className="case-copy">
            <div>
              <small>{String(index + 1).padStart(2, '0')} &nbsp; / &nbsp; {project.type}</small>
              <h3>{project.title}</h3>
              <p>{project.caption}</p>
            </div>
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
