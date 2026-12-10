export const personal = {
  name: "Harsha Vardhan Dangeti",
  nameLine1: "Harsha Vardhan",
  nameLine2: "Dangeti",
  initials: "HVD",
  brand: "HVD",
  title: "Backend & AI Engineer",
  email: "harshavardhan.dangeti2001@gmail.com",
  location: "Gachibowli, Hyderabad, IN",
  locationShort: "Gachibowli, Hyderabad",
  resumePdf: "/Harsha_Vardhan_Dangeti_Resume.pdf",
  // Set to image path (e.g. "/profile.jpg") to show your photo; null shows initials placeholder
  avatar: "/profile.webp",
  linkedin: {
    url: "https://www.linkedin.com/in/harshavardhandangeti/",
    handle: "linkedin.com/in/harshavardhandangeti",
  },
  github: {
    url: "https://github.com/harsha-vardhan-dangeti",
    handle: "github.com/harsha-vardhan-dangeti",
  },
  credly: "harsha-vardhan.c11364e9",
};

export const hero = {
  hello: "Hello, I'm",
  // Decorative word set huge behind the portrait (hidden from screen readers).
  bigWord: "ENGINEER",
  portrait: {
    src: "/hero-portrait.webp",
    srcSmall: "/hero-portrait-640.webp",
    width: 1172,
    height: 1300,
    alt: "Illustrated portrait of Harsha Vardhan Dangeti",
  },
  badge: "Open to backend and AI engineering roles, remote or hybrid",
  tagline: {
    bold: "4.5 years building production backend systems at Qualcomm.",
    rest: " Rails services, Sidekiq and RabbitMQ pipelines, and storage automation across regional data centers. Now applying the same discipline to LLM workflows: deterministic guardrails, LLM judgment, and a human in the loop.",
  },
  stats: [
    { value: "200 TB", label: "Storage reclaimed by a lifecycle system I built" },
    { value: "8,000+", label: "Git repos served by a GC service I rebuilt" },
    { value: "70%",    label: "Less manual onboarding (≈40 admin hrs/month)" },
  ],
};

export const about = {
  heading: "Background",
  // The one line a skimmer reads; it echoes the hero tagline.
  lead: "4.5 years building production backends at Qualcomm. Now applying the same discipline to LLM workflows.",
  paragraphs: [
    { label: "Backend", text: "At Qualcomm I build Ruby on Rails services, Sidekiq and RabbitMQ pipelines, and storage automation across regional data centers. I designed a storage lifecycle that reclaimed 200 TB, added end-to-end message tracking that ended silent message loss during broker incidents, and led Rails upgrades plus a San Diego to Las Vegas data-center migration with zero data loss. I'm on call for the services I build." },
    { label: "AI work", text: "Job Hunt HQ, my job-search tracker, is written to each morning by a scheduled Claude Code agent: it reads job-alert emails, adds roles through a token-authenticated API, and tailors resumes from my master resume only. Deterministic checks keep it honest: an ATS score where a keyword counts only if my real resume backs it, and a fact check that flags anything the master doesn't contain. Sending and applying stay my decision. At Qualcomm I've presented on AI/ML, vector databases, AWS SageMaker and agentic AI development, and I was a finalist in the QBUZZ Hackathon 2025." },
  ],
  // Shown as the red quote panel.
  quote: {
    text: "I care about the gap between \"it works in the notebook\" and \"it works in production.\" Backend engineering is how you close it: clear contracts, tests, monitoring and failure handling.",
    signature: "Harsha",
    cta: "Let's build something that holds up",
  },
  // "How I build": each step is backed by a resume fact.
  process: [
    { name: "Contract", icon: "braces",   detail: "Agree the interface first: Swagger-documented REST APIs for SlimFast's bulk repack requests and status tracking." },
    { name: "Test",     icon: "check",    detail: "Cover it before changing it: unit test coverage rose 15% across the Rails 6.1 upgrades of three production services." },
    { name: "Observe",  icon: "activity", detail: "Track every message (received, processing, completed, failed) with monitoring alerts across 6 message types." },
    { name: "Recover",  icon: "shield",   detail: "Plan for failure: blue-green deployments for the San Diego to Las Vegas move with zero data loss, and on call for what I build." },
  ],
  facts: [
    { label: "Location",          value: "Gachibowli, Hyderabad, IN" },
    { label: "Current role",      value: "IT Software Developer, Qualcomm" },
    { label: "Total experience",  value: "~4.5 yrs at Qualcomm, plus a 6-month HPE internship" },
    { label: "Focus area",        value: "Backend & AI engineering: Rails and Python services, LLM workflows" },
    { label: "Status",            value: "Open to backend & AI roles · Remote/Hybrid", highlight: true },
    { label: "Outside tech",      value: "Distance running, VO₂ max tracking, meal prep, content creation" },
  ],
};

