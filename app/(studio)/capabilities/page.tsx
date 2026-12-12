import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Capabilities - Edith Studio',
  description: 'Identity, websites, interactive product demos and automation by Edith Studio.',
  path: '/capabilities',
});

export default function Page() {
  return (
    <PageShell slug="capabilities">
      <section className="edition capability-list">
        <small>Capabilities</small>
        <h1>What’s getting in the way?</h1>
        <p>Pick the sentence that sounds closest. We can figure out the rest together.</p>
        {[
          ['People remember the product but forget our name.', 'Identity & art direction', 'We bring the wordmark, type, colour and imagery together, then test them on the smallest thing you print and the largest screen you use.'],
          ['We spend every call explaining what we do.', 'Web design & development', 'We sketch the first visit, write the page and build it for phones and desktops. You get the working site and a walkthrough of how to update it.'],
          ['Our product makes sense once you try it.', 'Interactive demos & motion', 'We take one decision from your product and build a small, playable example. You get a working prototype and a motion study for the key interaction.'],
          ['We keep copying the same details between tools.', 'Automation', 'We map the handoffs, connect your tools and give you a way to review exceptions before they go further.'],
        ].map(([question, name, description]) => (
          <details key={name} name="capabilities">
            <summary><small>{name}</small><span>{question}</span></summary>
            <p>{description}
              {name.startsWith('Web') && <a href="/work/kaigen" data-taxi-ignore="">Read the Kaigen story ↗</a>}
              {name.startsWith('Interactive') && <a href="/work/warifu" data-taxi-ignore="">See Warifu’s payment flow ↗</a>}
            </p>
          </details>
        ))}
        <a className="edition-link" href="/work" data-taxi-ignore="">Browse the work ↗</a>
        <a className="edition-link" href="/start-a-project" data-taxi-ignore="">Start a project ↗</a>
      </section>
    </PageShell>
  );
}
