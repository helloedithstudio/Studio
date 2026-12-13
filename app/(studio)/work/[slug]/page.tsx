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
    title: project.title + ' — ' + project.type.split(' · ').pop() + ' design | Edith Studio',
    description: project.caption + ' Explore the design and technical decisions behind ' + project.title + '.',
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
        <header className="project-head">
          <small>{project.type}</small>
          <h1>{title}</h1>
          <a className="maker-credit" href={'https://github.com/' + maker.github}
            target="_blank" rel="noopener noreferrer" data-taxi-ignore="">
            <img src={maker.avatar} alt="" width="32" height="32" />
            <strong>{maker.name}</strong>
            <span>for {maker.affiliation}</span>
          </a>
        </header>
        <nav className="project-tools" aria-label="Project sections">
          <a href="/work" data-taxi-ignore="">All work</a>
          <a href="#design" data-taxi-ignore="">Design</a>
          <a href="#build" data-taxi-ignore="">Technical</a>
          <ProjectLink project={project} />
        </nav>
        <a className="project-screen" href={project.url ?? project.image} target="_blank" rel="noopener noreferrer"
          data-taxi-ignore="" aria-label={project.url ? 'Open ' + title + ' website' : 'Enlarge ' + title + ' preview'}>
          <img style={{ viewTransitionName: 'cover-' + project.slug }} src={project.image}
            width={project.width} height={project.height} alt={title + ' landing page'} />
        </a>
        <p className="project-intro">{project.description}</p>
        <section id="design" className="reading-notes" aria-labelledby="design-title">
          <div>
            <small>Design</small>
            <h2 id="design-title">{project.design}</h2>
            <p>{project.rationale}</p>
          </div>
          {project.artwork ? (
            <div className="project-art">
              <img src={project.artwork} alt={project.detail} loading="lazy" />
            </div>
          ) : project.crop && (
            <div className="project-detail" role="img" aria-label={project.detail}
              style={{ background: 'url(' + project.image + ') ' + project.crop }} />
          )}
        </section>
        <section id="build" className="reading-notes" aria-labelledby="build-title">
          <div>
            <small>Technical overview</small>
            <h2 id="build-title">{project.technical}</h2>
            <ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          </div>
          <p>{project.implementation}</p>
        </section>
        <nav className="project-nav" aria-label="Project navigation">
          <a href="/work" data-taxi-ignore="">All work</a>
          <a href={'mailto:' + maker.email + '?subject=' + encodeURIComponent('About ' + title)} data-taxi-ignore="">
            Ask about {title}
          </a>
          {projects.length > 1 && <a data-taxi-ignore="" href={'/work/' + next.slug}>Next · {next.title}</a>}
        </nav>
      </article>
    </PageShell>
  );
}
