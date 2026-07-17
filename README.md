# Professor

A personal cybersecurity research notebook built with **Astro + Tailwind CSS**. Dark, green/blue,
documentation-style site inspired by HTB Academy, Microsoft Learn, and GitHub Docs — for publishing
study write-ups on Active Directory, cloud security, Kubernetes, and red team tradecraft.

## Stack

- **Astro** (static output) — content collections, file-based routing, zero client JS by default
- **Tailwind CSS** — utility styling, custom dark theme tokens in `tailwind.config.mjs`
- **Markdown** content collections — articles live in `src/content/articles/*.md`
- **Shiki** — syntax highlighting for code blocks (built into Astro's markdown pipeline)
- A small custom remark plugin (`src/plugins/remark-callouts.mjs`) that turns GitHub-style
  `> [!NOTE]` blockquotes into styled callout boxes — no MDX required for that.

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to /dist
npm run preview   # preview the production build locally
```

## Writing a new article (the Article Module)

The fastest way to start a post is the built-in scaffolding CLI:

```bash
npm run new
```

It walks you through title, slug, description, category, tags, difficulty, featured flag, publish
date, and draft status, then writes a ready-to-edit file to `src/content/articles/<slug>.md` with the
correct frontmatter already filled in — nothing to wire up by hand, no other file to touch. Open the
generated file and write; everything else (routing, sidebar entry, category page, homepage "Latest,"
search index, prev/next navigation, reading time) is derived automatically from what's in that folder.

You can also add a file by hand the same way — the schema lives in `src/content/config.ts`:

```markdown
---
title: "Your Article Title"
description: "One or two sentences — shows on cards and in <meta description>."
date: 2026-07-20
category: active-directory   # see valid values in src/content/config.ts
tags: ["kerberos", "lateral-movement"]
difficulty: intermediate      # beginner | intermediate | advanced
featured: false               # set true to surface on the homepage featured row
draft: false                  # set true to hide from all listings until ready
---

Your content here. Standard Markdown, plus:

## Headings become the Table of Contents automatically (h2/h3)

> [!NOTE]
> Renders as a blue "Note" callout.

> [!TIP]
> Renders as a green "Tip" callout.

> [!WARNING]
> Renders as an amber "Warning" callout.

\`\`\`powershell
Get-DomainUser -SPN
\`\`\`
Code blocks get syntax highlighting and a Copy button automatically.
```

That's it — the article page, sidebar entry, category page, homepage "Latest," search index, and
prev/next navigation are all generated automatically from the collection. No routes to wire up by hand.

**Publishing cadence:** since you're aiming for one article every 3 days, `npm run new` supports this
directly — answer "yes" to the draft prompt to write ahead of schedule, then flip `draft: false` (and
adjust `date` if needed) when you're ready for it to go live. It'll immediately slot into the right place
chronologically everywhere on the site.

## Project structure

```
scripts/
  new-article.mjs           # `npm run new` — Article Module CLI
src/
  content/
    config.ts              # article frontmatter schema
    articles/*.md           # your posts live here
  layouts/
    BaseLayout.astro        # <head>, navbar, footer, network-status widget shell
    ArticleLayout.astro     # article header, TOC, prev/next, copy-button script
  components/
    Navbar.astro, Sidebar.astro, TOC.astro, ArticleCard.astro, SearchBar.astro, Footer.astro
    NetworkStatus.astro     # bottom-left pill showing the visitor's public IP
  pages/
    index.astro              # homepage
    articles/index.astro     # full archive with category filter
    articles/[...slug].astro # article route
    categories/[category].astro
    search-index.json.ts     # build-time JSON used by the search bar
    sitemap.xml.ts           # build-time sitemap
  plugins/
    remark-callouts.mjs      # [!NOTE]/[!TIP]/[!WARNING] blockquote → styled callout
  styles/global.css          # theme tokens, callouts, code-block/copy-button styling
```

## Deploying to Cloudflare Pages

**Option A — Git integration (recommended):**

1. Push this repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, select the repo.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to your default branch redeploys automatically; every PR gets a preview URL.

**Option B — Direct upload with Wrangler:**

```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist --project-name=professor
```

Before your first deploy, update the `site` field in `astro.config.mjs` and the `SITE` constant in
`src/pages/sitemap.xml.ts` to your real Cloudflare Pages (or custom) domain, so canonical URLs and the
sitemap are correct.

## Notes on scope

This site is written for research and educational documentation — mechanics, detection, and mitigation
notes for well-known, publicly documented attack classes (ACL abuse, Kerberoasting, ADCS
misconfigurations, NTLM relay). It intentionally does not host exploit payloads or operational offensive
tooling; keep that convention if you extend it, and always caveat live-testing steps with "authorized
engagements only" where relevant.
