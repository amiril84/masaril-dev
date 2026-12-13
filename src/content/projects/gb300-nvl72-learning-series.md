---
title: GB300 NVL72 Learning Series
slug: gb300-nvl72-learning-series
oneLiner: Interactive 3D models that explain how an NVIDIA GB300 NVL72 rack-scale system is built, powered, cooled, networked and cabled.
category: ai-infra
visibility: public
status: live
liveUrl: https://gb300.masaril.dev
showLiveLink: true
repoUrl: https://github.com/amiril84/gb300-rack
stack:
  - three.js
  - Vanilla JS (ES modules)
  - Procedural geometry
  - Self-contained HTML
  - Cloudflare
thumbnail: ../../assets/projects/gb300-nvl72-learning-series.png
thumbnailAlt: "The GB300 NVL72 Learning Series hub: a 3D view of one Scalable Unit of eight racks in a data hall row, with a panel of labelled facts."
order: 1
featured: true
seoDescription: An independent learning project with interactive 3D models of an NVIDIA GB300 NVL72 rack, built from public technical documents.
disclaimer: Independent learning project, built entirely from publicly available technical documentation and whitepapers from Dell, NVIDIA and Vertiv. Not affiliated with or endorsed by Dell, NVIDIA or Vertiv. Not an installation or safety reference.
problem: Planning or discussing a GB300 NVL72 deployment means understanding how a rack-scale system is built, powered, cooled, networked and cabled. Most people in those conversations are not hardware engineers.
audience: Technical program managers, project managers and solution architects who plan or discuss GB300 deployments without having to be hardware engineers.
features:
  - A hub with a learning map and progress tracking.
  - 'Seven modules: Rack Explorer, compute tray, NVLink & network fabric, in-rack CDU, in-row CDU, inter-rack cabling, and a flythrough from the data hall down to the GPU.'
  - A BOM calculator with CSV export in the inter-rack cabling module.
  - Click-to-inspect parts and guided tours.
  - A quiz of 19–25 questions per module, and a final quiz at the end of the flythrough.
  - A glossary of 215 terms.
  - 'A certainty label on every fact: verified, derived, representative or assumed.'
architecture:
  caption: Each module is a self-contained HTML file. Everything renders in the browser.
  nodes:
    - label: Cloudflare
      detail: Serves self-contained HTML files
    - label: Browser
      detail: Vanilla JS (ES modules)
    - label: three.js
      detail: Procedural geometry, no external 3D models
highlights:
  - Every fact carries a source and certainty label (verified, derived, representative or assumed).
  - Based on 19 publicly available technical documents and vendor whitepapers.
  - All 3D geometry is procedural. No external 3D model files.
  - Each module ships as a single self-contained HTML file.
sources:
  statement: Everything in this project comes from publicly available technical documents and whitepapers. No internal, confidential or customer information was used.
---
