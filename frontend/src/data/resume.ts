import { ResumeData } from '@/types';

export const RESUME_DATA: ResumeData = {
  name: "Vrund Upadhyay",
  role: "Full-Stack Developer (React / Node.js / TypeScript)",
  headline: "I build systems that think, scale, and ship.",
  subheadline: "Full-Stack Developer · ~1 Yr Production Experience · B.Tech AI & ML (2026) · 5 Interns Mentored",
  summary: "Full-Stack Developer (B.Tech AI & ML, 2026) with about a year of production experience building web, mobile, and backend systems with React, Node.js, TypeScript, PostgreSQL, MongoDB, and Redis. Delivered marketplace and AI support platforms with REST and GraphQL API development, microservices, CI/CD pipelines, and cloud deployment (AWS, Docker, Kubernetes). Supported a pilot with 200 users and 5 partners with zero downtime; mentored 5 interns.",
  location: "Ahmedabad, India (Open to Remote)",
  education: "B.Tech AI & ML, Silver Oak University (2022 – 2026, Graduated Jun 2026)",
  contact: {
    email: "vrundupadhyay1103@gmail.com",
    phone: "+91 99788 03941",
    github: "https://github.com/Vrund-11",
    linkedin: "https://www.linkedin.com/in/vrund-upadhyay"
  },
  stats: [
    { value: "~1 yr", label: "Production", sublabel: "Experience" },
    { value: "6+", label: "Production", sublabel: "Projects Shipped" },
    { value: "300+", label: "API Endpoints", sublabel: "REST & GraphQL" },
    { value: "60+", label: "DB Models", sublabel: "& Tables Designed" },
    { value: "5", label: "Interns", sublabel: "Mentored" }
  ],
  aboutHeading: "Engineer. Builder. Systems Thinker.",
  aboutBody: "I don't just write code — I architect systems.\n\nBefore a single line of code is written, I define the product: what it does, who uses it, how data flows, where it scales, and what breaks under load. I write PRDs, app flows, and technical specs, then build them end to end — backend to frontend, database to cloud deployment.\n\nMy work spans full-stack web, cross-platform mobile (Expo React Native), microservices, real-time systems (Socket.IO, SSE, BullMQ), geospatial dispatch (PostGIS), financial ledgers (Razorpay), and AI/ML pipelines (Gemini, BERT, FastAPI, pgvector).\n\nCurrently working as a Full-Stack Developer at Clenzey, where I built a PostGIS dispatch engine, a guarded booking state machine (70+ Vitest tests), Socket.IO live tracking, Razorpay + BullMQ payroll, and AWS ECS/GitHub Actions CI/CD — supporting a 200-user, 5-partner pilot with zero downtime. Previously built production systems at Canovet (monorepo, 25+ Prisma models, append-only ledger), Hubbl (Remote community platform), and co-founded EaseTech4 (3 paid AI desktop apps and client websites).\n\nOutside work, I shipped SupportPilot (6 containerised services, GraphQL + DataLoader, 658+ tests, Kubernetes CI/CD) and Poshtik Aahar (Turborepo restaurant OS with 172 endpoints and SSE kitchen display). I've mentored 5 interns across engineering and testing.",
  techStackGroups: [
    {
      name: "Backend & APIs",
      items: ["Node.js", "Express 5", "Hono.js", "FastAPI", "TypeScript", "Python", "REST", "GraphQL (Apollo)", "Socket.IO", "SSE", "BullMQ", "Prisma ORM", "Zod", "Swagger", "Microservices"]
    },
    {
      name: "Frontend & Mobile",
      items: ["React 19", "Next.js 14", "React Native (Expo)", "Tailwind CSS", "TanStack Query", "TanStack Router", "Zustand", "Radix UI", "GSAP", "Three.js"]
    },
    {
      name: "Databases & Caching",
      items: ["PostgreSQL", "PostGIS", "pgvector", "MongoDB", "Mongoose", "Redis", "Supabase", "Cloudflare R2"]
    },
    {
      name: "Cloud, DevOps & CI/CD",
      items: ["AWS (S3, ECS)", "Docker", "docker-compose", "Kubernetes", "GitHub Actions", "Turborepo", "Vercel", "Render", "Cloudflare Workers", "Git & GitHub"]
    },
    {
      name: "Testing & Performance",
      items: ["Vitest", "Playwright", "Cypress", "Supertest", "Newman", "pytest", "k6 Load Testing", "Performance Optimization"]
    },
    {
      name: "Auth, Payments & AI",
      items: ["JWT", "4-Tier RBAC", "CSRF & Rate Limiting", "Razorpay", "FCM Push", "Gemini API", "OpenAI API", "OpenRouter (Mistral)", "BERT", "scikit-learn", "VAPI", "n8n"]
    }
  ],
  experiences: [
    {
      id: "clenzey",
      company: "Clenzey",
      role: "Full-Stack Developer",
      period: "Sep 2026 – Present · Ahmedabad, IN",
      tag: "Current Role",
      description: "Built a zone-based dispatch engine using PostGIS spatial queries and BullMQ queues with configurable retry and expiry plus an admin override path. Implemented an explicit booking state machine with guarded transitions backed by 70+ Vitest unit and integration tests. Built real-time Socket.IO partner location/status tracking, FCM push notifications, an ETA service, Razorpay payments, and a BullMQ payroll worker for dispute-aware settlements with audit trails. Containerised services with Docker/docker-compose (separate PostGIS image), defined AWS ECS task definitions, set up GitHub Actions CI/CD (lint, type-check, test, deploy), implemented 4-tier RBAC (Finance, Ops, Support, SuperAdmin) with Redis rate limiting, Zod validation, Swagger docs, and Playwright E2E specs, fixed cancellation matching/reassignment bugs, and supported a 200-user, 5-partner pilot with zero downtime.",
      chips: ["PostGIS + BullMQ", "70+ Vitest Tests", "Socket.IO + FCM", "Razorpay Payroll", "AWS ECS + Docker", "4-Tier RBAC", "200 Users · 0 Downtime"]
    },
    {
      id: "canovet",
      company: "Canovet",
      role: "Full-Stack Developer Intern",
      period: "Jan 2026 – Sep 2026 · Ahmedabad, IN",
      tag: "Internship",
      description: "Built the platform as a monorepo (Express 5, TypeScript, Prisma/PostgreSQL with 25+ models, Next.js web, two Expo React Native apps) with shared type and HTTP-client packages, delivering one codebase for customer, partner, and admin experiences. Designed ranked partner dispatch with booking offers and a database-level @@unique([bookingId, partnerId]) constraint preventing double-assignment without distributed locks. Built an append-only financial ledger (integer paise, balances derived by SUM) and idempotent Razorpay webhooks using unique payment IDs. Added Redis session caching, rate-limited OTP verification, JWT refresh rotation, AWS S3 presigned uploads for partner KYC documents, and 40+ composite indexes. Mentored 3 interns on test-case design, bug reports, and defect triage before release.",
      chips: ["Monorepo (Web + 2 Mobile)", "25+ Prisma Models", "Append-Only Ledger", "Idempotent Webhooks", "AWS S3 KYC", "40+ Indexes", "3 Interns Mentored"]
    },
    {
      id: "hubbl-exp",
      company: "Hubbl",
      role: "Full-Stack Engineer Intern (Part-time)",
      period: "Jul 2026 – Aug 2026 · Remote",
      tag: "Part-time · Remote",
      description: "Built Hubbl with a React 19 + Vite frontend, Express 5 API, and Prisma/PostgreSQL (Supabase), including bi-directional invites and applications and role-based onboarding for GDG, AWS, and Tableau communities. Implemented JWT (httpOnly) RBAC, CSRF origin checks, honeypot fields, and dual-layer rate limiting (per-IP plus per-account exponential backoff with a bounded LRU) blocking brute-force attempts without Redis. Built a profile-change review queue storing previous and proposed JSON snapshots for admin approval, and a cron scraper (Bevy API, Meetup, SSR data extraction) with SHA-256 deduplication for duplicate-free event ingestion.",
      chips: ["React 19 + Express 5", "httpOnly JWT + CSRF", "Bounded LRU Limiter", "JSON Snapshot Queue", "SHA-256 Cron Scraper"]
    },
    {
      id: "easetech4",
      company: "EaseTech4 (Freelance Studio)",
      role: "Co-Founder and Developer",
      period: "Jun 2025 – Nov 2025 · Ahmedabad, IN",
      tag: "Entrepreneurial",
      description: "Co-founded the studio and shipped 3 paid subscription desktop apps (.NET WebView UI + Gemini API): an AI companion chat app with conversation-context management, an AI resume optimizer, and a document scanner with image enhancement, owning UI/UX, build packaging, and release coordination to generate real subscription revenue. Engineered feature-specific prompt pipelines for structured outputs and iteratively tuned prompts for accuracy and tone. Delivered client websites (Lovable scaffolding + custom-coded UI) with Node.js + React admin panels for contact-form and lead management on Vercel and Render. Led and mentored 2 interns across parallel client projects.",
      chips: ["Subscription Revenue", "3 AI Desktop Apps", "Gemini Prompt Pipelines", "Client Delivery", "2 Interns Mentored"]
    }
  ],
  projects: [
    {
      id: "supportpilot",
      title: "SupportPilot — Multi-Tenant AI Support Desk",
      date: "Nov 2026",
      status: "Personal Flagship",
      github: "https://github.com/Vrund-11",
      featured: true,
      tags: ["Full-Stack", "AI/ML", "Backend", "SaaS"],
      description: "Built SupportPilot, a multi-tenant AI support desk with React 19, Express 5, MongoDB (Mongoose), PostgreSQL + pgvector, and Redis: 6 containerised services and 120+ REST endpoints with repository-layer tenant scoping tested for cross-tenant isolation.\n\nAdded a GraphQL (Apollo) gateway with DataLoader, Socket.IO with the Redis adapter for live chat, and BullMQ queues with retries and a dead-letter queue for notifications, SLA timers, and webhooks.\n\nOptimised dashboard performance with TanStack Query optimistic updates (client-id dedupe and rollback), virtualised inbox and thread lists, hover prefetch, streamed AI drafts over SSE, and a ~140 KB gzipped entry bundle.\n\nWrote 658 unit and integration tests (Vitest, pytest) with 70%+ line coverage on core services, 14 Cypress and 7 live Playwright E2E tests, and a 46-request live Newman suite (73 assertions) that caught 17 hidden API failures (500/404) fixed before release. Built GitHub Actions CI/CD pipelines (~2m15s lint/type-check/test/build, kind-cluster smoke deploy, Playwright & Cypress E2E, AI eval gate).",
      chips: ["6 Services", "120+ REST + GraphQL", "658+ Unit/Int Tests", "21 E2E + Newman", "Kubernetes (kind)", "~140 KB Bundle"],
      stack: ["React 19", "Express 5", "MongoDB", "PostgreSQL/pgvector", "Redis", "GraphQL", "Socket.IO", "BullMQ", "FastAPI", "Docker", "Kubernetes", "GitHub Actions"]
    },
    {
      id: "poshtik-aahar",
      title: "Poshtik Aahar — Multi-Tenant Restaurant OS",
      date: "2025 – 2026",
      status: "Production-Ready",
      github: "https://github.com/Vrund-11",
      featured: true,
      tags: ["Full-Stack", "AI/ML", "Backend", "SaaS"],
      description: "Built Poshtik Aahar: 3 Next.js 14 apps plus a Hono API in a Turborepo monorepo (172 endpoints, 28-table PostgreSQL schema, Prisma, Redis caching, Cloudflare R2), covering QR ordering, kitchen display, and admin in one platform.\n\nEngineered a Server-Sent Events (SSE) real-time engine for a live kitchen display with a 9-state table lifecycle, pushing order updates to the kitchen instantly.\n\nIncludes asynchronous Gemini complaint analysis (sentiment, categorization, multilingual translation, urgency) and binary magic byte upload validation before Cloudflare R2 storage.",
      chips: ["3 Next.js Apps + Hono", "172 REST Endpoints", "28-Table Schema", "Redis Caching", "9-State SSE Engine", "Cloudflare R2"],
      stack: ["Turborepo", "Hono", "Next.js 14", "PostgreSQL", "Prisma", "Redis", "SSE", "Gemini", "Cloudflare R2", "TypeScript"]
    },
    {
      id: "coologs",
      title: "CooLogs — Intelligent Log Classification System",
      date: "2025 – 2026",
      status: "Live — coologs.vercel.app (Final-Year Project)",
      github: "https://github.com/Vrund-11/coologs-backend",
      live: "https://coologs.vercel.app",
      featured: false,
      tags: ["AI/ML", "Backend"],
      description: "B.Tech final-year project built to classify noisy production logs automatically via a 3-tier hybrid pipeline:\n→ Tier 1: Regex pattern matching (sub-millisecond, handles obvious cases)\n→ Tier 2: BERT (all-MiniLM-L6-v2) + scikit-learn Logistic Regression with >0.5 confidence gate (handles semantic patterns across 8 log categories)\n→ Tier 3: Gemini LLM fallback (handles ambiguous inputs Tier 2 isn't confident about)\n\nSolved Render cold-start memory crashes with lazy model loading — initialized on first request and cached in memory for subsequent calls.",
      chips: ["Final-Year Project", "3-Tier Pipeline", "BERT + scikit-learn", "Gemini Fallback", "Live on Vercel"],
      stack: ["Python", "FastAPI", "BERT (all-MiniLM-L6-v2)", "scikit-learn", "Gemini API", "Next.js", "TypeScript", "Render", "Vercel"]
    },
    {
      id: "talk2hire",
      title: "Talk2Hire — Real-Time AI Voice Interviewer",
      date: "Aug – Nov 2025",
      status: "Shipped",
      github: "https://github.com/Vrund-11/Talk2Hire",
      featured: false,
      tags: ["AI/ML", "Gen AI", "Full-Stack"],
      description: "An AI interviewer platform that conducts full voice-based job interviews end-to-end — no human interviewer needed.\n\nVAPI voice agents handle live speech interaction in real time. Mistral LLM (via OpenRouter) generates dynamic, role-specific interview questions through structured prompt pipelines that adapt to candidate responses.\n\nAfter each interview, n8n automation workflows evaluate the candidate and deliver structured reports while Supabase manages auth and multi-turn conversation state.",
      chips: ["VAPI Voice Agents", "Mistral LLM", "n8n Workflows", "Real-Time Speech"],
      stack: ["Next.js", "Supabase", "VAPI", "OpenRouter (Mistral LLM)", "n8n", "TypeScript"]
    },
    {
      id: "flatmate-finder",
      title: "Flatmate Finder Pro",
      date: "2026",
      status: "Shipped",
      github: "https://github.com/Vrund-11/flatmate-finder-pro",
      featured: false,
      tags: ["Full-Stack", "Frontend"],
      description: "A flatmate discovery web app with advanced filtering, profile matching, and a fully accessible component system.\n\nBuilt with TanStack Query for async server-state caching and TanStack Router for type-safe file-based routing — paired with Radix UI primitives for out-of-the-box accessibility and deployed on Cloudflare Workers for edge-native performance.",
      chips: ["TanStack Router", "Cloudflare Edge", "Accessible UI"],
      stack: ["React 19", "TanStack Router", "TanStack Query", "Radix UI", "Tailwind CSS 4", "Zod", "react-hook-form", "Cloudflare Workers", "TypeScript"]
    },
    {
      id: "hubbl-proj",
      title: "Hubbl — Tech Community & Event Platform",
      date: "Jul – Aug 2026 (Remote)",
      status: "Shipped",
      github: "https://github.com/Vrund-11",
      featured: false,
      tags: ["Full-Stack", "Backend"],
      description: "Community onboarding and speaker matchmaking platform built with React 19 + Vite, Express 5, and Prisma/PostgreSQL (Supabase), giving GDG, AWS, and Tableau communities one workflow for bi-directional invites and applications.\n\nHardened with JWT (httpOnly) RBAC, CSRF origin checks, honeypot fields, dual-layer rate limiting (per-IP + per-account exponential backoff with a bounded LRU without Redis), a JSON-snapshot profile-change review queue, and a SHA-256 deduplicated cron scraper (Bevy API, Meetup, SSR extraction).",
      chips: ["httpOnly JWT + CSRF", "Bounded LRU Limiter", "JSON Review Queue", "SHA-256 Scraper"],
      stack: ["React 19", "Vite", "TypeScript", "Express 5", "PostgreSQL", "Prisma", "Supabase", "JWT", "node-cron"]
    }
  ],
  howIWork: [
    {
      icon: "📄",
      title: "Document first, code second",
      body: "Every project starts with a PRD, app flow, tech spec, and implementation plan. I define what I'm building and why before touching a keyboard."
    },
    {
      icon: "🏗️",
      title: "Architecture before features",
      body: "Database schema before routes. API contracts before controllers. System design before implementation. The foundation determines everything else."
    },
    {
      icon: "🚢",
      title: "Ship to learn",
      body: "Production is the only real teacher. I build for deployment — proper error handling, testing gates, security hardening, and real users from day one."
    }
  ],
  openToRoles: [
    {
      title: "Full-Stack Engineer",
      description: "End-to-end product ownership. React + Node.js + TypeScript + PostgreSQL + Redis."
    },
    {
      title: "Backend Engineer",
      description: "API architecture, microservices, database design, queues, payments, real-time."
    },
    {
      title: "Software Development Engineer (SDE)",
      description: "Strong CS fundamentals, distributed systems, testing, CI/CD, clean architecture."
    },
    {
      title: "AI / Gen AI Engineer",
      description: "LLM integrations, pgvector/RAG, prompt pipelines, AI product development."
    },
    {
      title: "AI/ML Engineer",
      description: "Classification pipelines, BERT, scikit-learn, FastAPI, production ML systems."
    },
    {
      title: "Associate Product Manager (APM)",
      description: "Technical PM. I write PRDs and code. I understand both sides."
    }
  ],
  availability: {
    types: "Full-time · Contract · Remote",
    location: "Ahmedabad · Remote · Open to relocation",
    status: "Open to Full-Time Opportunities"
  },
  certification: {
    title: "Job Ready Full-Stack Development Cohort",
    school: "Sheryians Coding School",
    period: "Sep 2025",
    link: "https://drive.google.com/drive/folders/1eHxJtIlev-2JeJ8miluRvJ3apaNeALxx"
  }
};
