/** Profile copy (REQUIREMENTS §6.2, §6.4, §8). */
export const profile = {
  name: 'Amiril Muslimin',
  headline: 'Senior Technical Program Manager · AI Infrastructure',
  positioning:
    'IT professional and AI advocate. I work in AI infrastructure, learn the stack from chip to token, and use AI to make work and everyday life a little easier. This is where I share what I build and write about technology, Islam and daily life.',
  location: 'Jakarta, Indonesia · APAC',
  seo: {
    title: 'Amiril Muslimin · AI Infrastructure',
    description:
      'IT professional and AI advocate working in AI infrastructure, from chip to token. Projects and writing on technology, Islam and daily life.',
  },
  about: [
    "I've spent 17+ years in IT. I led the launch of the AWS Indonesia Region across six hyperscale data centers, shipped multi-country platforms at SEEK, and spent nearly a decade at IBM on IT transformation and business continuity for banks and telcos.",
    'Today I work in AI infrastructure, and I try to understand the whole AI stack, from chip to token: the GPUs, racks, power and cooling underneath, the networks and platforms in the middle, and the models and tokens people actually use.',
    "I'm also an advocate for using AI to make life easier, at work and at home. When I learn something, I build with it: a 3D explorer of a GB300 rack, a study site for an NVIDIA certification, AI-scored practice apps for my family, and an app for memorising the Quran.",
    'This site is where I share that work, and where I write about technology, Islam and daily life. Based in Jakarta.',
  ],
  pillars: [
    {
      title: 'From chip to token',
      body: 'AI infrastructure, hyperscale data centers, power, cooling, networking, cloud.',
    },
    {
      title: 'Programs at scale',
      body: 'Scaled-agile delivery, OKRs, multi-country teams, governance & risk.',
    },
    {
      title: 'AI for everyday life',
      body: 'GenAI, automation and small AI-powered tools for work, learning, family and faith.',
    },
  ],
  projectsIntro: {
    title: "Things I've built",
    body: "Small, real tools that use technology, often AI, to make something easier: learning, studying, practising and memorising. Most run on Cloudflare's edge and were built with help from Claude.",
  },
  workIntro: {
    title: 'Selected professional work',
    body: 'Delivered for clients and employers. Descriptions are anonymised.',
  },
  writing: {
    title: 'Writing',
    subtitle: 'Writing on technology, Islam and daily life, in English and Bahasa Indonesia.',
    categories: ['Technology', 'Islam', 'Daily Life'],
    fallback: 'The blog is coming soon. Topics: data centers, AI, technology, Islam, travel and food.',
  },
  contact: {
    title: "Let's talk",
    body: "I'm open to technical program management roles in AI infrastructure, consulting engagements, and good conversations about data centers and AI. Email is the fastest way to reach me.",
    cvNote: "Need my CV? Email me with the role or job description and I'll send a tailored version.",
  },
  education: {
    school: 'Institut Teknologi Sepuluh Nopember (ITS), Surabaya',
    degree: 'Bachelor of Computer Science',
    period: '2002 – 2006',
  },
  footer: {
    builtWith: 'Built with Astro, hosted on Cloudflare.',
    year: 2026,
  },
} as const;
