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
   .text('Full-Stack Software Engineer & SaaS Builder', 40, doc.y + 1.5);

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
     'Full-Stack Software Engineer & SaaS Builder specializing in modern TypeScript/JavaScript ecosystems with hands-on experience architecting and shipping 20+ production-grade web applications. Key architect behind flagship platforms including Greenroom (B2B2C festival operating system), Haber AI (multi-tenant pediatric clinic operations SaaS), Naadi Loop (care follow-up engine), Mirqat Institute (bilingual academy platform), and Royal Jet Travels (offline-ready PWA). Deep expertise in scalable multi-tenant architectures, real-time event pipelines (SSE, Redis), type-safe data layers (PostgreSQL, Drizzle ORM, Prisma), and AI extraction systems with end-to-end cloud ownership.',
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
  'Co-Founder',
  'Luminexis',
  'Full-time',
  'Jun 2025 – Present',
  'Kozhikode, Kerala, India · Hybrid',
  'Project Management, System Design, AI Product Strategy, Architecture',
  [
    'Directing core software architecture and engineering strategy for intelligent AI products.',
    'Leading developer workflows, defining technical roadmaps, and establishing agile delivery cycles.'
  ]
);

renderExperience(
  'Full Stack Developer',
  'Galamine AI',
  'Full-time',
  'Sep 2025 – Present',
  'India · Remote',
  'Next.js 16, React 19, Node.js, Front-End Development, Supabase',
  [
    'Architecting responsive, high-performance web applications and backend microservices.',
    'Integrating seamless AI workflows and optimizing client-side performance.'
  ]
);

renderExperience(
  'Web Developer',
  'Trizo Creatives',
  'Part-time / Contract',
  'Sep 2023 – Oct 2026',
  'Kerala, India · Hybrid',
  'Node.js, React.js, Next.js, AI Integration, MySQL, PostgreSQL, Framer Motion',
  [
    'Engineered client-focused digital web platforms incorporating interactive motion design and scalable backends.',
    'Built multi-tenant modules and automated data pipelines across production web applications.'
  ]
);

renderExperience(
  'Full Stack Developer',
  'upskillabs',
  'Part-time',
  'Mar 2025 – Present',
  'Kerala, India · Hybrid',
  'Next.js, TypeScript, Node.js, MERN Stack, REST APIs',
  [
    'Delivered modular full-stack features and API integrations across client-facing applications.'
  ]
);

