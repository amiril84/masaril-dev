# Requirement Document — masaril.dev Landing Page

| | |
|---|---|
| **Pemilik** | Amiril Muslimin |
| **Domain** | `masaril.dev` (Cloudflare) |
| **Versi dokumen** | 1.2 — 13 Desember 2026 (positioning baru: IT professional & AI advocate, chip to token; semua item terbuka diputuskan) |
| **Akan dibangun oleh** | Claude Code |
| **Status** | Siap dibangun (semua keputusan tercatat di §14) |

> Bahasa dokumen ini Indonesia. **Semua copy yang tampil di website berbahasa Inggris.** Draf copy ada di §8 dan boleh disempurnakan, tapi **jangan mengarang angka, klien, atau klaim** yang tidak ada di dokumen ini.

---

## 1. Latar belakang & tujuan

Amiril sudah memiliki 5 aplikasi live di subdomain `masaril.dev` dan sedang menyiapkan blog. Ia butuh satu halaman utama di `masaril.dev` yang:

1. **Menampilkan profil profesional**: Senior Technical Program Manager dengan 17+ tahun pengalaman (hyperscale data center, cloud, platform digital, enterprise) di APAC.
2. **Menampilkan portofolio** berupa aplikasi yang dibangunnya sendiri dan proyek profesional terpilih, dengan halaman case study per proyek.
3. **Menjadi pintu ke konten tulisan** (blog `blog.masaril.dev`, EN & ID).
4. **Mengarahkan ke LinkedIn dan GitHub**, serta memudahkan orang untuk menghubungi.

### Positioning (benang merah semua copy)

> **An IT professional who advocates using AI to make life easier, at work and at home.**
>
> Empat pesan yang harus terasa di seluruh situs:
> 1. **IT professional berpengalaman** (17+ tahun, hyperscale data center, cloud, platform digital, enterprise di APAC).
> 2. **Advokat AI untuk kehidupan sehari-hari:** AI dipakai untuk mempermudah pekerjaan *dan* kehidupan pribadi. Buktinya adalah app yang ia bangun sendiri untuk belajar, keluarga, dan ibadah.
> 3. **Memahami AI stack "from chip to token":** dari GPU, rack, power, dan cooling di lapisan bawah, lewat jaringan dan platform di tengah, sampai model dan token yang dipakai orang. Saat ini bekerja sebagai **AI Infrastructure professional** (tanpa menyebut nama employer).
> 4. **Platform berbagi:** masaril.dev adalah tempat ia berbagi tentang **Technology, Islam, and Daily Life**.
>
> Nada: rendah hati, praktis, hangat, tidak hype. AI diposisikan sebagai alat yang membantu manusia, bukan pengganti.

### Tujuan terukur

| Tujuan | Indikator |
|---|---|
| Recruiter paham siapa Amiril dalam < 10 detik | Hero + impact strip terlihat tanpa scroll (desktop & mobile) |
| Pengunjung bisa mengeksplorasi project | Setiap project punya case study; app private tidak pernah membawa pengunjung langsung ke halaman login |
| Calon klien/recruiter bisa menghubungi | CTA kontak ada di hero, akhir halaman, dan footer |
| Situs cepat & kredibel | Lighthouse ≥ 95 di semua kategori (lihat §10) |

---

## 2. Audiens

| Audiens | Yang dicari | Yang harus mereka temukan |
|---|---|---|
| **Umum** (rekan, komunitas, pembaca blog) | Siapa orang ini, apa yang ia tulis & bangun | About singkat, project, tulisan terbaru |
| **Recruiter / hiring manager** (TPM, AI infrastructure, data center) | Skala pengalaman, dampak, kredibilitas teknis | Impact strip, timeline pengalaman, sertifikasi, project AI infra, link LinkedIn |
| **Calon klien** (program delivery, AI/automation, BCM/DR, infra) | Kapabilitas & bukti hasil kerja | Selected professional work, keahlian, CTA kontak |

---

## 3. Ruang lingkup

### In scope (Fase 1)
- Website statis di `masaril.dev` (+ redirect `www.masaril.dev` → `masaril.dev`).
- Halaman Home, Projects index, case study per project, dan 404.
- Section "Latest writing" yang membaca feed blog (dan tampil "coming soon" kalau blog belum live).
- SEO dasar, Open Graph, dark mode, analytics tanpa cookie.

### Out of scope (Fase 1)
- Pembangunan blog itu sendiri (dibuat di repo terpisah; rekomendasi platform di Lampiran A).
- Mode demo untuk app private (akan ditambahkan Amiril nanti; halaman case study cukup menyiapkan tempat untuk tombol "Try the demo").
- Form kontak dengan backend, CMS, multi-bahasa untuk landing page.
- Download CV (CV hanya via email request, lihat FR-9).

---

## 4. Rekomendasi struktur: Hybrid

**Keputusan: home berupa satu halaman panjang, ditambah halaman case study terpisah per project.**

Alasannya:
- Recruiter dan pengunjung umum cukup scroll satu halaman untuk mendapatkan gambaran lengkap (single-page lebih efektif untuk dipindai).
- Case study butuh ruang untuk video, arsitektur, dan cerita, sehingga perlu URL sendiri yang bisa dibagikan (misalnya di LinkedIn) dan diindeks mesin pencari.
- Menambah project baru cukup dengan menambah satu file konten.

### Sitemap

```
masaril.dev/
├── /                         Home (single long page, anchor sections)
├── /projects/                Semua project + filter kategori
├── /projects/<slug>/         Case study per project
│     gb300-nvl72-learning-series
│     nca-aiio-study-site
│     english-olympiad-practice
│     spelling-bee-coach
│     hafalanku
│     (+ professional work, lihat §7.2)
└── /404                      Halaman not found
Eksternal: blog.masaril.dev, linkedin.com/in/amirilm, github.com/amiril84, 5 subdomain app
```

