import { notFound } from 'next/navigation';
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
      width: project.slug === 'etch' ? 1919 : 1440,
      height: project.slug === 'etch' ? 910 : 850,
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
        <small>{project.type}</small>
        <h1>{title}</h1>
        <p>{project.description}</p>
        <img style={{ viewTransitionName: 'cover-' + project.slug }} src={project.image} alt={title + ' landing page'} />
        <div className="reading-notes">
          <div>
            <h2>{project.decision}</h2>
            <p>{project.rationale}</p>
            {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">Visit {title} ↗</a>}
          </div>
          <aside>
            <a href={'https://github.com/' + maker.github} target="_blank" rel="noopener noreferrer">{maker.name} on GitHub ↗</a>
            <p>{maker.bio}</p>
            <a href={'mailto:' + maker.email + '?subject=' + encodeURIComponent('About ' + title)}>Ask about {title} ↗</a>
          </aside>
        </div>
        <a data-taxi-ignore="" href={'/work/' + next.slug}>Next project · {next.title} ↗</a>
      </article>
    </PageShell>
  );
}
