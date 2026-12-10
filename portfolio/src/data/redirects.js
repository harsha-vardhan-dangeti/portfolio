// Pages folded into Home. The app redirects these paths in the browser and
// vercel.json redirects them on the server (permanent), so old links,
// bookmarks and search results land on the right section.
export const legacyRedirects = {
  '/achievements': '/#achievements',
  '/contact': '/#contact',
};
