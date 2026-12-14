---
name: blog-post
description: Publish an article on blog.masaril.dev. Use when the owner pastes a claude.ai artifact link to post, uploads an .html article, or asks for a new (interactive) blog post, e.g. "posting ke blog", "tulis artikel tentang …", "post this artifact".
---

# Publish a blog post

The rules in `CLAUDE.md` apply throughout (no invented facts, no employer name, "HW Vendor",
privacy, CSP, ask before merging). Reply to the owner in Bahasa Indonesia; the article is English
unless they ask for Indonesian (`--language id`).

The owner should only have to (1) ask, (2) look at the preview, (3) approve the merge. Do not ask
for things you can propose: pick the category, title, summary and slug yourself and list them in the
report so the owner can change them before the merge. Stop and ask only for what the rules require
(vendor or company names, numbers that may be real, a disclaimer or Sources).

## 1. Get one self-contained HTML file

**A claude.ai artifact link** (`https://claude.ai/artifact/…`):

1. `get_artifact` with the link gives the slug; `list_files` with the slug lists its files.
2. `read_file` with the slug and `paths: ["index.html"]` saves the file to disk without reading it
   into the conversation. Copy the saved file to the scratchpad (`<slug>.html`).
3. If the artifact has more files than `index.html` (images, CSS, JS), fetch them the same way and
   inline them into the HTML first (the port script takes one file).

**An uploaded `.html` file:** use its path.

**"Write an article about …":** write the HTML yourself, then preview it:

1. Collect the facts first. Use only what the owner gives or what public sources say (cite them in a
   "Sources" section). Anything made up for teaching is labelled as illustrative in the article.
2. Call the artifacts `guide` (intent `other`, then topic `design`) and write one self-contained
   page in the scratchpad that follows that guide and the blog constraints below.
3. Publish it with `publish_files` as a private artifact and give the owner the link, so they can try
   it on their phone. Apply their changes to the file and republish (same slug, `base_version`)
   until they are happy, then go on to step 2 with that file.

Blog constraints for a page you write (the port handles the rest):

- Exactly one `<main>` holding exactly one `<h1>`. No site header, footer or theme button: the
  blog layout adds the bar, the post's category/date/language, the disclaimer and the footer.
- `<meta name="description">` with the summary (160 characters at most).
- Fonts from Google Fonts in one `<link>`; the port swaps it for `@fontsource/*`. Use families that
  exist on Fontsource.
- Styles in `<style>` blocks, using classes rather than `style=""`. Events bound in the script, never
  `onclick=""`. One inline script, last in `<body>`, wrapped in `{ }`. No CDN libraries, remote
  images, `fetch` to other hosts or `eval`.
- Follow `data-theme="light" | "dark"` on `<html>` (e.g. `light-dark()` plus
  `:root[data-theme=…] { color-scheme: … }`): the site toggle sets it.
- Nothing scrolls sideways at 360 px; motion off under `prefers-reduced-motion`.

## 2. Port it

```bash
npm run blog:port -- <file.html> --slug <kebab-case> --category "<Technology | Project Management | Islam | Daily Life>" \
  [--subcategory "AI Infrastructure"] [--title "…"] [--summary "…"] [--date 2026-12-14T15:00:00+07:00] \
  [--language en|id] [--disclaimer "…"] [--draft]
```

The script (`scripts/blog-port.mjs`) writes the post's `.md`, page, CSS, JS and fragment. It turns
`style=""` into classes and data-style, moves `data:` images to `blog/public/<slug>/`, swaps Google
Fonts for `@fontsource/*` (and installs the package), and runs the content and CSP checks.
`--date` defaults to now in Asia/Jakarta; posts from the same day sort by that time.

Read its report:

- **MUST FIX**: fix each item. Change the source HTML and re-run with `--force` while you have not
  hand-edited the generated files; otherwise edit them directly. Typical fixes: inline handlers
  become `addEventListener` in the post JS, an external library becomes an npm import.
- **ASK THE OWNER**: a vendor or company is named. Ask whether it may stay, whether it should be
  "HW Vendor", and which disclaimer and Sources it needs. Wait for the answer.
- **CHECK**: remove the article's own theme button (markup and its JS), check `<head>` observers.

## 3. Test and look at it

1. `npx prettier --write` on the `.md`, page, CSS and JS (not the fragment).
2. Add one test to `tests/blog/pages.spec.ts` that uses two or three of the post's controls, plus
   `[data-style]` count 0 and no errors (copy the pattern of the existing interactive posts). The
   shared checks (index, categories, feeds, SEO, 360 px, content rules) follow the content files on
   their own.
3. `npm run ci:build:blog` and `npm run test:e2e:blog`. The Writing list on masaril.dev changes too:
   `npm run ci:build` and `npx playwright test --trace off`.
4. Screenshots of the post on desktop and at 360 px (the opening and one interactive part), as in
   `CLAUDE.md`. Send them.

## 4. Report and merge

Commit in small steps (the post, then its test), push the branch, and report in Bahasa Indonesia:
title, summary, category, date, the future URL `https://blog.masaril.dev/<slug>/`, the preview
link (if any), screenshots and any open question. Ask for approval to merge. After approval, follow
steps 5 and 6 of `CLAUDE.md`.

## Other cases

- **Markdown post** (no interactivity): only `blog/src/content/posts/<slug>.md` with a body.
- **Changing a published post**: edit its fragment, CSS or JS directly; do not re-port.
