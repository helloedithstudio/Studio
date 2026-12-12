import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { routes, site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const cases = projects.map(({ slug }) => ({ path: '/work/' + slug, priority: 0.7, changeFrequency: 'monthly' as const }));
  return [...routes, ...cases].map((r) => {
    const url = `${site.url}${r.path}`;
    return {
      url,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      alternates: { languages: { en: url, 'x-default': url } },
    };
  });
}
