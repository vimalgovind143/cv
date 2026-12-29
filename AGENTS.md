# AGENTS.md

Guidance for AI coding agents (Codex, Claude Code, Cursor, etc.) working in this
repository. If anything below disagrees with `package.json` or the source tree,
**the code wins** — please update this file instead of guessing.

## Project Overview

A **CV + technical blog** with a ledger-paper design for Vimal Govind Markkasseri, built as a
statically exported Next.js 16 site and deployed to Cloudflare Pages. All CV
content lives in a single TypeScript file; blog posts are Markdown files compiled
with `gray-matter` and a `unified` (remark/rehype) pipeline.

## Commands

The scripts in `package.json` use **npm**. The repo also ships a `pnpm-lock.yaml`
and a `Dockerfile` that uses `pnpm@8`, so both work — pick one and stay
consistent. (`yarn.lock` is a leftover and should not be used.)

```bash
npm run dev          # next dev (http://localhost:3000)
npm run build        # next build → produces ./out (static export)
npm run start        # npx serve@latest out  (serve the static export)
npm run preview      # build then serve
npm run lint         # ESLint (eslint.config.mjs + legacy .eslintrc.json)
npm run type-check   # tsc --noEmit
npm run format       # Prettier --write .
npm run deploy       # next build && wrangler pages deploy out
npm run check:knowledge  # validate CV_KNOWLEDGE array (placeholders, dupes, enums)
npm test             # node --test on src/lib/*.test.mjs (retriever + prompt suite)
```

### Docker

```bash
docker compose build     # Build the image (uses pnpm@8 internally)
docker compose up -d     # Run the container
docker compose down      # Stop the container
```

### Linting & formatting notes

- The active linter is **ESLint** (`eslint.config.mjs` flat config plus a legacy
  `.eslintrc.json`). TypeScript and React/React Hooks rules are enabled.
- Formatting is **Prettier** (with the `prettier-plugin-tailwindcss` plugin).
- A `biome.json` is checked in but **Biome is not wired into any npm script**.
  Don't run `biome` unless you also wire it up.

## Architecture

### Routes (App Router)

- `/` — landing page: hero, nine project rows, career section, recent writing, contact
- `/about` — full CV (work history, skills grouped by domain, education, export)
- `/projects` — full project list (anchors per domain, e.g. `#payroll`) and the ERP issue demo
- `/blog` — Markdown post listing with client-side search and tag filtering
- `/blog/[slug]` — individual post (statically generated from Markdown)
- `/feed.xml` — RSS feed
- `/sitemap.ts` — auto-generated sitemap

### Source tree

```
src/
├── app/                       # App Router routes
│   ├── about/, blog/, projects/
│   ├── feed.xml/, sitemap.ts, opengraph-image.tsx, loading.tsx
│   ├── layout.tsx             # Root layout: fonts, theme, nav, analytics
│   ├── page.tsx               # Landing page
│   ├── globals.css            # Tailwind 4 entry, colour tokens, .prose, print
│   └── ledger.css             # Ledger layout classes (l-*), home sections
├── components/
│   ├── ui/                    # shadcn/ui primitives (command, dialog)
│   ├── blog/                  # BlogClient, MarkdownRenderer, PostRow, TagFilter
│   ├── icons/                 # Brand icons (GitHub, LinkedIn, X, IG)
│   ├── Navigation.tsx, Footer.tsx
│   ├── ProjectRows.tsx        # Homepage project rows that open in place
│   ├── CareerSection.tsx      # Homepage career steps + running total column
│   ├── command-menu.tsx       # Cmd/Ctrl+J palette (cmdk)
│   ├── ResumeExportButton.tsx # Print / save-as-PDF trigger
│   ├── CopyEmailButton.tsx    # Copy-to-clipboard email
│   ├── CvChatAssistant.tsx, OpenChatButton.tsx  # CV chatbot (Workers AI)
│   ├── ErpIssueDemo.tsx       # Narrated ERP issue demo (on /projects)
│   └── ThemeProvider.tsx, ThemeToggle.tsx
├── content/blog/              # Markdown posts (frontmatter: title, date,
│                              #   tags, excerpt)
├── data/
│   └── resume-data.tsx        # SINGLE source of truth for all CV content
├── lib/
│   ├── blog.ts                # Post loading, reading time, related posts
│   ├── markdown.ts            # Markdown → HTML (tables, highlighting)
│   ├── cv-knowledge.ts        # Typed facade re-exporting the .mjs modules below
│   ├── cv-knowledge-data.mjs  # CV_KNOWLEDGE array (plain ESM, no TS toolchain)
│   ├── cv-knowledge-pure.mjs  # Dependency-free retriever: tokenize/stem/
│   │                          #   synonyms/bigrams/classify/grounding
│   ├── cv-knowledge.test.mjs  # node --test suite for the retriever + KB integrity
│   ├── cv-prompt.mjs          # Pure chat-prompt builder (anti-injection rules)
│   ├── cv-prompt.test.mjs     # node --test suite for the prompt builder
│   ├── structured-data.ts     # JSON-LD (Person, etc.) generators
│   └── utils.ts               # `cn()` helper (clsx + tailwind-merge)
├── types/
│   └── resume.ts              # WorkExperience, Project, Education, etc.
└── images/logos/              # Company logo components (Amthal, MV, BIM, …)
```

