import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { projects, experience, personal } from '../data/portfolio';
import FeaturedWork from '../components/FeaturedWork';
import SelectedProjects from '../components/SelectedProjects';
import NowSnapshot from '../components/NowSnapshot';
import Hero from '../components/Hero';
import Nav from '../components/Nav';
import Contact from '../components/Contact';
import AboutPage from '../pages/AboutPage';
import ExperiencePage from '../pages/ExperiencePage';
import ProjectsPage from '../pages/ProjectsPage';
import SkillsPage from '../pages/SkillsPage';
import GithubPage from '../pages/GithubPage';
import HomePage from '../pages/HomePage';

const css = readFileSync(resolve(process.cwd(), 'src/styles/index.css'), 'utf8');
const featured = projects.filter(p => p.featured);
const wrap = ui => render(<MemoryRouter>{ui}</MemoryRouter>);

/** Every declaration block whose selector list contains `selector` exactly. */
function rulesFor(selector) {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, sel]) => sel.split(',').map(s => s.trim()).includes(selector))
    .map(([, , body]) => body);
}

describe('the AI project leads', () => {
  it('RAG Benchmark is the first featured project, then Job Hunt HQ', () => {
    expect(featured.slice(0, 2).map(p => p.title)).toEqual(['RAG Benchmark', 'Job Hunt HQ']);
  });

  it('every featured project has a screenshot and a unique slug', () => {
    featured.forEach(p => {
      expect(p.image, p.title).toMatch(/^\/projects\/.+\.webp$/);
      expect(p.imageAlt, p.title).toBeTruthy();
      expect(p.slug, p.title).toMatch(/^[a-z0-9-]+$/);
    });
    expect(new Set(featured.map(p => p.slug)).size).toBe(featured.length);
  });

  it('says the Job Hunt HQ screenshot shows sample data, not a real search', () => {
    expect(featured.find(p => p.title === 'Job Hunt HQ').imageAlt).toMatch(/sample data/i);
  });
});

describe('RAG Benchmark', () => {
  const rag = projects.find(p => p.slug === 'rag-benchmark');

  it('links the public repo and labels its hosted site as a landing page, not a live app', () => {
    expect(rag.github).toBe('https://github.com/harsha-vardhan-dangeti/rag-benchmark');
    expect(rag.demo).toBe('https://rag-benchmark-chi.vercel.app');
    expect(rag.demoLabel).toBe('Landing page');
  });

  it('quotes its benchmark numbers with the caveats the repo gives', () => {
    const text = [rag.description, ...rag.highlights].join(' ');
    expect(text).toMatch(/0\.818/);
    expect(text).toMatch(/offline/i);
    expect(text).toMatch(/not yet (been )?reviewed|unreviewed/i);
  });

  it('never claims a LangChain or LangGraph pipeline', () => {
    const text = JSON.stringify(rag);
    expect(text).not.toMatch(/LangChain|LangGraph/);
  });

  it('says "Landing page" on the case study and home card instead of "live site"', () => {
    const { unmount } = wrap(<FeaturedWork />);
    const article = screen.getByRole('heading', { name: rag.title }).closest('article');
    const open = within(article).getByRole('link', { name: 'Open the landing page' });
    expect(open).toHaveClass('btn-primary');
    expect(open).toHaveAttribute('href', rag.demo);
    expect(within(article).queryByText(/open live site/i)).toBeNull();
    unmount();

    wrap(<SelectedProjects />);
    const card = within(screen.getByRole('list', { name: 'Selected projects' })).getAllByRole('listitem')[0];
    expect(within(card).getByRole('link', { name: /RAG Benchmark live landing page/i })).toHaveTextContent('Landing page');
  });
});

