import { getCollection } from 'astro:content';

export async function GET() {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  const index = articles.map((a) => ({
    title: a.data.title,
    description: a.data.description,
    url: `/articles/${a.slug}`,
    category: a.data.category,
    tags: a.data.tags,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
}
