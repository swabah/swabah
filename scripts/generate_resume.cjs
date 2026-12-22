const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.resolve('public', 'Ahmed-Swabah-Resume.pdf');
const distOutputPath = path.resolve('dist', 'Ahmed-Swabah-Resume.pdf');

const doc = new PDFDocument({
  size: 'A4', // 595.28 x 841.89 pt
  margins: { top: 32, bottom: 32, left: 40, right: 40 },
  bufferPages: true
});

const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const contentWidth = 595.28 - 80; // 515.28 pt

// Colors
// Brand palette (swabaaa.h design system)
const PRIMARY = '#1F2610';       // Ink
const MUTED = '#4C5535';         // Soft olive
const ACCENT = '#5E7D17';        // Moss
const RULE_COLOR = '#E1E6CF';    // Line

function addSectionHeader(title) {
  doc.moveDown(0.28);
  const y = doc.y;
  doc.font('Helvetica-Bold')
     .fontSize(9.5)
     .fillColor(PRIMARY)
     .text(title, 40, y);
  
  const lineY = doc.y + 2;
  doc.strokeColor(RULE_COLOR)
     .lineWidth(0.75)
     .moveTo(40, lineY)
     .lineTo(40 + contentWidth, lineY)
     .stroke();
  
  doc.y = lineY + 3.5;
}

// ================= PAGE 1 =================

// Name
doc.font('Helvetica-Bold')
   .fontSize(22)
   .fillColor(PRIMARY)
   .text('Ahmed Swabah', 40, 32);

// Subtitle
doc.font('Helvetica')
   .fontSize(10.5)
   .fillColor(MUTED)
   .text('Full Stack AI Engineer', 40, doc.y + 1.5);

// Contact row
doc.moveDown(0.15);
const contactY = doc.y;

const contacts = [
  { text: 'ahmedswabah.dev@gmail.com', url: 'mailto:ahmedswabah.dev@gmail.com' },
  { text: ' • ', url: null },
  { text: 'swabah.vercel.app', url: 'https://swabah.vercel.app' },
  { text: ' • ', url: null },
  { text: 'github.com/swabah', url: 'https://github.com/swabah' },
  { text: ' • ', url: null },
  { text: 'linkedin.com/in/sw-abah', url: 'https://linkedin.com/in/sw-abah' },
  { text: ' • ', url: null },
  { text: 'Kozhikode, Kerala, India', url: null }
];

let curX = 40;
doc.fontSize(8.5).font('Helvetica');
contacts.forEach(item => {
  const w = doc.widthOfString(item.text);
  if (item.url) {
    doc.fillColor(ACCENT).text(item.text, curX, contactY, { link: item.url, underline: false });
  } else {
    doc.fillColor(MUTED).text(item.text, curX, contactY);
  }
  curX += w;
});

doc.y = contactY + 11;

// 1. PROFESSIONAL SUMMARY
addSectionHeader('PROFESSIONAL SUMMARY');
doc.font('Helvetica')
   .fontSize(8.2)
   .fillColor(PRIMARY)
   .text(
     'Full Stack AI Engineer who designs, builds and ships production SaaS and AI products end to end. Shipped multi-tenant platforms (Haber AI, Greenroom, Meemloo), LLM and RAG features with Gemini, LangChain and pgvector (Orbli, FinSight AI, Naadi Loop), a face-recognition pipeline (Present AI) and client platforms (Mirqat Institute, Royal Jet Travels). Works across Next.js, React, TypeScript, Hono, tRPC and PostgreSQL, and pairs engineering with product thinking, SEO and long-term client support.',
     40,
     doc.y,
     { width: contentWidth, lineGap: 1.2, align: 'justify' }
   );

// 2. EXPERIENCE
addSectionHeader('EXPERIENCE');

