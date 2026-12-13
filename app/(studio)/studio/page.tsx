import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import Awards from '@/components/studio/Awards';
import Block4 from '@/components/studio/Block4';
import Careers from '@/components/studio/Careers';
import HeroStudio from '@/components/studio/HeroStudio';
import SubheroStudio from '@/components/studio/SubheroStudio';
import Team from '@/components/studio/Team';

export const metadata: Metadata = pageMetadata({
  title: 'About Edith Studio — Our creative community',
  description: 'Meet Edith Studio, the creative arm of a decentralised developer community run by maintainers and AI agents.',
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
      <Careers />
    </PageShell>
  );
}
