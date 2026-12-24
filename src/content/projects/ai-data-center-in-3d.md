---
title: AI Data Center in 3D
slug: ai-data-center-in-3d
oneLiner: A free, interactive 3D course that explains how an AI data center works, from one chip to the whole campus.
category: ai-infra
visibility: public
status: live
liveUrl: https://aidc.masaril.dev
showLiveLink: true
repoUrl: https://github.com/amiril84/aidc
stack:
  - three.js
  - Vanilla JS
  - WebGL 2
  - esbuild
  - Cloudflare Workers
thumbnail: ../../assets/projects/ai-data-center-in-3d.png
thumbnailAlt: 'The home page of AI Data Center in 3D: a rack taken apart into servers, switches, power shelves and frame, above a scale from chip to campus.'
order: 1.5
featured: true
seoDescription: A free, interactive 3D course on how an AI data center works, covering the rack, power, cooling, network, building, site readiness and delivery.
disclaimer: Independent learning project, built from public documents. Not made, checked or sponsored by NVIDIA or any other company named in the course. Not a basis for electrical, liquid cooling or structural work.
problem: An AI data center is many systems that depend on each other, from the chip and the rack to power, cooling, networks and the building. This course shows how the parts fit together, in simple English and without assuming any data center knowledge.
audience: People who plan, sell, build, deliver or run AI infrastructure, such as project managers, engineers new to liquid cooling or GPU networks, facility teams and students.
features:
  - 41 short chapters in seven parts, with 279 steps and 80 quiz questions.
  - 'The full path: rack, power, cooling, SuperPOD, campus and building, site readiness, then scale and delivery.'
  - Take the rack, a server or a cooling unit apart, and click a part to read what it does and why it matters.
  - An X-ray view that shows one system at a time, such as power, liquid, air or network.
  - Animations of the power path and the tests before start, and of what goes wrong when a step is missed.
  - A traffic lab to send data between two servers, let a switch fail and see the new route.
  - Site-readiness exercises that end in a go or no-go decision.
  - Search, a glossary of 90 terms, and direct links to any chapter, step or part.
architecture:
  caption: A static site. The course is one HTML file that loads nothing from the internet, so it also works offline.
  nodes:
    - label: Source
      detail: Words, 3D models and animations in plain JavaScript
    - label: esbuild
      detail: Bundles code, words and pictures into one HTML file
    - label: Cloudflare Workers
      detail: Static assets
    - label: Browser
      detail: three.js on WebGL 2 · progress saved locally
highlights:
  - Steps have a source line that shows whether a statement comes from a document, is calculated, is an interpretation, is general background or is assumed.
  - The whole course is a single 3.6 MB HTML file with no framework.
  - All models and device faces are drawn for the course, with no pictures from manuals and no logos.
  - 46 automated checks test the links, routes and failures of the network model.
  - No account needed. Finished chapters are saved only in the learner's browser.
sources:
  statement: The course is based on public documents, including manuals, reference designs and industry standards. The full list, with links, is in the course under Menu, About and sources. The campus, the building and the shapes outside the racks are examples, not a real site.
---
