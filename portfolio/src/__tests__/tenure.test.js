import { describe, it, expect } from 'vitest';
import { companyTenure } from '../lib/tenure';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { experience, hero, about } from '../data/portfolio';
import { pages } from '../data/seo';

const jobs = [
  { company: 'Acme', dates: 'Dec 2024 — Present · ~2 yrs', current: true },
  { company: 'Acme', dates: 'Jul 2022 — Nov 2024 · ~2.5 yrs' },
  { company: 'Other', dates: 'Jan 2020 — Jun 2022' },
];

describe('companyTenure', () => {
  it('counts from the first role at the company, to the nearest half year', () => {
    expect(companyTenure(jobs, 'Acme', new Date('2026-12-10'))).toEqual({ since: 'Jul 2022', years: 4.5 });
    expect(companyTenure(jobs, 'Acme', new Date('2027-07-15'))).toEqual({ since: 'Jul 2022', years: 5 });
  });

  it('ignores other companies, and returns null for an unknown one', () => {
    expect(companyTenure(jobs, 'Nobody')).toBeNull();
  });

  it('gives about 4.5 years at Qualcomm as of Dec 2026', () => {
    expect(companyTenure(experience, 'Qualcomm', new Date('2026-12-10'))).toEqual({ since: 'Jul 2022', years: 4.5 });
  });
});

describe('years-of-experience claims', () => {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
  const claims = {
    'hero tagline': hero.tagline.bold,
    'about lead': about.lead,
    'about facts': about.facts.find(f => f.label === 'Total experience').value,
    'home meta': pages['/'].description,
    'about meta': pages['/about'].description,
    'index.html meta': html.match(/name="description" content="([^"]+)"/)[1],
    'index.html og': html.match(/property="og:description" content="([^"]+)"/)[1],
  };

  it.each(Object.entries(claims))('%s says 4.5 years at Qualcomm, not 4', (_, text) => {
    expect(text).toMatch(/4\.5 (years|yrs)/);
    expect(text).not.toMatch(/\b4 years\b|four years/i);
  });

  it('does not fold the HPE internship into the Qualcomm years', () => {
    expect(claims['about facts']).not.toMatch(/incl\. HPE/);
  });
});

describe('projects page meta', () => {
  it('counts four projects and names RAG Benchmark first', () => {
    const d = pages['/projects'].description;
    expect(d).toMatch(/^Four projects/);
    expect(d).toMatch(/RAG/);
    expect(d.indexOf('RAG')).toBeLessThan(d.indexOf('job tracker'));
  });
});