export const experience = [
  {
    role: "IT Software Developer",
    company: "Qualcomm",
    dates: "Dec 2024 — Present · ~2 yrs",
    current: true,
    // The three results the home page shows; the rest are on /experience.
    homeHighlights: [0, 2, 4],
    bullets: [
      "Designed and shipped a 3-stage automated storage lifecycle (archival, rebalancing, promotion) for ChipCode repositories across regional data centers, using scheduled Sidekiq workers to purge inactive repositories and delete expired archives. Reclaimed 200 TB of storage and cut manual cleanup effort by 80%.",
      "Automated the Export Compliance reporting process, saving global teams 2 weeks of manual work per cycle and speeding validation for the U.S. Government's biannual compliance review.",
      "Built end-to-end RabbitMQ message-status tracking (received, processing, completed, failed) across publisher and aggregator services for release workflows, eliminating silent message loss during broker incidents. On call for these services: built the monitoring alerts and lead incident response for 6 message types and 500+ messages a day.",
      "Led the upgrade of 3 production services (ChipCode, RDC Git Services, Token Master) to Ruby 3.1.6 / Rails 6.1, raising unit test coverage by 15% and cutting job processing time by 20% with a Resque to Sidekiq-Cron migration. Then moved them from San Diego to Las Vegas with blue-green deployments, improving latency and reliability with zero data loss.",
      "Modernized SlimFast, a legacy Git garbage-collection service for the LV and RDC regions: upgraded to Ruby 3.4.5 / Rails 8.1, added Swagger-documented REST APIs for bulk repack requests and status tracking, and moved execution to Sidekiq-Cron on Redis Sentinel. Reduced loose objects by 70% across 8,000+ repositories.",
      "Improved Service Manager performance by 25% by upgrading it from Ruby 2.3 / Rails 3.2 to Ruby 3.1 / Rails 6.1 and re-architecting it with new API modules.",
    ],
    tags: ["Ruby on Rails", "Sidekiq", "RabbitMQ", "Redis", "Python", "SQL", "REST APIs", "React"],
  },
  {
    role: "Associate IT Software Developer",
    company: "Qualcomm",
    dates: "Jul 2022 — Nov 2024 · ~2.5 yrs",
    current: false,
    bullets: [
      "Architected and deployed an automated email notification system that improved download and clone efficiency by 40%.",
      "Revamped an LDAP-backed user provisioning API, cutting manual onboarding effort by 70% (about 40 admin hours a month).",
      "Rebuilt the release cache update path, cutting cache update time by 25%, and added post-sync routing of customers to their nearest regional data center, making downloads and clones 35% faster.",
    ],
    tags: ["Ruby on Rails", "Python", "JavaScript", "Redis", "Sidekiq", "SQL", "RSpec", "CI/CD", "AWS"],
  },
  {
    role: "Technical Solution Consultant (GRSB Internship)",
    company: "Hewlett Packard Enterprise",
    dates: "Jan 2022 — Jul 2022 · ~6 months",
    current: false,
    bullets: [
      "Built Python and shell automation for internal workflows with cross-functional teams, cutting manual effort by about 30%.",
    ],
    tags: ["Python", "Shell Scripting", "Automation", "Cross-functional Collaboration"],
  },

];