describe('projects page', () => {
  beforeEach(() => wrap(<FeaturedWork />));

  it('gives each case study an anchor named by its slug', () => {
    featured.forEach(p => {
      const article = screen.getByRole('heading', { name: p.title }).closest('article');
      expect(article).toHaveAttribute('id', p.slug);
    });
  });

  it('opens with a jump list to each case study, in order', () => {
    const jump = screen.getByRole('navigation', { name: /projects on this page/i });
    const links = within(jump).getAllByRole('link');
    expect(links.map(a => a.getAttribute('href'))).toEqual(featured.map(p => `#${p.slug}`));
    featured.forEach((p, i) => expect(links[i]).toHaveTextContent(p.title));
  });

  it('never sends a click on a private app\'s screenshot to its sign-in page', () => {
    featured.filter(p => p.demoLocked).forEach(p => {
      const article = screen.getByRole('heading', { name: p.title }).closest('article');
      const shot = within(article).getByAltText(p.imageAlt).closest('a');
      if (shot) expect(shot).not.toHaveAttribute('href', p.demo);
      // The code is the primary action; the live app is labelled as private.
      expect(within(article).getByRole('link', { name: /read the code/i })).toHaveClass('btn-primary');
      expect(within(article).getByRole('link', { name: /sign-in/i })).toHaveAttribute('href', p.demo);
    });
  });
});

describe('home project grid', () => {
  it('lays four projects out two by two, so none sits alone on a row', () => {
    expect(featured).toHaveLength(4);
    expect(rulesFor('.sel-grid')[0]).toMatch(/grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  });
});

describe('home project cards', () => {
  beforeEach(() => wrap(<SelectedProjects />));
  const cards = () => within(screen.getByRole('list', { name: 'Selected projects' })).getAllByRole('listitem');

  it('open the case study on this site, in the same tab', () => {
    featured.forEach((p, i) => {
      const main = within(cards()[i]).getByRole('link', { name: new RegExp(`${p.title}.*case study`, 'i') });
      expect(main).toHaveAttribute('href', `/projects#${p.slug}`);
      expect(main).not.toHaveAttribute('target');
    });
  });

  it('still offer the live app and the code as secondary links', () => {
    featured.forEach((p, i) => {
      const code = within(cards()[i]).getByRole('link', { name: new RegExp(`${p.title} code`, 'i') });
      expect(code).toHaveAttribute('href', p.github);
      if (!p.demoLocked) {
        const live = within(cards()[i]).getByRole('link', { name: new RegExp(`${p.title} live`, 'i') });
        expect(live).toHaveAttribute('href', p.demo);
        expect(live).toHaveAttribute('target', '_blank');
      }
    });
  });
});

describe('Right now', () => {
  const job = experience.find(j => j.current);

  it('shows three picked results, not the whole role', () => {
    wrap(<NowSnapshot />);
    expect(job.homeHighlights).toHaveLength(3);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(3);
    job.homeHighlights.forEach((n, i) => expect(items[i]).toHaveTextContent(job.bullets[n]));
  });

  it('leads with total years at the company, not the current role\'s ~2 yrs', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-10'));
    wrap(<NowSnapshot />);
    vi.useRealTimers();
    const tenure = document.querySelector('.now-tenure');
    expect(tenure).toHaveTextContent('4.5');
    expect(tenure).toHaveTextContent(/years at Qualcomm/i);
    expect(tenure).toHaveTextContent(/since Jul 2022/i);
    expect(screen.queryByText(/~2 yrs/)).toBeNull();
  });

  it('shows the current role as a promotion within Qualcomm', () => {
    wrap(<NowSnapshot />);
    expect(screen.getByText('Dec 2024 — Present')).toBeInTheDocument();
    expect(screen.getByText(/promoted from Associate IT Software Developer/i)).toBeInTheDocument();
  });

  it('makes the figures stand out', () => {
    wrap(<NowSnapshot />);
    const strong = screen.getAllByText((_, el) => el.tagName === 'STRONG').map(el => el.textContent);
    expect(strong).toEqual(expect.arrayContaining(['200 TB', '8,000+']));
  });
});

