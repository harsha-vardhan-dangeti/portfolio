import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import Achievements from '../components/Achievements';
import { talks, certifications, hiddenCertifications } from '../data/portfolio';
import linkedinCerts from '../data/linkedin-certifications.json';
import { mergeCredentials, formatCertDate } from '../lib/credentials';

const expected = mergeCredentials(certifications, linkedinCerts);

describe('Achievements band (Credly unreachable)', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    render(<Achievements />);
  });
  afterEach(() => vi.restoreAllMocks());

  it('is one section, anchored for the nav and old /achievements links', () => {
    const section = screen.getByRole('region', { name: 'Achievements' });
    expect(section).toHaveAttribute('id', 'achievements');
    expect(within(section).getByRole('heading', { level: 2, name: 'Achievements' })).toBeInTheDocument();
  });

  it('splits into talks and recognition, then certifications', () => {
    const subs = screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent);
    expect(subs).toEqual(['Talks & recognition', 'Certifications']);
  });

  it('numbers each talk and gives it a heading, meta line and description', () => {
    const cards = document.querySelectorAll('.talk-card');
    expect(cards).toHaveLength(talks.length);
    talks.forEach((t, i) => {
      expect(cards[i]).toHaveTextContent(String(i + 1).padStart(2, '0'));
      expect(screen.getByRole('heading', { level: 4, name: t.title })).toBeInTheDocument();
      expect(screen.getByText(t.meta)).toBeInTheDocument();
      expect(screen.getByText(t.description)).toBeInTheDocument();
    });
  });

  it('falls back to the static and imported certifications, newest first', () => {
    const names = [...document.querySelectorAll('.cert-name')].map(n => n.textContent);
    expect(names).toEqual(expected.map(c => c.name));
  });

  it('renders each issuer and a readable date', () => {
    expected.forEach(c => {
      expect(screen.getAllByText(c.issuer).length).toBeGreaterThan(0);
      if (c.date) expect(screen.getAllByText(formatCertDate(c.date)).length).toBeGreaterThan(0);
    });
  });

  it('gives every certificate a working credential link', () => {
    const links = screen.getAllByText('View credential').map(t => t.closest('a'));
    expect(links).toHaveLength(expected.length);
    links.forEach(a => expect(a.getAttribute('href')).toMatch(/^https:\/\//));
  });
});

describe('Achievements band (live Credly)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('adds a new Credly badge without dropping hand-added entries', async () => {
    localStorage.clear();
    const fresh = { issuer: 'Google', name: 'Brand New Badge', date: '2026-11-01', url: 'https://www.credly.com/badges/new', image: null, source: 'credly' };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ badges: [fresh] }) });
    render(<Achievements />);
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
    render(<Achievements />);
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