export const projects = [
  {
    title: "RAG Benchmark",
    slug: "rag-benchmark",
    kind: "RAG evaluation platform",
    description: "Tells a team which RAG setup to ship. It builds an exam from their own documents, has a person review it, then puts four retrieval setups through it side by side and ranks them on quality, latency and cost per question. FastAPI with Redis job queues, Postgres 17 with pgvector, and a React app; it runs fully offline on local models, or on OpenAI with a key. The hosted site is the landing page; the app runs on your own machine.",
    highlights: [
      "Compares small and big chunks, hybrid keyword + vector search with reciprocal-rank fusion, and hybrid plus a cross-encoder reranker",
      "Grades answers with LLM-judge metrics after the RAGAS definitions; offline, it scores retrieval by hit rate and MRR. On 189 Kubernetes docs pages, hybrid + rerank led at 0.818 against 0.766 for small chunks, in an offline run whose 81 questions have not yet been reviewed by a person",
      "A GitHub Action fails a pull request when quality drops more than 0.05 below a baseline, and forced row-level security keeps each team's documents and vectors apart",
    ],
    github: "https://github.com/harsha-vardhan-dangeti/rag-benchmark",
    demo: "https://rag-benchmark-chi.vercel.app",
    demoLabel: "Landing page",
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "React", "Docker"],
    icon: "database",
    featured: true,
    architecture: {
      lanes: [
        { name: "Who calls it", nodes: [
          { name: "Web app", detail: "React app to upload documents, review the exam and read the scoreboard" },
          { name: "CI gate", detail: "A GitHub Action on each pull request, with a project-scoped API token" },
        ] },
        { name: "FastAPI · workers", nodes: [
          { name: "API", detail: "Validates, writes rows and queues a job; routes never call a model" },
          { name: "Redis queues", detail: "RQ queues for ingest and eval jobs" },
          { name: "Ingest worker", detail: "Parse, chunk, embed, then build HNSW and full-text indexes" },
          { name: "Eval worker", detail: "Retrieve, answer, grade and summarise, 10 questions per batch" },
        ] },
        { name: "Data · models", nodes: [
          { name: "Postgres 17 + pgvector", detail: "Forced row-level security on org_id for every table" },
          { name: "Local models", detail: "bge-small embeddings and a FlashRank reranker, no key needed" },
          { name: "OpenAI (optional)", detail: "Embeddings, answers and the LLM judge when a key is set" },
        ] },
      ],
      links: ["JSON; slow work answers 202", "Every query scoped to one team"],
      flow: [
        "Uploaded documents are stored, the API answers 202 with a job id, and the web app polls while the ingest worker chunks, embeds and indexes them.",
        "An LLM drafts exam questions with evidence quotes; runs use only a frozen exam, and freezing needs every question approved or deleted.",
        "The eval worker runs each setup over the exam in batches, checks the token budget between them, and writes a ranked scoreboard with cost per question.",
        "On each pull request the GitHub Action answers a 20-question subset and fails if a metric is below its floor or more than 0.05 below the baseline.",
      ],
    },
    image: "/projects/rag-benchmark.webp",
    imageAlt: "RAG Benchmark landing page with the headline 'Stop guessing which RAG setup to ship.' beside a Kubernetes docs exam question",
  },
  {
    title: "Job Hunt HQ",
    slug: "job-hunt-hq",
    kind: "AI agent + job tracker",
    description: "Private job-search tracker on Next.js App Router and Supabase that a scheduled Claude Code agent writes to every morning through a token-authenticated REST API. Sign-in is restricted to an allow-listed Google account.",
    highlights: [
      "The agent reads Naukri and LinkedIn job-alert emails, adds new roles and saves each job description",
      "Tailored resumes are built only from my master resume; missing skills are listed as gaps, never claimed",
      "ATS score counts a keyword only if the master resume backs it, and a fact check flags anything it doesn't contain",
    ],
    github: "https://github.com/harsha-vardhan-dangeti/job-hunt-hq",
    demo: "https://job-hunt-hq-pi.vercel.app",
    tags: ["Next.js", "React", "Supabase", "REST API", "Vitest"],
    icon: "briefcase",
    featured: true,
    architecture: {
      lanes: [
        { name: "Who writes", nodes: [
          { name: "Me, in the browser", detail: "Google sign-in, one allow-listed account" },
          { name: "Scheduled AI agent", detail: "A Claude Code routine that reads job alerts and adds roles each morning" },
        ] },
        { name: "Vercel · Next.js", nodes: [
          { name: "Proxy gate", detail: "Sends anyone not signed in or not allow-listed to the login page" },
          { name: "REST API", detail: "Jobs, brief, resume, ATS score and agent progress routes" },
          { name: "Guardrails", detail: "ATS score and fact check, both measured against the master resume" },
        ] },
        { name: "Supabase", nodes: [
          { name: "Postgres", detail: "Jobs, the daily brief, the master resume and an events log" },
          { name: "Trigger", detail: "Logs every stage, interview and message change to events" },
          { name: "Auth", detail: "Google sign-in; the app reads only the verified email" },
        ] },
      ],
      links: ["Session cookie or bearer token", "Server-only secret key"],
      flow: [
        "Each morning the agent reads job-alert emails and searches, then writes roles with POST /api/jobs and PATCH merges.",
        "Every route, reads included, needs a bearer token or a signed-in session; without one it returns 401.",
        "Resumes the agent tailors are scored and fact-checked against the master resume in code, not by the model.",
        "Nothing is sent or applied for me: marking a message sent or a role applied is my click, and a Postgres trigger logs it.",
      ],
    },
    demoLocked: true,
    image: "/projects/job-hunt-hq.webp",
    imageAlt: "Job Hunt HQ pipeline board with roles grouped by stage, shown with sample data",
  },
  {
    title: "Tally",
    slug: "tally",
    kind: "Expense tracker PWA",
    description: "Mobile-first PWA that answers \"what's safe to spend today?\". Works offline through a versioned service worker, syncs phone and laptop via Supabase with Google sign-in, and logs spends from plain text (\"lunch 350, split with arjun\") or receipt photos using in-browser Tesseract OCR.",
    github: "https://github.com/harsha-vardhan-dangeti/tally-web",
    demo: "https://tally-web-kappa.vercel.app",
    tags: ["React", "TypeScript", "Vite", "Supabase", "PWA"],
    icon: "wallet",
    featured: true,
    architecture: {
      lanes: [
        { name: "Vercel", nodes: [
          { name: "Static release", detail: "A build step versions every file of each release" },
          { name: "Two functions", detail: "Usage and crash reports, and account deletion, written with a server-only key" },
        ] },
        { name: "Your device", nodes: [
          { name: "React app", detail: "TypeScript UI, plus the smart-add parser for typed spends" },
          { name: "Service worker", detail: "Precaches the release so the app works offline" },
          { name: "Tesseract OCR", detail: "Reads receipt photos in WebAssembly, on the device" },
          { name: "IndexedDB", detail: "The working copy, with an outbox of unsent edits" },
        ] },
        { name: "Supabase", nodes: [
          { name: "Auth", detail: "Optional Google sign-in" },
          { name: "Postgres", detail: "One synced row per record, row-level security per user" },
        ] },
      ],
      links: ["Ships the release once", "Outbox syncs when online"],
      flow: [
        "The first visit installs the release; after that the service worker serves it, with or without a connection.",
        "Every spend is written to IndexedDB first, so the app never waits on the network.",
        "Signed in, each change also lands in an outbox and uploads through sync_push(); the newest edit wins.",
        "Other devices pull only the rows changed since their last sync, and deletions travel as rows too.",
      ],
    },
    image: "/projects/tally.webp",
    imageAlt: "Tally landing page showing a safe-to-spend-today card and a Smart add demo parsing 'lunch 350 at chutneys, split with arjun'",
    highlights: [
      "Offline-first: a build step versions every file and precaches the release in a service worker",
      "Smart add parses free text and receipt photos entirely in the browser (Tesseract WebAssembly)",
      "Restores are validated, then written in one IndexedDB transaction with an undo point",
    ],
  },
  {
    title: "Turtle Runners",
    slug: "turtle-runners",
    kind: "Triathlon club platform",
    description: "Web app for a Hyderabad triathlon club: public landing page with a live countdown to the next session, member dashboard with RSVPs and training logs, and an admin console for events, members and testimonial moderation. Supabase Postgres with row-level security, Google OAuth, the Strava API and Google Maps.",
    github: "https://github.com/harsha-vardhan-dangeti/turtle-runners",
    demo: "https://turtlerunners.vercel.app",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vitest"],
    icon: "users",
    featured: true,
    architecture: {
      lanes: [
        { name: "Browser", nodes: [
          { name: "Public landing", detail: "Next session countdown, schedule, events, RSVPs" },
          { name: "Member dashboard", detail: "Training log, weekly volume, Strava card" },
          { name: "Admin console", detail: "Events, members, schedule, testimonial moderation" },
        ] },
        { name: "Vercel · Next.js 15", nodes: [
          { name: "Middleware", detail: "Refreshes the auth cookie on every request" },
          { name: "Pages + server actions", detail: "Server-rendered; forms call server actions" },
          { name: "lib/data.ts", detail: "The only data access layer; pages never import Supabase" },
          { name: "Route handlers", detail: "Strava OAuth, auth callback, calendar feeds" },
        ] },
        { name: "Services", nodes: [
          { name: "Supabase Postgres", detail: "Row-level security; admin role enforced in the database" },
          { name: "Supabase Auth", detail: "Google OAuth" },
          { name: "Strava API", detail: "Per-member OAuth and activity import" },
          { name: "Google Maps", detail: "Places picker for event locations" },
        ] },
      ],
      links: ["Server components + actions", "Anon key, RLS enforced"],
      flow: [
        "Members sign in with Google through Supabase Auth; middleware keeps the session cookie fresh.",
        "Every read and write goes through lib/data.ts with the anon key, so Postgres row-level security decides what a member or admin can see.",
        "Connecting Strava checks a state nonce before exchanging the code; tokens are stored with a server-only service-role client.",
        "A sync upserts new activities as ordinary sessions, and a unique Strava activity id makes re-syncing safe.",
      ],
    },
    image: "/projects/turtle-runners.webp",
    imageAlt: "Turtle Runners landing page with the headline 'Swim the lake. Ride the dawn. Run it home.'",
    highlights: [
      "Member and admin roles enforced in Postgres with row-level security, not just in the UI",
      "Strava REST API imports members' running, cycling and swimming activity into one dashboard",
      "Admin console for events, members and testimonial moderation, with Google Maps for event locations",
    ],
  },
  // Only add a project here once it has public code or a live demo. Projects
  // without `featured: true` render in the grid on /projects.
];

