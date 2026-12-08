import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Hero from '../components/Hero';
import { personal, hero } from '../data/portfolio';

const renderHero = () => render(<MemoryRouter><Hero /></MemoryRouter>);

describe('Hero', () => {
  beforeEach(() => renderHero());

  it('renders full name across both lines', () => {
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent(personal.nameLine1);
    expect(h1).toHaveTextContent(personal.nameLine2);
  });

  it('renders the badge text', () => {
    expect(screen.getByText(hero.badge)).toBeInTheDocument();
  });

  it('renders the bold tagline part', () => {
    expect(screen.getByText(hero.tagline.bold)).toBeInTheDocument();
  });

  it('renders all stats', () => {
    hero.stats.forEach(s => {
      expect(screen.getByText(s.value)).toBeInTheDocument();
      expect(screen.getByText(s.label)).toBeInTheDocument();
    });
  });

  it('primary CTA jumps to the live projects section', () => {
    const btn = screen.getByText('See live projects').closest('a');
    expect(btn).toHaveAttribute('href', '#work');
  });

  it('Resume PDF button links to resume', () => {
    const btn = screen.getByText('Resume PDF').closest('a');
    expect(btn).toHaveAttribute('href', personal.resumePdf);
  });

  it('shows the job title under the name', () => {
    expect(screen.getByText(personal.title)).toBeInTheDocument();
  });

  it('renders the illustrated portrait with alt text and a phone-sized source', () => {
    const img = screen.getByRole('img', { name: hero.portrait.alt });
    expect(img).toHaveAttribute('src', hero.portrait.src);
    expect(img.getAttribute('srcset')).toContain(hero.portrait.srcSmall);
    expect(img).toHaveAttribute('width');
    expect(img).toHaveAttribute('height');
  });

  it('keeps the giant background word away from screen readers', () => {
    const word = screen.getByText(hero.bigWord);
    expect(word.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('links to GitHub, LinkedIn and email, and shows the location', () => {
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', personal.github.url);
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', personal.linkedin.url);
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', `mailto:${personal.email}`);
    expect(screen.getByText(personal.locationShort)).toBeInTheDocument();
  });

  it('no longer renders the old profile card', () => {
    expect(document.querySelector('.profile-card')).toBeNull();
  });
});
