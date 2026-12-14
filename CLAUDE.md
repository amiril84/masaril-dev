# masaril.dev: notes for Claude

Two static Astro sites in one repository (see README for the layout):

- **Landing** `masaril.dev` at the root: Worker `masaril-dev`, `wrangler.jsonc`.
- **Blog** `blog.masaril.dev` in `blog/`: Worker `masaril-blog`, `blog/wrangler.jsonc`, built with
  `astro build --root blog`. Shared code is imported from `../src`.

The spec is `docs/REQUIREMENTS.md` (latest decisions in §14). The README explains how the repo works.

**Language.** Reply to the owner in Bahasa Indonesia. Everything on the sites, and code, comments,
commits and docs, is in English.

**Blog posts.** To publish an article (a claude.ai artifact link, an uploaded `.html`, or "write an
article about …"), use the `blog-post` skill in `.claude/skills/blog-post/`.

## Rules that are never broken

- **No invented facts.** No numbers, client names, testimonials, titles or experience that are not
  in REQUIREMENTS §7 or given by the owner in the chat. Illustrative examples are labelled as such.
- **The current employer is never named**, anywhere. On the timeline it is "Current role". The one
  exception is the GB300 disclaimer, which must stay verbatim. In blog articles a hardware vendor is
  written "HW Vendor". Tests fail if the name appears (`scripts/lib/blog-rules.mjs`,
  `tests/e2e/rules.spec.ts`).
- **Privacy.** No phone number. The only e-mail is the one in `src/data/site.ts`, always obfuscated
  (FR-8). The English Olympiad and Spelling Bee case studies show no child's name, face, voice or
  e-mail. Never link the `english-quiz` repository. The CV is never downloadable (by e-mail only);
  the only documents that may be linked are the PDFs under `/reports/`.
- **Private apps** (english, spellingbee, hafalanku) are never linked from Home, Portfolio or the blog
  (FR-3).
- **GB300 and NCA-AIIO** content carries a disclaimer; GB300 also needs a "Sources" section. No
  vendor logos.
- **Professional project cards** never name a client. Never commit source documents that contain
  client names, prices or contacts.
- **"TBD" never appears.** Hide empty fields or use a neutral placeholder.
- **Fonts are self-hosted** (`@fontsource/*`), no third-party trackers, YouTube loads only after a
  click (facade / `VideoModal`).
- **Strict CSP** (`scripts/build-headers.mjs`): no `style=""` attributes, no inline `<style>`, no
  inline event handlers. Use classes and external files. The build fails otherwise.
- **Never commit secrets or tokens.** This repository is public.
- **DNS and custom domains:** stop and ask before changing either. The `gb300`, `nca-aiio`,
  `english`, `spellingbee`, `hafalanku` and `blog` subdomains must not be disturbed.
- YouTube blocks scraping from the sandbox: never fetch video descriptions automatically.
- Ask the owner first when content names a vendor or company, carries numbers that may come from a
  real project, or needs a disclaimer or Sources.

## Workflow

1. Work on the session's branch, in small commits with clear messages. Run `npx prettier --write` on
   the files you changed (fragments in `blog/src/fragments/` are not formatted).
2. Verify:
   - Landing: `npm run ci:build` and `npx playwright test --trace off`.
   - Blog (changes in `blog/`, `scripts/lib/` or shared code): `npm run ci:build:blog` and
     `npm run test:e2e:blog`.
3. Screenshots: serve with
   `npx wrangler dev --port 8790 --ip 127.0.0.1 --inspector-port 9331` (landing) or
   `npx wrangler dev -c blog/wrangler.jsonc --port 8789 --ip 127.0.0.1 --inspector-port 9332` (blog)
   in the background. In Playwright, turn smooth scrolling off and scroll to a section before the
   shot (sections animate in). Stop the servers you started, then send the screenshots.
4. Commit, push the branch, report, and **ask before merging**. Never push to `main` without the
   owner's approval; every merge needs a new approval.
5. After approval: fast-forward `main`, push it. If Workers Builds does not start on its own, start
   both builds through the Cloudflare API (the account id comes from the Cloudflare tools):
   - landing: `POST /accounts/{account_id}/builds/triggers/4cdf7c6d-6b22-441e-a1c4-f3b1cdc04a20/builds`
   - blog: `POST /accounts/{account_id}/builds/triggers/8cc8acbc-1640-4998-94db-f1237a679a36/builds`
   - body `{ "branch": "main" }`; status at `GET /accounts/{account_id}/builds/builds/{build_uuid}`
     (done when `status` is `stopped` and `build_outcome` is `success`).
6. Check production with curl until the change is live: pages 200, `/projects/` 301,
   `/writing/gb300-superpod-explorer/` 301 to the blog, `gb300` / `nca-aiio` / `spellingbee` /
   `hafalanku` 200 and `english` 302 (Cloudflare Access), no "TBD" and no private-app links.
   The sandbox cannot open `blog.masaril.dev`: check the blog through the Cloudflare API
   (`GET /accounts/{account_id}/workers/scripts/masaril-blog/deployments`) and ask the owner to
   open it.
