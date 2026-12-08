// Per-page <head> metadata. Used in the browser (usePageMeta) and at build
// time (scripts/prerender.js), so link previews and crawlers that don't run
// JavaScript still get the right title for each page.

export const SITE_URL = 'https://www.hvd.works';

const NAME = 'Harsha Vardhan Dangeti';

export const pages = {
  '/': {
    title: `${NAME} — Backend & AI Engineer`,
    description: 'Backend and AI engineer: 4 years of production Rails at Qualcomm, Sidekiq and RabbitMQ pipelines, a storage lifecycle that reclaimed 200 TB, and LLM workflows.',
  },
  '/about': {
    title: `About · ${NAME}`,
    description: 'How I build: contracts first, tests, observability and a way to recover. Four years of production backend work at Qualcomm, now applied to LLM workflows.',
  },
  '/experience': {
    title: `Experience · ${NAME}`,
    description: 'Qualcomm since 2022: Rails services, Sidekiq and RabbitMQ pipelines, a storage lifecycle that reclaimed 200 TB, and on-call for 500+ messages a day.',
  },
  '/projects': {
    title: `Projects · ${NAME}`,
    description: 'Three live apps with architecture diagrams: an offline-first expense tracker, a triathlon club platform, and a job tracker that an AI agent writes to.',
  },
  '/skills': {
    title: `Skills · ${NAME}`,
    description: 'Rails, Sidekiq, RabbitMQ, Redis, React, Next.js, Supabase, LangGraph and more, each linked to the role or project where I used it.',
  },
  '/achievements': {
    title: `Talks and achievements · ${NAME}`,
    description: 'Qualcomm QBUZZ Hackathon 2025 finalist, internal tech talks on AI/ML, vector databases, AWS and agentic AI, and certifications.',
  },
  '/github': {
    title: `GitHub activity · ${NAME}`,
    description: 'Live GitHub stats for @harsha-vardhan-dangeti: public repos, recent commits, most used languages and the contribution streak.',
  },
  '/contact': {
    title: `Contact · ${NAME}`,
    description: 'Open to backend and AI engineering roles, remote or hybrid. Reach me by email, LinkedIn or GitHub.',
  },
};

export const notFoundPage = {
  title: `Page not found · ${NAME}`,
  description: 'This page does not exist. Head back to the home page or see the projects.',
  noindex: true,
};

/** Metadata for a path; a trailing slash is ignored and unknown paths get the 404 entry. */
export function metaFor(path) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return pages[clean] ?? notFoundPage;
}

/** Canonical URL for a known path, or null for the 404 page. */
export function canonicalFor(path) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  if (!pages[clean]) return null;
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
}
