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
const PRIMARY = '#0f172a';       // Slate 900
const MUTED = '#475569';         // Slate 600
const ACCENT = '#1d4ed8';        // Blue 700
const RULE_COLOR = '#cbd5e1';    // Slate 300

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
   .text('Software & AI Engineer', 40, doc.y + 1.5);

// Contact row
doc.moveDown(0.15);
const contactY = doc.y;

const contacts = [
  { text: 'ahmedswabah.dev@email.com', url: 'mailto:ahmedswabah.dev@email.com' },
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
     'Self-taught Software & AI Engineer who turns ideas into working web and AI products. Learned by building and shipping across full-stack web apps, AI chatbots, automation, and multi-tenant SaaS platforms—including Haber AI, Greenroom, Meemloo, Mirqat Institute, Royal Jet Travels, and Orbli. Focused on solving real business problems by combining full-stack engineering with product thinking, marketing, and SEO at the intersection of Technology × AI × Product × Business.',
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
  { label: 'Frontend', items: 'Next.js 16, React 19, TypeScript, Tailwind CSS v4, Astro 5, TanStack Router, shadcn/ui, Radix UI, Framer Motion, HTML5 Canvas' },
  { label: 'Backend & APIs', items: 'Node.js, Hono, tRPC v11, Express.js, Bun, REST APIs, Server Actions, Server-Sent Events (SSE)' },
  { label: 'Databases & Cache', items: 'PostgreSQL (Neon Serverless), Upstash Redis, Drizzle ORM, Prisma ORM, Supabase, MongoDB' },
  { label: 'Core Systems & Auth', items: 'Better Auth (2FA / Email OTP), Inngest (Async Job Queues), Razorpay, Resend, Cloudinary' },
  { label: 'AI & Systems', items: 'Google Gemini API, Structured JSON Extraction, Provenance Engine, Face-api.js, AWS Rekognition' },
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

addSectionHeader('SELECTED PROJECTS & FEATURED SAAS');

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
  'Multi-tenant pediatric clinic operations platform orchestrating child intake, guardian consent, clinical assessments, treatment plans, and therapy-game telemetry.',
  [
    'Modular Prisma data layer partitioning clinical entities with strict multi-tenant isolation and India DPDP-compliant multi-tier consent.',
    'Bidirectional webhook engine capturing live therapy-game telemetry (attention span, motor coordination) directly into active session dashboards.'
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
  'End-to-end B2B2C SaaS platform serving as a centralized operating system for festival organizers to manage ticketing, scheduling, scoring, and payments.',
  [
    'Multi-tenant data layer with PostgreSQL (Neon Serverless), Upstash Redis pub/sub, and Drizzle ORM for sub-second live scoring.',
    'Integrated Better Auth for RBAC, Razorpay for payments, and Inngest to orchestrate asynchronous background jobs.'
  ],
  'Next.js 16, React 19, PostgreSQL (Neon Serverless), Upstash Redis, Drizzle ORM, Better Auth, Razorpay, Inngest, Tailwind CSS v4',
  null,
  'https://greenroomfestivals.in',
  true
);

// 3. Meemloo (Highlighted Multi-Tenant Academy Platform)
renderProject(
  'Meemloo',
  'Multi-Tenant Academic Operations Platform',
  'FEATURED SAAS',
  'Multi-tenant academic operations application for Quran academies and tuition centres—managing people, programme offerings, admissions, classes, attendance, and learning evidence.',
  [
    'Built a 71-model Prisma PostgreSQL schema and 27 tRPC namespaces with strict role-based and resource-scoped access across 6 roles.',
    'Preserves historical learning evidence across batch transfers and supports dual auth (adult email OTP & student academy-code/PIN).'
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
  'High-performance marketing and student enrolment platform built with zero runtime client framework bloat.',
  [
    'Built a fast static-first marketing and enrolment site using Astro\'s zero-JS-by-default architecture and Motion animations.',
    'Bilingual English & Malayalam routing with dynamic WhatsApp enrolment flows and SEO / Schema.org optimization.'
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
  'Travel agency platform with package management, offline PWA support, and Cloudinary media pipeline.',
  [
    'Architected an offline-first travel booking PWA with Supabase auth and dynamic package customization.',
    'Engineered an automated Cloudinary media transformation pipeline optimizing tour imagery for low-latency delivery.'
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
    'Sub-3s capture loop (PWA share target, WhatsApp Cloud API, voice, photo) with Inngest enrichment, 1536-dim pgvector embeddings, and d3-force bubble canvas.'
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
    '3-tier MERN + Bun platform using Gemini 2.5 Pro, LangChain, and MongoDB Atlas Vector Search for user-scoped conversational analytics and Chart.js insights.'
  ],
  'React.js, Node.js, Express.js, Bun, MongoDB Atlas, LangChain, Gemini 2.5 Pro, Chart.js, Tailwind CSS',
  'https://github.com/swabah/FINSIGHT-AI',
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
    'Provider-verified care follow-up engine extracting medical actions with Gemini AI provenance linking and deterministic clinical loop closure.'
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
    'Automated facial recognition pipeline matching attendee profiles across event photo galleries.'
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
const footerText = 'Open to full-time engineering roles, product innovation & ambitious SaaS builds  •  ahmedswabah.dev@email.com';
doc.font('Helvetica-Oblique').fontSize(7.8).fillColor(MUTED).text(footerText, 40, doc.y, { align: 'center', width: contentWidth });

console.log(`Page 2 ended at Y: ${doc.y} (Max printable: 809)`);

doc.end();

stream.on('finish', () => {
  if (fs.existsSync('dist')) {
    fs.copyFileSync(outputPath, distOutputPath);
  }
  console.log('Successfully generated highlighted Ahmed-Swabah-Resume.pdf');
});
