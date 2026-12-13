import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import HomeStories from '@/components/home/HomeStories';
import HeroHome from '@/components/home/HeroHome';

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: '/',
});

export default function Home() {
  return (
    <PageShell slug="inicio">
      <HeroHome />
      <HomeStories />
    </PageShell>
  );
}
