import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import ExploreProjects from '@/components/studio/ExploreProjects';

export const metadata = pageMetadata({
  title: 'Project stories - Edith Studio',
  description: 'See the design decisions behind Kaigen, Warifu and Etch.',
  path: '/work',
});

export default function Page() {
  return (
    <PageShell slug="work">
      <ExploreProjects standalone />
    </PageShell>
  );
}