---

## 5. Arah desain: Minimal / Editorial

### 5.1 Konsep
"Personal journal of an engineer-manager." Kesannya seperti majalah atau buku teknis yang rapi: banyak ruang kosong, tipografi kuat, satu warna aksen, tanpa gradient, tanpa glassmorphism, tanpa ilustrasi stok. Kredibilitas datang dari **konten dan angka**, bukan dekorasi.

### 5.2 Design tokens (rekomendasi, boleh disesuaikan sedikit saat implementasi)

| Token | Light | Dark | Catatan |
|---|---|---|---|
| `--bg` | `#FAF8F4` (off-white hangat) | `#121212` | |
| `--surface` | `#FFFFFF` | `#1B1B1B` | Kartu |
| `--ink` | `#1A1A1A` | `#ECE9E3` | Teks utama |
| `--muted` | `#6B6760` | `#9C978F` | Metadata, caption |
| `--rule` | `#E4DFD6` | `#2C2C2C` | Garis pemisah tipis (hairline) |
| `--accent` | `#1F5C4A` (deep green) | `#6FBFA3` | Satu-satunya warna aksen: link, highlight angka |
| `--badge-private` | `#8A5A00` di atas `#FBF1DC` | disesuaikan | Badge "Private · invite only" |

Semua pasangan warna teks/latar wajib lolos kontras WCAG AA.

### 5.3 Tipografi (semua font **self-hosted**, tidak memanggil Google Fonts saat runtime)

| Peran | Font | Pemakaian |
|---|---|---|
| Display / heading | **Newsreader** atau **Fraunces** (serif) | Nama, judul section, judul case study |
| Body / UI | **Inter** (sans) | Paragraf, navigasi, tombol |
| Metadata | **JetBrains Mono** atau **IBM Plex Mono** | Tahun, tech stack chip, label kategori, angka kecil |

- Skala tipe: fluid (`clamp()`), body 17–18 px, panjang baris maks. ~68 karakter.
- Angka impact: serif besar, warna `--accent`.

### 5.4 Elemen visual
- Hairline rule (1 px) sebagai pemisah section, bukan kotak berbayang.
- Kartu project: border tipis, sudut radius kecil (6–8 px), hover menaikkan kontras border (tanpa animasi berlebihan).
- Penomoran section bergaya editorial (`01 — About`, `02 — Projects`, …) memakai font mono.
- Monogram "AM" sederhana (teks, bukan logo rumit) untuk favicon dan header.
- **Tanpa foto profil** (keputusan). Layout About dirancang tanpa foto; identitas visual cukup dari tipografi dan monogram "AM".
- Animasi: hanya fade/slide halus saat masuk viewport; wajib menghormati `prefers-reduced-motion`.

### 5.5 Dark mode
Mengikuti `prefers-color-scheme` secara default, ditambah toggle manual di header. Pilihan disimpan di `localStorage` (dibungkus try/catch). Tidak boleh ada "flash" warna yang salah saat load.

---

## 6. Spesifikasi halaman Home

Urutan section dari atas ke bawah. Setiap section punya `id` untuk anchor navigasi.

### 6.1 Header (sticky, ramping)
- Kiri: monogram/nama "Amiril Muslimin" (link ke `/`).
- Kanan: `About` · `Projects` · `Experience` · `Writing` · `Contact` · ikon LinkedIn · ikon GitHub · toggle tema.
- Mobile: menu hamburger yang aksesibel (focus trap, Esc untuk menutup).

