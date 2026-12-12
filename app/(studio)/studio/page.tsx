import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import Awards from '@/components/studio/Awards';
import Block4 from '@/components/studio/Block4';
import Careers from '@/components/studio/Careers';
import ExploreProjects from '@/components/studio/ExploreProjects';
import HeroStudio from '@/components/studio/HeroStudio';
import SubheroStudio from '@/components/studio/SubheroStudio';
import Team from '@/components/studio/Team';

export const metadata: Metadata = pageMetadata({
  title: 'Studio - Edith Studio',
  description: 'Meet Kevin and the Edith community, see selected designs and learn how we work together.',
  path: '/studio',
});

export default function Studio() {
  return (
    <PageShell slug="studio">
      <HeroStudio />
      <SubheroStudio />
      <Block4 />
      <Team />
      <Awards />
      <ExploreProjects />
      <Careers />
    </PageShell>
  );
}
