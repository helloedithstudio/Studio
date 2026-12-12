import { notFound } from 'next/navigation';
import { ProjectLink } from '@/components/studio/ExploreProjects';
import PageShell from '@/components/PageShell';
import { projects } from '@/lib/projects';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await findProject(props);
  return pageMetadata({
    title: project.title + ' — ' + project.caption + ' | Edith Studio',
    description: project.description,
    path: '/work/' + project.slug,
    preview: {
      url: project.image,
      alt: project.title + ' landing page',
      width: project.width,
      height: project.height,
    },
  });
}

export default async function ProjectPage(props: Props) {
  const project = await findProject(props);
  const { title, maker } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <PageShell slug="work">
      <article className="edition project-reading">
        <a href="/work" data-taxi-ignore="">← All work</a>
        <div className="project-head">
          <div><small>{project.type}</small><h1>{title}</h1></div>
          <div><p>{project.description}</p><ProjectLink project={project} /></div>
        </div>
        <a className="project-screen" href={project.url ?? project.image} target="_blank" rel="noopener noreferrer"
          data-taxi-ignore="" aria-label={project.url ? 'Open ' + title + ' website' : 'Enlarge ' + title + ' preview'}>
          <img style={{ viewTransitionName: 'cover-' + project.slug }} src={project.image}
            width={project.width} height={project.height} alt={title + ' landing page'} />
        </a>
        <div className="reading-notes">
          <div>
            <h2>{project.decision}</h2>
            <p>{project.rationale}</p>
          </div>
          <aside>
            <strong>{maker.name}</strong>
            <p>{maker.bio}</p>
            <a href="/contact" data-taxi-ignore="">Ask about {title} ↗</a>
          </aside>
        </div>
        <nav className="project-nav" aria-label="Project navigation">
          <a data-taxi-ignore="" href="/work">← All work</a>
          {projects.length > 1 && <a data-taxi-ignore="" href={'/work/' + next.slug}>Next · {next.title} →</a>}
        </nav>
      </article>
    </PageShell>
  );
}