renderExperience(
  'Developer',
  'Amri Foundation',
  'Part-time',
  'Jun 2023 – Jun 2024',
  'India · Remote',
  'JavaScript, HTML5, CSS3, Web Development',
  []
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
  
  // Links row
  doc.moveDown(0.12);
  doc.font('Helvetica-Bold').fontSize(7.3).fillColor(MUTED).text('GitHub: ', leftX, doc.y, { continued: true });
  doc.font('Helvetica').fillColor(ACCENT).text(githubUrl.replace(/^https?:\/\//, ''), { link: githubUrl, continued: !!liveUrl });
  
  if (liveUrl) {
    doc.font('Helvetica').fillColor(MUTED).text('  |  ', { continued: true });
    doc.font('Helvetica-Bold').text('Live: ', { continued: true });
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

// 1. Greenroom (Highlighted Flagship)
renderProject(
  'Greenroom',
  'Festival-Management SaaS & Centralized Operating System',
  'FLAGSHIP SAAS',
  'An end-to-end B2B2C SaaS platform serving as a centralized operating system for festival organizers to manage ticketing, complex scheduling, team coordination, and payments.',
  [
    'Architected a multi-tenant data layer with PostgreSQL (Neon Serverless), Upstash Redis pub/sub, and Drizzle ORM for sub-second live scoring.',
    'Integrated Better Auth for secure role-based access, Razorpay for financial transactions, and Inngest to orchestrate asynchronous background jobs.'
  ],
  'Next.js 16, React 19, PostgreSQL (Neon Serverless), Upstash Redis, Drizzle ORM, Better Auth, Razorpay, Inngest, Tailwind CSS v4',
  'https://github.com/trizocommunity/greenroom',
  'https://greenroomfestivals.in',
  true
);

// 2. Haber AI (Highlighted Production SaaS)
renderProject(
  'Haber AI',
  'Multi-Tenant Pediatric Clinic Operations & Therapy SaaS',
  'PRODUCTION SAAS',
  'A multi-tenant pediatric clinic operations platform orchestrating child intake, guardian consent, clinical assessments, treatment plans, and therapy-game telemetry.',
  [
    'Modular Prisma data layer partitioning clinical entities (Child, Guardian, ConsentRecord, SensoryProfile, TreatmentPlan) with strict multi-tenant isolation.',
    'Compliant with India DPDP regulations featuring granular multi-tier guardian consent (treatment, data processing, media) and localized retention.',
    'Bidirectional webhook engine capturing live therapy-game telemetry (attention span, motor coordination) directly into active session dashboards.'
  ],
  'React 19, Hono, tRPC v11, Prisma ORM, PostgreSQL, TanStack Router, Zustand, Tailwind CSS, Docker',
  'https://github.com/galamine/haber',
  'http://app.haberspecialisto.com/',
  true
);

// 3. Naadi Loop (Highlighted Hackathon Build)
renderProject(
  'Naadi Loop',
  'Care Follow-Up & Clinical Journey Platform',
  'HACKATHON BUILD',
  'A provider-verified care follow-up engine converting medical instructions into trackable care journeys—preventing patients from getting lost between prescription and recovery.',
  [
    'AI-driven medical document ingestion pipeline extracting MEDICATION, TEST, REFERRAL, and FOLLOW_UP actions with strict source provenance linking.',
    'Two mandatory human gates: Provider Verification before patient activation, and Clinical Review before closing review-bearing actions.',
    'Rule-based care gap monitor surfacing overdue milestones, unreviewed diagnostic files, and patient help requests directly on provider triage boards.'
  ],
  'React 19, Hono, tRPC, Drizzle ORM, Neon Postgres, TanStack Router, Gemini AI, Tailwind v4, TypeScript',
  'https://github.com/swabah/naadiloop',
  'https://naadiloop.vercel.app/',
  true
);

// 4. Mirqat Institute (Highlighted Bilingual Academy)
renderProject(
  'Mirqat Institute',
  'Bilingual Qur\'an Academy Landing & Enrolment Engine',
  'FEATURED CLIENT',
  'High-performance marketing and student enrolment website built with zero runtime client framework bloat.',
  [
    'Achieved 100/100 Google Lighthouse performance score by leveraging Astro\'s zero-JS-by-default architecture and Motion animations.',
    'Bilingual English & Malayalam routing with dynamic client-side WhatsApp enrolment links and self-hosted Somar Sans dual-script web fonts.'
  ],
  'Astro 5, TypeScript, Motion, Markdown, Somar Sans Web Fonts, Vercel',
  'https://github.com/mirqatinstitute/mirqatinstitute',
  'https://mirqatinstitute.vercel.app',
  true
);

// 5. Royal Jet Travels (Highlighted Production PWA)
renderProject(
  'Royal Jet Travels',
  'Travel Agency Platform with PWA & Cloudinary Media Pipeline',
  'PRODUCTION PWA',
  'Comprehensive travel booking platform featuring offline PWA capabilities and dynamic package customization.',
  [
    'Architected an offline-first travel booking progressive web app (PWA) with Workbox service workers and Supabase auth.',
    'Engineered an automated Cloudinary media transformation pipeline optimizing high-resolution tour imagery for low-latency delivery.'
  ],
  'Next.js 16, React 19, TypeScript, Tailwind CSS v4, Supabase, Cloudinary, Workbox',
  'https://github.com/galamine/royaljet-travels',
  'https://royaljet-travels.vercel.app',
  true
);

// 6. Present AI
renderProject(
  'Present AI',
  'AI-Powered Event Asset Management & Discovery Platform',
  null,
  null,
  [
    'Automated facial recognition pipeline matching attendee biometric profiles across 50,000+ event photos in real time.'
  ],
  'Next.js, TypeScript, Face-api.js, AWS Rekognition, Node.js, Express, PostgreSQL, Redis',
  'https://github.com/swabah/presentai',
  'https://present-ai-psi.vercel.app',
  false
);

// 7. IMS
renderProject(
  'IMS',
  'Centralized Institution Management System',
  null,
  null,
  [
    'Multi-role administrative workflows, fee tracking, and academic records management with Prisma and PostgreSQL.'
  ],
  'Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma ORM',
  'https://github.com/swabah/IMS',
  'https://ims-phi-three.vercel.app',
  false
);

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