function renderExperience(title, company, type, period, location, skills, bullets) {
  doc.moveDown(0.18);
  const startY = doc.y;
  
  // Header line: Title • Company · Type
  doc.font('Helvetica-Bold').fontSize(8.8).fillColor(PRIMARY).text(`${title} • `, 40, startY, { continued: true });
  doc.font('Helvetica-Bold').fillColor(ACCENT).text(`${company} `, { continued: true });
  doc.font('Helvetica').fillColor(MUTED).text(`· ${type}`);
  
  // Subline: Period | Location
  doc.font('Helvetica').fontSize(7.8).fillColor(MUTED).text(`${period} | ${location}`, 40, doc.y + 0.8);
  
  // Skills line
  doc.font('Helvetica-Bold').fontSize(7.5).fillColor(MUTED).text('Skills: ', 40, doc.y + 0.8, { continued: true });
  doc.font('Helvetica').text(skills);
  
  // Bullets
  bullets.forEach(b => {
    doc.font('Helvetica').fontSize(7.8).fillColor(PRIMARY)
       .text(`• ${b}`, 48, doc.y + 0.8, { width: contentWidth - 8, lineGap: 0.8 });
  });
}

renderExperience(
  'Full Stack Developer',
  'upskillabs',
  'Part-time',
  'Mar 2025 – Mar 2026',
  'Kerala, India · Hybrid',
  'Node.js, MERN Stack, Tailwind CSS, TypeScript, MongoDB',
  [
    'Developed responsive web interfaces using Tailwind CSS and React.',
    'Designed and maintained RESTful APIs with Node.js and Express and optimized MongoDB queries.'
  ]
);

renderExperience(
  'Full Stack Developer',
  'Galamine AI',
  'Full-time',
  'Sep 2025 – Present',
  'India · Remote',
  'Node.js, React, Next.js, TypeScript, AI Integration, REST APIs',
  [
    'Architecting modern web applications with Node.js, React, and Next.js.',
    'Engineering seamless AI integrations, performant backend services, and frontend optimizations.'
  ]
);

renderExperience(
  'Web Developer',
  'Trizo Creatives',
  'Hybrid',
  'Sep 2023 – Oct 2026',
  'Kerala, India · Hybrid',
  'Node.js, AI, Next.js, UI/UX Design, Framer Motion, Supabase',
  [
    'Built reactive, animation-rich web applications with Next.js and Framer Motion.',
    'Implemented AI-driven features and Supabase database integrations from Figma prototypes.'
  ]
);

renderExperience(
  'Developer',
  'Amri Foundation',
  'Part-time',
  'Jun 2023 – 2024',
  'India · Remote',
  'Web Development, Community Support, JavaScript, HTML/CSS',
  [
    'Built and deployed accessible web pages and delivered ongoing technical support.'
  ]
);

// 3. EDUCATION
addSectionHeader('EDUCATION');
doc.moveDown(0.12);
doc.font('Helvetica-Bold').fontSize(8.8).fillColor(PRIMARY).text('Bachelor of Computer Applications (BCA)', 40, doc.y, { continued: true });
doc.font('Helvetica').fontSize(8.2).fillColor(MUTED).text('  •  Indira Gandhi National Open University (IGNOU)');
doc.font('Helvetica').fontSize(7.8).fillColor(MUTED).text('Jan 2022 – Jan 2026', 40, doc.y + 0.8);

// 4. TECHNICAL SKILLS
addSectionHeader('TECHNICAL SKILLS');
doc.moveDown(0.12);

const skillsList = [
  { label: 'AI & LLMs', items: 'Gemini API, LangChain, RAG Pipelines, pgvector & Vector Search, Structured JSON Extraction, Provenance Linking, Face-api.js, AWS Rekognition, Hugging Face, Ollama' },
  { label: 'Frontend', items: 'Next.js 16, React 19, TypeScript, Tailwind CSS v4, Astro 5, TanStack Router, shadcn/ui, Radix UI, Framer Motion, HTML5 Canvas' },
  { label: 'Backend & APIs', items: 'Node.js, Hono, tRPC v11, Express.js, Bun, REST APIs, Server Actions, Server-Sent Events (SSE)' },
  { label: 'Databases & Cache', items: 'PostgreSQL (Neon Serverless), Upstash Redis, Drizzle ORM, Prisma ORM, Supabase, MongoDB' },
  { label: 'Core Systems & Auth', items: 'Better Auth (2FA / Email OTP), Inngest (Async Job Queues), Razorpay, Resend, Cloudinary' },
  { label: 'DevOps & Cloud', items: 'AWS (S3), Docker, Vercel CI/CD, Git, Vitest, Biome, Testcontainers, Render' },
  { label: 'Other', items: 'System Architecture, Multi-Tenant SaaS, DPDP Compliance, PWA, Agile Development, Clean Code' }
];

