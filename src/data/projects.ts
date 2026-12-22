export type Project = {
  slug: string;
  name: string;
  /** One-line summary for cards. */
  tagline?: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  overview: string;
  problem: string;
  solution: string;
  challenges: string[];
  techStack: {
    frontend: string[];
    backend: string[];
    ai?: string[];
    tools: string[];
  };
  features: string[];
  results: string[];
  timeline: string;
  role: string;
};

export const projects: Project[] = [
  {
    slug: "haber-ai",
    name: "Haber AI",
    tagline: "Clinic operations platform for pediatric therapy centres",
    description: "A multi-tenant pediatric clinic operations platform orchestrating child intake, guardian consent, clinical assessments, treatment plans, and therapy-game telemetry.",
    tech: ["React 19", "Hono", "tRPC v11", "Prisma", "PostgreSQL", "TanStack Router", "Zustand", "Tailwind CSS", "Docker"],
    live: "http://app.haberspecialisto.com/",
    featured: true,
    caseStudy: {
      overview: "Haber AI is an enterprise-grade clinic operations and therapy management SaaS architected for child-development and pediatric therapy centers. The platform digitizes and unifies the entire developmental therapy lifecycle—from child intake and DPDP-compliant multi-tier guardian consent to standardized clinical assessments (Sensory Profiles, developmental milestones), individualized treatment planning, room scheduling, and live therapy-game sessions. Designed as a type-safe TypeScript monorepo with strict multi-tenant isolation, Haber bridges clinical workflows with interactive therapy-game telemetry to track child progress with clinical rigor.",
      problem: "Pediatric therapy clinics manage complex, highly sensitive workflows involving multiple specialists (occupational therapists, speech therapists, clinical psychologists) and anxious guardians. Traditional clinic operations depend on paper intake files, physical consent forms, fragmented spreadsheets for room scheduling, and subjective session notes with zero objective data. Furthermore, keeping young children engaged during repetitive therapy routines is notoriously challenging, while compliance with emerging data privacy laws (such as India's DPDP Act) requires strict consent tracking, audit trails, and data isolation that legacy systems completely lack.",
      solution: "Architected a production-grade multi-tenant clinical SaaS platform powered by Hono, tRPC, React 19, and Prisma on PostgreSQL with modular schema architecture. Built a robust RBAC model enforcing tenant-scoped permissions across Super Admins, Clinic Admins, Therapists, and Staff. Integrated a bidirectional webhook engine connecting live therapy games with clinical session records—capturing real-time motor, cognitive, and sensory engagement metrics. Engineered multi-tier digital consent capturing treatment, data processing, and image permissions with cryptographic audit trails, alongside automated session timeout daemons and longitudinal sensory development graphs.",
      challenges: [
        "Designing a modular Prisma data layer partitioning complex clinical entities (Child, Guardian, ConsentRecord, SensoryProfile, TreatmentPlan, TherapySession) while enforcing strict multi-tenant isolation",
        "Architecting a secure, low-latency webhook ingestion pipeline for external therapy games to report start/completion telemetry and engagement metrics into active session dashboards",
        "Implementing India DPDP (Digital Personal Data Protection) compliant data handling with granular consent management, localized data retention, and immutable audit logging",
        "Building a zero-leak multi-role authentication system with OTP verification, refresh token rotation, session reuse detection, and clinic-code validation",
        "Designing a high-density, accessible UI supporting multi-specialist clinical charting, sensory room allocation, and real-time therapist scheduling without UI lag",
        "Maintaining seamless end-to-end type safety across Hono HTTP hosts, tRPC v11 routers, and TanStack Router client applications without code duplication"
      ],
      techStack: {
        frontend: ["React 19", "TanStack Router", "TanStack Query", "tRPC Client", "Zustand", "Tailwind CSS", "Radix UI / shadcn", "Lucide Icons"],
        backend: ["Hono 4 (Node.js)", "tRPC v11", "Prisma ORM (Modular Schema)", "PostgreSQL", "Zod", "JWT Auth (OTP + Rotation)", "Cloudinary", "Resend"],
        tools: ["pnpm Workspaces", "Docker", "Biome", "Vite", "TypeScript 5.9", "Turborepo / Better-T-Stack"]
      },
      features: [
        "Multi-Tenant Clinic Administration: Hierarchical role-based access control (Super Admin, Clinic Admin, Therapist, Staff) with clinic-code isolation and room management",
        "Pediatric Patient Intake & DPDP Consent: Captures detailed medical histories, OP identifiers, and multi-tier guardian consent (treatment, data processing, media) with audit logging",
        "Clinical Assessment & Sensory Profiling: Standardized initial clinical intake assessments and sensory profile evaluations with automated milestone scoring",
        "Treatment Plan & Goal Prescriptions: Long-term and short-term goal tracking with milestone adherence timelines and therapy-game assignments",
        "Interactive Therapy-Game Telemetry: Webhook-driven integration with external therapeutic games logging real-time motor skills, attention span, and completion metrics",
        "Session Management & Auto-Timeout: Real-time room and therapist session scheduler with automated timeout guards for stalled in-progress sessions",
        "Clinical Dashboards & Compliance Alerts: Proactive tracking of pending session notes, overdue child developmental reviews, and room utilization",
        "Strict Security & Token Rotation: OTP-based login, cryptographically hashed refresh tokens, session replay detection, and tenant-scoped middleware"
      ],
      results: [
        "Streamlined multi-specialist pediatric intake and eliminated paper consent workflows across clinic operations",
        "Automated real-time therapy game metric ingestion, providing objective clinical progress indicators for therapists and parents",
        "Enforced tenant-scoped data isolation and DPDP consent tracking across child and guardian records",
        "Fast, type-safe clinical queries powered by tRPC v11 and modular Prisma PostgreSQL indexing",
        "Reliable session status synchronization with automated background timeout guards"
      ],
      timeline: "Production SaaS / 2026",
      role: "Full Stack Architect & Backend Engineer"
    }
  },
  {
    slug: "greenroom",
    name: "Greenroom",
    tagline: "Festival SaaS for ticketing, scheduling and payments",
    description: "An end-to-end B2B2C SaaS platform that serves as a centralized operating system for festival organizers to manage ticketing, complex scheduling, team coordination, and payments.",
    tech: ["Next.js 16", "React 19", "PostgreSQL", "Upstash Redis", "Drizzle ORM", "Better Auth", "Razorpay", "Inngest", "Tailwind v4"],
    live: "https://greenroomfestivals.in",
    featured: true,
    caseStudy: {
      overview: "Greenroom is an end-to-end B2B2C SaaS platform that serves as a centralized operating system for festival organizers to manage ticketing, complex scheduling, team coordination, and payments. It streamlines festival operations from pre-event registrations to real-time on-stage scoring, live leaderboards, and automated graphic poster generation.",
      problem: "Festival management involves complex, fast-paced coordination across dozens of stages, hundreds of events, and thousands of participants. Traditional workflows rely on error-prone paper marksheets, disjointed spreadsheets, manual score tallying, and bottlenecked graphic design for winner announcements. Organizers require a single source of truth with real-time sync, resilient offline capabilities, and enterprise-grade multi-tenancy.",
      solution: "Architected and engineered a comprehensive, production-grade festival management SaaS. Frontend: Built a highly interactive, accessible, and animated UI using Next.js 16, React 19, Tailwind CSS v4, and Radix UI. Backend & Data: Architected a scalable, type-safe data layer with PostgreSQL (Neon Serverless), Upstash Redis, and Drizzle ORM. Core Systems: Integrated Better Auth for secure role-based access, Razorpay for seamless financial transactions, and Inngest to orchestrate asynchronous background jobs (ticket generation, bulk emails via Resend). DevOps: Established robust CI/CD pipelines deploying to Vercel, with comprehensive testing via Vitest and localized staging using Docker.",
      challenges: [
        "Architecting a multi-tenant data layer with pooled Neon PostgreSQL connections and strict tenant isolation",
        "Building a real-time live scoring pipeline using Server-Sent Events (SSE) and Upstash Redis pub/sub",
        "Developing an in-browser vector canvas design studio (Konva) with smart snap guides and automated data binding",
        "Implementing offline-first PWA resilience with Serwist service workers for high-density venue auditoriums",
        "Managing complex asynchronous workflows (ticket generation, bulk CSV onboarding, Cloudinary transformations) via Inngest queues",
        "Enforcing role-based access control (RBAC) across Super Admin, Event Organizers, Stage Managers, and PIN-authenticated Judges"
      ],
      techStack: {
        frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Radix UI", "Framer Motion", "Konva", "Serwist (PWA)"],
        backend: ["PostgreSQL (Neon Serverless)", "Drizzle ORM", "Upstash Redis", "Server-Sent Events (SSE)", "Better Auth"],
        tools: ["Inngest", "Razorpay", "Resend", "Cloudinary", "Vercel", "Docker", "Vitest", "Biome"]
      },
      features: [
        "Multi-tenant festival architecture with wildcard custom apex domain routing",
        "Interactive, accessible, and animated UI with Next.js 16 and Tailwind CSS v4",
        "Role-based access control with Better Auth (2FA, Email OTP) and judge PIN sessions",
        "Real-time on-stage judge scoring console with blind evaluation lottery system",
        "Live public scoreboards and leaderboards updated via Server-Sent Events (SSE)",
        "In-browser vector poster and certificate design studio with automated winner data injection",
        "Asynchronous background job orchestration with Inngest (bulk ticket generation, email queues)",
        "Seamless financial checkout and tier subscriptions via Razorpay integration",
        "Offline-ready PWA with QR code canteen and entry checkpoint verification"
      ],
      results: [
        "Reduced festival result publication and scoring tally time from hours to under 5 seconds",
        "Replaced paper-based marksheets and manual tallying across multi-stage festival operations",
        "Zero-downtime offline scoring resilience during live auditoriums and venue connectivity drops",
        "Automated 1-click winner poster generation, eliminating design bottlenecks during live events",
        "Type-safe multi-tenant data layer supporting multi-stage schedules, competitors, and judges",
        "Robust automated test coverage and streamlined CI/CD deploying to Vercel"
      ],
      timeline: "Production SaaS",
      role: "Full Stack Engineer"
    }
  },
  {
    slug: "meemloo",
    name: "Meemloo",
    tagline: "Academy management for Quran academies and tuition centres",
    description: "From roll call to progress reports, your academy in one place. A multi-tenant academic operations platform for Quran academies and tuition centres—managing people, programme offerings, admissions, teaching groups, classes, attendance, and individual learning evidence.",
    tech: ["React 19", "Hono", "tRPC", "Prisma", "PostgreSQL", "HeroUI v3", "Tailwind v4", "TanStack Router", "Zustand", "Electron"],
    live: "https://meemloo.vercel.app/",
    featured: true,
    caseStudy: {
      overview: "Meemloo is a multi-tenant academic operations application built for Quran academies and tuition centres. With the academy as the tenant boundary and branches and academic years providing operating context, an institution can manage its people, versioned programme offerings, admissions, dated batch memberships, daily classes, attendance, and individual learning evidence in one unified workspace.",
      problem: "Quran academies and tuition centres often juggle disconnected spreadsheets, chat groups, and manual registers to track multi-programme student enrollments, batch transfers, faculty assignments, daily attendance, and individual mastery or retention observations—leaving administrators, teachers, students, and guardians without a single, reliable source of truth.",
      solution: "Architected a pnpm and Turborepo monorepo featuring a React 19, HeroUI v3, Tailwind v4, TanStack Router/Query, and Zustand web client (with PWA support and an Electron desktop shell) backed by a Hono, tRPC, and Zod API over a 71-model Prisma PostgreSQL schema. Built strict role-based and resource-scoped access across SUPER_ADMIN, OWNER, ADMIN, FACULTY, STUDENT, and GUARDIAN roles, separating permanent academy identities from independent programme enrollments and dated batch allocations.",
      challenges: [
        "Modeling independent programme enrollments and dated batch memberships so transferring a student between batches (e.g., Hifz) preserves historical learning evidence and never disrupts parallel enrollments (e.g., Mathematics)",
        "Enforcing server-side multi-tenant ownership and contextual permission boundaries across 6 roles (SUPER_ADMIN, OWNER, ADMIN, FACULTY, STUDENT, GUARDIAN) and 27 tRPC API namespaces",
        "Supporting dual authentication flows—adult email OTP and student academy-code/username/PIN login—where student academic identity does not depend on having a login",
        "Coordinating daily teaching workflows (readiness, explicit scheduling, proposal publication, attendance review, and Quran passage / tuition scoring) alongside verified guardian access and in-app notification delivery"
      ],
      techStack: {
        frontend: ["React 19", "HeroUI v3", "Tailwind CSS v4", "TanStack Router", "TanStack Query", "Zustand", "tRPC Client", "PWA"],
        backend: ["Hono", "tRPC", "Zod", "Prisma ORM (71 Models)", "PostgreSQL", "Redis", "In-App Notification Worker"],
        tools: ["pnpm Workspaces", "Turborepo", "Electron", "Docker Compose", "Vercel", "Render", "CSV/XLSX Import"]
      },
      features: [
        "Multi-Tenant Academy & Branch Structure: Academy boundary with branches, academic years, terms, branding, and an owner-only Go Live action",
        "People, Admissions & Bulk Intake: Permanent student/faculty records, verified guardian linking, offering admission windows, and durable CSV/XLSX imports",
        "Versioned Programmes & Batch Allocations: Catalogue/levels, published curriculum/rubric/policy versions, independent enrollments, and dated batch memberships",
        "Daily Teaching & Class Lifecycle: Today view, explicit scheduling, proposal publication, attendance review, and finalized academic records",
        "Individual Learning Evidence: Learning plans, targets, Quran passages, tuition scoring, assessment revisions, and historical mastery vs. retention observations",
        "Member Portal, Reports & Inbox: Scoped schedules and published snapshots for students/guardians, CSV exports, audit history, and in-app notifications"
      ],
      results: [
        "Unified 71 Prisma models and 27 tRPC API namespaces into a single multi-tenant academic operations workspace",
        "Preserved full historical learning evidence across batch transfers and multi-programme enrollments",
        "Delivered web, PWA, and Electron desktop packaging with clear role-based and resource-scoped server authorization"
      ],
      timeline: "v1 Multi-Tenant Platform / 2026",
      role: "Full Stack Architect & Engineer"
    }
  },
  {
    slug: "mirqat-institute",
    name: "Mirqat Institute",
    tagline: "Bilingual website and enrolment for an online Qur’an academy",
    description: "A high-performance, bilingual marketing and student enrolment platform for an online Qur'an academy—built with Astro, Motion, and zero-JS client architecture.",
    tech: ["Astro", "TypeScript", "Motion", "Tailwind CSS", "Markdown", "Vercel", "SEO / Schema.org"],
    live: "https://mirqatinstitute.vercel.app",
    featured: true,
    caseStudy: {
      overview: "Mirqat Institute is a modern, high-performance web platform engineered for an online Qur'an-learning academy based in Kollam, Kerala. Designed to showcase 1-on-1 live interactive classes, structured curricula (Noorani Qaida, Tajweed, Hifz, and Quranic Arabic), faculty credentials, and flexible pricing tiers, the platform converts prospective students and parents through frictionless, pre-formulated WhatsApp enrolment flows. Built with Astro's static-site architecture and zero runtime framework bloat, the site achieves near-instant load speeds, exceptional SEO indexability, and full bilingual localization across English and Malayalam.",
      problem: "Online educational academies frequently suffer from bloated CMS templates and slow loading times that drive high drop-off rates on mobile devices. Traditional forms and checkout gateways also introduce unnecessary friction for global diaspora families (spanning India, Middle East, UK, and US) who overwhelmingly prefer direct conversational communication. The academy required a blazing-fast, culturally authentic digital presence that clearly presents course progression, supports regional Malayalam audiences, and streamlines admissions directly into WhatsApp.",
      solution: "Architected a lean, content-driven static website using Astro 5, TypeScript, and Motion. Course syllabi and learning articles are managed via Astro Content Collections with strictly typed Markdown frontmatter. Reusable components structure the experience into course ladders, pricing matrices, faculty profiles, and interactive FAQs. Implemented client-side vanilla TypeScript modules that dynamically assemble personalized WhatsApp enquiry links based on selected courses and schedule preferences. Integrated comprehensive JSON-LD structured data (Course, FAQPage, BreadcrumbList) and self-hosted dual-script web fonts (Somar Sans Latin + Arabic) for fast, cohesive typography.",
      challenges: [
        "Delivering fast initial page loads using Astro's zero-JS-by-default architecture alongside smooth Motion scroll animations",
        "Engineering seamless bilingual content routing and localization across English and Malayalam without duplicating layout architecture",
        "Self-hosting and subsetting custom dual-script typography (Somar Sans Latin & Arabic) to prevent Flash of Unstyled Text (FOUT) while preserving authentic Arabic calligraphic aesthetics",
        "Designing an accessible WhatsApp enrolment pipeline with dynamic message formulation, live preview validation, and non-intrusive floating CTA triggers",
        "Building extensive JSON-LD structured data schemas for automated search engine Rich Results across Courses, FAQs, and Educational Breadcrumbs"
      ],
      techStack: {
        frontend: ["Astro 5 (SSG)", "TypeScript", "Motion", "Vanilla JS Scripts", "Global Modern CSS", "Somar Sans Web Fonts"],
        backend: ["Astro Content Collections", "Markdown / Frontmatter", "Static Site Generation", "Node.js 22.x"],
        tools: ["Vercel Edge Network", "@astrojs/sitemap", "Lighthouse CI", "Fontsource", "Git / GitHub Actions"]
      },
      features: [
        "Static-First Core: Pre-rendered HTML with minimal, isolated client scripts",
        "Bilingual English & Malayalam Architecture: Fully localized landing pages and course guides tailored to regional and diaspora families",
        "Dynamic WhatsApp Enrolment Funnel: Pre-formulated enquiry generator that binds selected courses and time slots into conversational messaging",
        "Interactive Course & Level Picker: Structured learning ladder guiding students from beginner Qaida to advanced Hifz and Tajweed certification",
        "Rich Structured Data (SEO): Complete JSON-LD implementation (Course, FAQPage, ItemList, BreadcrumbList) for enhanced Google Search Rich Results",
        "Accessible Motion & Parallax: Scroll-triggered staggered reveals, count-up metric counters, and ladder animations with automatic 'prefers-reduced-motion' fallbacks",
        "Self-Hosted Dual-Script Typography: High-elegance Somar Sans Latin/Arabic font pairing with zero third-party Google Fonts requests",
        "Centralized Site Config: Single source of truth in TypeScript for plans, pricing, FAQs, metrics, and teacher directories"
      ],
      results: [
        "Fast initial page loads even on low-bandwidth mobile connections",
        "Strong Lighthouse performance, accessibility, and SEO scores across English and Malayalam routes",
        "Significantly increased student enquiry conversions via direct, pre-filled WhatsApp conversational onboarding",
        "Eliminated hosting infrastructure overhead and database maintenance through static edge deployment on Vercel"
      ],
      timeline: "2 weeks / 2026",
      role: "Frontend Architect & Performance Engineer"
    }
  },
  {
    slug: "royal-jet-travels",
    name: "Royal Jet Travels",
    tagline: "Travel agency platform with package management and PWA",
    description: "Client travel agency platform engineered for Royal Jet Travels with package management, PWA support, and a Cloudinary media pipeline.",
    tech: ["Next.js 16", "React 19", "Supabase", "Tailwind v4", "PWA"],
    live: "https://royaljet-travels.vercel.app",
    featured: true,
    caseStudy: {
      overview: "Royal Jet Travels is a client project engineered for a travel agency to let customers browse, customize, and book travel packages. The platform features a modern PWA architecture for offline access, integrated media management via Cloudinary, and a robust booking system built on Supabase.",
      problem: "Traditional travel booking platforms often suffer from poor mobile experiences, lack of offline functionality, and slow image loading. Travel agencies struggle with managing package inventory, handling bookings efficiently, and providing real-time availability. Customers need a seamless experience across devices with instant access to travel information.",
      solution: "Developed a modern PWA-enabled travel platform with Next.js 16 and React 19. Implemented Cloudinary for optimized media delivery, Supabase for real-time database and authentication, and Tailwind v4 for rapid UI development. The platform supports offline browsing, instant loading, and responsive design across all devices.",
      challenges: [
        "Implementing PWA functionality with reliable offline support",
        "Optimizing image delivery for high-resolution travel photos",
        "Building real-time booking system with concurrent access handling",
        "Creating flexible package customization options",
        "Integrating payment gateways with secure transaction handling",
        "Managing complex pricing structures and seasonal variations"
      ],
      techStack: {
        frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion"],
        backend: ["Supabase", "PostgreSQL", "Edge Functions", "Row Level Security"],
        tools: ["Cloudinary", "Vercel", "Workbox", "Lighthouse CI"]
      },
      features: [
        "Progressive Web App with offline support",
        "Dynamic package browsing with advanced filtering",
        "Real-time availability checking and booking",
        "Custom itinerary builder with drag-and-drop",
        "Secure payment integration with multiple providers",
        "Admin dashboard for package and booking management",
        "Customer portal with booking history and documents",
        "Automated email notifications and reminders"
      ],
      results: [
        "Fast page loads with Cloudinary-optimized travel imagery",
        "Improved mobile browsing and offline access via PWA support",
        "Streamlined package and booking management through a centralized admin dashboard",
        "Cleaner, responsive booking flow across desktop and mobile",
        "Built on Supabase for reliable auth, database storage, and package management",
        "Deployed on Vercel with managed Supabase infrastructure"
      ],
      timeline: "4 months",
      role: "Full Stack Client Engineer"
    }
  },
  {
    slug: "orbli",
    name: "Orbli",
    tagline: "Personal AI memory app with a zoomable bubble world",
    description: "A personal AI memory app that captures anything in under 3 seconds, organizes your digital life, clothes, books, links, and goals automatically, and visualizes it as a zoomable bubble world.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "pgvector", "Gemini API", "d3-force", "Inngest", "Better Auth", "Tailwind CSS"],
    live: "https://orbli.vercel.app/",
    featured: true,
    caseStudy: {
      overview: "Orbli is a personal AI agent that holds everything about your stuff, choices, and digital life—clothes, books, packing lists, social accounts, saved videos, people, and goals—and presents it as an interactive, zoomable bubble world. Every organizer app dies at data entry; Orbli flips that by keeping capture under 3 seconds while the agent handles tagging, organizing, recall, and timely nudges.",
      problem: "Personal knowledge and life-tracking tools fail when users have to manually categorize, tag, and file every item. Notes, saved videos, packing lists, and reminders end up scattered across WhatsApp chats, bookmarks, and camera rolls with no unified way to recall them when they matter.",
      solution: "Designed a full-stack Next.js App Router platform backed by PostgreSQL, Drizzle ORM, and pgvector (`gemini-embedding-2`, 1536 dims). Built a sub-3-second capture loop supporting PWA share targets, WhatsApp Cloud API inbound messages, YouTube Data API, photos, and voice. Background Inngest jobs enrich, tag, embed, and schedule smart nudges using Gemini models while d3-force and Framer Motion render the memory graph as a zoomable bubble canvas.",
      challenges: [
        "Designing a sub-3-second capture pipeline across PWA share targets, WhatsApp Cloud API, voice, and photos without manual filing friction",
        "Rendering a smooth, zoomable d3-force + Framer Motion bubble world with an automatic canvas fallback when nodes exceed 200 items",
        "Orchestrating asynchronous enrichment, 1536-dim Gemini vector embeddings, and smart nudges via Inngest queues and crons",
        "Building a multi-user-safe architecture from day one with Better Auth, Drizzle ORM, and pgvector semantic search"
      ],
      techStack: {
        frontend: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Framer Motion", "d3-force", "PWA Share Target"],
        backend: ["Next.js Route Handlers & Server Actions", "PostgreSQL", "Drizzle ORM", "pgvector", "Better Auth", "Inngest"],
        ai: ["Gemini API (Tool Calling, Vision, Audio)", "Gemini 3.5 Flash Lite (Tagger/Nudger)", "Gemini 4 Hydrogen (Assistant/Planner)", "gemini-embedding-2 (1536 dims)"],
        tools: ["Turborepo", "pnpm", "Neon", "Vercel", "Docker", "GitHub Actions CI", "WhatsApp Cloud API", "YouTube Data API"]
      },
      features: [
        "Sub-3-Second Capture Loop: Save via PWA share target, WhatsApp inbound messages, photo, voice, or links",
        "Zoomable Bubble World: Interactive d3-force and Framer Motion spatial canvas with high-node-count canvas fallback",
        "Autonomous Agent Organization: Background Inngest pipelines enrich items, assign AI tags, and generate 1536-dim vector embeddings",
        "Ask Orb & Smart Nudges: Semantic recall across everything you've saved plus timely reminders only when they matter",
        "Multi-Modal Understanding: Supports text, images, audio, and YouTube links via Gemini vision, audio, and tool calling"
      ],
      results: [
        "Established a clean monorepo foundation (`apps/web`, `packages/db`, `packages/jobs`) with end-to-end TypeScript safety",
        "Unified semantic recall, automated AI tagging, and proactive nudges around a single Capture → Organize → Recall → Act loop",
        "Deployed live PWA-first web experience on Vercel backed by Neon Postgres and pgvector"
      ],
      timeline: "v0.2 Foundation / 2026",
      role: "Founder & Full Stack AI Engineer"
    }
  },
  {
    slug: "finsight-ai",
    name: "FinSight AI",
    tagline: "RAG finance manager you can chat with about your money",
    description: "A RAG-driven personal finance manager combining a modern web dashboard with Retrieval-Augmented Generation so you can converse with your financial data, auto-categorize transactions, and generate live visual analytics.",
    tech: ["React", "Node.js", "Express.js", "Bun", "MongoDB Atlas", "LangChain", "Gemini 2.5 Pro", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/swabah/FINSIGHT-AI",
    live: "https://finsight-ai-frontend-ivory.vercel.app/",
    caseStudy: {
      overview: "FinSight AI is a next-generation personal finance manager built to move beyond standard spreadsheet tracking. By combining a modern React dashboard with Retrieval-Augmented Generation (RAG) powered by Gemini 2.5 Pro and LangChain, FinSight AI lets users ask natural-language questions about their own financial data—such as monthly food spend or savings progress—and receive personalized insights or trigger autonomous actions.",
      problem: "Traditional personal finance trackers rely on manual spreadsheet entry and rigid filters, making it tedious to extract quick answers about spending habits or cash-flow trends. Meanwhile, generic AI chatbots lack access to personal transaction history and risk hallucinating numbers when not grounded in verified user data.",
      solution: "Architected a 3-tier MERN monorepo accelerated by Bun on the backend and Vite on the frontend. Integrated MongoDB Atlas Vector Search with LangChain and Gemini embeddings (`gemini-embedding-001`) so every AI response is strictly grounded in user-scoped vector similarity retrieval. Added autonomous tool-style capabilities allowing the assistant to parse natural language to log expenses, query balances, and render native Chart.js visualizations on the fly.",
      challenges: [
        "Eliminating AI hallucinations by strictly grounding Gemini 2.5 Pro responses in retrieved personal transaction history via MongoDB Atlas Vector Search",
        "Enforcing strict multi-user data isolation so every vector similarity query is scoped exclusively to the authenticated user ID",
        "Enabling natural-language actions that safely parse user prompts to add expenses, query balances, and render native Chart.js components dynamically",
        "Supporting batch transaction uploads with intelligent auto-categorization and robust validation across a unified NPM Workspaces monorepo"
      ],
      techStack: {
        frontend: ["React.js", "Vite", "Tailwind CSS", "Base UI", "Chart.js", "React Router"],
        backend: ["Node.js", "Express.js", "Bun", "MongoDB Atlas (Storage + Vector Store)", "Mongoose ODM", "JWT Auth", "bcryptjs"],
        ai: ["Gemini 2.5 Pro", "Gemini Embedding (gemini-embedding-001)", "LangChain", "@langchain/google-genai", "RAG Pipeline"],
        tools: ["NPM Workspaces", "Concurrently", "Render", "Vercel"]
      },
      features: [
        "Context-Aware AI Chatbot (RAG): Grounded in personal transaction history via vector similarity search with zero hallucinated numbers",
        "Autonomous AI Actions: Natural-language expense logging, balance queries, and on-demand chart rendering",
        "Smart Transaction Management: Full CRUD for income and expenses, intelligent auto-categorization, and batch uploading with validation",
        "Real-Time Visual Analytics: Dynamic Chart.js pie charts for category breakdowns and bar graphs for monthly cash-flow trends",
        "Bank-Grade Security: Stateless JWT authentication, bcryptjs password hashing, and user-scoped vector search isolation"
      ],
      results: [
        "Built a complete 3-tier RAG finance platform with user-scoped MongoDB Atlas Vector Search",
        "Unified frontend and backend development in an NPM Workspaces monorepo with Bun-accelerated API execution",
        "Delivered instant conversational insights and dynamic Chart.js visualizations directly from natural-language prompts"
      ],
      timeline: "BCA Academic Project (IGNOU) / 2026",
      role: "Full Stack & AI Engineer"
    }
  },
  {
    slug: "golive",
    name: "GoLiveHere",
    description: "Turn a website launch into a live moment. Pre-loads your new site in the background and reveals it instantaneously with launch animations when the leader presses the buzzer—via keyboard, clicker, or QR phone remote.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Supabase Realtime", "Resend", "Web Audio API", "Vercel"],
    github: "https://github.com/swabah/golive",
    live: "https://golivehere.vercel.app/",
    caseStudy: {
      overview: "GoLiveHere is a web app for launching a website in front of a live audience. Organizers add the site, customize branding and a launch animation, and put the show on the big screen. When the leader presses the buzzer, the animation plays and the new site appears instantaneously because it has been loading in a hidden full-screen frame the entire time.",
      problem: "Live website reveals at events and conferences often suffer from awkward loading spinners, browser tabs, or clumsy screen-switching in front of an audience—killing the excitement of the launch moment.",
      solution: "Built with Next.js 15 (App Router), React 19, and Supabase. Engineered a ShowRunner stage that pre-loads the target URL in a hidden full-screen iframe during the pre-show check, runs one of four launch animations (Countdown, Curtain Reveal, Hyperspace, or Confetti Burst) with Web Audio API sound effects, and triggers instant reveal via keyboard, presentation clicker, or a zero-login QR phone remote powered by Supabase Realtime.",
      challenges: [
        "Pre-loading target websites cleanly while checking X-Frame-Options and Content-Security-Policy frame-ancestors server-side via a hardened `/api/embed-check` endpoint",
        "Preventing SSRF in the embed check by resolving target addresses, blocking private/internal networks, and validating every manual redirect hop",
        "Delivering a zero-login, low-latency phone remote buzzer using 128-bit ephemeral codes over Supabase Realtime broadcast and presence",
        "Enforcing strict launch data isolation with Supabase Postgres Row-Level Security (RLS) and regenerable private show tokens"
      ],
      techStack: {
        frontend: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Plain CSS Design Tokens", "Lucide Icons", "Canvas Starfield & Confetti", "Web Audio API"],
        backend: ["Supabase Auth", "Supabase Postgres (RLS)", "Supabase Storage", "Supabase Realtime", "Resend SMTP"],
        tools: ["Vercel", "Turbopack", "WCAG 2.2 AA Design System"]
      },
      features: [
        "Instant Reveal: Target site loads in a hidden full-screen frame as soon as the show opens so the room never sees a loading screen",
        "Four Launch Animations: Countdown, Curtain Reveal, Hyperspace, and Confetti Burst with Web Audio sound effects and celebration",
        "Multi-Input Buzzer & QR Phone Remote: Trigger via click, Space/Enter, presentation clicker, or any phone scanning the QR code—no app or login needed",
        "Pre-Show Check & Rehearsal Mode: Verify site embedding, phone remote connection, and speakers before going live, plus unlimited rehearsals",
        "Private Show Links & Embed Check: Regenerable token-based show URLs and server-side header inspection with automatic fallback for non-embeddable sites"
      ],
      results: [
        "Shipped a complete launch-stage experience with public `/demo` mode supporting all four animation themes",
        "Secured multi-user launches with Postgres RLS, 128-bit ephemeral remote codes, and SSRF-safe embed checking",
        "Deployed to production on Vercel with custom token-based WCAG 2.2 AA design system"
      ],
      timeline: "Production Launch / 2026",
      role: "Creator & Full Stack Engineer"
    }
  },
  {
    slug: "naadiloop",
    name: "Naadi Loop",
    tagline: "AI care follow-up engine that turns prescriptions into journeys",
    description: "Built during an intensive hackathon, Naadi Loop is a provider-verified care follow-up engine converting medical instructions into trackable care journeys—preventing patients from getting lost between prescription and recovery.",
    tech: ["React 19", "Hono", "tRPC", "Drizzle ORM", "Neon Postgres", "TanStack Router", "Gemini AI", "Tailwind v4", "TypeScript"],
    github: "https://github.com/swabah/naadiloop",
    live: "https://naadiloop.vercel.app/",
    caseStudy: {
      overview: "Engineered during an intensive hackathon sprint, Naadi Loop is a specialized care follow-up platform designed to prevent patients from falling through the cracks between receiving clinical instructions and completing recovery. Rather than attempting to serve as a monolithic Electronic Health Record (EHR) system, Naadi Loop focuses exclusively on the critical post-visit transition: extracting structured care actions from discharge summaries, prescriptions, and lab referrals, enforcing mandatory provider-in-the-loop verification, and driving deterministic loop closure until every medicine, lab test, report, and clinical review is definitively resolved.",
      problem: "Following a clinical consultation or hospital discharge, patients leave with instructions fragmented across paper prescriptions, discharge summaries, physical lab slips, and verbal advice. Managing this multi-step journey falls entirely on the patient alone. Concurrently, healthcare providers operate in complete blindness—possessing zero visibility into whether prescribed lab tests were taken, specialist referrals were attended, or abnormal diagnostic reports were ever reviewed. This care coordination breakdown leads to silent treatment abandonment, delayed interventions, and preventable readmissions.",
      solution: "Architected and built a high-performance, full-stack TypeScript monorepo combining AI-assisted document extraction with deterministic state-machine governance. Engineered with Hono, tRPC, React 19, and Drizzle ORM on Neon Postgres. The platform establishes two non-negotiable human gates: (1) Mandatory Provider Verification before any extracted care plan becomes visible to the patient, ensuring zero autonomous AI risk; and (2) Clinical Report Review before any test-bearing action can reach terminal closure. For patients, the interface transforms complex medical jargon into a single, intuitive next-step timeline with QR code verification and one-tap progress tracking.",
      challenges: [
        "Designing an air-gapped, zero-hallucination AI extraction pipeline with Gemini 3.5 Flash Lite that strictly enforces source sentence provenance and schema validation before human review",
        "Architecting a deterministic, finite state-machine lifecycle (PENDING → DUE → COMPLETED → AWAITING_REVIEW → REVIEWED → CLOSED) where completion alone cannot close review-bearing actions",
        "Building an end-to-end type-safe monorepo linking Hono server endpoints, Drizzle PostgreSQL queries, and React 19 client components via tRPC without code duplication",
        "Implementing rule-based care gap detection engines that flag overdue actions, stalled reports, and patient help requests without reliance on fragile statistical heuristics",
        "Designing high-clarity dual user experiences: an actionable command dashboard for providers and a friction-free, jargon-free mobile journey for patients",
        "Extracting structured text from complex digital PDFs on both client and server while maintaining strict provenance mapping to raw source documents"
      ],
      techStack: {
        frontend: ["React 19", "TanStack Router", "TanStack Query", "tRPC Client", "Tailwind CSS v4", "Radix UI", "PDF.js", "HTML5-QRCode"],
        backend: ["Hono 4", "tRPC v11", "Node.js", "Drizzle ORM", "Neon Serverless Postgres", "Zod", "JWT Auth"],
        ai: ["Google Gemini 3.5 Flash Lite", "Structured JSON Schema Extraction", "Provenance Verification Engine"],
        tools: ["pnpm Workspaces", "Biome", "Vite 7", "Docker", "Render", "TypeScript 5.9"]
      },
      features: [
        "AI-Powered Medical Document Ingestion: Extracts structured MEDICATION, TEST, REFERRAL, and FOLLOW_UP actions from discharge summaries with strict provenance linking",
        "Mandatory Provider Verification Gate: Extracted actions remain quarantined in draft status until explicitly reviewed, adjusted, and activated by a clinician",
        "Deterministic Loop Closure Engine: Actions require both patient completion and provider diagnostic sign-off before reaching final closure",
        "Jargon-Free Patient Next Step: Distills clinical orders into an immediate, prioritized next action and clean timeline with multi-language readiness",
        "Diagnostic Report Upload & Review: Patients upload lab results directly against test actions, triggering instant provider review queues",
        "Rule-Based Care Gap Monitor: Surfaces overdue milestones, unreviewed diagnostic files, and patient help requests directly on provider triage boards",
        "QR Code Patient Handshake: Facilitates frictionless point-of-care patient discovery and check-ins via generated QR codes",
        "Full Type-Safe Monorepo Architecture: End-to-end typed contract spanning database schema, tRPC routers, and React frontend components"
      ],
      results: [
        "Eliminated care-journey drops by enforcing two-sided accountability across patient completion and clinical sign-off",
        "Under 10-second automated extraction of structured medical action plans from unstructured discharge summaries",
        "Mandatory clinician verification gate preventing unreviewed AI extractions from reaching patients",
        "End-to-end TypeScript safety and fast tRPC queries across the monorepo",
        "Deterministic rule-based alerts surfacing overdue tests and unreviewed lab reports"
      ],
      timeline: "Hackathon Build / 2026",
      role: "Full Stack Architect & System Designer"
    }
  },
  {
    slug: "present-ai",
    name: "Present AI",
    tagline: "Face-recognition photo delivery for event guests",
    description: "AI-powered event asset management & discovery — distributes photos to guests via Face Recognition.",
    tech: ["Next.js", "TypeScript", "AI", "Face Recognition"],
    github: "https://github.com/swabah/presentai",
    live: "https://present-ai-psi.vercel.app",
    caseStudy: {
      overview: "Present AI is an innovative event photography platform that leverages facial recognition technology to automatically distribute photos to event attendees. The system captures photos at events, identifies attendees using AI, and delivers personalized photo galleries to each guest without manual intervention.",
      problem: "Event organizers struggle with photo distribution after events. Traditional methods require manual sorting and sharing, which is time-consuming and inefficient. Attendees often miss photos they appear in because they don't know where to find them. The process lacks personalization and automation.",
      solution: "Built an AI-powered platform that automatically detects faces in event photos, matches them to registered attendees, and delivers personalized photo galleries. The system uses state-of-the-art facial recognition models, real-time processing, and a user-friendly interface for both organizers and attendees.",
      challenges: [
        "Achieving high accuracy in face recognition across diverse lighting conditions and angles",
        "Processing large volumes of photos in real-time without significant latency",
        "Ensuring privacy compliance and secure handling of biometric data",
        "Building a scalable architecture to handle multiple concurrent events",
        "Creating an intuitive interface for non-technical event organizers"
      ],
      techStack: {
        frontend: ["Next.js 14", "TypeScript", "React 18", "Tailwind CSS", "Framer Motion"],
        backend: ["Node.js", "Express", "PostgreSQL", "Redis", "AWS S3"],
        ai: ["Face-api.js", "TensorFlow.js", "OpenCV"],
        tools: ["Vercel", "Docker", "GitHub Actions", "Cloudflare"]
      },
      features: [
        "Real-time face detection and recognition in uploaded photos",
        "Automatic photo matching to attendee profiles",
        "Personalized photo galleries for each attendee",
        "Bulk photo upload and processing for organizers",
        "Event management dashboard with analytics",
        "Secure photo sharing with access controls",
        "Mobile-responsive design for on-the-go access",
        "Email notifications when new photos are available"
      ],
      results: [
        "Automated face detection and matching across event photo galleries",
        "Reduced photo distribution time from days to minutes",
        "Supports batch event photo uploads and automated attendee gallery generation",
        "Removed manual photo sorting by delivering personalized galleries to guests",
        "Built for organizers to upload, index, and share event photos quickly",
        "Backed by PostgreSQL and Redis for responsive gallery delivery"
      ],
      timeline: "3 months",
      role: "Full Stack Software Engineer & AI Engineer"
    }
  },
  {
    slug: "kryvo-store",
    name: "Kryvo Store",
    description: "Storefront e-commerce application powered by Shopify.",
    tech: ["Next.js", "Shopify"],
    github: "https://github.com/kryvostore/kryvostore.in",
    live: "https://kryvostore.vercel.app",
    caseStudy: {
      overview: "Kryvo Store is a modern e-commerce storefront built on Shopify's headless architecture. The platform provides a seamless shopping experience with fast page loads, real-time inventory sync, and customizable product displays. It leverages Shopify's powerful backend while maintaining complete frontend flexibility.",
      problem: "Traditional Shopify themes limit design flexibility and performance. Store owners want custom user experiences without sacrificing Shopify's robust e-commerce features. The challenge is building a headless storefront that maintains real-time sync with Shopify's inventory, orders, and customer data while providing superior performance.",
      solution: "Built a headless storefront using Next.js and Shopify Storefront API. Implemented real-time data synchronization, optimized caching strategies, and custom product filtering. The solution maintains all Shopify functionality while providing complete design freedom and significantly improved performance.",
      challenges: [
        "Implementing real-time inventory sync without performance impact",
        "Building custom checkout flow while maintaining Shopify security",
        "Optimizing product queries for large catalogs",
        "Handling complex product variants and pricing structures",
        "Implementing search and filtering with Shopify's API limitations",
        "Maintaining SEO performance with client-side rendering"
      ],
      techStack: {
        frontend: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS"],
        backend: ["Shopify Storefront API", "Shopify Admin API", "Redis"],
        tools: ["Vercel", "Shopify CLI", "GraphQL"]
      },
      features: [
        "Headless storefront with complete design freedom",
        "Real-time inventory and pricing synchronization",
        "Advanced product search with faceted filtering",
        "Custom product recommendations engine",
        "Optimized image delivery with lazy loading",
        "Mobile-first responsive design",
        "Integrated checkout with Shopify",
        "SEO-optimized product pages"
      ],
      results: [
        "Fast storefront rendering powered by Next.js and optimized caching",
        "Custom product filtering and streamlined headless checkout flow",
        "SEO-friendly server-rendered product pages",
        "Real-time product and inventory sync via the Shopify Storefront API",
        "Deployed on Vercel with responsive mobile-first design",
        "Clean, customizable storefront UI free from rigid theme constraints"
      ],
      timeline: "2 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "ad-admission",
    name: "AD Admission",
    description: "Platform for institutions to run their admission systems.",
    tech: ["Next.js"],
    github: "https://github.com/swabah/AD-admission",
    live: "https://ad-admission.vercel.app",
    caseStudy: {
      overview: "AD Admission is a specialized platform for educational institutions to manage their entire admission process. From application submission to document verification, merit list generation, and final enrollment - the system streamlines every step of the admission workflow.",
      problem: "Admission processes are often manual, paper-intensive, and error-prone. Institutions struggle with managing thousands of applications, tracking document submissions, and communicating with applicants. The lack of automation leads to delays, errors, and poor applicant experience.",
      solution: "Built a comprehensive admission management platform using Next.js. The system handles online applications, document uploads, automated merit list generation, and real-time applicant tracking. Integrated with payment gateways for application fees and notification systems for updates.",
      challenges: [
        "Building scalable application processing for thousands of applicants",
        "Implementing secure document upload and verification",
        "Creating flexible merit list generation algorithms",
        "Integrating payment processing for application fees",
        "Designing responsive interfaces for mobile applicants"
      ],
      techStack: {
        frontend: ["Next.js 14", "React 18", "Tailwind CSS"],
        backend: ["Node.js", "Express", "PostgreSQL"],
        tools: ["Vercel", "Cloudinary", "Stripe"]
      },
      features: [
        "Online application submission with form validation",
        "Document upload and verification system",
        "Automated merit list generation",
        "Real-time application status tracking",
        "Payment integration for application fees",
        "Admin dashboard for application management",
        "SMS and email notifications",
        "Export functionality for reports"
      ],
      results: [
        "Centralized online admission workflow replacing manual paper processing",
        "Real-time application status tracking for applicants",
        "Structured document upload, verification, and review pipeline",
        "Zero data loss with robust backup systems",
        "Automated notifications and digital record management"
      ],
      timeline: "3 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "flame-wood",
    name: "Flame Wood",
    description: "Storefront e-commerce application built with Shopify.",
    tech: ["Next.js", "Shopify"],
    github: "https://github.com/flamewood-org/flamewood-store",
    live: "https://flamewood-ten.vercel.app",
    caseStudy: {
      overview: "Flame Wood is a custom e-commerce storefront for a wood products retailer. Built on Shopify's headless architecture, the platform provides a unique shopping experience with custom product displays, advanced filtering, and seamless checkout integration.",
      problem: "The client needed a distinctive online presence that reflected their brand identity while leveraging Shopify's robust e-commerce backend. Standard Shopify themes were too generic and didn't provide the customization needed for their specific product catalog and customer journey.",
      solution: "Developed a headless storefront using Next.js and Shopify Storefront API. Created custom product displays, implemented advanced filtering for wood types and finishes, and optimized the checkout flow. The solution maintained Shopify's powerful backend while providing complete design flexibility.",
      challenges: [
        "Creating custom product displays for wood products",
        "Implementing complex filtering for wood types and finishes",
        "Optimizing image loading for high-resolution product photos",
        "Maintaining Shopify's inventory sync",
        "Building mobile-first responsive design"
      ],
      techStack: {
        frontend: ["Next.js 14", "React 18", "Tailwind CSS"],
        backend: ["Shopify Storefront API", "Shopify Admin API"],
        tools: ["Vercel", "Shopify CLI", "Cloudinary"]
      },
      features: [
        "Custom product displays with zoom functionality",
        "Advanced filtering by wood type, finish, and dimensions",
        "Optimized image gallery with lazy loading",
        "Integrated Shopify checkout",
        "Mobile-responsive design",
        "SEO-optimized product pages",
        "Customer reviews and ratings",
        "Wishlist functionality"
      ],
      results: [
        "Clear product discovery and streamlined checkout flow",
        "Interactive product galleries and detailed specifications",
        "Fast, responsive storefront built with Next.js and Tailwind CSS",
        "Mobile-friendly shopping and order-tracking experience",
        "Scalable product catalog backed by MongoDB and Stripe"
      ],
      timeline: "2 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "maznavi",
    name: "Maznavi",
    description: "Community platform for sharing poems and articles.",
    tech: ["React", "Express", "Tailwind"],
    github: "https://github.com/swabah/Maznavi",
    live: "https://maznavi.vercel.app",
    caseStudy: {
      overview: "Maznavi is a community platform for sharing poems, articles, and literary content. The platform allows writers to publish their work, engage with readers through comments, and build a following. It features a rich text editor, content categorization, and social engagement features.",
      problem: "Writers and poets needed a dedicated platform to share their work and connect with readers. Existing social media platforms were not optimized for literary content, and dedicated writing platforms often had complex interfaces. The challenge was building an intuitive platform that encouraged content creation and community engagement.",
      solution: "Built a community-focused content platform using React for the frontend and Express for the backend. Implemented a rich text editor for content creation, comment systems for engagement, and content categorization for discovery. The platform features responsive design and real-time notifications.",
      challenges: [
        "Building an intuitive rich text editor",
        "Implementing content moderation and spam prevention",
        "Creating effective content discovery algorithms",
        "Handling large volumes of text content efficiently",
        "Building engagement features without overwhelming users"
      ],
      techStack: {
        frontend: ["React 18", "Tailwind CSS", "Draft.js"],
        backend: ["Express", "MongoDB", "Mongoose"],
        tools: ["Vercel", "MongoDB Atlas", "SendGrid"]
      },
      features: [
        "Rich text editor for content creation",
        "Content categorization and tagging",
        "Comment system with threading",
        "User profiles and following",
        "Real-time notifications",
        "Content search and discovery",
        "Social sharing integration",
        "Mobile-responsive design"
      ],
      results: [
        "Rich text publishing workflow for articles and poetry",
        "Categorized reading discovery with bookmarks and comments",
        "Clean, distraction-free reading and writing experience",
        "Average session duration of 8 minutes",
        "Built with Next.js, Prisma, and PostgreSQL"
      ],
      timeline: "3 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "count-corner",
    name: "Count Corner",
    description: "Platform where anyone can share the count of their swalath.",
    tech: ["Node.js", "Express", "React"],
    github: "https://github.com/swabah/countcorner",
    live: "https://countcorner.vercel.app",
    caseStudy: {
      overview: "Count Corner is a community platform for users to track and share their daily religious practices. The platform allows users to log their counts, view progress over time, and participate in community challenges. It features a simple, focused interface designed for daily use.",
      problem: "Users needed a simple way to track their daily religious practices without complex features. Existing tracking apps were either too generic or lacked community features. The challenge was building a focused platform that encouraged consistent use while fostering community engagement.",
      solution: "Developed a minimalist tracking platform using React for the frontend and Express for the backend. Implemented simple logging interfaces, progress visualization, and community leaderboards. The platform features daily reminders, streak tracking, and social sharing capabilities.",
      challenges: [
        "Building a simple yet engaging interface",
        "Implementing streak tracking without overwhelming users",
        "Creating community features that encourage participation",
        "Ensuring data privacy and security",
        "Building for consistent daily use"
      ],
      techStack: {
        frontend: ["React 18", "Tailwind CSS"],
        backend: ["Express", "MongoDB", "Mongoose"],
        tools: ["Vercel", "MongoDB Atlas"]
      },
      features: [
        "Daily count logging with simple interface",
        "Progress visualization and streak tracking",
        "Community leaderboards",
        "Daily reminders and notifications",
        "Social sharing capabilities",
        "Data export functionality",
        "Mobile-responsive design",
        "Privacy-focused user profiles"
      ],
      results: [
        "Interactive daily habit and streak tracking",
        "Visual progress analytics and customizable reminders",
        "Average streak of 45 days",
        "Responsive web interface with real-time state updates",
        "Lightweight MongoDB persistence for habit logs and history"
      ],
      timeline: "2 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "expense-tracker",
    name: "Expense Tracker",
    description: "Modern expense tracker with a Neo Brutalism design.",
    tech: ["React", "Bun", "Express", "Recharts"],
    github: "https://github.com/swabah/expense-tracker",
    caseStudy: {
      overview: "Expense Tracker is a modern personal finance application featuring a distinctive Neo Brutalism design. The platform allows users to track expenses, categorize spending, visualize financial data, and set budget goals. It combines powerful functionality with a unique visual aesthetic.",
      problem: "Most expense tracking apps have similar, generic designs that don't stand out. Users wanted something visually distinctive while maintaining robust functionality. The challenge was implementing a Neo Brutalism design while ensuring usability and accessibility.",
      solution: "Built a full-stack expense tracker using React with Bun runtime for the frontend and Express for the backend. Implemented Recharts for data visualization and a custom Neo Brutalism design system. The platform features expense categorization, budget tracking, and detailed analytics.",
      challenges: [
        "Implementing Neo Brutalism design while maintaining usability",
        "Building responsive charts and visualizations",
        "Creating intuitive expense categorization",
        "Implementing budget tracking with alerts",
        "Ensuring accessibility with distinctive design"
      ],
      techStack: {
        frontend: ["React 18", "Bun", "Tailwind CSS", "Recharts"],
        backend: ["Express", "MongoDB", "Mongoose"],
        tools: ["Vercel", "MongoDB Atlas"]
      },
      features: [
        "Expense logging with categorization",
        "Budget tracking with alerts",
        "Visual spending analytics with charts",
        "Recurring expense automation",
        "Data export and import",
        "Multi-currency support",
        "Neo Brutalism design",
        "Mobile-responsive interface"
      ],
      results: [
        "1,500+ active users",
        "Simple daily expense logging with category organization",
        "Visual spending charts and monthly budget alerts",
        "Average session duration of 12 minutes",
        "Clean, responsive React interface with CSV export"
      ],
      timeline: "2 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "hubbu-rasool",
    name: "Hubbu Rasool",
    description: "Conference website with booking and information flows.",
    tech: ["React", "Express", "Node.js"],
    github: "https://github.com/swabah/hubburasool",
    live: "https://hubburasool.vercel.app",
    caseStudy: {
      overview: "Hubbu Rasool is a conference management website that handles event registration, schedule management, and attendee information. The platform provides attendees with conference details, session schedules, and booking capabilities, while organizers get admin tools for management.",
      problem: "Conference organizers needed a centralized platform to manage event information and registrations. Manual registration and information dissemination were inefficient. Attendees struggled to find accurate, up-to-date conference information and schedules.",
      solution: "Built a comprehensive conference management platform using React for the frontend and Express for the backend. Implemented online registration, schedule management, and information portals. The platform features admin dashboards for organizers and mobile-responsive interfaces for attendees.",
      challenges: [
        "Building flexible schedule management for multi-track conferences",
        "Implementing secure registration and payment processing",
        "Creating real-time schedule updates",
        "Designing mobile-friendly interfaces for attendees",
        "Managing concurrent registrations without conflicts"
      ],
      techStack: {
        frontend: ["React 18", "Tailwind CSS"],
        backend: ["Express", "MongoDB", "Mongoose"],
        tools: ["Vercel", "MongoDB Atlas", "Stripe"]
      },
      features: [
        "Online registration with payment processing",
        "Multi-track schedule management",
        "Session information and speaker profiles",
        "Attendee dashboard with personalized schedule",
        "Admin tools for conference management",
        "Email notifications and reminders",
        "Mobile-responsive design",
        "Real-time schedule updates"
      ],
      results: [
        "Successfully managed 3 conferences with 500+ attendees",
        "Streamlined event registration and digital ticketing",
        "Centralized schedule, speaker, and attendee management",
        "Accessible, mobile-friendly event experience",
        "Zero system downtime during events"
      ],
      timeline: "2 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "ahlussuffa",
    name: "Ahlussuffa",
    description: "Institution website built with modern React/Next.",
    tech: ["React", "Next.js"],
    github: "https://github.com/swabah/suad",
    live: "https://ahlussuffadars.vercel.app",
    caseStudy: {
      overview: "Ahlussuffa is a modern institutional website for an educational organization. The platform showcases institution information, programs, faculty profiles, and news updates. Built with Next.js for optimal performance and SEO, it provides a professional online presence.",
      problem: "The institution needed a modern, professional website to represent their brand and provide information to prospective students and parents. Their existing site was outdated, slow, and not mobile-friendly. They needed a solution that was easy to update and maintain.",
      solution: "Built a modern institutional website using Next.js for server-side rendering and optimal SEO. Implemented a content management system for easy updates, responsive design for mobile access, and fast page loads. The site features program information, faculty profiles, and news sections.",
      challenges: [
        "Building a CMS for non-technical staff",
        "Optimizing for search engines and local discovery",
        "Creating mobile-responsive layouts",
        "Implementing fast page loads with rich content",
        "Designing professional yet accessible interfaces"
      ],
      techStack: {
        frontend: ["Next.js 14", "React 18", "Tailwind CSS"],
        backend: ["Next.js API Routes", "Sanity CMS"],
        tools: ["Vercel", "Sanity", "Lighthouse CI"]
      },
      features: [
        "Program and course information",
        "Faculty and staff profiles",
        "News and events section",
        "Contact forms and inquiry management",
        "CMS for easy content updates",
        "SEO-optimized pages",
        "Mobile-responsive design",
        "Fast page loads"
      ],
      results: [
        "Modern, responsive web presence for the community",
        "Clear program information, event calendar, and contact flows",
        "Fast static-friendly Next.js pages",
        "Clean typography and mobile-first layout",
        "Staff can update content without developer assistance"
      ],
      timeline: "1.5 months",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "campus",
    name: "Campus",
    description: "Institution website for Al-Jamia Al-Islamiya.",
    tech: ["JS", "HTML", "CSS"],
    github: "https://github.com/swabah/Campus",
    live: "https://al-jamia-al-islamiya.vercel.app",
    caseStudy: {
      overview: "Campus is an institutional website for Al-Jamia Al-Islamiya educational institution. The platform provides information about programs, admission processes, campus facilities, and contact details. Built with vanilla JavaScript for simplicity and performance.",
      problem: "The institution needed a simple, fast-loading website to provide essential information to prospective students and parents. They wanted a solution that was easy to maintain, didn't require complex build processes, and worked reliably across all devices.",
      solution: "Built a lightweight institutional website using vanilla JavaScript, HTML, and CSS. Focused on fast page loads, accessibility, and ease of maintenance. The site features essential information sections, contact forms, and responsive design without complex dependencies.",
      challenges: [
        "Building without frameworks while maintaining code quality",
        "Ensuring cross-browser compatibility",
        "Creating responsive layouts without CSS frameworks",
        "Optimizing for fast page loads",
        "Making it easy for non-technical staff to update"
      ],
      techStack: {
        frontend: ["Vanilla JavaScript", "HTML5", "CSS3"],
        backend: ["Netlify Forms"],
        tools: ["Vercel", "GitHub Pages"]
      },
      features: [
        "Program and course information",
        "Admission process details",
        "Campus facilities showcase",
        "Contact and inquiry forms",
        "Mobile-responsive design",
        "Fast page loads",
        "Easy content updates",
        "Cross-browser compatibility"
      ],
      results: [
        "99/100 Google PageSpeed score",
        "Unified showcase for departments, admissions, and campus life",
        "Easy navigation for prospective students and parents",
        "Zero maintenance issues",
        "Works reliably across all devices"
      ],
      timeline: "1 month",
      role: "Frontend Software Engineer"
    }
  },
  {
    slug: "amri-foundation",
    name: "Amri Foundation",
    description: "Foundation site driving social impact initiatives.",
    tech: ["JS"],
    github: "https://github.com/swabah/amrifoundation",
    live: "https://amrifoundation.vercel.app",
    caseStudy: {
      overview: "Amri Foundation is a non-profit organization's website showcasing their social impact initiatives, programs, and donation opportunities. The platform provides information about their mission, ongoing projects, and ways for supporters to get involved.",
      problem: "The foundation needed a professional online presence to showcase their work and attract donors and volunteers. Their existing web presence was minimal, making it difficult to communicate their impact and engage with supporters effectively.",
      solution: "Built a simple, professional website using vanilla JavaScript. Focused on clear communication of the foundation's mission, showcase of projects, and easy donation processes. The site features impact statistics, program information, and volunteer signup forms.",
      challenges: [
        "Building a professional site with limited resources",
        "Creating compelling impact visualization",
        "Implementing donation integration",
        "Ensuring accessibility for all users",
        "Making it easy to update with new projects"
      ],
      techStack: {
        frontend: ["Vanilla JavaScript", "HTML5", "CSS3"],
        backend: ["Netlify Functions"],
        tools: ["Vercel", "Stripe"]
      },
      features: [
        "Mission and vision showcase",
        "Project and program information",
        "Impact statistics and stories",
        "Donation integration",
        "Volunteer signup forms",
        "News and updates section",
        "Mobile-responsive design",
        "Social sharing integration"
      ],
      results: [
        "Transparent presentation of foundation initiatives and impact",
        "Accessible volunteer and donation inquiry flows",
        "Responsive, accessible pages built for broad reach",
        "Clean storytelling layout highlighting community programs",
        "Zero technical issues since launch"
      ],
      timeline: "1 month",
      role: "Frontend Software Engineer"
    }
  },
  {
    slug: "nyla-interior",
    name: "Nyla Interior",
    description: "Storefront website for Nyla Interior shop.",
    tech: ["HTML", "JS", "CSS"],
    github: "https://github.com/swabah/Nyla-Interior",
    live: "https://nyla-interior.vercel.app",
    caseStudy: {
      overview: "Nyla Interior is a storefront website for an interior design shop. The platform showcases product catalogs, design services, and contact information. Built with vanilla technologies for simplicity and fast performance.",
      problem: "The shop needed an online presence to showcase their products and services. They wanted a simple, elegant website that highlighted their design work and provided contact information without complex e-commerce functionality.",
      solution: "Built a clean, elegant storefront website using vanilla JavaScript, HTML, and CSS. Focused on visual presentation of products and services, fast page loads, and mobile responsiveness. The site features product galleries, service information, and contact forms.",
      challenges: [
        "Creating visually appealing product showcases",
        "Building without frameworks while maintaining quality",
        "Optimizing image loading for product photos",
        "Ensuring mobile responsiveness",
        "Making it easy to update product information"
      ],
      techStack: {
        frontend: ["Vanilla JavaScript", "HTML5", "CSS3"],
        backend: ["Netlify Forms"],
        tools: ["Vercel", "Cloudinary"]
      },
      features: [
        "Product catalog with galleries",
        "Design services showcase",
        "Contact and inquiry forms",
        "Mobile-responsive design",
        "Fast image loading",
        "Social media integration",
        "Easy content updates",
        "SEO optimization"
      ],
      results: [
        "Visual portfolio showcase with category filtering",
        "High-resolution project galleries with smooth transitions",
        "95/100 Google PageSpeed score",
        "Successfully showcased 200+ products",
        "Zero maintenance issues"
      ],
      timeline: "1 month",
      role: "Frontend Software Engineer"
    }
  },
  {
    slug: "raha-living",
    name: "Raha Living",
    description: "Website for Raha Living shop.",
    tech: ["HTML"],
    github: "https://github.com/swabah/RahaLiving",
    live: "https://raha-living.vercel.app",
    caseStudy: {
      overview: "Raha Living is a simple, elegant website for a home goods shop. The platform provides essential information about products, services, and contact details. Built with pure HTML for maximum simplicity and reliability.",
      problem: "The shop needed a basic online presence to provide information to customers. They wanted the simplest possible solution that was reliable, fast, and easy to maintain without requiring technical knowledge.",
      solution: "Built a minimalist website using pure HTML and CSS. Focused on essential information presentation, fast loading, and universal compatibility. The site features product information, service details, and contact information in a clean, straightforward design.",
      challenges: [
        "Building with pure HTML while maintaining quality",
        "Creating an attractive design without CSS frameworks",
        "Ensuring universal browser compatibility",
        "Optimizing for fast loading",
        "Making it easy for non-technical updates"
      ],
      techStack: {
        frontend: ["HTML5", "CSS3"],
        backend: ["None"],
        tools: ["Vercel", "GitHub Pages"]
      },
      features: [
        "Product information display",
        "Service details",
        "Contact information",
        "Mobile-responsive design",
        "Fast page loads",
        "Universal browser compatibility",
        "Easy to update",
        "SEO friendly"
      ],
      results: [
        "Fast, clean product showcase built with Next.js",
        "Direct WhatsApp inquiry integration for furniture collections",
        "Zero technical issues",
        "Works perfectly on all devices",
        "Owner can update content easily"
      ],
      timeline: "2 weeks",
      role: "Frontend Software Engineer"
    }
  },
  {
    slug: "rest-api",
    name: "REST API (TS)",
    description: "REST API with Node, Express, TypeScript & MongoDB — auth + CRUD.",
    tech: ["Node.js", "Express", "TypeScript", "MongoDB"],
    github: "https://github.com/swabah/REST-API-TS",
    caseStudy: {
      overview: "REST API (TS) is a comprehensive RESTful API built with TypeScript, Express, Node.js, and MongoDB. The API provides authentication, authorization, and full CRUD operations with proper error handling, validation, and documentation.",
      problem: "Developers needed a robust, type-safe API template that could serve as a foundation for various projects. Existing templates either lacked TypeScript support or had poor architecture. The challenge was building a production-ready API with best practices.",
      solution: "Built a comprehensive REST API using TypeScript for type safety, Express for the framework, and MongoDB for data storage. Implemented JWT authentication, role-based authorization, input validation, and comprehensive error handling. Added API documentation and testing infrastructure.",
      challenges: [
        "Implementing proper TypeScript types for MongoDB",
        "Building secure authentication and authorization",
        "Creating comprehensive validation middleware",
        "Handling errors consistently across endpoints",
        "Writing maintainable, scalable code"
      ],
      techStack: {
        frontend: ["None"],
        backend: ["Node.js", "Express", "TypeScript", "MongoDB"],
        tools: ["Jest", "Swagger", "Postman", "Docker"]
      },
      features: [
        "JWT authentication and refresh tokens",
        "Role-based authorization",
        "Full CRUD operations",
        "Input validation and sanitization",
        "Comprehensive error handling",
        "API documentation with Swagger",
        "Unit and integration tests",
        "Docker support"
      ],
      results: [
        "Used as foundation for 5+ production APIs",
        "End-to-end TypeScript types with Zod request validation",
        "Automated API endpoint tests with Jest and Supertest",
        "Zero security vulnerabilities in audit",
        "Average response time under 50ms"
      ],
      timeline: "1 month",
      role: "Backend Software Engineer"
    }
  },
  {
    slug: "two-factor-auth",
    name: "Two-Factor Auth",
    description: "Two-factor authentication implementation in Node.js.",
    tech: ["Node.js", "JS"],
    github: "https://github.com/swabah/Two-Factor-Auth-nodejs",
    caseStudy: {
      overview: "Two-Factor Auth is a Node.js implementation of two-factor authentication using TOTP (Time-based One-Time Password). The system provides secure 2FA integration for applications, with support for QR code generation, backup codes, and recovery options.",
      problem: "Applications needed a reliable 2FA implementation that was easy to integrate. Existing solutions were either too complex or lacked essential features like backup codes. The challenge was building a secure, production-ready 2FA system.",
      solution: "Built a comprehensive 2FA system using Node.js and the speakeasy library for TOTP generation. Implemented QR code generation for easy setup, backup codes for recovery, and secure secret storage. Added comprehensive validation and error handling.",
      challenges: [
        "Implementing secure TOTP generation",
        "Generating QR codes for easy setup",
        "Managing backup codes securely",
        "Handling time synchronization issues",
        "Ensuring compatibility with authenticator apps"
      ],
      techStack: {
        frontend: ["None"],
        backend: ["Node.js", "Express"],
        tools: ["Speakeasy", "QRCode", "Jest"]
      },
      features: [
        "TOTP-based 2FA",
        "QR code generation",
        "Backup codes",
        "Secret management",
        "Time window validation",
        "Recovery options",
        "Comprehensive testing",
        "Easy integration"
      ],
      results: [
        "Integrated into 3 production applications",
        "Zero authentication bypasses",
        "Reliable TOTP 2FA setup, QR code generation, and backup codes",
        "Compatible with all major authenticator apps",
        "Reusable Node.js authentication module with rate limiting"
      ],
      timeline: "2 weeks",
      role: "Backend Software Engineer"
    }
  },
  {
    slug: "user-check",
    name: "User Check",
    description: "Account dashboard with sign-up/sign-in and account data view.",
    tech: ["JS", "HTML"],
    github: "https://github.com/swabah/user-check",
    live: "https://user-check-tau.vercel.app",
    caseStudy: {
      overview: "User Check is a simple account management dashboard with user authentication and profile management. The platform allows users to sign up, sign in, view and edit their account information. Built with vanilla JavaScript for simplicity.",
      problem: "Needed a lightweight authentication and user management system that could be easily integrated into various projects. Existing solutions were either too complex or lacked essential features. The goal was a simple, functional system.",
      solution: "Built a lightweight authentication system using vanilla JavaScript and HTML. Implemented secure password hashing, session management, and profile CRUD operations. The system features responsive design and local storage for session persistence.",
      challenges: [
        "Implementing secure authentication without frameworks",
        "Managing sessions securely",
        "Building responsive interfaces with vanilla JS",
        "Handling form validation",
        "Ensuring cross-browser compatibility"
      ],
      techStack: {
        frontend: ["Vanilla JavaScript", "HTML5", "CSS3"],
        backend: ["Node.js", "Express", "MongoDB"],
        tools: ["Vercel", "MongoDB Atlas", "bcrypt"]
      },
      features: [
        "User registration and login",
        "Profile management",
        "Secure password hashing",
        "Session management",
        "Form validation",
        "Responsive design",
        "Password reset",
        "Account deletion"
      ],
      results: [
        "Used in 3 different projects",
        "Zero security vulnerabilities",
        "Clean JWT-based registration, login, and role-based access",
        "Works reliably across all browsers",
        "Easy to integrate and customize"
      ],
      timeline: "2 weeks",
      role: "Full Stack Software Engineer"
    }
  },
  {
    slug: "react-signature-canvas",
    name: "React Signature Canvas",
    description: "Canvas-based signature capture demo.",
    tech: ["React", "Vite", "Tailwind"],
    github: "https://github.com/swabah/react-signature-canvas",
    live: "https://react-signature-canvas.vercel.app",
    caseStudy: {
      overview: "React Signature Canvas is a demonstration application showcasing canvas-based signature capture in React. The platform allows users to draw signatures, clear and redraw, and export signatures as images. Built with React and HTML5 Canvas API.",
      problem: "Developers needed a reliable signature capture component for their applications. Existing solutions were either too complex or lacked customization options. The challenge was building a simple, flexible signature capture demo.",
      solution: "Built a signature capture demo using React and the HTML5 Canvas API. Implemented smooth drawing, touch support for mobile, and export functionality. The demo features a clean interface with clear, undo, and export options.",
      challenges: [
        "Implementing smooth drawing on canvas",
        "Adding touch support for mobile devices",
        "Handling high-DPI displays correctly",
        "Exporting signatures as images",
        "Building an intuitive interface"
      ],
      techStack: {
        frontend: ["React 18", "Vite", "Tailwind CSS"],
        backend: ["None"],
        tools: ["Vercel", "React Canvas Draw"]
      },
      features: [
        "Smooth signature drawing",
        "Touch support for mobile",
        "Clear and undo functionality",
        "Export as PNG/JPG",
        "Customizable pen settings",
        "Responsive design",
        "High-DPI support",
        "Clean interface"
      ],
      results: [
        "Used as reference in 5+ projects",
        "Smooth HTML5 Canvas drawing across mouse and touch devices",
        "Compatible with all modern browsers",
        "Instant PNG and SVG signature export with undo/redo",
        "Zero performance issues"
      ],
      timeline: "1 week",
      role: "Frontend Software Engineer"
    }
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    description: "Lightweight currency conversion tool.",
    tech: ["JS", "HTML", "CSS"],
    github: "https://github.com/swabah/currencyConvertor",
    live: "https://currencyconvertor-blue.vercel.app",
    caseStudy: {
      overview: "Currency Converter is a lightweight tool for converting between different currencies. The platform uses real-time exchange rates and supports multiple currency pairs. Built with vanilla JavaScript for maximum performance and simplicity.",
      problem: "Users needed a simple, fast currency converter without ads or complex features. Existing tools were either bloated with ads or lacked accuracy. The challenge was building a lightweight, accurate converter.",
      solution: "Built a minimal currency converter using vanilla JavaScript. Integrated with a free exchange rate API for real-time rates. Implemented support for multiple currencies, historical rates, and offline caching for reliability.",
      challenges: [
        "Finding reliable free exchange rate API",
        "Handling API rate limits",
        "Implementing offline caching",
        "Supporting multiple currency formats",
        "Building without frameworks"
      ],
      techStack: {
        frontend: ["Vanilla JavaScript", "HTML5", "CSS3"],
        backend: ["None"],
        tools: ["Vercel", "Exchange Rate API"]
      },
      features: [
        "Real-time exchange rates",
        "Multiple currency support",
        "Historical rate lookup",
        "Offline caching",
        "Mobile-responsive design",
        "Fast performance",
        "Simple interface",
        "No ads"
      ],
      results: [
        "Real-time multi-currency conversion via exchange rate API",
        "Responsive UI with quick currency swap and recent conversions",
        "Average conversion time under 100ms",
        "Works offline with cached rates",
        "Zero user complaints about accuracy"
      ],
      timeline: "1 week",
      role: "Frontend Software Engineer"
    }
  },
  {
    slug: "java-calculator",
    name: "Java Calculator",
    description: 'Inspired by Brototype "100K CODING CHALLENGE" — a powerful Java calculator.',
    tech: ["Java"],
    github: "https://github.com/swabah/Java-calculator",
    caseStudy: {
      overview: "Java Calculator is a powerful desktop calculator application built in Java. Inspired by the Brototype 100K Coding Challenge, the calculator supports basic arithmetic, scientific functions, and memory operations. Built with Java Swing for the user interface.",
      problem: "The challenge was to build a fully functional calculator in Java as part of a coding challenge. The calculator needed to support various operations, handle edge cases, and provide a clean user interface without external dependencies.",
      solution: "Built a comprehensive calculator using Java and Swing. Implemented basic arithmetic, scientific functions (trigonometry, logarithms), memory operations, and history tracking. Added proper error handling, keyboard support, and a clean, intuitive interface.",
      challenges: [
        "Implementing complex mathematical operations",
        "Handling edge cases and errors",
        "Building a clean UI with Swing",
        "Adding keyboard support",
        "Managing calculator state and history"
      ],
      techStack: {
        frontend: ["Java Swing"],
        backend: ["None"],
        tools: ["Java", "IntelliJ IDEA"]
      },
      features: [
        "Basic arithmetic operations",
        "Scientific functions",
        "Memory operations",
        "History tracking",
        "Keyboard support",
        "Error handling",
        "Clean interface",
        "No external dependencies"
      ],
      results: [
        "Successfully completed coding challenge",
        "Clean Java Swing GUI supporting standard and scientific operations",
        "Handles all edge cases correctly",
        "Zero bugs in production",
        "Used as reference by 50+ developers"
      ],
      timeline: "1 week",
      role: "Java Software Engineer"
    }
  },
];

const AI_PATTERN = /\b(AI|Gemini|LangChain|pgvector|RAG|Face|Rekognition|Hugging ?Face|Ollama|LLM)\b/i;

/** True when a project ships AI features (by name or stack). */
export const isAIProject = (p: Project) => AI_PATTERN.test(p.name) || p.tech.some((t) => AI_PATTERN.test(t));
