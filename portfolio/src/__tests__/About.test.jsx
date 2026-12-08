import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from '../components/About';
import { about } from '../data/portfolio';

describe('About', () => {
  beforeEach(() => render(<MemoryRouter><About /></MemoryRouter>));

  it('renders the heading', () => {
    expect(screen.getByRole('heading', { name: about.heading })).toBeInTheDocument();
  });

  it('renders all bio paragraphs', () => {
    about.paragraphs.forEach(p => {
      expect(screen.getByText(p)).toBeInTheDocument();
    });
  });

  it('renders all fact labels', () => {
    about.facts.forEach(f => {
      expect(screen.getByText(f.label)).toBeInTheDocument();
    });
  });

  it('renders all fact values', () => {
    about.facts.forEach(f => {
      expect(screen.getByText(f.value)).toBeInTheDocument();
    });
  });

  it('renders highlighted fact with avail-dot class', () => {
    const highlighted = about.facts.find(f => f.highlight);
    if (highlighted) {
      const el = screen.getByText(highlighted.value);
      expect(el).toHaveClass('avail-dot');
    }
  });

  it('pulls the philosophy line into a quote with a signature', () => {
    const quote = document.querySelector('blockquote');
    expect(quote).toHaveTextContent(about.quote.text);
    expect(screen.getByText(about.quote.signature)).toBeInTheDocument();
  });

  it('quote panel links through to the contact page', () => {
    expect(screen.getByRole('link', { name: new RegExp(about.quote.cta, 'i') })).toHaveAttribute('href', '/contact');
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
