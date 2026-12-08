import { pages, notFoundPage, canonicalFor } from '../data/seo.js';
import { structuredDataTag } from './structuredData.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
  return html.replace(pattern, replacement);
}

/**
 * Returns index.html with the <head> rewritten for one route.
 * Pass null for the 404 page: it gets noindex and no canonical link.
 */
export function renderHead(html, path) {
  const meta = path === null ? notFoundPage : pages[path];
  if (!meta) throw new Error(`No metadata for ${path}`);
  const canonical = path === null ? null : canonicalFor(path);
  const title = esc(meta.title);
  const desc = esc(meta.description);

  let out = html;
  out = setTag(out, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = setTag(out, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${desc}" />`);
  out = setTag(out, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`);
  out = setTag(out, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${desc}" />`);
  if (meta.noindex) {
    out = setTag(out, /<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex" />');
    out = setTag(out, /\s*<meta property="og:url" content="[^"]*" \/>/, '');
    out = setTag(out, /\s*<link rel="canonical" href="[^"]*" \/>/, '');
  } else {
    out = setTag(out, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`);
    out = setTag(out, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`);
  }
  out = setTag(out, /\s*<\/head>/, `\n    ${structuredDataTag()}\n  </head>`);
  return out;
}
