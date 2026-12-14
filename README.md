# masaril.dev

Personal landing page of Amiril Muslimin (profile, projects with case studies, experience) and
his blog at [blog.masaril.dev](https://blog.masaril.dev), both in this repository. Two static
sites built with **Astro + TypeScript + Tailwind CSS v4**, hosted on **Cloudflare Workers static
assets**.

The single source of truth for content, design and rules is [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md).
Images still to be supplied are listed in [`docs/ASSETS-TODO.md`](docs/ASSETS-TODO.md).

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321
```

| Script                           | What it does                                                                            |
| -------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`                    | Dev server with hot reload                                                              |
| `npm run build`                  | Production build to `dist/`, then writes `dist/_headers` (CSP)                          |
| `npm run preview`                | Serve `dist/` with Astro (no `_headers`)                                                |
| `npx wrangler dev`               | Serve `dist/` exactly as Cloudflare will, including `_headers` and the 404 page         |
| `npm run lint` / `npm run check` | ESLint / TypeScript + Astro diagnostics                                                 |
| `npm run test:unit`              | Vitest (link rules, downloads, blog posts)                                              |
| `npm run test:e2e`               | Playwright smoke tests for masaril.dev, served via `wrangler dev`                       |
| `npm run test:lighthouse`        | Lighthouse mobile on 4 pages; fails below 95 in any category. Run after `npm run build` |
| `npm run ci:build`               | lint + check + unit tests + build (used by Workers Builds)                              |
| `npm run build:blog`             | Build the blog to `blog/dist/` and write its `_headers`                                 |
| `npm run ci:build:blog`          | lint + blog check + unit tests + blog build (used by the blog's Workers Builds)         |
| `npm run test:e2e:blog`          | Playwright smoke tests for the blog (`tests/blog`), served via `wrangler dev`           |
| `npm run blog:port -- <file>`    | Port a single-file HTML article to a blog post (see "Write a blog post")                |

Node 22.23.4 or newer is required (Astro 7).

## Where things live

```
src/
├── content.config.ts        # zod schema for projects (the build fails if a required field is missing)
├── content/projects/*.md    # one file per project: portfolio items + professional project cards
├── assets/projects/         # screenshots, optimised to AVIF/WebP at build
├── assets/logos/            # companies/<id>.svg and certifications/<id>.svg (optional)
├── data/
│   ├── site.ts              # links, email, blog switch, analytics token
│   ├── profile.ts           # headline, bio, services, section copy
│   ├── impact.ts            # 4 numbers in the impact strip
│   ├── experience.ts        # timeline
│   ├── companies.ts         # employers (current employer is never listed)
│   ├── certifications.ts    # certifications (show: true/false)
│   └── nav.ts               # header links
├── components/              # Astro components (no content text in them)
├── layouts/BaseLayout.astro # <head>, SEO, theme bootstrap, header/footer
├── lib/                     # pure helpers: link rules, feed parser, OG renderer
└── pages/                   # /, /portfolio/, /portfolio/[slug]/, /404, /og/[slug].png
blog/                        # blog.masaril.dev (second Astro site, its own Worker)
├── src/content/posts/*.md   # one file per post (schema: src/lib/posts.ts)
├── src/pages/               # /, /category/<cat>/, /<slug>/, interactive posts, feed.json, rss.xml
├── src/fragments/           # markup of ported HTML articles (inserted as-is)
├── astro.config.mjs
└── wrangler.jsonc           # Worker "masaril-blog", custom domain blog.masaril.dev
scripts/                     # build-headers (CSP), blog-port, lighthouse, generate-icons
tests/                       # unit (Vitest) and e2e (Playwright)
```

## Common tasks

### Add a new project (one Markdown file)

Create `src/content/projects/<slug>.md`. The card on the Home page, the card on `/portfolio/`, the
case study page, the sitemap entry and the OG image are all generated from it. No component
changes are needed.

```yaml
---
title: My New App
slug: my-new-app # must match the file name; becomes /portfolio/my-new-app/
oneLiner: One sentence, 140 characters at most.
category: learning # ai-infra | agents | learning | faith | media | research | professional
visibility: public # public | private
status: live # live | in-progress | archived
liveUrl: https://myapp.masaril.dev
showLiveLink: true # private apps: keep false
repoUrl: https://github.com/amiril84/my-new-app
stack: [Cloudflare Workers, D1, React 19] # the first 4 show on the card
order: 7 # display order (professional projects use 101+)
featured: true # show on the Home page

# Case study sections. Leave any of them out and that section is hidden.
problem: …
audience: …
features: […, …]
architecture:
  nodes:
    - { label: Browser, detail: React 19 }
    - { label: Worker, detail: Hono API }
highlights: […, …]
learned: […, …] # "What I learned" (hidden while empty)
# thumbnail: ../../assets/projects/my-new-app.png
# thumbnailAlt: "What the screenshot shows"
# video: { provider: youtube, id: XXXXXXXXXXX, title: "My New App — how it works" }
---
```

A professional project card only needs `title`, `slug`, `oneLiner`, `category: professional`,
`caseStudy: false`, `company` (`ibm`, `telkomtelstra`, `aws`, `seek` or `lki`) and `order`;
`tags` lists the tools used, shown as small chips (leave it `[]` for none). Cards are grouped by
company on the Home page, most recent employer first, in one row per company (more than five wrap
into balanced rows on desktop): equal columns on
wide screens, a sideways swipe on phones. Keep `oneLiner` to one short sentence (about 80
characters) so cards stay compact. Quote values that contain a colon.

A portfolio placeholder (shown as "Coming soon", no links) sets `comingSoon: true` and
`caseStudy: false`; fill in the real fields and set `comingSoon: false` when it is ready.
`ai-agent-for-erp.md` (category `agents`) is one.

**Video explainers** (`category: media`, e.g. `earned-value-management.md`): `visibility: public`,
`caseStudy: false`, a `video` block with the YouTube ID, a `thumbnail` (a frame from the video) and
the tools used as `stack`. There is no separate page: the thumbnail (with its play mark) opens a
pop-up player on the same page (`VideoModal.astro`); nothing loads from YouTube before that
click, and without JavaScript the links open the video on YouTube. To add one, copy an existing
file and change the title, slug, oneLiner, `video`, `thumbnail`, `stack` and `order`.

**Research reports** (`category: research`, e.g. `primer-on-the-ai-value-chain.md`): `caseStudy:
false`, a `thumbnail` and a `download` block that points at a PDF in `public/reports/`:

```yaml
download:
  href: /reports/my-report.pdf # lowercase, hyphens, .pdf
  kind: slides # slides | pages
  pages: 20
```

The card shows "Download sample" with "PDF · 20 slides · 698 KB" (the size is read from the file
at build time). Before publishing a deck, export a clean public copy as PDF: no "Confidential" or
"internal use only" labels, no watermarked stock images, PDF author set to "Human and AI Collaboration". PDFs under
`/reports/` are the only documents the site may link to (the CV stays email-only, FR-9).

### Write a blog post (blog.masaril.dev)

Every post lives on the blog and is one Markdown file in `blog/src/content/posts/<slug>.md`
(URL `https://blog.masaril.dev/<slug>/`). The Writing section on masaril.dev lists the 5 latest
posts at build time (title and summary, no images), so a push to `main` updates both sites.

```yaml
---
title: A short title
summary: One sentence shown under the title in every list (160 characters at most).
date: 2026-12-14
category: Technology # Technology | Project Management | Islam | Daily Life
subcategory: AI Infrastructure # optional
language: en # en | id
# draft: true             # keeps it out of every list and the build
---
The post body, in Markdown.
```

**Uploaded HTML articles** (interactive pages, like `deploying-gb300-nvl72-at-scale`) get the same
Markdown file with `interactive: true` and no body, plus their own page
`blog/src/pages/<slug>.astro` built on `blog/src/layouts/InteractivePostLayout.astro`. That layout
adds only the site bar, the post's category/date/language with a disclaimer, the footer, SEO tags and
the theme bootstrap; its CSS is prefixed `ip-`, so the article keeps its own design.

`scripts/blog-port.mjs` does every port step below in one go and then checks the result:

```bash
npm run blog:port -- article.html --slug my-post --category "Project Management" \
  [--subcategory "…"] [--title "…"] [--summary "…"] [--date 2026-12-14T15:00:00+07:00] [--disclaimer "…"]
```

It prints what is left for a person: things that must be fixed (inline handlers, external
libraries, "TBD", the employer's name …), vendor names to confirm with the owner, and an article
theme button to remove. With Claude Code, pasting a claude.ai artifact link is enough: the
`blog-post` skill (`.claude/skills/blog-post/`) fetches the artifact, ports it, tests it and asks
before merging. The steps the script follows:

- CSS to `blog/src/styles/<slug>.css`, JS to `blog/src/scripts/<slug>.js` (first line:
  `import './data-style.js';`), the body markup to `blog/src/fragments/<slug>.html`, inserted with
  `<Fragment set:html={markup} />` (fragments are not reformatted by Prettier).
- No `style=""` anywhere (the CSP blocks it): static ones become classes in the post's CSS;
  ones the script builds are written as `data-style` and `data-style.js` applies them via the CSSOM.
- Fonts self-hosted (`@fontsource/*`), never Google Fonts. Remove the article's own theme button:
  the site toggle in the bar sets `data-theme`.
- Never the current employer's name: a hardware vendor is "HW Vendor".
- A disclaimer when the subject is a vendor's product; check that nothing scrolls sideways at 360 px.
- Same-day posts sort by the time in `date` (e.g. `2026-12-14T13:00:00+07:00`).
- Add an interaction test for the post in `tests/blog/pages.spec.ts`. The shared blog tests read
  the posts from `blog/src/content/posts` (`tests/posts.ts`), so they need no edits.

A unit test fails if an interactive post has no page, and `tests/unit/blog-content.test.ts` checks
every post's files against the content rules in `scripts/lib/blog-rules.mjs` (no employer name,
"TBD", private-app link, e-mail or phone number) and its fragment against the CSP.

Code blocks in posts are highlighted with Prism (classes), not Shiki: Shiki writes `style=""`
attributes, which the CSP blocks and the build refuses.

### Logos (companies and certifications)

Put a square logo file in `src/assets/logos/companies/<id>.svg` (ids: `ibm`, `telkomtelstra`, `aws`,
`seek`, `lki`) or `src/assets/logos/certifications/<id>.svg` (ids: `pmp`, `psm-1`, `pspo-1`, `sps`,
`nca-aiio`) or `src/assets/logos/education/its.png` (Education). PNG and WebP work too. It replaces the monogram automatically: company logos sit in a white
rounded tile (both themes); certification badges are shown as they are. A company logo with its own
background colour (like SEEK) sets `logoFill: true` in `src/data/companies.ts`. The current
employer has no logo on purpose.

### Edit the experience timeline or services

`src/data/experience.ts` (oldest first, shown left to right) and `profile.services` in
`src/data/profile.ts`.

### Show the NVIDIA NCA-AIIO certification (after passing)

In `src/data/certifications.ts`, change the NCA-AIIO entry from `show: false` to `show: true`,
add its Credly link as `verifyUrl`, and drop the badge image in
`src/assets/logos/certifications/nca-aiio.png`. Certifications show as badge + name; clicking one
opens its Credly page in a new tab. Four sit in one row from tablet width up (a fifth wraps to a
new row), two per row on phones.

### Add a demo link to a private app

In the project's Markdown file add:

```yaml
demoUrl: https://demo.example.masaril.dev
```

The case study then shows a **Try the demo** button. Cards on Home and `/portfolio/` never link to a
private app (FR-3). To also show the real app (labelled "Requires invitation") on the case study,
set `showLiveLink: true`.

### Cloudflare Web Analytics

Either turn on **automatic setup** for the `masaril.dev` site in the Cloudflare dashboard
(Analytics & Logs › Web Analytics), or paste the public site token into `cfAnalyticsToken` in
`src/data/site.ts`. The CSP already allows the beacon. No cookies are set.

## Deploy (Cloudflare Workers Builds)

`wrangler.jsonc` defines an assets-only Worker named `masaril-dev` that serves `dist/`, uses
`404.html` for unknown paths, and adds trailing slashes automatically.

### One-time setup (in the Cloudflare dashboard)

1. **Workers & Pages › Create › Import a repository**, then pick `amiril84/masaril-dev`
   (authorise the Cloudflare GitHub app if asked).
2. Build settings:
   - **Build command:** `npm run ci:build`
   - **Deploy command:** `npx wrangler deploy`
   - **Non-production branch deploy command:** `npx wrangler versions upload`
   - **Production branch:** `main`
   - Root directory: `/`
3. Save and deploy. Every push to `main` deploys to production. Every push to another branch
   uploads a version with its own preview URL (`<branch>-masaril-dev.<account>.workers.dev`).

No secrets or tokens are stored in this repository; Workers Builds authenticates on its own.

### The blog (second Worker)

`blog/wrangler.jsonc` defines the assets-only Worker `masaril-blog`. Its Workers Builds project
uses the same repository with **Build command** `npm run ci:build:blog` and **Deploy command**
`npx wrangler deploy -c blog/wrangler.jsonc` (root directory `/`). Both projects build on every
push to `main`: a new post changes the blog and the Writing list on masaril.dev.

### Custom domains

`masaril.dev` and `www.masaril.dev` are attached to the Worker as custom domains and declared in
`wrangler.jsonc` (`routes`), so every `wrangler deploy` keeps them. Cloudflare manages the DNS
records for those two names only. `blog.masaril.dev` is declared in `blog/wrangler.jsonc` and
belongs to the blog Worker. The records for `gb300`, `nca-aiio`, `english`, `spellingbee` and
`hafalanku` belong to other projects. Never add them to either config.

`www.masaril.dev` is redirected to the apex by a zone **Redirect Rule** (Rules › Redirect Rules):
_hostname equals `www.masaril.dev`_ → dynamic `concat("https://masaril.dev", http.request.uri.path)`,
status **301**, query string preserved.

The `*.workers.dev` preview stays online for checks but sends `X-Robots-Tag: noindex`.

### Manual deploy (optional)

```bash
npm run build
npx wrangler deploy        # needs `wrangler login` or a CLOUDFLARE_API_TOKEN in your shell
```

## Security and privacy

- `scripts/build-headers.mjs` writes `dist/_headers` after every build: a strict CSP (scripts and
  styles from `'self'` only, plus one hash for the inline theme bootstrap), `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY`. All CSS and JS are emitted as
  files (`build.inlineStylesheets: 'never'`, `assetsInlineLimit: 0`), so the CSP never needs page
  hashes. The build fails if an inline style or an unexpected inline script appears.
- Fonts are self-hosted (`@fontsource-variable/*`). No third-party request happens on page load;
  YouTube (`youtube-nocookie.com`) loads only after the visitor clicks play.
- The email address is never in the HTML as one string: JS assembles it, and without JS the page
  shows `hi.amiril [at] gmail [dot] com`.
- No phone number, no CV file, and no link to the `english-quiz` repository. Tests check all three
  (the only documents allowed are the sample reports under `/reports/`).

## Tests

The Playwright suite (`tests/e2e`) runs against the production build served by `wrangler dev`.
It checks that:

- every page returns 200 with a unique title and description;
- the header anchors work from any page, and the mobile menu traps focus and closes on Escape;
- no private-app link appears on Home or `/portfolio/` (FR-3);
- the Writing section lists the latest blog posts and `/writing/*` redirects to the blog;
- dark mode applies before first paint;
- the CSP and other headers are served;
- no third-party request is made on load;
- the video facade, the `/portfolio/` filter, the `/projects/` → `/portfolio/` redirects and the 404 page work;
- there is no horizontal scroll from 360 to 1440 px.

The blog suite (`tests/blog`, `npm run test:e2e:blog`) checks every blog page (200, canonical on
blog.masaril.dev, no errors, no third-party request), the category filter, `feed.json`, `rss.xml`,
the CSP, the 404 page, the interactive explorer and that nothing scrolls sideways.

GitHub Actions (`.github/workflows/ci.yml`) runs lint, types, unit tests, both Playwright suites
and Lighthouse on every pull request.