export const education = [
  {
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science & Engineering",
    institution: "Amrita Vishwa Vidyapeetham",
    location: "Coimbatore, IN",
    dates: "Jun 2018 — Mar 2022",
    grade: "CGPA: 8.13/10",          // e.g. "CGPA: 8.4 / 10" — leave empty to hide
    highlights: [],     // e.g. ["Relevant coursework: ...", "Final year project: ..."]
  },
];

// The three areas an interviewer should remember. Shown above the skill explorer.
export const strengths = [
  {
    title: "Production backend",
    text: "Rails services at Qualcomm since 2022: Sidekiq and RabbitMQ pipelines, on call for 500+ messages a day, and a storage lifecycle that reclaimed 200 TB.",
  },
  {
    title: "LLM workflows",
    text: "Job Hunt HQ: a scheduled Claude Code agent adds roles and tailors resumes through a REST API, held to deterministic ATS and fact-check rules, with sending left to me.",
  },
  {
    title: "Full stack product",
    text: "Three live apps on React, Next.js and Supabase, with offline support, row-level security and Google sign-in.",
  },
];

// This portfolio is evidence too. Used by the skill explorer.
export const siteBuild = {
  title: "This portfolio",
  detail: "React SPA with client-side routing, serverless GitHub and Credly APIs on Vercel, and 200+ Vitest + React Testing Library tests run by GitHub Actions on every push.",
  tags: ["React", "React Router", "Vite", "JavaScript", "HTML/CSS", "Vitest", "React Testing Library", "REST APIs", "Git"],
};

