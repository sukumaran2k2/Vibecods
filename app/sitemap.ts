import { BLOG_POSTS, PROJECTS, SERVICES } from "@/lib/data";
import { getCustomBlogPages } from "@/lib/blog";
import type { MetadataRoute } from 'next';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.vibecods.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const services = SERVICES.map(service => service.id);
  const projects = PROJECTS.map(project => project.slug);
  const blogPosts = [...BLOG_POSTS, ...getCustomBlogPages()].map(post => post.slug);

  return [
    { url: BASE,              lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/about`,   lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/services`,lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/projects`,lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/toolkit`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/process`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/blog`,    lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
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