skillsList.forEach(s => {
  doc.font('Helvetica-Bold').fontSize(7.8).fillColor(PRIMARY).text(`${s.label.padEnd(20, ' ')}: `, 40, doc.y + 0.8, { continued: true });
  doc.font('Helvetica').fillColor(MUTED).text(s.items);
});

console.log(`Page 1 ended at Y: ${doc.y} (Max printable: 809)`);

// ================= PAGE 2 =================
doc.addPage();

addSectionHeader('SELECTED PROJECTS: SAAS & AI PRODUCTS');

function renderProject(name, category, badgeText, tagline, bullets, tech, githubUrl, liveUrl, isHighlighted = false) {
  doc.moveDown(0.24);
  const startY = doc.y;
  const leftX = isHighlighted ? 44 : 40;
  const itemContentWidth = contentWidth - (isHighlighted ? 4 : 0);
  
  // Line 1: Title — Category [BADGE]
  doc.font('Helvetica-Bold').fontSize(9.2).fillColor(PRIMARY).text(name, leftX, startY, { continued: true });
  doc.font('Helvetica').fontSize(8.5).fillColor(MUTED).text(` — ${category}`, { continued: !!badgeText });
  
  if (badgeText) {
    doc.font('Helvetica-Bold').fontSize(7.5).fillColor(ACCENT).text(`  [${badgeText}]`);
  }
  
  // Line 2: Tagline
  if (tagline) {
    doc.moveDown(0.12);
    doc.font('Helvetica-Oblique').fontSize(7.8).fillColor(PRIMARY)
       .text(tagline, leftX, doc.y, { width: itemContentWidth, lineGap: 0.8 });
  }
  
  // Bullets
  bullets.forEach(b => {
    doc.moveDown(0.12);
    doc.font('Helvetica').fontSize(7.8).fillColor(PRIMARY)
       .text(`• ${b}`, leftX + 8, doc.y, { width: itemContentWidth - 8, lineGap: 0.8 });
  });
  
  // Tech
  doc.moveDown(0.15);
  doc.font('Helvetica-Bold').fontSize(7.3).fillColor(MUTED).text('Tech: ', leftX, doc.y, { continued: true });
  doc.font('Helvetica').text(tech);
  
  // Links row (Live only)
  if (liveUrl) {
    doc.moveDown(0.12);
    doc.font('Helvetica-Bold').fontSize(7.3).fillColor(MUTED).text('Live: ', leftX, doc.y, { continued: true });
    doc.font('Helvetica').fillColor(ACCENT).text(liveUrl.replace(/^https?:\/\//, ''), { link: liveUrl });
  }
  
  const endY = doc.y + 1;
  
  // Left vertical accent bar for highlighted projects
  if (isHighlighted) {
    doc.save();
    doc.strokeColor(ACCENT)
       .lineWidth(2.5)
       .moveTo(36, startY)
       .lineTo(36, endY)
       .stroke();
    doc.restore();
  }
}

// 1. Haber AI (Highlighted Production SaaS)
renderProject(
  'Haber AI',
  'Multi-Tenant Pediatric Clinic Operations & Therapy SaaS',
  'PRODUCTION SAAS',
  'Multi-tenant pediatric clinic operations platform covering intake, guardian consent, assessments, treatment plans, and therapy-game telemetry.',
  [
    'Partitioned clinical entities in Prisma with strict multi-tenant isolation and India DPDP-compliant multi-tier consent.',
    'Built a bidirectional webhook engine streaming live therapy-game metrics into active clinical session dashboards.'
  ],
  'React 19, Hono, tRPC v11, Prisma ORM, PostgreSQL, TanStack Router, Zustand, Tailwind CSS, Docker',
  null,
  'http://app.haberspecialisto.com/',
  true
);

// 2. Greenroom (Highlighted Flagship)
renderProject(
  'Greenroom',
  'Festival-Management SaaS & Centralized Operating System',
  'FLAGSHIP SAAS',
  'End-to-end B2B2C festival operating system for ticketing, multi-stage scheduling, live scoring, and payments.',
  [
    'Engineered a multi-tenant PostgreSQL (Neon), Upstash Redis SSE, and Drizzle ORM pipeline for real-time stage scoring.',
    'Integrated Better Auth RBAC, Razorpay payments, and Inngest background jobs for ticketing and automated communications.'
  ],
  'Next.js 16, React 19, PostgreSQL (Neon), Upstash Redis, Drizzle ORM, Better Auth, Razorpay, Inngest, Tailwind v4',
  null,
  'https://greenroomfestivals.in',
  true
);

// 3. Meemloo (Highlighted Multi-Tenant Academy Platform)
renderProject(
  'Meemloo',
  'Multi-Tenant Academic Operations Platform',
  'FEATURED SAAS',
  'Multi-tenant academic operations platform for Quran academies and tuition centres—from admissions and roll call to progress reports.',
  [
    'Designed a 71-model Prisma PostgreSQL schema and 27 tRPC namespaces with contextual role access across 6 user roles.',
    'Separated permanent student records from independent programme enrollments and dated batch transfers with dual OTP/PIN auth.'
  ],
  'React 19, Hono, tRPC, Prisma, PostgreSQL, HeroUI v3, Tailwind v4, TanStack Router, Zustand, Electron',
  null,
  'https://meemloo.vercel.app/',
  true
);

// 4. Mirqat Institute (Highlighted Bilingual Academy)
renderProject(
  'Mirqat Institute',
  'Bilingual Qur\'an Academy Landing & Enrolment Engine',
  'FEATURED CLIENT',
  'Client web platform for an online Qur\'an academy engineered for fast mobile loading and direct student enrolment.',
  [
    'Built a static-first Astro site with Motion scroll animations and minimal client-side JavaScript.',
    'Implemented bilingual English & Malayalam routing, Schema.org SEO, and pre-filled WhatsApp enrolment flows.'
  ],
  'Astro, TypeScript, Motion, Tailwind CSS, Markdown, Vercel, SEO / Schema.org',
  null,
  'https://mirqatinstitute.vercel.app',
  true
);

// 5. Royal Jet Travels (Highlighted Client Project)
renderProject(
  'Royal Jet Travels',
  'Travel Agency Platform with PWA & Cloudinary Media Pipeline',
  'FEATURED CLIENT',
  'Client travel agency platform featuring dynamic package management, offline PWA support, and media optimization.',
  [
    'Built an offline-ready PWA storefront and booking workflow backed by Supabase authentication and PostgreSQL.',
    'Integrated a Cloudinary media pipeline for responsive, fast-loading tour and destination galleries.'
  ],
  'Next.js 16, React 19, Supabase, Tailwind v4, PWA, Cloudinary',
  null,
  'https://royaljet-travels.vercel.app',
  true
);

// 6. Orbli
renderProject(
  'Orbli',
  'Personal AI Memory App & Zoomable Bubble World',
  null,
  null,
  [
    'Sub-3-second capture loop (PWA share, WhatsApp, voice, photo) with Inngest enrichment, 1536-dim pgvector search, and a d3-force bubble canvas.'
  ],
  'Next.js, TypeScript, PostgreSQL, Drizzle ORM, pgvector, Gemini API, d3-force, Inngest, Better Auth',
  null,
  'https://orbli.vercel.app/',
  false
);

// 7. FinSight AI
renderProject(
  'FinSight AI',
  'RAG-Driven Personal Finance Manager',
  null,
  null,
  [
    'RAG-driven personal finance dashboard using Gemini 2.5 Pro, LangChain, and MongoDB Atlas Vector Search for user-scoped Q&A and Chart.js insights.'
  ],
  'React.js, Node.js, Express.js, Bun, MongoDB Atlas, LangChain, Gemini 2.5 Pro, Chart.js, Tailwind CSS',
  null,
  'https://finsight-ai-frontend-ivory.vercel.app/',
  false
);

// 8. Naadi Loop
renderProject(
  'Naadi Loop',
  'Care Follow-Up & Clinical Journey Platform',
  null,
  null,
  [
    'Provider-verified care follow-up engine extracting medical actions with Gemini AI provenance linking and clinician sign-off before closure.'
  ],
  'React 19, Hono, tRPC, Drizzle ORM, Neon Postgres, TanStack Router, Gemini AI, Tailwind v4',
  null,
  'https://naadiloop.vercel.app/',
  false
);

// 9. Present AI
renderProject(
  'Present AI',
  'AI-Powered Event Asset Management & Discovery Platform',
  null,
  null,
  [
    'AI-powered event photo platform matching attendee faces across event galleries to deliver personalized photo collections.'
  ],
  'Next.js, TypeScript, Face-api.js, AWS Rekognition, Node.js, Express, PostgreSQL, Redis',
  null,
  'https://present-ai-psi.vercel.app',
  false
);

// CERTIFICATES
addSectionHeader('CERTIFICATES');
doc.moveDown(0.12);

doc.font('Helvetica-Bold').fontSize(8.2).fillColor(PRIMARY).text('Strategic Planning in the AI Age', 40, doc.y, { continued: true });
doc.font('Helvetica').fontSize(8.0).fillColor(ACCENT).text('  •  HP LIFE | HP Foundation', { continued: true });
doc.font('Helvetica').fontSize(7.6).fillColor(MUTED).text('  (18 Nov 2026)');
doc.font('Helvetica').fontSize(7.4).fillColor(MUTED).text('Certificate of Completion — Strategic planning frameworks & AI tools for business decision-making. Serial: d4e90cff-caff-470d-af54-5bf22b51d0d0', 40, doc.y + 0.6, { width: contentWidth });

doc.moveDown(0.15);
doc.font('Helvetica-Bold').fontSize(8.2).fillColor(PRIMARY).text('Vibe Coding Workshop', 40, doc.y, { continued: true });
doc.font('Helvetica').fontSize(8.0).fillColor(ACCENT).text('  •  Codesap Ventures (10th Anniversary)', { continued: true });
doc.font('Helvetica').fontSize(7.6).fillColor(MUTED).text('  (18 Oct 2025 · Calicut)');
doc.font('Helvetica').fontSize(7.4).fillColor(MUTED).text('Certificate of Participation — Active participation in the Vibe Coding Workshop held by Codesap Ventures.', 40, doc.y + 0.6, { width: contentWidth });

// LANGUAGES
addSectionHeader('LANGUAGES');
doc.moveDown(0.12);
doc.font('Helvetica').fontSize(8.2).fillColor(PRIMARY).text('English  •  Arabic  •  Malayalam', 40, doc.y);

// FOOTER CALLOUT
doc.moveDown(0.5);
const footerText = 'Open to Full Stack AI Engineer roles, AI product builds and freelance projects  •  ahmedswabah.dev@gmail.com';
doc.font('Helvetica-Oblique').fontSize(7.8).fillColor(MUTED).text(footerText, 40, doc.y, { align: 'center', width: contentWidth });

console.log(`Page 2 ended at Y: ${doc.y} (Max printable: 809)`);

doc.end();

stream.on('finish', () => {
  if (fs.existsSync('dist')) {
    fs.copyFileSync(outputPath, distOutputPath);
  }
  console.log('Successfully generated highlighted Ahmed-Swabah-Resume.pdf');
});
