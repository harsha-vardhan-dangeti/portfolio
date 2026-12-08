import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SelectedProjects from '../components/SelectedProjects';
import { projects } from '../data/portfolio';

const featured = projects.filter(p => p.featured);

describe('SelectedProjects (home teaser grid)', () => {
  beforeEach(() => render(<MemoryRouter><SelectedProjects /></MemoryRouter>));

  it('is the #work anchor the hero CTA jumps to', () => {
    const region = screen.getByRole('region', { name: 'Selected projects' });
    expect(region).toHaveAttribute('id', 'work');
  });

  it('links through to the full projects page', () => {
    expect(screen.getByRole('link', { name: /view all projects/i })).toHaveAttribute('href', '/projects');
  });

  it('shows every featured project as a numbered card with its name and kind', () => {
    const cards = within(screen.getByRole('list', { name: 'Selected projects' })).getAllByRole('listitem');
    expect(cards).toHaveLength(featured.length);
    featured.forEach((p, i) => {
      expect(cards[i]).toHaveTextContent(String(i + 1).padStart(2, '0'));
      expect(within(cards[i]).getByRole('heading', { name: p.title })).toBeInTheDocument();
      expect(cards[i]).toHaveTextContent(p.kind);
    });
  });

  it('opens the live site, or the code when the app needs sign-in', () => {
    const cards = within(screen.getByRole('list', { name: 'Selected projects' })).getAllByRole('listitem');
    featured.forEach((p, i) => {
      const link = within(cards[i]).getByRole('link');
      expect(link).toHaveAttribute('href', p.demoLocked ? p.github : p.demo);
      expect(link).toHaveAttribute('target', '_blank');
    });
  });

  it('uses the screenshot when there is one', () => {
    featured.filter(p => p.image).forEach(p => {
      expect(screen.getByAltText(p.imageAlt)).toHaveAttribute('src', p.image);
    });
  });
});
