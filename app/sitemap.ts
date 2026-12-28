import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vibecods.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const services = [
    'web-dev', 'ui-ux', 'ecommerce', 'seo', 'api', 'maintenance', 'digital-marketing',
  ];

  const projects = ['luke-fashion', 'urban-nest', 'weather-app'];

  const blogPosts = ['the-vibecods-story', 'nextjs-15-optimizing', 'best-vibe-coder-in-chennai'];

  return [
    { url: BASE,          lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    ...services.map((s) => ({
      url: `${BASE}/services/${s}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...projects.map((p) => ({
      url: `${BASE}/projects/${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...blogPosts.map((b) => ({
      url: `${BASE}/blog/${b}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
