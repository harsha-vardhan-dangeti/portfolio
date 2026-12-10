import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Skills from '../components/Skills';
import { skills, strengths } from '../data/portfolio';

const css = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8');
const renderSkills = () => render(<MemoryRouter><Skills /></MemoryRouter>);
const panel = () => screen.getByLabelText(/^Where I've used /);

describe('Skills', () => {
  beforeEach(() => renderSkills());

  it('renders the section heading', () => {
    expect(screen.getByRole('heading', { name: "Skills and where I've used them" })).toBeInTheDocument();
  });

  it('renders the three strengths', () => {
    strengths.forEach(s => {
      expect(screen.getByRole('heading', { name: s.title })).toBeInTheDocument();
    });
  });

  it('numbers the strengths in order', () => {
    strengths.forEach((s, i) => {
      const card = screen.getByRole('heading', { name: s.title }).parentElement;
      expect(card).toHaveTextContent(String(i + 1).padStart(2, '0'));
    });
  });

  it('renders every skill category as a labelled group', () => {
    skills.forEach(g => {
      expect(screen.getByRole('group', { name: g.category })).toBeInTheDocument();
    });
  });

  it('renders every skill as a toggle button', () => {
    skills.forEach(g => {
      const group = screen.getByRole('group', { name: g.category });
      g.items.forEach(item => {
        expect(within(group).getByRole('button', { name: item })).toBeInTheDocument();
      });
    });
  });

  it('selects Ruby on Rails by default and shows its work evidence', () => {
    expect(screen.getByRole('button', { name: 'Ruby on Rails' })).toHaveAttribute('aria-pressed', 'true');
    const p = panel();
    expect(within(p).getByRole('heading', { name: 'Ruby on Rails' })).toBeInTheDocument();
    expect(within(p).getByText('In production since 2022')).toBeInTheDocument();
    expect(within(p).getAllByText('Work').length).toBeGreaterThan(0);
  });

  it('switches the proof panel when another skill is picked', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Supabase' }));
    expect(screen.getByRole('button', { name: 'Supabase' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Ruby on Rails' })).toHaveAttribute('aria-pressed', 'false');
    const p = panel();
    expect(within(p).getByRole('heading', { name: 'Supabase' })).toBeInTheDocument();
    const live = within(p).getAllByRole('link', { name: /Open live site/ });
    expect(live.length).toBeGreaterThan(0);
    live.forEach(a => expect(a).toHaveAttribute('target', '_blank'));
  });

  it('highlights the skill inside the evidence text', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Sidekiq' }));
    const marks = panel().querySelectorAll('mark');
    expect(marks.length).toBeGreaterThan(0);
    marks.forEach(m => expect(m.textContent.toLowerCase()).toBe('sidekiq'));
  });

  it('is honest about skills with no public evidence', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'PyTorch' }));
    expect(within(panel()).getByText(/Not in a public project yet/)).toBeInTheDocument();
  });

  it('marks how much evidence each skill has with a three-mark meter', () => {
    const marks = { high: 3, mid: 2, low: 1, none: 0 };
    const rails = screen.getByRole('button', { name: 'Ruby on Rails' });
    expect(rails.querySelectorAll('.sk-meter i')).toHaveLength(3);
    document.querySelectorAll('.sk-chip').forEach(chip => {
      const tier = [...chip.classList].find(c => c.startsWith('sk-chip--')).slice('sk-chip--'.length);
      expect(chip.querySelector('.sk-meter').dataset.filled).toBe(String(marks[tier]));
    });
  });

  it('explains the meter with a visible key instead of a sentence about brightness', () => {
    const key = screen.getByRole('list', { name: /evidence key/i });
    expect(within(key).getAllByRole('listitem')).toHaveLength(4);
    expect(within(key).getByText(/not in public work yet/i)).toBeInTheDocument();
    expect(screen.queryByText(/brighter skills/i)).not.toBeInTheDocument();
  });

  it('keeps skills without public evidence readable, not dashed like a disabled control', () => {
    expect(css).not.toMatch(/\.sk-chip--none\s*{[^}]*dashed/);
  });

  it('keeps the live-app label in the theme palette, not green', () => {
    expect(css).not.toMatch(/#34d399|#059669/i);
  });

  it('lets long section titles wrap instead of running off narrow screens', () => {
    expect(css).not.toMatch(/\.sec-head h2, \.sec-head h1 { flex: none; }/);
  });
});