describe('hero', () => {
  beforeEach(() => wrap(<Hero />));

  it('offers email as the second action, since the nav already has the resume', () => {
    const email = screen.getByRole('link', { name: /email me/i });
    expect(email).toHaveAttribute('href', `mailto:${personal.email}`);
    expect(email).toHaveClass('btn');
    expect(screen.queryByText('Resume PDF')).not.toBeInTheDocument();
  });

  it('shows the actions and numbers early in the entrance', () => {
    const delay = cls => Number(rulesFor(`.${cls}`).join('').match(/animation-delay:\s*([\d.]+)s/)?.[1]);
    const stepOf = el => [...el.classList].find(c => /^s\d$/.test(c));
    const ctas = document.querySelector('.hero-ctas');
    const stats = document.querySelector('.hero-stats');
    expect(delay(stepOf(ctas))).toBeLessThanOrEqual(0.2);
    expect(delay(stepOf(stats))).toBeLessThanOrEqual(0.2);
  });
});

describe('mobile menu', () => {
  beforeEach(() => wrap(<Nav theme="dark" onToggleTheme={vi.fn()} />));

  it('reports when it is open, which the icon uses to turn into a close button', () => {
    const btn = screen.getByLabelText('Toggle menu');
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(css).toMatch(/\.hamburger\[aria-expanded="true"\] span/);
  });

  it('keeps the resume button white on red, not the grey of the menu links', () => {
    const body = rulesFor('.mob-menu a.btn-primary').join('');
    expect(body).toMatch(/color:\s*#fff/);
  });
});

describe('tap targets', () => {
  it.each(['.hero-meta a', '.theme-btn', '.hamburger'])('%s is at least 44px square', sel => {
    const body = rulesFor(sel).join('');
    expect(body, sel).toMatch(/(min-)?width:\s*44px/);
    expect(body, sel).toMatch(/(min-)?height:\s*44px/);
  });

  it.each(['.nav-brand', '.sel-all', '.now-link', '.contact-social-link', 'footer a'])('%s is at least 44px tall', sel => {
    expect(rulesFor(sel).join(''), sel).toMatch(/min-height:\s*44px/);
  });
});

describe('contact email', () => {
  it('may break after the @ rather than mid-word', () => {
    wrap(<Contact />);
    const email = document.querySelector('.cp-email');
    expect(email.textContent).toBe(personal.email);
    expect(email.querySelector('wbr')).not.toBeNull();
    expect(email.innerHTML).toMatch(/@<wbr>/);
  });
});

describe('reduced motion', () => {
  it('drops entrance delays too, not only durations', () => {
    const block = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)')).split('}\n}')[0];
    expect(block).toMatch(/animation-delay:\s*0s\s*!important/);
  });
});

describe('every page has one h1', () => {
  beforeEach(() => {
    // GithubPage fetches stats; keep it loading.
    global.fetch = vi.fn(() => new Promise(() => {}));
  });

  it.each([
    ['home', HomePage],
    ['about', AboutPage],
    ['experience', ExperiencePage],
    ['projects', ProjectsPage],
    ['skills', SkillsPage],
    ['github', GithubPage],
  ])('%s', (_, Page) => {
    wrap(<Page />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});

describe('links to a case study', () => {
  it('scroll to the named section instead of the top of the page', async () => {
    const { default: ScrollToTop } = await import('../components/ScrollToTop');
    const target = document.createElement('div');
    target.id = 'job-hunt-hq';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);
    window.scrollTo = vi.fn();
    render(<MemoryRouter initialEntries={['/projects#job-hunt-hq']}><ScrollToTop /></MemoryRouter>);
    await new Promise(r => requestAnimationFrame(r));
    expect(target.scrollIntoView).toHaveBeenCalled();
    expect(window.scrollTo).not.toHaveBeenCalled();
    target.remove();
  });
});