### 6.2 Hero `#top`
- Nama: **Amiril Muslimin**
- Headline: **Senior Technical Program Manager · AI Infrastructure**
- Satu kalimat positioning (draf di §8.1).
- Lokasi kecil (mono): `Jakarta, Indonesia · APAC`
- CTA utama: `View projects` (anchor ke #projects). CTA sekunder: `Connect on LinkedIn` (link eksternal).
- **Tidak menyebut employer saat ini** (keputusan: headline generik).

### 6.3 Impact strip
4 angka besar beserta label pendek. Sumber: Master CV.

| Angka | Label |
|---|---|
| **17+ years** | delivering programs across APAC |
| **6 hyperscale DCs** | 59 MW · 4,200 racks · AWS Indonesia Region launch |
| **USD 90M** | expansion cost avoided via space optimization |
| **1M+ MAU** | in Year 1 for a platform launched across 4 countries |

### 6.4 About `#about`
- Bio ±120 kata (draf di §8.2).
- 3 pilar kapabilitas dalam bentuk kolom kecil:
  1. **From chip to token**: AI infrastructure, hyperscale data centers, power, cooling, networking, cloud
  2. **Programs at scale**: scaled-agile delivery, OKRs, multi-country teams, governance & risk
  3. **AI for everyday life**: GenAI, automation and small AI-powered tools for work, learning, family and faith

### 6.5 Projects (featured) `#projects`
- Judul: "Things I've built"
- Grid 5 kartu aplikasi (desktop 2–3 kolom, mobile 1 kolom), dikelompokkan dengan label kecil:
  - **AI Infrastructure learning**: GB300, NCA-AIIO
  - **Learning & family**: English Olympiad Practice, Spelling Bee Coach
  - **Faith**: Hafalanku
- Isi kartu: judul, one-liner, 3–4 tech chip, badge status (`Public` / `Private · invite only`), thumbnail (screenshot; placeholder netral bila belum ada), link `Read case study →`.
- **Aturan link (wajib):**
  - App **public** (GB300, NCA-AIIO): kartu punya dua aksi, `Case study` dan `Open app ↗`.
  - App **private** (English, Spelling Bee, Hafalanku): kartu **hanya** mengarah ke case study. Tombol `Open app` hanya muncul di halaman case study, diberi label "Requires invitation", dan baru boleh tampil kalau `demoUrl` atau `liveUrl` diizinkan di konten (lihat §7.1 field `showLiveLink`).
- Link `See all projects →` ke `/projects/`.

### 6.6 Selected professional work `#work`
- Judul: "Selected professional work"
- 4–5 kartu ringkas tanpa link app (hasil kerja untuk klien/employer, deskripsi dianonimkan persis seperti di Master CV, **tanpa nama klien**). Data di §7.2.
- Setiap kartu boleh punya halaman case study ringkas (opsional Fase 1; default: kartu saja, tanpa halaman).

### 6.7 Experience `#experience`
- Timeline vertikal: perusahaan, jabatan, periode, 2–3 highlight berangka per peran. Data di §7.3.
- Di bawahnya: Education (ITS Surabaya, Bachelor of Computer Science, 2002–2006). **Tanpa GPA.**
- Link `Full history on LinkedIn ↗`.

### 6.8 Skills & certifications `#skills`
- Skill dikelompokkan (data dari Master CV, §7.4).
- Sertifikasi ditampilkan sebagai daftar rapi (nama lengkap + singkatan). Tanpa logo vendor (untuk menghindari isu trademark dan menjaga gaya minimal).

### 6.9 Latest writing `#writing`
- Judul: "Writing"
- Subjudul: "Writing on technology, Islam and daily life, in English and Bahasa Indonesia."
- Tiga label kategori ditampilkan sebagai chip: `Technology` · `Islam` · `Daily Life`.
- Menampilkan **3 post terbaru** dari blog: judul, tanggal, kategori, label bahasa (`EN`/`ID`), ringkasan 1 baris, link ke post.
- Link `Visit the blog →` ke `https://blog.masaril.dev`.
- Perilaku teknis & fallback di FR-7.

### 6.10 Contact `#contact`
- Judul: "Let's talk"
- Copy singkat (draf di §8.4): terbuka untuk peluang TPM/AI infrastructure, engagement konsultasi, dan percakapan.
- Aksi: `Email me` (mailto), `LinkedIn ↗`, `GitHub ↗`.
- Catatan CV: *"Need my CV? Email me with the role or job description and I'll send a tailored version."*
- **Nomor telepon tidak ditampilkan di mana pun.**

### 6.11 Footer
- © 2026 Amiril Muslimin · link LinkedIn, GitHub, Blog (tidak ada link Instagram)
- Teks kecil: "Built with Astro, hosted on Cloudflare."

---

## 7. Konten (data)

> Semua konten disimpan sebagai file data/markdown di repo (§11.3), tidak di-hardcode di komponen.

### 7.1 Aplikasi yang dibangun sendiri (5)

Schema frontmatter untuk `src/content/projects/*.md(x)`:

```yaml
title: string
slug: string
oneLiner: string            # ≤ 140 karakter
category: ai-infra | learning | faith | professional
visibility: public | private
status: live | in-progress | archived
liveUrl: string?            # URL subdomain
showLiveLink: boolean       # false untuk app private sampai demo tersedia
demoUrl: string?            # diisi nanti saat demo mode siap
repoUrl: string?            # GitHub
video:                      # opsional
  provider: youtube
  id: string
  title: string
thumbnail: string?          # path gambar; kosong = placeholder netral
stack: string[]
year: number
order: number               # urutan tampil
featured: boolean
```

#### a. GB300 NVL72 Learning Series
- `liveUrl`: https://gb300.masaril.dev · `repoUrl`: https://github.com/amiril84/gb300-rack · public
- **One-liner:** Interactive 3D models that explain how an NVIDIA GB300 NVL72 rack-scale system is built, powered, cooled, networked and cabled.
- **Untuk siapa:** TPM, project manager, solution architect yang merencanakan atau membahas deployment GB300 tanpa harus menjadi hardware engineer.
- **Isi:** Hub dengan learning map & progress; Module 1–7 (Rack Explorer, compute tray, NVLink & network fabric, in-rack CDU, in-row CDU, inter-rack cabling dengan BOM calculator & CSV export, flythrough data hall → GPU dengan final quiz); click-to-inspect, guided tour, quiz 19–25 soal per modul, glosarium 215 istilah, label tingkat kepastian per fakta (verified / derived / representative / assumed).
- **Stack:** three.js, vanilla JS (ES modules), geometri prosedural (tanpa model 3D eksternal), file HTML self-contained, Cloudflare.
- **Highlight engineering:** setiap fakta diberi label sumber/kepastian; didasarkan pada 19 dokumen teknis dan whitepaper vendor yang tersedia untuk publik.
- **⚠ Aturan konten wajib:**
  - Cantumkan disclaimer (di kartu project, di bagian atas case study, dan di bagian "Sources"): *"Independent learning project, built entirely from publicly available technical documentation and whitepapers from Dell, NVIDIA and Vertiv. Not affiliated with or endorsed by Dell, NVIDIA or Vertiv. Not an installation or safety reference."*
  - Case study punya section **"Sources"** yang menyatakan bahwa semua informasi diambil dari dokumen teknis dan whitepaper publik. Copy: *"Everything in this project comes from publicly available technical documents and whitepapers. No internal, confidential or customer information was used."* Daftar judul dokumen boleh ditambahkan bila Amiril menyediakannya (opsional).
  - Tidak memakai logo Dell/NVIDIA/Vertiv.
  - Tidak menyebut pekerjaan, proyek, atau klien Amiril saat ini.
  - **Pre-launch dependency:** perbaiki link Hub yang masih 404 di situs live sebelum landing page dipublikasikan.

#### b. NCA-AIIO Study Site
- `liveUrl`: https://nca-aiio.masaril.dev · `repoUrl`: https://github.com/amiril84/nca-aiio · public
- **One-liner:** An unofficial, visual study site for the NVIDIA-Certified Associate: AI Infrastructure and Operations exam, with one illustrated page per lesson.
- **Untuk siapa:** kandidat ujian yang lebih mudah belajar lewat visual daripada video; pemula di data center & AI infra.
- **Isi:** 24 halaman lesson dari 14 unit course, dipetakan ke 22 exam objective, 3 mock exam lengkap; diagram, key takeaways, "Exam Traps", catatan penamaan produk NVIDIA, quiz, glosarium; practice exam dengan flag, pause/resume, hasil per domain.
- **Stack:** HTML, CSS, vanilla JS (tanpa framework/build step), Cloudflare Workers static assets, auto-deploy dari `main`.
- **Highlight:** konten lesson dirancang di Claude Project dari video + transkrip course, lalu direview sebelum deploy (cerita "AI-assisted learning workflow"). Tanpa akun; progress hanya di localStorage.
- **Disclaimer:** *"Unofficial study material. Not affiliated with NVIDIA or Coursera."*

#### c. English Olympiad Practice
- `liveUrl`: https://english.masaril.dev (dilindungi Cloudflare Access) · `showLiveLink: false` · private
- `repoUrl`: **tidak diisi** (diputuskan: repo tidak ditautkan untuk saat ini)
- **One-liner:** A private, mobile-first practice app for an English Olympiad final round, with four full mock exams, nine skill drills, recorded audio and AI scoring of spoken answers.
- **Untuk siapa:** satu siswa SMP yang lolos ke babak final, dan orang tuanya sebagai pendamping.
- **Isi:** 4 mock exam format resmi (40 soal + Boggle tiebreaker, 100 poin; Study mode & Exam mode dengan 4 bagian berwaktu total 63 menit); 9 drill (≈600+ soal, 160 kata spelling, 52 dialog, 30 prompt speaking); 502 file audio; Spoken Response direkam di browser lalu dinilai AI; parent rubric yang selalu mengalahkan skor AI; mode `?blind=1` untuk kalibrasi; riwayat latihan tersinkron antar perangkat anak & orang tua.
- **Arsitektur (untuk diagram):** Browser (single-file app) → Cloudflare Access (email OTP) → Worker (static assets + JSON API) → D1. Endpoint scoring: **Gemini "the ears"** (transkrip verbatim + laporan listening) → **Claude "the examiner"** (skor holistik 1–5 per 5 aspek resmi + feedback + "stronger answer").
- **Highlight engineering:** berawal dari single-file Claude artifact lalu dipindah ke Cloudflare Workers; auth dua lapis (Access di edge + verifikasi JWT di Worker); proteksi CSRF; offline-tolerant; audio rekaman tidak pernah disimpan di server; batas harian scoring; test suite G1–G6 (Vitest di Workers runtime + Playwright, 52 behaviour check × 2 viewport).
- **Stack:** Cloudflare Workers + Static Assets + D1, Cloudflare Access, jose, Anthropic SDK, Gemini API, lamejs, Vitest, Playwright.
- **⚠ Privasi anak (wajib):** case study tidak boleh menampilkan nama, wajah, suara, atau email anak. Screenshot harus dibersihkan dari nama. Sebut sebagai "my child" / "the learner". README repo memuat nama anak, jadi **repo `english-quiz` tidak boleh ditautkan atau disebut URL-nya di mana pun di situs** (keputusan Amiril, 13 Des 2026).

#### d. Spelling Bee Coach
- `liveUrl`: https://spellingbee.masaril.dev · `showLiveLink: false` · private · `repoUrl`: https://github.com/amiril84/spellingbee
- **Video:** YouTube `XtYYNPbqU2k`, judul "Spelling Bee Coach — how it works" (https://www.youtube.com/watch?v=XtYYNPbqU2k)
- **One-liner:** Practise spelling bee rounds out loud: hear the word, say it, spell it, say it again, and get AI feedback on the recording.
- **Untuk siapa:** anak dan dewasa yang menyiapkan lomba spelling bee; jalan di browser komputer, iPad, iPhone.
- **Isi:** Study mode & Exam mode; jawaban lisan (fallback ketik); tutorial & mic check; "tricky words" yang hilang setelah 2× benar berturut-turut; progress, riwayat, pola ejaan tersulit; invite-only dengan login kode 6 digit via email; admin tools.
- **Highlight engineering:** speech-to-text **tidak diberi tahu kata yang benar** sehingga tidak bisa "mengoreksi" salah eja; verdict dihitung di kode, AI hanya menulis feedback; daftar kata tetap di server dan nama file audio diacak; batas harian AI scoring.
- **Stack:** Cloudflare Workers, D1, Cloudflare Email Sending, React 19, React Router, Tailwind CSS v4, Vite, Hono, zod, Vitest.

#### e. Hafalanku
- `liveUrl`: https://hafalanku.masaril.dev · `showLiveLink: false` · private · `repoUrl`: https://github.com/amiril84/hafalan
- **One-liner:** A private web app for memorising selected Quran verses: build a list, listen with repeat controls, read tafsir and track what you've memorised.
- **Untuk siapa:** kelompok pengguna yang diundang; dioptimalkan untuk iPhone/iPad, juga desktop.
- **Isi:** Master list kurasi admin + request ayat/surah oleh pengguna (approval admin); teks Arab + transliterasi + terjemahan; mode murajaah blur-to-test; 2 qari, repeat 1–3×, "play all" yang menggabungkan rentang ayat jadi satu audio; mini-player lintas halaman; tafsir Al-Mukhtashar & Kemenag RI; panel admin.
- **Highlight engineering:** OTP & token sesi disimpan sebagai hash; teks Quran & tafsir di-cache permanen di D1; audio di-proxy lewat Worker (CDN qari tidak mengirim CORS); penggabungan MP3 di browser tanpa re-encode; tanpa analytics pihak ketiga; Vitest + Playwright.
- **Stack:** React 19, React Router, TypeScript, Tailwind CSS v4, Vite, Cloudflare Workers + Hono, D1, Cloudflare Email.
- **Nada copy:** hormat dan sederhana; gunakan istilah "Quran", "tafsir", "murajaah" apa adanya.

### 7.2 Selected professional work (dari Master CV, tanpa nama klien)

| Judul kartu | Ringkasan (EN) | Tag |
|---|---|---|
| Conversational ERP agent | End-to-end ERPNext implementation for an SME retailer, plus a Hermes Agent integration that answers business questions and runs confirmed transactions through WhatsApp/Telegram, backed by ledger-based APIs with audit logging. | ERP · AI agents · Integration |
| Enterprise asset management design | Solution design for a national shipping company: multi-entity structure, 150 users, 1,000+ port-terminal assets; asset, work, inventory management and analytics. | Solution design · EAM |
| RPA for HR data reconciliation | RPA solution for a global manufacturer's Human Capital division that cut reconciliation processing time by 94%. | RPA · Automation |
| GenAI recruitment prototype | Full-stack GenAI recruitment app built to show a manufacturing CEO how AI can streamline hiring and candidate evaluation. | GenAI · Prototype |
| Computer-vision safety at a port terminal | Solution combining computer-vision fatigue and safety detection with wireless backhaul for a national shipping company. | Computer vision · ML |
| AI content moderation at scale *(SEEK)* | Initiated and led an AI-based content moderation program that reduced manual moderation effort by 95%. | AI · Trust & safety |
### 7.3 Experience (sumber: Master CV, acuan resmi)

| Periode | Perusahaan | Jabatan | Highlight yang ditampilkan (maks 3) |
|---|---|---|---|
| Aug 2024 – Dec 2026 | PT Lintas Kreasi Internusa | Director of Partnership, Solution & Delivery (Interim) | Grew revenue pipeline by 400% · Led delivery from pre-sales (POC, SOW, pricing) to closure · Delivered ERP, RPA, GenAI and computer-vision solutions |
| Jul 2022 – Aug 2024 | SEEK / JobStreet | Technical Program Manager | Led 8 squads (40 people) to launch SEEKMAX in 4 countries, 1M+ MAU in Year 1 · Launched Salesforce core CRM, +70% productivity for 400+ field agents · AI content moderation, −95% manual effort |
| Feb 2021 – Jul 2022 | Amazon Web Services | Technical Program Manager | Led AWS Indonesia Region launch (3 AZs), USD 2B country P&L · 6 hyperscale DCs, 59 MW, 4,200 racks, 100+ team members · Space optimization: +20% capacity, USD 90M avoided |
| May 2017 – Feb 2021 | DigiServe / Telkomtelstra | Project Manager | Portfolio of 12 enterprise products, USD 6M annually · Managed Cloud B2B offering with 5 squads (30 people) · Negotiated 50% cut in Cisco maintenance cost; unbilled accounts −90% |
| Jul 2008 – Apr 2017 | IBM Indonesia | IT Advisory Specialist, Global Technology Services | Multi-year IT transformation at Indosat Ooredoo, 120+ systems, +300% IT utilization · DC consolidation at Bank Mandiri Group: 7 DR centers, RTO 12h → 1h · Business continuity management systems for banks, telcos, mining & manufacturing |

> Catatan: Master CV adalah satu-satunya sumber angka. Jangan memakai angka dari versi CV lain.

### 7.4 Skills & certifications

**Skills (dikelompokkan):**
- *Delivery & leadership:* Scaled-Agile delivery, OKR planning, program governance, RAID, risk & change management, budgeting & cost control, P&L ownership, stakeholder management
- *Cloud & infrastructure:* AWS, hyperscale data center delivery, enterprise architecture, business continuity & DR
- *Data, analytics & AI:* Generative AI, RPA, machine learning, AI content moderation, Responsible AI, Amplitude, Tableau
- *Security & compliance:* STRIDE, third-party risk assessment, ISO 20000, ITSM
- *Tools:* Jira Advanced Roadmaps, Confluence, MS Project, Salesforce, ERPNext
- *Building:* Cloudflare Workers & D1, React, three.js, Claude / Claude Code

**Certifications:** PMP · PSM-I · PSPO-I · Scaled Professional Scrum (SPS) · Palo Alto Networks PCCSA · AWS Certified Solutions Architect – Associate · Fortinet NSE-2 · Qualys Vulnerability Management Specialist · CyberArk Trustee.
NVIDIA NCA-AIIO: **jangan ditampilkan** sampai Amiril lulus. Siapkan entri di `skills.ts` dengan flag `show: false` supaya cukup diubah jadi `true` setelah lulus.

### 7.5 Link eksternal

| Item | URL |
|---|---|
| LinkedIn | https://www.linkedin.com/in/amirilm/ |
| GitHub | https://github.com/amiril84 |
| Blog | https://blog.masaril.dev |
| Email | `hi.amiril@gmail.com` |

Akun Instagram tidak ditampilkan di situs.

---

## 8. Draf copy (English)

### 8.1 Hero
> **Amiril Muslimin**
> Senior Technical Program Manager · AI Infrastructure
>
> IT professional and AI advocate. I work in AI infrastructure, learn the stack from chip to token, and use AI to make work and everyday life a little easier. This is where I share what I build and write about technology, Islam and daily life.

### 8.2 About
> I've spent 17+ years in IT. I led the launch of the AWS Indonesia Region across six hyperscale data centers, shipped multi-country platforms at SEEK, and spent nearly a decade at IBM on IT transformation and business continuity for banks and telcos.
>
> Today I work in AI infrastructure, and I try to understand the whole AI stack, from chip to token: the GPUs, racks, power and cooling underneath, the networks and platforms in the middle, and the models and tokens people actually use.
>
> I'm also an advocate for using AI to make life easier, at work and at home. When I learn something, I build with it: a 3D explorer of a GB300 rack, a study site for an NVIDIA certification, AI-scored practice apps for my family, and an app for memorising the Quran.
>
> This site is where I share that work, and where I write about technology, Islam and daily life. Based in Jakarta.

### 8.3 Projects intro
> **Things I've built.** Small, real tools that use technology, often AI, to make something easier: learning, studying, practising and memorising. Most run on Cloudflare's edge and were built with help from Claude.

### 8.4 Contact
> **Let's talk.** I'm open to technical program management roles in AI infrastructure, consulting engagements, and good conversations about data centers and AI. Email is the fastest way to reach me.
>
> *Need my CV? Email me with the role or job description and I'll send a tailored version.*

### 8.5 Status badge
- `Public` → "Open to everyone"
- `Private · invite only` → tooltip: "This app is used by a small invited group. Watch the walkthrough below; a public demo is coming."

---

## 9. Requirement fungsional

| ID | Requirement | Acceptance criteria |
|---|---|---|
| **FR-1** | Home menampilkan semua section §6 sesuai urutan | Semua anchor (`#about`, `#projects`, `#work`, `#experience`, `#skills`, `#writing`, `#contact`) bekerja dari header, termasuk dari halaman lain (`/#projects`) |
| **FR-2** | Kartu project dibangkitkan dari content collection | Menambah 1 file `.md` di `src/content/projects/` memunculkan kartu baru tanpa mengubah komponen; urutan mengikuti `order` |
| **FR-3** | Aturan link app private | Tidak ada link di Home/Projects yang mengarah langsung ke `english.`, `spellingbee.`, atau `hafalanku.masaril.dev` selama `showLiveLink: false` |
| **FR-4** | Halaman case study memakai satu template | Struktur: (1) Judul + one-liner + badge + meta (tahun, kategori, stack); (2) Video/screenshot; (3) The problem; (4) Who it's for; (5) What I built (fitur); (6) How it works (diagram arsitektur sederhana, SVG atau HTML/CSS, bukan gambar raster); (7) Engineering highlights; (8) What I learned (diisi per project; section disembunyikan bila kosong); (9) Status & what's next; (10) Links; (11) Navigasi prev/next project |
| **FR-5** | Embed video YouTube yang ringan & privasi-friendly | Facade (thumbnail + tombol play); iframe `youtube-nocookie.com` baru dimuat saat diklik; aspect ratio 16:9 tanpa layout shift; punya `title` aksesibel. Project tanpa video menampilkan placeholder "Walkthrough video coming soon" atau screenshot |
| **FR-6** | Halaman `/projects/` dengan filter | Filter: All · AI Infrastructure · Learning & family · Faith · Professional work. Bekerja tanpa JavaScript (semua tampil), JS hanya menambah filtering. Status filter tercermin di URL (`?c=ai-infra`) |
| **FR-7** | Section "Latest writing" membaca feed blog | Saat runtime, fetch `https://blog.masaril.dev/feed.json` (JSON Feed 1.1) dengan timeout 3 detik. Tampilkan 3 item terbaru. **Jika blog belum live / gagal / kosong:** tampilkan kartu statis "The blog is coming soon. Topics: data centers, AI, technology, Islam, travel and food." plus link LinkedIn. Tidak boleh ada error di console atau layout shift. Kontrak feed di Lampiran A.4 |
| **FR-8** | Kontak via email tanpa form | Tombol `mailto:` dengan subject default "Hello from masaril.dev". Alamat email di-render dengan teknik obfuscation ringan (misalnya dirakit via JS, dengan fallback teks `hi.amiril [at] gmail [dot] com` untuk non-JS) untuk mengurangi scraping |
| **FR-9** | Tidak ada download CV | Tidak ada file CV di repo. Copy CV sesuai §8.4. Tidak ada nomor telepon di situs |
| **FR-10** | Dark mode | Sesuai §5.5; toggle punya `aria-label` & `aria-pressed`; tanpa flash saat load |
| **FR-11** | Redirect & domain | `www.masaril.dev` → 301 ke `masaril.dev`; HTTP → HTTPS; trailing slash konsisten |
| **FR-12** | 404 | Halaman 404 bergaya sama, dengan link ke Home dan Projects |
| **FR-13** | Analytics tanpa cookie | Cloudflare Web Analytics; tidak ada analytics/tracker pihak ketiga lain; tidak perlu cookie banner |

---

## 10. Requirement non-fungsional

| Kategori | Target |
|---|---|
| **Performa** | Lighthouse mobile ≥ 95 (Performance, Accessibility, Best Practices, SEO). LCP < 2.0 s, CLS < 0.05, INP < 200 ms. Total JS di Home < 50 KB gzip. Gambar AVIF/WebP, lazy-load di bawah fold, punya `width`/`height` |
| **Aksesibilitas** | WCAG 2.2 AA: kontras, focus ring terlihat, skip-to-content link, landmark HTML semantik, alt text untuk semua gambar, navigasi keyboard penuh, `prefers-reduced-motion` dihormati |
| **Responsif** | Diuji di 360, 390, 768, 1024, 1280, 1440 px. Tidak ada scroll horizontal |
| **SEO** | `<title>` & meta description unik per halaman (Home: title "Amiril Muslimin · AI Infrastructure", description "IT professional and AI advocate working in AI infrastructure, from chip to token. Projects and writing on technology, Islam and daily life."); canonical URL; `sitemap.xml`; `robots.txt`; JSON-LD `Person` (name, jobTitle, url, `sameAs` LinkedIn & GitHub) di Home dan `CreativeWork`/`SoftwareApplication` di case study |
| **Social preview** | Open Graph + Twitter card per halaman; OG image 1200×630 bergaya editorial (nama + headline, atau judul project), dibuat saat build |
| **Privasi** | Tanpa cookie; font self-hosted; tidak ada request ke pihak ketiga saat load (YouTube hanya setelah klik); tidak ada data pribadi anak |
| **Keamanan** | File `_headers`: `Content-Security-Policy` ketat (izinkan `youtube-nocookie.com` di `frame-src`, `blog.masaril.dev` di `connect-src`, Cloudflare Web Analytics), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal, `X-Frame-Options: DENY` |
| **Maintainability** | Semua konten di `src/content/` & `src/data/`; tidak ada teks konten di komponen; TypeScript + schema validasi konten (Astro content collections + zod) sehingga build gagal jika field wajib hilang |
| **Browser** | 2 versi terakhir Chrome, Safari (iOS & macOS), Firefox, Edge |

---

## 11. Arsitektur teknis

### 11.1 Stack yang direkomendasikan
- **Framework:** Astro (versi stabil terbaru), output **static**, TypeScript.
- **Styling:** Tailwind CSS v4 (konsisten dengan app Spelling Bee & Hafalanku) dengan design tokens §5.2 sebagai CSS custom properties. Alternatif yang setara: CSS murni dengan custom properties.
- **Konten:** Astro content collections (Markdown/MDX + schema zod).
- **Interaktivitas:** vanilla TS atau Astro islands kecil (toggle tema, filter, fetch feed, facade video). Tidak memakai framework UI berat.
- **OG image:** dibuat saat build (misalnya Satori/`astro-og-canvas`) atau set gambar statis.
- **Testing:** Playwright untuk smoke test (semua halaman 200, anchor bekerja, aturan FR-3, fallback FR-7 dengan feed dimock gagal), plus Lighthouse CI.

### 11.2 Hosting & deploy
- **Cloudflare Workers static assets** (sama dengan nca-aiio & english), custom domain `masaril.dev` + `www.masaril.dev`.
- **Workers Builds**: auto-deploy setiap push ke `main`; build menjalankan lint, type-check, test.
- Environment staging di `*.workers.dev` untuk preview.
- Repo GitHub baru: `amiril84/masaril-dev` (public).

### 11.3 Struktur repo (usulan)
```
masaril-dev/
├── src/
│   ├── content/
│   │   ├── config.ts            # schema zod
│   │   └── projects/*.md        # 5 app + professional work
│   ├── data/
│   │   ├── profile.ts           # nama, headline, bio, link
│   │   ├── impact.ts            # 4 angka impact strip
│   │   ├── experience.ts        # timeline §7.3
│   │   └── skills.ts            # skills & certifications §7.4
│   ├── components/              # Header, Hero, ProjectCard, VideoFacade, Timeline, WritingFeed, …
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/index.astro
│   │   ├── projects/[slug].astro
│   │   └── 404.astro
│   └── styles/tokens.css
├── public/
│   ├── fonts/                   # self-hosted
│   ├── images/projects/         # screenshot per project
│   ├── _headers
│   └── favicon.svg
├── tests/                       # Playwright
├── wrangler.jsonc
└── README.md
```

---

## 12. Fase & milestone

| Fase | Isi | Selesai bila |
|---|---|---|
| **1 — MVP** | Home lengkap; `/projects/`; 5 case study app (video Spelling Bee ter-embed, lainnya placeholder/screenshot); kartu professional work; writing section dalam mode "coming soon"; SEO, dark mode, analytics | Lolos semua acceptance criteria FR-1 s/d FR-13 dan target §10; live di `masaril.dev` |
| **2 — Blog terhubung** | `blog.masaril.dev` live dengan `feed.json`; section Writing menampilkan post asli | 3 post terbaru muncul di Home |
| **3 — Demo & media** | Video walkthrough untuk 4 app lain; tombol "Try the demo" saat demo mode siap (`demoUrl`); case study professional work (opsional) | Setiap project punya video atau demo |

### Pre-launch checklist
- [ ] Link Hub GB300 yang 404 sudah diperbaiki
- [ ] Disclaimer & section "Sources" GB300 tampil di kartu dan case study
- [ ] Screenshot tiap app tersedia & bersih dari data pribadi/anak
- [ ] Bagian "What I learned" tiap project diisi, atau dibiarkan kosong (otomatis tersembunyi)
- [ ] Profil LinkedIn konsisten dengan angka Master CV

---

## 13. Catatan untuk Claude Code

1. Bangun dalam urutan: tokens & layout → Header/Footer → Hero & impact → content collections & ProjectCard → case study template → Experience/Skills → Writing feed (dengan fallback) → SEO/OG → `_headers` → tests.
2. **Jangan mengarang** angka, nama klien, testimoni, atau pengalaman. Semua fakta hanya dari dokumen ini. Field konten yang kosong dirender sebagai section tersembunyi atau placeholder netral, bukan teks "TBD".
3. Hormati aturan konten wajib: disclaimer & section "Sources" GB300 (hanya dokumen publik), disclaimer NCA-AIIO, privasi anak di case study English & Spelling Bee, repo `english-quiz` tidak ditautkan, tidak ada link langsung ke app private, tidak ada nomor telepon.
4. Positioning §1 adalah acuan semua copy. Copy di §8 boleh dipoles agar lebih ringkas, tapi tetap dalam bahasa Inggris dan tanpa menambah klaim.
5. Sebelum menyatakan selesai: jalankan build, Playwright, dan Lighthouse (mobile); lampirkan skor & screenshot Home (light + dark, 390 px & 1280 px).

---

## 14. Keputusan (semua item terbuka sudah diputuskan, 13 Des 2026)

| # | Item | Keputusan |
|---|---|---|
| 1 | Periode akhir di PT LKI | 31 Des 2026, tampil sebagai "Aug 2024 – Dec 2026" |
| 2 | Email publik | `hi.amiril@gmail.com` |
| 3 | Kartu "Teaching" | Dihilangkan |
| 4 | NCA-AIIO di sertifikasi | Ditampilkan hanya setelah lulus (`show: false` dulu) |
| 5 | Instagram @muhasabahdaily | Tidak ditampilkan |
| 6 | Repo `english-quiz` | Tidak ditautkan |
| 7 | Foto profil | Tanpa foto |
| 8 | Screenshot & video walkthrough | Screenshot dibuat dari situs public (GB300, NCA-AIIO); app private (English, Hafalanku) memakai placeholder sampai Amiril menyediakan screenshot/video yang sudah dibersihkan dari data pribadi |
| 9 | "What I learned" per project | Section disembunyikan bila belum diisi |
| 10 | Nama repo landing page | `amiril84/masaril-dev` |
| 11 | Blog & section Writing (14 Des 2026) | Semua artikel (tulisan maupun HTML yang di-upload) ada di `blog.masaril.dev`, dibangun di repo yang sama (`blog/`, Worker `masaril-blog`). Section Writing di masaril.dev menampilkan 5 artikel terbaru (judul yang bisa diklik + deskripsi singkat, tanpa gambar), dibaca saat build. Kartu "The blog is coming soon" dihapus; FR-7 (fetch feed saat runtime) tidak dipakai lagi. `blog.masaril.dev/feed.json` tetap disediakan (Lampiran A.4). |
| 12 | Kategori Project Management (14 Des 2026) | Kategori blog keempat: Technology · Project Management · Islam · Daily Life. Chip di section Writing, navigasi kategori blog, dan halaman `/category/project-management/` ikut bertambah. Post interaktif yang memakai nama vendor perangkat keras menuliskannya sebagai "HW Vendor". |
| 13 | NCA-AIIO Quiz (17 Des 2026) | App ke-6 di portfolio, kategori AI Infrastructure learning: `https://nca-aiio-quiz.masaril.dev`, repo `amiril84/nca-aiio-quiz` (public, ditautkan). Invitation-only, jadi `visibility: private` dengan `showLiveLink: true`: kartu hanya ke case study, tombol "Open app · Requires invitation" di case study. Disclaimer: *"Unofficial study material. Not affiliated with, sponsored by or endorsed by NVIDIA."* Konten dari README repo. |
| 14 | AI Data Center in 3D (24 Des 2026) | App ke-7 di portfolio, kategori AI Infrastructure learning: `https://aidc.masaril.dev`, repo `amiril84/aidc` (public, ditautkan). `visibility: public`, kartu punya `Case study` dan `Open app`. Disclaimer dan section Sources ditulis ulang dari README repo **tanpa nama employer saat ini** (pengecualian hanya untuk disclaimer GB300). Screenshot dari beranda course. Konten dari README repo. |

Field konten yang masih kosong (screenshot, video, "What I learned") **tidak boleh** dirender sebagai teks "TBD" di situs; komponen menyembunyikan section atau menampilkan placeholder netral.

---

## Lampiran A — Rekomendasi platform blog (`blog.masaril.dev`)

### A.1 Rekomendasi: **Astro (static) di Cloudflare Workers, repo terpisah**

| Opsi | Kelebihan | Kekurangan | Cocok? |
|---|---|---|---|
| **Astro + Markdown/MDX** *(rekomendasi)* | Gratis; stack & desain sama dengan landing page; kendali penuh atas SEO, RSS, dan bilingual; post di Git; cepat; Claude Code bisa membantu menulis & merapikan post | Menulis di file Markdown, bukan editor visual (bisa ditambah Keystatic/Decap CMS nanti) | ✅ Paling sesuai dengan cara kerja Anda sekarang (semua app di Cloudflare, dibangun dengan Claude Code) |
| Ghost | Editor menulis yang sangat enak, newsletter bawaan | Berbayar (Ghost(Pro)) atau harus self-host server; desain terpisah dari landing page | Cocok jika newsletter jadi prioritas |
| Hashnode / Substack | Gratis, cepat mulai, ada audiens bawaan | Kendali desain & data terbatas; kurang konsisten dengan brand masaril.dev | Cocok untuk eksperimen cepat |

### A.2 Struktur konten blog (ringkas)
- **Kategori utama (selaras dengan positioning):** Technology (sub-tag: Data Center, AI, General Tech) · Islam · Daily Life (sub-tag: Travel, Food, Family).
- **Bilingual per post, bukan terjemahan wajib:** setiap post punya `lang: en | id`; post yang ada dua versinya ditautkan lewat `translationKey`. Index blog punya filter bahasa & kategori.
- URL: `blog.masaril.dev/<slug>/` (bahasa dari frontmatter), `/category/<cat>/`, `/en/` & `/id/` untuk daftar per bahasa.
- Feed: `/feed.json` (gabungan), `/rss.xml`, `/en/rss.xml`, `/id/rss.xml`.

### A.3 Desain
Memakai design tokens & tipografi yang sama dengan landing page (§5), dengan link "← masaril.dev" di header sehingga keduanya terasa satu situs.

### A.4 Kontrak integrasi dengan landing page (wajib dipenuhi blog)
- Endpoint: `GET https://blog.masaril.dev/feed.json` (JSON Feed 1.1), diurutkan terbaru dulu, minimal 10 item.
- Field per item: `id`, `url`, `title`, `summary` (≤ 160 karakter), `date_published` (ISO 8601), `tags` (berisi kategori), `language` (`en`/`id`), `image` (opsional).
- Header: `Access-Control-Allow-Origin: https://masaril.dev`, `Cache-Control: public, max-age=600`.

> Requirement lengkap blog dibuat sebagai dokumen terpisah setelah landing page Fase 1 selesai.
