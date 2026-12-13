import Pricing from './Pricing';
import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Web Design Services & Project Pricing | Edith Studio',
  description: 'Explore Edith Studio’s design and development services, then compare project packages, starting prices and timelines.',
  path: '/capabilities',
});

const services = [
  {
    id: 'identity',
    title: 'Visual identity',
    copy: 'We try your mark on a tiny browser tab and a six-foot poster. You get the logo files, type and colour choices, and a short guide to using them together.',
  },
  {
    id: 'web',
    title: 'Web design & development',
    copy: 'What should someone understand before they scroll? We write that first screen with you, build the site for phones and desktops, then show you how to update it.',
    example: { href: '/work/kaigen', label: 'See how Kaigen opens' },
  },
  {
    id: 'motion',
    title: 'Interactive demos & motion',
    copy: 'Give us the part you always screen-share. We turn it into a working demo visitors can try, with motion that shows what changed after each click.',
    example: { href: '/work/warifu', label: 'Follow an invoice through Warifu' },
  },
  {
    id: 'automation',
    title: 'Workflow automation',
    copy: 'When an enquiry lands, who copies it into the tracker and tells the team? We connect those steps, flag incomplete entries for a person to review and leave you a guide to the workflow.',
  },
];

export default function Page() {
  return (
    <PageShell slug="capabilities">
      <section className="edition capability-list">
        <small>Capabilities</small>
        <h1>What we make.</h1>
        <div className="service-index">
          {services.map(({ id, title, copy, example }, index) => (
            <div className="service-row" key={id}>
              <details name="capabilities" open={index === 0}>
                <summary><small>0{index + 1}</small><span>{title}</span></summary>
                <p>{copy}
                  {example && <a href={example.href} data-taxi-ignore="">{example.label} ↗</a>}
                </p>
              </details>
              <div className={'service-print print-' + id} aria-hidden="true">
                <img src={'/studio/' + id + '.webp'} width="960" height="960" alt="" loading={index ? 'lazy' : 'eager'} />
                {id === 'motion' && <>
                  <img className="reel-left" src="/studio/motion.webp" width="960" height="960" alt="" loading="lazy" />
                  <img className="reel-right" src="/studio/motion.webp" width="960" height="960" alt="" loading="lazy" />
                </>}
              </div>
            </div>
          ))}
          <a className="edition-link" href="#pricing" data-taxi-ignore="">See packages</a>
          <a className="edition-link" href="/start-a-project" data-taxi-ignore="">Start a project ↗</a>
        </div>
      </section>
      <Pricing />
    </PageShell>
  );
}
