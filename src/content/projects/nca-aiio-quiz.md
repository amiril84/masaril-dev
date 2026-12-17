---
title: NCA-AIIO Quiz
slug: nca-aiio-quiz
oneLiner: 'An invitation-only practice app for the NCA-AIIO exam: timed mock exams, drills, and progress by topic across sessions.'
category: ai-infra
visibility: private
status: live
liveUrl: https://nca-aiio-quiz.masaril.dev
showLiveLink: true
repoUrl: https://github.com/amiril84/nca-aiio-quiz
stack:
  - TypeScript
  - Preact
  - Vite
  - Hono
  - Cloudflare Workers
  - D1
  - R2
  - Cloudflare Email
thumbnail: ../../assets/projects/nca-aiio-quiz.png
thumbnailAlt: 'The NCA-AIIO Quiz home page: exam facts, a drill in progress, and the mock exam sets with the last and best score.'
order: 2.5
featured: true
seoDescription: An invitation-only practice app for the NVIDIA-Certified Associate AI Infrastructure and Operations exam, with mock exams, drills and progress by topic.
disclaimer: Unofficial study material. Not affiliated with, sponsored by or endorsed by NVIDIA.
problem: Reading lessons is not the same as being ready for the exam. Learners need timed practice under exam conditions, and a clear view of which topics are still weak, across many sessions and devices.
audience: A small invited group of NCA-AIIO exam candidates. Works on iPhone, iPad and laptop, and installs as a home-screen app.
features:
  - 451 questions from the NCA-AIIO Study Site, mapped to the 3 exam domains and 22 objectives.
  - Mock exams in study mode (untimed, show answer) or exam mode (72 seconds per question, auto-submit at zero).
  - A Random Mock that draws 50 questions in the exam's 19/20/11 domain split, with unseen questions first.
  - Drills by domain or objective, filtered to new or previously wrong questions.
  - Results by topic and sub-topic, weak objectives with lesson links, and retries of wrong or flagged questions.
  - My Progress, with score and topic trends, the weakest objectives and coverage of the question bank.
  - Sign-in with an emailed 6-digit code, no passwords, and invitations shared over WhatsApp.
  - An admin area for invitations, users, Markdown question uploads, sets and questions.
architecture:
  caption: Everything runs in one Worker; a cron finishes exams whose timer has run out.
  nodes:
    - label: Browser
      detail: Preact SPA · installable PWA
    - label: Worker
      detail: Hono API · static assets
    - label: D1
      detail: Question bank, sessions, answers, progress
  branches:
    - from: Worker
      title: Uploads
      nodes:
        - label: R2
          detail: Images in uploaded question sets
    - from: Worker
      title: Sign-in
      nodes:
        - label: Cloudflare Email
          detail: One-time code
statusNote: Live, used by a small invited group. New learners join by invitation from the admin.
highlights:
  - Correct answers reach the browser only after a reveal or at the end, and exam deadlines are enforced on the server.
  - Login codes and session tokens are stored only as hashes, with rate limits on sign-in.
  - Answers save as you go, so a session resumes on any device, and wait on the device when the connection drops.
  - Question sets are added by uploading Markdown, with validation, blueprint mapping, a duplicate check and a preview.
  - Tested end to end against the API, plus screenshots and overflow checks at three screen sizes in light and dark.
---
