import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import TypeStudy from '@/components/unfolded/Block5';
import HeroUnfolded from '@/components/unfolded/HeroUnfolded';

export const metadata: Metadata = pageMetadata({
  title: 'Unfolded - Edith Studio',
  description: 'An interactive type experiment from Edith. Try different weights and letter spacing on the same words.',
  path: '/unfolded',
});

export default function Unfolded() {
  return (
    <PageShell slug="unfolded">
      <HeroUnfolded />
      <TypeStudy />
    </PageShell>
  );
}
