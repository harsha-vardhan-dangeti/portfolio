import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { SITE_URL, pages, notFoundPage, metaFor } from '../data/seo';
import { legacyRedirects } from '../data/redirects';
import { renderHead } from '../lib/pageHead';
import { usePageMeta } from '../hooks/usePageMeta';
import App from '../App';
import { personal, experience, education } from '../data/portfolio';

const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
const appSource = readFileSync(resolve(process.cwd(), 'src/App.jsx'), 'utf8');

describe('page metadata', () => {
  it('covers every route the app defines, and every sitemap URL', () => {
    const routes = [...appSource.matchAll(/path="(\/[^"]*)"/g)].map(m => m[1]);
    expect(routes.length).toBeGreaterThan(0);
    routes.forEach(r => expect(pages[r], r).toBeDefined());
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE_URL, '') || '/');
    expect(locs.sort()).toEqual(Object.keys(pages).sort());
  });

  it('gives each page a unique title and a search-length description', () => {
    const titles = Object.values(pages).map(p => p.title);
    expect(new Set(titles).size).toBe(titles.length);
    Object.values(pages).forEach(p => {
      expect(p.description.length).toBeGreaterThan(50);
      expect(p.description.length).toBeLessThanOrEqual(160);
    });
  });

  it('has a Vercel rewrite to each page\'s own HTML file, and no catch-all that would hide 404s', () => {
    const { rewrites } = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'));
    Object.keys(pages).filter(p => p !== '/').forEach(p => {
      expect(rewrites).toContainEqual({ source: p, destination: `${p}/index.html` });
    });
    rewrites.forEach(r => expect(r.source).not.toMatch(/[(*]/));
  });

  it('permanently redirects the retired pages to their sections on Home', () => {
    const config = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'));
    Object.entries(legacyRedirects).forEach(([from, to]) => {
      expect(pages[from], from).toBeUndefined();
      expect(config.redirects).toContainEqual({ source: from, destination: to, permanent: true });
      expect(config.rewrites.map(r => r.source)).not.toContain(from);
    });
    expect(Object.keys(legacyRedirects).sort()).toEqual(['/achievements', '/contact']);
  });

  it('falls back to the not-found page for unknown paths', () => {
    expect(metaFor('/nope')).toBe(notFoundPage);
    expect(metaFor('/projects/')).toBe(pages['/projects']);
  });
});

describe('renderHead (build-time HTML per route)', () => {
  it('rewrites title, description, canonical and Open Graph tags for a page', () => {
    const html = renderHead(indexHtml, '/projects');
    const p = pages['/projects'];
    expect(html).toContain(`<title>${p.title}</title>`);
    expect(html).toContain(`<meta name="description" content="${p.description}" />`);
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}/projects" />`);
    expect(html).toContain(`<meta property="og:url" content="${SITE_URL}/projects" />`);
    expect(html).toContain(`<meta property="og:title" content="${p.title}" />`);
    expect(html).toContain(`<meta property="og:description" content="${p.description}" />`);
    expect(html).not.toContain(`href="${SITE_URL}/" />`);
  });

  it('describes the site owner as structured data (schema.org Person) on every page', () => {
    ['/', '/projects'].forEach(path => {
      const html = renderHead(indexHtml, path);
      const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      expect(m, path).not.toBeNull();
      const data = JSON.parse(m[1]);
      const person = data['@graph'].find(n => n['@type'] === 'Person');
      expect(person.name).toBe(personal.name);
      expect(person.jobTitle).toBe(personal.title);
      expect(person.url).toBe(`${SITE_URL}/`);
      expect(person.sameAs).toEqual(expect.arrayContaining([personal.github.url, personal.linkedin.url]));
      expect(person.worksFor.name).toBe(experience.find(j => j.current).company);
      expect(person.alumniOf.map(o => o.name)).toEqual(education.map(e => e.institution));
      expect(data['@graph'].find(n => n['@type'] === 'WebSite').url).toBe(`${SITE_URL}/`);
      expect(html.match(/application\/ld\+json/g)).toHaveLength(1);
    });
  });

  it('marks the 404 page noindex and gives it no canonical', () => {
    const html = renderHead(indexHtml, null);
    expect(html).toContain(`<title>${notFoundPage.title}</title>`);
    expect(html).toContain('<meta name="robots" content="noindex" />');
    expect(html).not.toContain('rel="canonical"');
  });

  it('escapes quotes and ampersands in values', () => {
    const html = renderHead(indexHtml, '/skills');
    expect(html).not.toMatch(/content="[^"]*&(?!amp;|quot;|lt;|gt;)/);
  });
});

function MetaProbe() { usePageMeta(); return null; }

describe('usePageMeta (in the browser)', () => {
  beforeEach(() => { document.head.innerHTML = indexHtml.match(/<head>([\s\S]*)<\/head>/)[1]; });

  it('updates the head when the route changes', () => {
    render(<MemoryRouter initialEntries={['/experience']}><MetaProbe /></MemoryRouter>);
    const p = pages['/experience'];
    expect(document.title).toBe(p.title);
    expect(document.querySelector('meta[name="description"]').content).toBe(p.description);
    expect(document.querySelector('link[rel="canonical"]').href).toBe(`${SITE_URL}/experience`);
    expect(document.querySelector('meta[property="og:url"]').content).toBe(`${SITE_URL}/experience`);
    expect(document.querySelector('meta[name="robots"]').content).toBe('index, follow');
  });

  it('marks an unknown route noindex', () => {
    render(<MemoryRouter initialEntries={['/no-such-page']}><MetaProbe /></MemoryRouter>);
    expect(document.title).toBe(notFoundPage.title);
    expect(document.querySelector('meta[name="robots"]').content).toBe('noindex');
  });
});

describe('404 page', () => {
  it('renders a not-found page with a way back for unknown URLs', () => {
    window.history.pushState({}, '', '/definitely-not-here');
    render(<App />);
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /see the projects/i })).toHaveAttribute('href', '/projects');
    window.history.pushState({}, '', '/');
  });
});