export const skills = [
  {
    category: "Backend",
    items: ["Ruby on Rails", "Sidekiq", "RabbitMQ", "Redis", "REST APIs", "FastAPI", "MySQL", "PostgreSQL", "Supabase"],
  },
  {
    category: "AI engineering",
    items: ["LangGraph", "LangChain", "Agentic workflows", "RAG pipelines", "Vector databases", "RAGAS", "PyTorch"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "React Router", "PWA", "HTML/CSS"],
  },
  {
    category: "Languages",
    items: ["Python", "Ruby", "Java", "JavaScript", "SQL"],
  },
  {
    category: "Testing",
    items: ["RSpec", "Vitest", "React Testing Library"],
  },
  {
    category: "Cloud & tooling",
    items: ["AWS", "Docker", "Jenkins", "CI/CD", "Git", "Vercel"],
  },
];

// Credly badges also load live on the site (api/credly.js), so new badges
// appear automatically; the Credly entries here are the offline fallback.
// Add certificates that aren't on Credly or LinkedIn here by hand.
// LinkedIn courses: `npm run import:linkedin -- <LinkedIn export .zip or Certifications.csv>`.
export const certifications = [
  {
    issuer: "IBM",
    name: "Docker Essentials: A Developer Introduction",
    date: "2023-09-22",
    url: "https://www.credly.com/badges/bcc7cad1-0b64-4504-b3c4-1e53f0e50df9",
    image: "https://images.credly.com/images/b0c5445a-72a2-46ce-a599-96147e210efb/blob",
  },
];

