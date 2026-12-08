import { personal, experience, education, skills } from '../data/portfolio.js';
import { SITE_URL } from '../data/seo.js';

// schema.org data so search engines can tie hvd.works to the same person as
// the GitHub and LinkedIn profiles. Built from the site's own data so it
// never says anything the pages don't.
export function structuredData() {
  const current = experience.find(j => j.current) ?? experience[0];
  const knows = skills
    .filter(g => ['Backend', 'AI engineering'].includes(g.category))
    .flatMap(g => g.items);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: personal.name,
        jobTitle: personal.title,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${personal.avatar}`,
        sameAs: [personal.github.url, personal.linkedin.url],
        worksFor: { '@type': 'Organization', name: current.company },
        alumniOf: education.map(e => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
        address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
        knowsAbout: knows,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: personal.name,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };
}

/** The JSON-LD as a <script> tag, with "<" escaped so it can't close the tag early. */
export function structuredDataTag() {
  const json = JSON.stringify(structuredData()).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}
