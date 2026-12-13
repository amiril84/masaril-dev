---
title: English Olympiad Practice
slug: english-olympiad-practice
oneLiner: 'A private, mobile-first practice app for an English Olympiad final: four mock exams, nine drills, recorded audio and AI-scored speaking.'
category: learning
visibility: private
status: live
liveUrl: https://english.masaril.dev
showLiveLink: false
thumbnail: ../../assets/projects/english-olympiad-practice.png
thumbnailAlt: 'English Olympiad Practice home screen: four Final mock exams and skill drills grouped by the official sections.'
stack:
  - Cloudflare Workers
  - D1
  - Anthropic SDK
  - Gemini API
  - Cloudflare Access
  - jose
  - lamejs
  - Vitest
  - Playwright
order: 3
featured: true
seoDescription: A private practice app for an English Olympiad final round, with mock exams, skill drills, recorded audio and AI scoring of spoken answers.
problem: My child reached the final round of an English Olympiad and needed to practise in the official format, including spoken answers, with a parent alongside.
audience: One learner, my child, a junior high school student preparing for the final round, and me as the parent coaching alongside.
features:
  - 'Four mock exams in the official format: 40 questions plus a Boggle tiebreaker, 100 points.'
  - A Study mode, and an Exam mode with four timed parts totalling 63 minutes.
  - 'Nine drills: 600+ questions, 160 spelling words, 52 dialogues and 30 speaking prompts.'
  - 502 recorded audio files.
  - Spoken Response answers recorded in the browser and scored by AI.
  - A parent rubric that always overrides the AI score, and a blind mode for calibration.
  - Practice history synced between the learner's and the parent's devices.
architecture:
  caption: Recorded audio is sent for scoring and never stored on the server.
  nodes:
    - label: Browser
      detail: Single-file app
    - label: Cloudflare Access
      detail: Email one-time code
    - label: Worker
      detail: Static assets + JSON API
    - label: D1
      detail: Practice history
  branches:
    - from: Worker
      title: Scoring endpoint
      nodes:
        - label: Gemini, "the ears"
          detail: Verbatim transcript + listening report
        - label: Claude, "the examiner"
          detail: Holistic 1–5 score on 5 official aspects, feedback and a "stronger answer"
highlights:
  - Started as a single-file Claude artifact, then moved to Cloudflare Workers.
  - 'Two layers of auth: Cloudflare Access at the edge, plus JWT verification in the Worker.'
  - CSRF protection, and offline-tolerant.
  - Recorded audio is never stored on the server.
  - A daily limit on AI scoring.
  - 'Test suite G1–G6: Vitest in the Workers runtime plus Playwright, 52 behaviour checks × 2 viewports.'
---
