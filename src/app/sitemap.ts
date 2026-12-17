import type { MetadataRoute } from 'next';

const BASE_URL = 'https://taaruu.abdallahdiouf.xyz';

const DOC_SLUGS = [
  'getting-started',
  'installation',
  'cli-reference',
  'skills',
  'agents-hooks',
  'design-system',
  'auth-architecture',
  'extending',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['', '/catalog', '/playground', ...DOC_SLUGS.map((slug) => `/docs/${slug}`)];
  const entries: MetadataRoute.Sitemap = [];

  for (const routePath of staticPaths) {
    entries.push({
      url: `${BASE_URL}${routePath || '/'}`,
      changeFrequency: 'weekly',
      priority: routePath === '' ? 1 : 0.8,
      alternates: {
        languages: {
          en: `${BASE_URL}${routePath || '/'}`,
          fr: `${BASE_URL}/fr${routePath}`,
        },
      },
    });
  }

  return entries;
}
