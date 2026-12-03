import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Certifications from '../components/Certifications';
import { certifications, hiddenCertifications } from '../data/portfolio';
import linkedinCerts from '../data/linkedin-certifications.json';
import { mergeCredentials, formatCertDate } from '../lib/credentials';

const expected = mergeCredentials(certifications, linkedinCerts);

describe('Certifications (Credly unreachable)', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    render(<Certifications />);
  });
  afterEach(() => vi.restoreAllMocks());

  it('renders the section heading', () => {
    expect(screen.getByRole('heading', { name: 'Certifications' })).toBeInTheDocument();
  });

  it('falls back to the static and imported certifications', () => {
    expect(document.querySelectorAll('.cert-card').length).toBe(expected.length);
    expected.forEach(c => expect(screen.getByText(c.name)).toBeInTheDocument());
  });

  it('renders each issuer and a readable date', () => {
    expected.forEach(c => {
      expect(screen.getAllByText(c.issuer).length).toBeGreaterThan(0);
      if (c.date) expect(screen.getAllByText(formatCertDate(c.date)).length).toBeGreaterThan(0);
    });
  });

  it('lists newest first', () => {
    const names = [...document.querySelectorAll('.cert-name')].map(n => n.textContent);
    expect(names).toEqual(expected.map(c => c.name));
  });

  it('gives every card a working credential link', () => {
    const links = screen.getAllByText('View credential').map(t => t.closest('a'));
    expect(links.length).toBe(expected.length);
    links.forEach(a => expect(a.getAttribute('href')).toMatch(/^https:\/\//));
  });
});

describe('Certifications (live Credly)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('adds a new Credly badge without dropping hand-added entries', async () => {
    localStorage.clear();
    const fresh = { issuer: 'Google', name: 'Brand New Badge', date: '2026-11-01', url: 'https://www.credly.com/badges/new', image: null, source: 'credly' };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ badges: [fresh] }) });
    render(<Certifications />);
    expect(await screen.findByText('Brand New Badge')).toBeInTheDocument();
    await waitFor(() => {
      certifications.forEach(c => expect(screen.getByText(c.name)).toBeInTheDocument());
    });
    expect(document.querySelector('.cert-name').textContent).toBe('Brand New Badge');
  });

  it('never shows a hidden badge, even when Credly still returns it', async () => {
    localStorage.clear();
    const hidden = hiddenCertifications.map((name, i) => ({
      issuer: 'Cisco', name, date: '2021-04-15', url: `https://www.credly.com/badges/old-${i}`, image: null, source: 'credly',
    }));
    const keep = { issuer: 'IBM', name: 'Kept Badge', date: '2026-10-01', url: 'https://www.credly.com/badges/keep', image: null, source: 'credly' };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ badges: [...hidden, keep] }) });
    render(<Certifications />);
    expect(await screen.findByText('Kept Badge')).toBeInTheDocument();
    hiddenCertifications.forEach(name => expect(screen.queryByText(name)).not.toBeInTheDocument());
  });
});

describe('Hidden certifications', () => {
  it('hides the 2021 Cisco badges and the PromptWars participation entry', () => {
    ['Introduction to Packet Tracer', 'Introduction to Cybersecurity', 'Cybersecurity Essentials', 'PromptWars: Hyderabad — Participant']
      .forEach(name => expect(hiddenCertifications).toContain(name));
  });
});
