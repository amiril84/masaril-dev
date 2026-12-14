# Assets to prepare

Screenshots and videos that the site can use but does not have yet. Until a file is added, the
site shows a neutral placeholder: a grid panel with the project's initials on cards, and
"Walkthrough video coming soon" on case studies. Nothing on the site says "TBD".

## How to add an asset

1. Put the image in `src/assets/projects/` with the exact file name below. PNG or JPG is fine.
   The build converts it to AVIF and WebP in several sizes, so the source can be large.
2. Add two lines to the project's Markdown file in `src/content/projects/`:

   ```yaml
   thumbnail: ../../assets/projects/<file-name>
   thumbnailAlt: 'What the screenshot shows, in one sentence'
   ```

3. Run `npm run build`. The build fails if the path is wrong.

**Privacy check before adding anything** (REQUIREMENTS §7.1c, §7.1d): no child's name, face,
voice or email, no invited users' names or emails, no admin data. Crop or blur anything personal
first.

## Needed

| Project                                     | File name                         | Size (px)          | Format  | Status   | Notes                                                                                                                                                                                                                                                                |
| ------------------------------------------- | --------------------------------- | ------------------ | ------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GB300 NVL72 Learning Series                 | `gb300-nvl72-learning-series.png` | 1440 × 900 (16:10) | PNG     | ✅ Done  | Taken from the public hub with Playwright (13 Dec 2026). Retake after the Hub 404 fix if the hub changes.                                                                                                                                                            |
| NCA-AIIO Study Site                         | `nca-aiio-study-site.png`         | 1440 × 900 (16:10) | PNG     | ✅ Done  | Taken from the public hub with Playwright (13 Dec 2026).                                                                                                                                                                                                             |
| English Olympiad Practice                   | `english-olympiad-practice.png`   | 1440 × 900 (16:10) | PNG/JPG | ✅ Done  | Home screen of the front end run locally with an empty browser (no learner data), 13 Dec 2026. The live app is behind Cloudflare Access. Replace with an in-app screen any time.                                                                                     |
| Spelling Bee Coach                          | `spelling-bee-coach.png`          | 1440 × 900 (16:10) | PNG/JPG | ✅ Done  | Public sign-in page of the live app, 13 Dec 2026. Replace with an in-app screen (no login email or user names) any time.                                                                                                                                             |
| Hafalanku                                   | `hafalanku.png`                   | 1440 × 900 (16:10) | PNG/JPG | ✅ Done  | Public sign-in page of the live app, 13 Dec 2026. Replace with an in-app screen (no invited users' names) any time.                                                                                                                                                  |
| Spelling Bee Coach (video poster, optional) | `spelling-bee-coach-poster.jpg`   | 1920 × 1080 (16:9) | JPG     | Optional | A self-hosted poster for the YouTube facade. Add `poster: ../../assets/projects/spelling-bee-coach-poster.jpg` under `video:`. Without it the site shows a typographic poster. Do not use the YouTube thumbnail URL: it would be a third-party request on page load. |

## Logos

Logo slots show a monogram (e.g. AWS) until a file is added. Drop the file in with the exact name
below (SVG, PNG or WebP); no code change needed. Company logos sit in a white rounded tile of fixed
height, so wide wordmarks work; trim empty margins first. Certification badges are shown as they
are (round), at least 240 × 240 px. Use the official logo/badge you are allowed to
display (e.g. the certification badge from your PMI or Scrum.org account).

| Logo                               | File                                           | Status   |
| ---------------------------------- | ---------------------------------------------- | -------- |
| IBM                                | `src/assets/logos/companies/ibm.png`           | ✅ Added |
| Telkomtelstra                      | `src/assets/logos/companies/telkomtelstra.png` | ✅ Added |
| AWS                                | `src/assets/logos/companies/aws.png`           | ✅ Added |
| SEEK                               | `src/assets/logos/companies/seek.png`          | ✅ Added |
| LKI (PT Lintas Kreasi Internusa)   | `src/assets/logos/companies/lki.png`           | ✅ Added |
| PMP                                | `src/assets/logos/certifications/pmp.png`      | ✅ Added |
| PSM I                              | `src/assets/logos/certifications/psm-1.png`    | ✅ Added |
| PSPO I                             | `src/assets/logos/certifications/pspo-1.png`   | ✅ Added |
| SPS                                | `src/assets/logos/certifications/sps.png`      | ✅ Added |
| ITS (Education)                    | `src/assets/logos/education/its.png`           | ✅ Added |
| NCA-AIIO (after passing, optional) | `src/assets/logos/certifications/nca-aiio.svg` | Later    |

The current employer intentionally has no logo or name on the site.

## Video explainers

Three explainer videos are in the portfolio (`category: media`), each with a thumbnail frame from
the video and the tools used (Claude AI, ElevenLabs, GPT Image 2.6):
`incident-vs-problem-management.md` (YouTube `XoXvcd3ajok`), `earned-value-management.md`
(YouTube `6nsMlsqCqfM`) and `hotel-booking-phishing-scams.md` (YouTube `M7MmWqUupis`, in Bahasa
Indonesia; title and one-liner are an English rendering of the YouTube title). The one-line
descriptions are neutral placeholders: replace `oneLiner` (max 140 characters) with the text from
each YouTube page when available. Thumbnails are 16:10 (the card ratio); pad a wider frame with
its background colour rather than cropping it.

## AI Agent for ERP (placeholder)

`src/content/projects/ai-agent-for-erp.md` shows a "Coming soon" card under "AI agents" in the
portfolio. To publish it: a description, a screenshot (1440 × 900, no client data), and the
case-study content if it gets its own page (then set `comingSoon: false` and `caseStudy: true`).

## Videos (Phase 3)

| Project                                      | What to provide                                                           | Where it goes                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| GB300, NCA-AIIO, English Olympiad, Hafalanku | A YouTube video ID for a walkthrough, plus an optional 1920 × 1080 poster | `video: { provider: youtube, id: <ID>, title: "<title>" }` in the project's Markdown |

For English Olympiad: the recording must not contain the learner's voice, face or name.

## Optional content (not images)

- **GB300 sources list**: titles of the 19 public documents, to list under "Sources"
  (`sources.documents` in `gb300-nvl72-learning-series.md`).
- **"What I learned"**: bullet points per project (`learned:`). The section stays hidden while empty.
- **Year per project** (`year:`). The meta row hides the year while it is empty.
