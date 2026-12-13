---
title: Spelling Bee Coach
slug: spelling-bee-coach
oneLiner: 'Practise spelling bee rounds out loud: hear the word, say it, spell it, say it again, and get AI feedback on the recording.'
category: learning
visibility: private
status: live
liveUrl: https://spellingbee.masaril.dev
showLiveLink: false
repoUrl: https://github.com/amiril84/spellingbee
video:
  provider: youtube
  id: XtYYNPbqU2k
  title: Spelling Bee Coach — how it works
thumbnail: ../../assets/projects/spelling-bee-coach.png
thumbnailAlt: "Spelling Bee Coach's sign-in page: an invite-only practice space, with a sample study card showing which letters of 'necessary' to fix."
stack:
  - Cloudflare Workers
  - D1
  - React 19
  - Hono
  - Tailwind CSS v4
  - Vite
  - React Router
  - zod
  - Cloudflare Email Sending
  - Vitest
order: 4
featured: true
seoDescription: A private app for practising spelling bee rounds out loud, with AI feedback on each recording.
problem: Spelling bee rounds are spoken, so practice should be too. Hear the word, say it, spell it, say it again, and get feedback on what you actually said.
audience: Children and adults preparing for a spelling bee. It runs in the browser on a computer, iPad or iPhone.
features:
  - A Study mode and an Exam mode.
  - Spoken answers, with typing as a fallback.
  - A tutorial and a microphone check.
  - '"Tricky words" that clear after two correct answers in a row.'
  - Progress, history and your hardest spelling patterns.
  - Invite-only, with a 6-digit login code sent by email.
  - Admin tools.
architecture:
  caption: The verdict is computed in code. AI only writes the feedback.
  nodes:
    - label: Browser
      detail: React 19 + React Router
    - label: Worker
      detail: Hono + zod API
    - label: D1
      detail: Words, progress, history
  branches:
    - from: Worker
      title: Scoring a recording
      nodes:
        - label: Speech-to-text
          detail: Not told the correct word
        - label: Verdict in code
          detail: Right or wrong is decided here
        - label: AI feedback
          detail: Writes the feedback only
    - from: Worker
      title: Sign-in
      nodes:
        - label: Cloudflare Email Sending
          detail: 6-digit login code
highlights:
  - Speech-to-text is not told the correct word, so it cannot quietly "correct" a misspelling.
  - The verdict is computed in code. AI only writes the feedback.
  - The word list stays on the server, and audio file names are randomised.
  - A daily limit on AI scoring.
---
