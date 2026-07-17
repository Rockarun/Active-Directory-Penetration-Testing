#!/usr/bin/env node
// Article Module — scaffolds a new post into src/content/articles/
// Usage: npm run new

import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ARTICLES_DIR = path.join(__dirname, '..', 'src', 'content', 'articles');

const CATEGORIES = [
  'active-directory',
  'cloud-security',
  'kubernetes',
  'network-security',
  'web-security',
  'red-team-tradecraft',
];
const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'];

const rl = createInterface({ input: stdin, output: stdout });
const ask = async (q) => (await rl.question(q)).trim();

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

async function main() {
  console.log('\n📝  New article — Professor\n');

  const title = await ask('Title: ');
  if (!title) {
    console.log('A title is required. Aborting.');
    rl.close();
    return;
  }

  let slug = await ask(`Slug [${slugify(title)}]: `);
  slug = slug || slugify(title);

  const description = await ask('Description (1–2 sentences): ');

  console.log(`\nCategories: ${CATEGORIES.join(', ')}`);
  let category = await ask(`Category [active-directory]: `);
  category = CATEGORIES.includes(category) ? category : 'active-directory';

  console.log(`Difficulty: ${DIFFICULTIES.join(', ')}`);
  let difficulty = await ask('Difficulty [intermediate]: ');
  difficulty = DIFFICULTIES.includes(difficulty) ? difficulty : 'intermediate';

  const tagsRaw = await ask('Tags (comma separated): ');
  const tags = tagsRaw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const featuredRaw = (await ask('Feature on homepage? (y/N): ')).toLowerCase();
  const featured = featuredRaw === 'y' || featuredRaw === 'yes';

  const dateInput = await ask(`Publish date [${today()}]: `);
  const date = dateInput || today();

  const draftRaw = (await ask('Save as draft (hidden until you flip draft: false)? (Y/n): ')).toLowerCase();
  const draft = draftRaw !== 'n' && draftRaw !== 'no';

  rl.close();

  const frontmatter = `---
title: "${title.replace(/"/g, '\\"')}"
description: "${description.replace(/"/g, '\\"')}"
date: ${date}
category: ${category}
tags: [${tags.map((t) => `"${t}"`).join(', ')}]
difficulty: ${difficulty}
featured: ${featured}
draft: ${draft}
---

Start writing here.

## First section

> [!NOTE]
> Use \`> [!NOTE]\`, \`> [!TIP]\`, or \`> [!WARNING]\` blockquotes anywhere in the body for callouts.

\`\`\`bash
# fenced code blocks get syntax highlighting + a copy button automatically
\`\`\`
`;

  await mkdir(ARTICLES_DIR, { recursive: true });
  const filePath = path.join(ARTICLES_DIR, `${slug}.md`);

  try {
    await access(filePath);
    console.log(`\n⚠️  ${slug}.md already exists — pick a different slug. Nothing was written.`);
    return;
  } catch {
    // file does not exist, safe to write
  }

  await writeFile(filePath, frontmatter, 'utf-8');
  console.log(`\n✅  Created src/content/articles/${slug}.md`);
  console.log(draft ? '   (draft: true — flip to false in the frontmatter when ready to publish)' : '   (live once you run/rebuild the dev server)');
}

main().catch((err) => {
  console.error('Something went wrong:', err.message);
  process.exit(1);
});
