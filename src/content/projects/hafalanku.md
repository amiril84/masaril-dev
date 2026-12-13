---
title: Hafalanku
slug: hafalanku
oneLiner: 'A private web app for memorising selected Quran verses: build a list, listen with repeat controls, read tafsir, track your progress.'
category: faith
visibility: private
status: live
liveUrl: https://hafalanku.masaril.dev
showLiveLink: false
repoUrl: https://github.com/amiril84/hafalan
thumbnail: ../../assets/projects/hafalanku.png
thumbnailAlt: "Hafalanku's sign-in page: the app's purpose, a featured verse with its translation, and the main features."
stack:
  - React 19
  - TypeScript
  - Cloudflare Workers
  - D1
  - Hono
  - Tailwind CSS v4
  - Vite
  - React Router
  - Cloudflare Email
order: 5
featured: true
seoDescription: A private web app for memorising selected Quran verses, with audio repeat controls, tafsir and murajaah tracking.
problem: A simple, focused place to memorise selected verses, with one list, audio you can repeat, and tafsir close at hand.
audience: A small invited group of users. Optimised for iPhone and iPad, and works on desktop too.
features:
  - A master list curated by the admin, plus verse and surah requests from users, approved by the admin.
  - Arabic text, transliteration and translation.
  - A murajaah mode with blur-to-test.
  - Two qari, repeat 1–3×, and "play all", which joins a range of verses into one audio track.
  - A mini-player that stays with you across pages.
  - Tafsir Al-Mukhtashar and Kemenag RI.
  - An admin panel.
architecture:
  caption: Quran text and tafsir are cached permanently in D1.
  nodes:
    - label: Browser
      detail: React 19 + TypeScript
    - label: Worker
      detail: Hono API
    - label: D1
      detail: Lists, progress, cached Quran text & tafsir
  branches:
    - from: Worker
      title: Audio
      nodes:
        - label: Audio proxy
          detail: The qari CDN sends no CORS headers
        - label: Qari CDN
          detail: Recitation audio
    - from: Worker
      title: Sign-in
      nodes:
        - label: Cloudflare Email
          detail: One-time code
highlights:
  - One-time codes and session tokens are stored only as hashes.
  - Quran text and tafsir are cached permanently in D1.
  - Audio is proxied through the Worker, because the qari CDN does not send CORS headers.
  - MP3 files are joined in the browser without re-encoding.
  - No third-party analytics.
  - Tested with Vitest and Playwright.
---
