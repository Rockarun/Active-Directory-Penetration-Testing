import { getCollection } from 'astro:content';

const SITE = 'https://professor.pages.dev';

export async function GET() {
  const articles = await getCollection('articles', ({ data }) => !data.draft);

  const staticPaths = ['/', '/articles', '/about'];
  const categoryPaths = [
    'active-directory',
    'cloud-security',
    'kubernetes',
    'network-security',
    'web-security',
    'red-team-tradecraft',
  ].map((c) => `/categories/${c}`);
  const articlePaths = articles.map((a) => `/articles/${a.slug}`);

  const urls = [...staticPaths, ...categoryPaths, ...articlePaths];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
