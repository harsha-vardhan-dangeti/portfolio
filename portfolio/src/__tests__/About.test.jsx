import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from '../components/About';
import { about, personal } from '../data/portfolio';

const css = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8');
const byText = text => (_, el) => el.textContent === text && el.tagName === 'P';

describe('About', () => {
  beforeEach(() => render(<MemoryRouter><About /></MemoryRouter>));

  it('renders the heading', () => {
    expect(screen.getByRole('heading', { name: about.heading })).toBeInTheDocument();
  });

  it('opens with a one-line lead', () => {
    expect(screen.getByText(byText(about.lead))).toHaveClass('about-lead');
  });

  it('renders each bio paragraph under its label', () => {
    about.paragraphs.forEach((p, i) => {
      const block = screen.getByText(byText(p.text)).closest('.about-block');
      expect(block).toHaveTextContent(p.label);
      expect(block).toHaveTextContent(String(i + 1).padStart(2, '0'));
    });
  });

  it('makes the figures in the bio stand out', () => {
    const strong = [...document.querySelectorAll('.about-block strong')].map(el => el.textContent);
    expect(strong).toContain('200 TB');
  });

  it('shows the portrait as a framed photo with a caption', () => {
    const fig = screen.getByRole('figure', { name: /harsha/i });
    const img = within(fig).getByRole('img', { name: personal.name });
    expect(img).toHaveAttribute('src', personal.avatar);
    expect(img).toHaveAttribute('width');
    expect(img).toHaveAttribute('height');
  });

  it('lists every fact as a label and value', () => {
    const facts = screen.getByLabelText('Quick facts');
    expect(facts.tagName).toBe('DL');
    about.facts.forEach(f => {
      expect(within(facts).getByText(f.label)).toBeInTheDocument();
      expect(within(facts).getByText(f.value)).toBeInTheDocument();
    });
  });

  it('marks the availability fact with a status dot', () => {
    const highlighted = about.facts.find(f => f.highlight);
    expect(screen.getByText(highlighted.value)).toHaveClass('avail-dot');
  });

  it('keeps the status dot in the theme red, not green', () => {
    const rule = css.slice(css.indexOf('.avail-dot::before')).split('}')[0];
    expect(rule).toMatch(/var\(--accent\)/);
    expect(css).not.toMatch(/#22c55e/i);
  });

  it('pulls the philosophy line into a quote with a signature', () => {
    const quote = document.querySelector('blockquote');
    expect(quote).toHaveTextContent(about.quote.text);
    expect(screen.getByText(about.quote.signature)).toBeInTheDocument();
  });

  it('quote panel links through to the contact section on Home', () => {
    expect(screen.getByRole('link', { name: new RegExp(about.quote.cta, 'i') })).toHaveAttribute('href', '/#contact');
  });

  it('lists the build process as numbered steps, in order', () => {
    expect(screen.getByRole('heading', { name: 'How I build' })).toBeInTheDocument();
    const steps = within(screen.getByRole('list', { name: 'How I build' })).getAllByRole('listitem');
    expect(steps).toHaveLength(about.process.length);
    about.process.forEach((s, i) => {
      expect(steps[i]).toHaveTextContent(String(i + 1).padStart(2, '0'));
      expect(steps[i]).toHaveTextContent(s.name);
      expect(steps[i]).toHaveTextContent(s.detail);
    });
  });
});
