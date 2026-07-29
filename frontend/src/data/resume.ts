import { ResumeData } from '@/types';

export const RESUME_DATA: ResumeData = {
  name: "Vrund Upadhyay",
  role: "Full-Stack Engineer & AI Systems Developer",
  headline: "I build systems that think, scale, and ship.",
  subheadline: "Full-Stack Engineer · AI Systems · 2 Internships · 1 SaaS in Production",
  summary: "I design and build production-grade software — from database schemas and API architectures to intelligent automation pipelines and cross-platform interfaces. Currently interning at two companies simultaneously while shipping my own multi-tenant SaaS product. Final year B.Tech AI-ML, Silver Oak University (2026).",
  location: "Ahmedabad, Gujarat, India (Open to Remote)",
  education: "Final year B.Tech AI-ML, Silver Oak University (2026)",
  contact: {
    email: "vrundupadhyay1103@gmail.com",
    phone: "+91 99788 03941",
    github: "https://github.com/Vrund-11",
    linkedin: "https://www.linkedin.com/in/vrund-upadhyay"
  },
  stats: [
    { value: "2", label: "Active", sublabel: "Internships" },
    { value: "5+", label: "Production", sublabel: "Projects Shipped" },
    { value: "400+", label: "REST Endpoints", sublabel: "Built" },
    { value: "50+", label: "Database Tables", sublabel: "Designed" },
    { value: "3", label: "Developers", sublabel: "Mentored" }
  ],
  aboutHeading: "Engineer. Builder. Systems Thinker.",
  aboutBody: "I don't just write code — I architect systems.\n\nBefore a single line of code is written, I define the product: what it does, who uses it, how data flows, where it scales, and what breaks under load. I write PRDs, app flows, and technical specs. Then I build them — backend to frontend, database to deployment.\n\nMy work sits at the intersection of software engineering and intelligent systems. I've integrated LLMs (Gemini, Mistral, OpenAI) into production applications, built ML classification pipelines using BERT and scikit-learn, designed real-time architectures with SSE and WebSockets, and shipped cross-platform mobile apps with Expo React Native.\n\nRight now I'm doing all of this at two internships simultaneously — building Canovet (a pet-care service platform) and Hubbl (a pan-India tech community platform, Remote) — while independently shipping Postik Aahar, a multi-tenant SaaS restaurant operating system.\n\nI mentor 3 junior developers. I co-founded a software studio that generated real revenue. I believe the best engineers understand the product they're building as deeply as the code behind it.",
  techStackGroups: [
    {
      name: "Backend & APIs",
      items: ["Node.js", "Express.js (v5)", "Hono.js", "TypeScript", "REST API Design", "Prisma ORM", "Zod"]
    },
    {
      name: "Frontend & Mobile",
      items: ["Next.js 14", "React.js (v19)", "Expo React Native", "TanStack Query", "TanStack Router", "Zustand", "GSAP", "Three.js", "Tailwind CSS", "Radix UI"]
    },
    {
      name: "Databases & Caching",
      items: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Cloudflare R2"]
    },
    {
      name: "AI & Intelligent Systems",
      items: ["Gemini 2.0 Flash", "OpenAI API", "OpenRouter (Mistral)", "VAPI", "n8n", "BERT", "Sentence Transformers", "DistilBERT", "scikit-learn", "FastAPI", "Python"]
    },
    {
      name: "Auth, Payments & Security",
      items: ["JWT", "RBAC", "bcryptjs", "OTP flows", "Razorpay", "Binary file validation"]
    },
    {
      name: "Infrastructure & Tools",
      items: ["Turborepo", "Vercel", "Render", "Cloudflare Workers", "node-cron", "Git", "GitHub", "Postman", "Prisma Studio"]
    }
  ],
  experiences: [
    {
      id: "canovet",
      company: "Canovet",
      role: "Full-Stack Developer Intern",
      period: "January 2026 – Present",
      tag: "Current Internship",
      description: "Architecting a cross-platform pet-care service platform from the ground up — designing the complete backend system (Node.js, Express 5, TypeScript, PostgreSQL with Prisma ORM), a Redis-powered caching layer achieving sub-millisecond session lookups, an intelligent weighted partner matchmaking engine using Haversine geospatial scoring, Razorpay payment lifecycle integration, a multilingual complaint intelligence system (English/Hindi/Gujarati regex + DistilBERT), and a conversational AI-style booking assistant on Expo React Native. 5-package monorepo · 34K+ LOC · 34 REST endpoints · 17-table schema · mentoring 3 engineers.",
      chips: ["5-package monorepo", "34 REST endpoints", "17-table schema", "Redis <1ms", "Razorpay integrated", "3 engineers mentored"]
    },
    {
      id: "hubbl-exp",
      company: "Hubbl",
      role: "Full-Stack Lead Engineer",
      period: "July 2026 – Present (Remote)",
      tag: "Current Leadership · Remote",
      description: "Leading end-to-end engineering of a pan-India tech community aggregator and speaker matchmaking platform as the sole engineer (Remote) — designing the full system architecture, a 4-role RBAC authentication engine with bcryptjs (12 rounds + pepper) and auto-credential provisioning, a bi-directional speaker matchmaking API with automated email dispatch, an intelligent Bevy platform event scraper using SHA-256 fingerprint deduplication across 19 Indian tech cities, and a React 19 frontend with GSAP ScrollTrigger animations synchronized to Three.js rendering for smooth 60fps UI. ~89K LOC · 169 files · 22 endpoints · 11-table schema · production-ready MVP.",
      chips: ["Sole Engineer", "Remote", "4-role RBAC", "SHA-256 deduplication", "GSAP + Three.js", "~89K LOC", "Production MVP"]
    },
    {
      id: "easetech4",
      company: "EaseTech4 (Freelance Studio)",
      role: "Co-Founder & Developer",
      period: "June 2025 – November 2025",
      tag: "Entrepreneurial",
      description: "Co-founded a software studio that built and shipped subscription-based AI-powered Windows applications and client websites — generating consistent revenue across multiple product lines. Shipped 3 Gemini API-powered apps (AI Girlfriend, AI Resume Optimizer, document scanner) on .NET WebView UI, delivered real estate and gymnasium client websites with custom Node.js + React admin panels and lead pipeline backends, and managed 2 interns across parallel project deliveries.",
      chips: ["Revenue Generated", "3 AI Apps Shipped", "Gemini API", "2 Interns Managed", "Client Delivery"]
    }
  ],
  projects: [
    {
      id: "postik-aahar",
      title: "Postik Aahar — Multi-Tenant SaaS Restaurant OS",
      date: "2026",
      status: "Production-Ready",
      github: "https://github.com/Vrund-11",
      featured: true,
      tags: ["Full-Stack", "AI/ML", "Backend", "SaaS"],
      description: "A complete multi-tenant SaaS restaurant operating system — 3 Next.js 14 applications, 1 Hono.js backend API, and a shared Turborepo monorepo architecture.\n\nThe system handles the full restaurant lifecycle: customers scan QR codes to start table sessions and order food, orders stream live to kitchen staff via a custom Server-Sent Events engine (replacing WebSockets for one-directional real-time), and managers monitor operations through a role-based dashboard.\n\nAI layer: customer complaints are analyzed asynchronously via Gemini 2.0 Flash (zero-SDK native REST fetch) — extracting sentiment, categorizing into 8 domains, classifying urgency across 4 tiers, and translating multilingual input.\n\nSecurity: binary magic byte header validation (PNG/JPEG/WebP buffer inspection) blocks spoofed file uploads before Cloudflare R2 execution.",
      chips: ["327 files", "~50K LOC", "172 REST endpoints", "28-table schema", "15 custom enums", "Gemini 2.0 Flash", "SSE real-time", "Cloudflare R2"],
      stack: ["Turborepo", "Hono.js", "Next.js 14", "React 18", "PostgreSQL", "Prisma ORM", "Gemini 2.0 Flash", "Cloudflare R2", "SSE", "TanStack Query", "Zustand", "TypeScript", "Tailwind CSS"]
    },
    {
      id: "coologs",
      title: "CooLogs — Intelligent Log Classification System",
      date: "2026",
      status: "Live — coologs.vercel.app",
      github: "https://github.com/Vrund-11/coologs-backend",
      live: "https://coologs.vercel.app",
      featured: false,
      tags: ["AI/ML", "Backend"],
      description: "Built to solve a real problem: drowning in production logs with no quick way to classify what matters.\n\nA 3-tier hybrid classification pipeline:\n→ Tier 1: Regex pattern matching (sub-millisecond, handles obvious cases)\n→ Tier 2: BERT (all-MiniLM-L6-v2) + scikit-learn Logistic Regression with >0.5 confidence gate (handles semantic patterns across 8 log categories)\n→ Tier 3: Gemini LLM fallback (handles ambiguous inputs Tier 2 isn't confident about)\n\nEngineering challenge: Sentence Transformer models crash Render on cold start if loaded eagerly. Solved with lazy model loading — initialized on first request, cached in memory for subsequent calls.",
      chips: ["3-tier pipeline", "8 log categories", "BERT embeddings", "Gemini fallback", "Live on Vercel"],
      stack: ["Python", "FastAPI", "Sentence Transformers (all-MiniLM-L6-v2)", "scikit-learn", "joblib", "Gemini API", "Next.js", "TypeScript", "Render", "Vercel"]
    },
    {
      id: "talk2hire",
      title: "Talk2Hire — Real-Time AI Voice Interviewer",
      date: "2025 – Present",
      status: "Shipped",
      github: "https://github.com/Vrund-11/Talk2Hire",
      featured: false,
      tags: ["AI/ML", "Gen AI", "Full-Stack"],
      description: "An AI interviewer platform that conducts full voice-based job interviews end-to-end — no human interviewer needed.\n\nVAPI voice agents handle live speech interaction in real-time. Mistral LLM (via OpenRouter) generates dynamic, role-specific interview questions through structured prompt pipelines — questions adapt based on the candidate's responses and target role.\n\nAfter each interview, n8n automation workflows evaluate the candidate, generate a structured report, and deliver results — all without manual intervention. Supabase manages authentication and persists multi-turn conversation state throughout the session.",
      chips: ["VAPI Voice Agents", "Mistral LLM", "n8n Workflows", "Real-Time Speech"],
      stack: ["Next.js", "Supabase", "VAPI", "OpenRouter (Mistral LLM)", "n8n", "TypeScript"]
    },
    {
      id: "flatmate-finder",
      title: "Flatmate Finder Pro",
      date: "2025",
      status: "Shipped",
      github: "https://github.com/Vrund-11/flatmate-finder-pro",
      featured: false,
      tags: ["Full-Stack", "Frontend"],
      description: "A flatmate discovery web app with advanced filtering, profile matching, and a fully accessible component system.\n\nBuilt with TanStack Query for async server-state caching and TanStack Router for type-safe file-based routing — both chosen over Redux + React Router for lower boilerplate and better TypeScript integration. Radix UI primitives ensure accessibility out of the box. Deployed on Cloudflare Workers for edge-native performance with no cold starts.",
      chips: ["TanStack Router", "Cloudflare Edge", "Accessible UI"],
      stack: ["React 19", "TanStack Router", "TanStack Query", "Radix UI", "Tailwind CSS 4", "Zod", "react-hook-form", "Cloudflare Workers", "TypeScript"]
    },
    {
      id: "hubbl-proj",
      title: "Hubbl — Pan-India Tech Community Platform",
      date: "July 2026 – Present (Remote)",
      status: "Production MVP",
      github: "https://github.com/Vrund-11",
      featured: false,
      tags: ["Full-Stack", "Backend"],
      description: "Pan-India aggregator connecting developer communities (GDG, Tableau, Databricks, AWS, React, AI/Data Science) with tech speakers and event organizers.\n\nBuilt as sole engineer from architecture to deployment (Remote). The technical highlight is the automated Bevy platform event scraper — ingesting events from multiple global developer portals, filtering by 19 Indian tech city keywords, and deduplicating via SHA-256 content fingerprints (title|url|date) to prevent duplicate ingestion across recurring cron runs.\n\nPerformance challenge: simultaneous GSAP ScrollTrigger, @studio-freight/lenis smooth scroll, and Three.js rendering caused frame drops. Fixed by synchronizing the Lenis update loop to gsap.ticker.add() and disabling lag smoothing — restoring smooth 60fps render.",
      chips: ["Sole Engineer", "Remote", "Bevy Scraper", "60fps Animations"],
      stack: ["React 19", "TypeScript", "Vite", "Express.js (v5)", "PostgreSQL", "Prisma ORM", "Supabase", "GSAP", "Three.js", "node-cron", "Resend", "bcryptjs", "JWT"]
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
      body: "Production is the only real teacher. I build for deployment — proper error handling, environment configs, security hardening, and real users from day one."
    }
  ],
  openToRoles: [
    {
      title: "Full-Stack Engineer",
      description: "End-to-end product ownership. Node.js + React + PostgreSQL + Redis."
    },
    {
      title: "Backend Engineer",
      description: "API architecture, database design, caching, payment systems, real-time."
    },
    {
      title: "Software Development Engineer (SDE)",
      description: "Strong CS fundamentals. System design. Scale. Clean architecture."
    },
    {
      title: "AI / Gen AI Engineer",
      description: "LLM integrations, prompt engineering, AI product development."
    },
    {
      title: "AI/ML Engineer",
      description: "Classification pipelines, BERT, scikit-learn, production ML systems."
    },
    {
      title: "Associate Product Manager (APM)",
      description: "Technical PM. I write PRDs and code. I understand both sides."
    }
  ],
  availability: {
    types: "Full-time · Internship · Contract",
    location: "Ahmedabad · Remote · Open to relocation",
    status: "Immediately Available"
  },
  certification: {
    title: "Full-Stack Development Certificate",
    school: "Sheryians Coding School",
    period: "Sep 2025",
    link: "https://drive.google.com/drive/folders/1eHxJtIlev-2JeJ8miluRvJ3apaNeALxx"
  }
};
