import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import ExploreProjects from '@/components/studio/ExploreProjects';

export const metadata = pageMetadata({
  title: 'Selected work - Edith Studio',
  description: 'Explore websites and interactive demos by Edith Studio. See the live work and the design choices behind it.',
  path: '/work',
});

export default function Page() {
  return (
    <PageShell slug="work">
      <ExploreProjects />
    </PageShell>
  );
}
