import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor, canonicalFor } from '../data/seo';

function upsert(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (value === null) { el?.remove(); return; }
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

const metaEl = (key, name) => () => { const m = document.createElement('meta'); m.setAttribute(key, name); return m; };

/** Keeps the document head (title, description, canonical, Open Graph, robots) in step with the route. */
export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaFor(pathname);
    const canonical = canonicalFor(pathname);
    document.title = meta.title;
    upsert('meta[name="description"]', metaEl('name', 'description'), 'content', meta.description);
    upsert('meta[property="og:title"]', metaEl('property', 'og:title'), 'content', meta.title);
    upsert('meta[property="og:description"]', metaEl('property', 'og:description'), 'content', meta.description);
    upsert('meta[property="og:url"]', metaEl('property', 'og:url'), 'content', canonical);
    upsert('meta[name="robots"]', metaEl('name', 'robots'), 'content', meta.noindex ? 'noindex' : 'index, follow');
    upsert('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; }, 'href', canonical);
  }, [pathname]);
}
