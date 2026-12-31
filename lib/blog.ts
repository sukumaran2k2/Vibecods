import fs from "fs";
import path from "path";
import { BLOG_POSTS } from "./data";

const formatSlugTitle = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

export const getCustomBlogPages = () => {
  const blogFolder = path.join(process.cwd(), "app", "blog");
  if (!fs.existsSync(blogFolder)) return [];

  const knownSlugs = new Set(BLOG_POSTS.map((post) => post.slug));

  const customBlogMetadata: Record<string, { title?: string; excerpt?: string; date?: string; readTime?: string; tags?: string[]; image?: string }> = {
    "best-vibe-coder-in-chennai": {
      title: "Best Vibe Coder in Chennai: Expert Development Services",
      excerpt: "Discover how Vibecods delivers premium Vibe Coding development services in Chennai with fast results, modern UX, and business-focused execution.",
      date: "May 2026",
      readTime: "4 min read",
      tags: ["Chennai", "Vibe Coding", "Development"],
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    },
  };

  return fs
    .readdirSync(blogFolder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("["))
    .map((entry) => entry.name)
    .filter((slug) => {
      const pageFile = path.join(blogFolder, slug, "page.tsx");
      return fs.existsSync(pageFile) && !knownSlugs.has(slug);
    })
    .map((slug) => {
      const meta = customBlogMetadata[slug] ?? {};
      return {
        id: slug,
        slug,
        title: meta.title ?? formatSlugTitle(slug),
        excerpt: meta.excerpt ?? "A custom blog page with a bespoke layout.",
        date: meta.date ?? "May 2026",
        readTime: meta.readTime ?? "Custom",
        tags: meta.tags ?? ["Custom", "TSX"],
        image: meta.image ?? "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
      };
    });
};