// Never shown, even if Credly or LinkedIn still return them: introductory
// 2021 courses and participation certificates that dilute the page.
// Match is on the credential name (case and punctuation ignored).
export const hiddenCertifications = [
  "Introduction to Packet Tracer",
  "Introduction to Cybersecurity",
  "Cybersecurity Essentials",
  "PromptWars: Hyderabad — Participant",
];

export const githubStats = {
  username: 'harsha-vardhan-dangeti',
  // key maps to the property returned by useGithubData
  highlights: [
    { label: 'Public Repos',    key: 'publicRepos',   icon: 'folder' },
    { label: 'Total Stars',     key: 'totalStars',    icon: 'star'   },
    // Label/value resolved at runtime: accurate "Contributions (1y)" when a
    // token is configured, else the "Commits (90d)" commit-search count.
    { label: 'Commits (90d)',   key: 'recentCommits', icon: 'commit' },
    { label: 'Followers',       key: 'followers',     icon: 'people' },
  ],
};

export const talks = [
  {
    title: "Finalist — Qualcomm QBUZZ Hackathon 2025",
    meta: "Qualcomm · 2025 · Finalist",
    description: "Reached the finals of QBUZZ, Qualcomm's internal hackathon, in 2025.",
    icon: "trophy",
  },
  {
    title: "Internal tech talks on emerging technology",
    meta: "Qualcomm · Multiple presentations",
    description: "Presented to Qualcomm teams on AI/ML, vector databases, AWS cloud services and SageMaker, and agentic AI development, helping teams evaluate and adopt new tools.",
    icon: "edit",
    note: "Internal talks — slides available on request.",
  },
];
