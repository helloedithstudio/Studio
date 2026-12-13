import type { Metadata } from 'next';
import { site } from '@/lib/site';

// Full per-page metadata: title, description, canonical, language alternates, Open Graph and Twitter cards.
export function pageMetadata({ title, description, path, preview }: { title: string; description: string; path: string; preview?: { url: string; width: number; height: number; alt: string } }): Metadata {
  const url = path === '/' ? site.url : `${site.url}${path}`;
  const verification = process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    applicationName: site.name,
    icons: { icon: { url: '/assets/2025/05/01hero_frame.svg', type: 'image/svg+xml', sizes: 'any' } },
    authors: [{ name: site.name }],
    alternates: { canonical: url, languages: { en: url, 'x-default': url } },
    robots: { index: process.env.VERCEL_ENV !== 'preview', follow: true, googleBot: { index: process.env.VERCEL_ENV !== 'preview', follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en',
      url,
      title,
      description,
      images: [preview ?? { url: site.ogImage, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [preview?.url ?? site.ogImage] },
    verification,
  };
}
