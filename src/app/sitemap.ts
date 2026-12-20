import type { MetadataRoute } from 'next';
import { PRODUCTS, SOLUTIONS, solutionHref, POSTS } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const paths = ['/', '/pricing', '/about', '/integrations', '/blog', '/compare', '/help', '/security', '/ai-info', '/contact', '/privacy', '/terms', '/cookies', '/tools/roi-calculator', '/tools/dso-calculator', '/tools/ar-team-sizing', '/login', '/signup',
    ...PRODUCTS.map((p) => `/product/${p.slug}`), ...SOLUTIONS.map(solutionHref), ...POSTS.map((p) => `/blog/${p.slug}`)];
  return paths.map((p) => ({ url: base + p, lastModified: new Date() }));
}