> **Note on the chat-assistant layer:** the retrieval/prompt logic lives in
> `*.mjs` files so it can run under bare `node --test` and be imported by the
> `check:knowledge` validator without a TypeScript toolchain. `cv-knowledge.ts`
> is now a thin typed facade that re-exports from those `.mjs` modules. Keep the
> `.mjs` files dependency-free (no `@/` aliases, no npm packages, no FS/network).

### Key technologies

- **Framework:** Next.js 16 (App Router, `output: 'export'` → fully static)
- **UI:** React 19, TypeScript 6, Tailwind CSS 4
- **Components:** shadcn/ui on Radix UI primitives
- **Theming:** `next-themes` (light/dark, system default, persisted under
  `cv-theme-mode`)
- **Command palette:** `cmdk` — bound to **Cmd/Ctrl + J** (not K)
- **Markdown:** `gray-matter` + `unified`, `remark-gfm`, `remark-rehype`,
  `rehype-highlight`, `rehype-stringify`
- **Animation:** CSS only, except `framer-motion` inside `ErpIssueDemo`
- **Analytics:** `@vercel/analytics` (works fine on Cloudflare Pages)
- **Deployment:** Cloudflare Pages via `wrangler` (`wrangler.toml` declares an
  `AI` binding used by `CvChatAssistant`)

### Important files

- `src/data/resume-data.tsx` — edit this to change anything on the CV
- `src/lib/cv-knowledge-data.mjs` — edit this to change what the chat assistant knows (the typed facade `cv-knowledge.ts` re-exports it)
- `src/content/blog/*.md` — Markdown blog posts
- `src/app/layout.tsx` — metadata, fonts, theme, global providers
- `src/app/globals.css` — colour tokens (light and `.dark`), article and print styles
- `src/app/ledger.css` — the ledger layout
- `biome.json` — config file present but unused; see "Linting notes" above

## Design

One identity, light and dark. A page is a `.sheet`: a red double margin rule
separates the words from a right-hand figure column. Build rows with `l-row`
(label | words | figure), `l-wide` (label + words) and `l-main` (words only); on
phones everything becomes one column and the rule moves to the left edge. Type is
Archivo with its width axis (`font-stretch`). Avoid cards, shadows, rounded
corners, chips and scroll animations; content must be visible without JavaScript.

## Development Notes

### Editing the CV

All CV content is in the `RESUME_DATA` constant in
`src/data/resume-data.tsx`. The layout reads from this object, so adding new
fields is safe (just update `src/types/resume.ts` for typing).

### Adding a blog post

Drop a new `*.md` file into `src/content/blog/` with frontmatter:

```markdown
---
title: "Your Post Title"
date: "2026-04-17"
tags: [".NET", "Architecture"]
excerpt: "Brief description for the listing page"
---
```

Posts are picked up at build time by `getAllPosts()` in `src/lib/blog.ts`. The
`<h1>` in each post is demoted to `<h2>` so the page's own `<h1>` stays unique.

### Chat assistant (CvChatAssistant)

`CvChatAssistant` calls a Cloudflare Workers AI binding (`wrangler.toml` →
`[ai]`) using the knowledge entries in `src/lib/cv-knowledge-data.mjs`. The
retrieval + prompt logic lives in the dependency-free `.mjs` modules
(`cv-knowledge-pure.mjs`, `cv-prompt.mjs`); the Pages Function
`functions/api/chat.ts` wires them together.

The chat handler classifies every question into one of three buckets before
calling the model:

- **out-of-scope** → `CV_OUT_OF_SCOPE_MESSAGE` (weather, code-writing, tutorials…)
- **sensitive** → `CV_SENSITIVE_QUESTION_MESSAGE` (salary, visa, age… — politely
  redirects to email). Note: the standalone word "remote" is *not* blocked, so
  the FAQ can answer the remote-work question.
- **in-scope** → retrieve KB entries, build the prompt (with anti-injection
  rules), call the model, then run `isGroundedIn()` on the answer as
  defense-in-depth — hallucinated answers are swapped for the out-of-scope
  message. Answers are also markdown-stripped and truncated to 600 chars.

When the AI quota is exhausted it surfaces the contact email
(`hey@hellovg.win`) — see `CV_AI_QUOTA_MESSAGE`. Responses carry a
`knowledgeVersion` stamp so the client can tell which KB revision answered.

Validate the KB with `npm run check:knowledge`; test the retriever/prompt logic
with `npm test`.

### Print / PDF export

`ResumeExportButton` on `/about` calls `window.print()`. The `@media print` blocks
in `globals.css` and `ledger.css` control colours, columns and margins — test by
printing after any layout change.

### SEO

- `metadataBase` is `https://cv.hellovg.win`; keep `personalWebsiteUrl` in sync.
- `sitemap.ts` and `feed.xml` regenerate from the route + Markdown tree.
- `opengraph-image.tsx` generates the OG image at build time.

### Deployment

Primary target is Cloudflare Pages (`wrangler pages deploy out`). The static
`out/` directory can be hosted anywhere that serves static files (Vercel, Netlify,
GitHub Pages, Nginx, etc.). `images.unoptimized = true` is set because static
export does not support Next's image optimiser.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
