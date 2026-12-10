import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import HomePage        from '../pages/HomePage';
import AboutPage       from '../pages/AboutPage';
import ExperiencePage  from '../pages/ExperiencePage';
import ProjectsPage    from '../pages/ProjectsPage';
import SkillsPage      from '../pages/SkillsPage';

// Helper to render a page inside a router
const renderPage = (element) =>
  render(<MemoryRouter>{element}</MemoryRouter>);

describe('App routing', () => {
  it('renders nav and footer on the home route', () => {
    render(<App />);
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it.each([
    ['/achievements', '#achievements'],
    ['/contact', '#contact'],
  ])('sends the old %s page to its section on Home', (from, hash) => {
    window.history.pushState({}, '', from);
    render(<App />);
    expect(window.location.pathname).toBe('/');
    expect(window.location.hash).toBe(hash);
    window.history.pushState({}, '', '/');
  });

  it('home route shows hero heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});

describe('Page routes', () => {
  it('HomePage renders hero', () => {
    renderPage(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('AboutPage renders Background heading', () => {
    renderPage(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'Background' })).toBeInTheDocument();
  });

  it('ExperiencePage renders Work History heading', () => {
    renderPage(<ExperiencePage />);
    expect(screen.getByRole('heading', { name: 'Work History' })).toBeInTheDocument();
  });

  it('ProjectsPage renders live projects', () => {
    renderPage(<ProjectsPage />);
    expect(screen.getByRole('heading', { name: 'Live projects' })).toBeInTheDocument();
  });

  it('SkillsPage renders the skills heading', () => {
    renderPage(<SkillsPage />);
    expect(screen.getByRole('heading', { name: "Skills and where I've used them" })).toBeInTheDocument();
  });

  it('HomePage runs projects, right now, achievements, then contact', () => {
    renderPage(<HomePage />);
    const ids = [...document.querySelectorAll('main section[id], section[id]')].map(s => s.id);
    const order = ['work', 'achievements', 'contact'].map(id => ids.indexOf(id));
    order.forEach(i => expect(i).toBeGreaterThan(-1));
    expect(order).toEqual([...order].sort((x, y) => x - y));
    expect(screen.getByRole('heading', { level: 2, name: 'Achievements' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: "Let's build something." })).toBeInTheDocument();
  });
});
