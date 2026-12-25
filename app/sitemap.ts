import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const origin = siteUrl.replace(/\/$/, '');
  return [
    { url: origin, changeFrequency: 'monthly', priority: 1 },
    ...['work', 'about', 'contact'].map((page) => ({
      url: `${origin}/${page}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...projects.map(({ slug }) => ({
      url: `${origin}/work/${slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  ];
}
