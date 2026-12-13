---
title: NCA-AIIO Study Site
slug: nca-aiio-study-site
oneLiner: 'An unofficial, visual study site for the NVIDIA-Certified Associate: AI Infrastructure and Operations exam, one illustrated page per lesson.'
category: ai-infra
visibility: public
status: live
liveUrl: https://nca-aiio.masaril.dev
showLiveLink: true
repoUrl: https://github.com/amiril84/nca-aiio
stack:
  - HTML
  - CSS
  - Vanilla JS
  - Cloudflare Workers
thumbnail: ../../assets/projects/nca-aiio-study-site.png
thumbnailAlt: "The NCA-AIIO study hub: lesson counts, exam objectives by domain, and the list of lessons in course order."
order: 2
featured: true
seoDescription: An unofficial, visual study site for the NVIDIA-Certified Associate AI Infrastructure and Operations exam, with lessons, mock exams and quizzes.
disclaimer: Unofficial study material. Not affiliated with NVIDIA or Coursera.
problem: Some people learn better from visuals they can scan and revisit than from video. This site turns each lesson of the course into one illustrated page.
audience: Exam candidates who find it easier to learn from visuals than from video, and newcomers to data centers and AI infrastructure.
features:
  - 24 lesson pages from 14 course units, mapped to 22 exam objectives.
  - Three full mock exams.
  - Diagrams, key takeaways, "Exam Traps" and notes on NVIDIA product naming.
  - Quizzes and a glossary.
  - A practice exam with flagging, pause and resume, and results per domain.
  - No account needed. Progress is saved only in the browser's localStorage.
architecture:
  caption: No framework and no build step.
  nodes:
    - label: GitHub main
      detail: Auto-deploys on push
    - label: Cloudflare Workers
      detail: Static assets
    - label: Browser
      detail: HTML, CSS, vanilla JS · progress in localStorage
highlights:
  - 'An AI-assisted learning workflow: lesson content was designed in a Claude Project from the course videos and transcripts, then reviewed before deploy.'
  - Plain HTML, CSS and vanilla JS, with no framework and no build step.
  - No accounts. Progress stays on the learner's device in localStorage.
  - Auto-deploys from main to Cloudflare Workers static assets.
---
