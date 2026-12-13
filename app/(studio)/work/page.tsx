import SalesScenario from './SalesScenario';
import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import ExploreProjects from '@/components/studio/ExploreProjects';

export const metadata = pageMetadata({
  title: 'Web Design & Product Demo Projects | Edith Studio',
  description: 'See what more completed checkouts could mean for monthly sales, then explore websites and interactive demos by Edith Studio.',
  path: '/work',
});

export default function Page() {
  return (
    <PageShell slug="work">
      <SalesScenario />
      <ExploreProjects />
    </PageShell>
  );
}
