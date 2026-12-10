import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import GithubStats from '../components/GithubStats';
import { githubStats } from '../data/portfolio';

const mockFetch = vi.fn();
beforeEach(() => {
  global.fetch = mockFetch;
  sessionStorage.clear();
});
afterEach(() => vi.restoreAllMocks());

// The hook fetches the serverless proxy (/api/github) first; it falls back to
// the direct GitHub REST endpoints only if the proxy is unavailable.
const apiPayload = {
  publicRepos:        17,
  followers:          5,
  totalStars:         8,   // 3 + 5 + 0
  totalForks:         3,   // 1 + 2 + 0
  recentCommits:      42,  // commit search total_count
  totalContributions: null,
  topLangs: [
    { lang: 'Ruby',   pct: 67, color: '#CC342D' },
    { lang: 'Python', pct: 33, color: '#3572A5' },
  ],
};

const setupFetch = () => {
  mockFetch.mockImplementation(url => {
    if (url.includes('/api/github'))
      return Promise.resolve({ ok: true, json: async () => apiPayload });
    // Direct-fetch fallback shape (only hit if proxy fails).
    if (url.includes('/repos'))
      return Promise.resolve({ ok: true, json: async () => [
        { stargazers_count: 3, forks_count: 1, language: 'Ruby' },
        { stargazers_count: 5, forks_count: 2, language: 'Python' },
        { stargazers_count: 0, forks_count: 0, language: 'Ruby' },
      ]});
    if (url.includes('/search/commits'))
      return Promise.resolve({ ok: true, json: async () => ({ total_count: 42 }) });
    return Promise.resolve({ ok: true, json: async () => ({ public_repos: 17, followers: 5 }) });
  });
};

const renderGithub = () => render(<MemoryRouter><GithubStats /></MemoryRouter>);

describe('GithubStats', () => {
  it('renders the section heading', () => {
    setupFetch();
    renderGithub();
    expect(screen.getByRole('heading', { name: 'GitHub Activity' })).toBeInTheDocument();
  });

  it('shows skeleton loaders while fetching', () => {
    setupFetch();
    renderGithub();
    expect(document.querySelectorAll('.gh-skeleton').length).toBeGreaterThan(0);
  });

  it('shows live public repo count', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => expect(screen.getAllByText('17').length).toBeGreaterThan(0));
  });

  it('shows live star count', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => expect(screen.getAllByText('8').length).toBeGreaterThan(0));
  });

  it('shows live commit count from the proxy', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => expect(screen.getAllByText('42').length).toBeGreaterThan(0));
  });

  it('fetches the serverless proxy, not GitHub directly', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => screen.getAllByText('17'));
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('/api/github'));
  });

  it('labels the commit stat honestly as a 90-day window', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => expect(screen.getAllByText('Commits (90d)').length).toBeGreaterThan(0));
  });

  it('prefers accurate yearly contributions when available', async () => {
    mockFetch.mockImplementation(url =>
      url.includes('/api/github')
        ? Promise.resolve({ ok: true, json: async () => ({ ...apiPayload, totalContributions: 1234 }) })
        : Promise.resolve({ ok: true, json: async () => ({}) })
    );
    renderGithub();
    await waitFor(() => {
      expect(screen.getAllByText('Contributions (1y)').length).toBeGreaterThan(0);
      expect(screen.getAllByText('1,234').length).toBeGreaterThan(0);
    });
  });

  it('shows each stat once, with no duplicate overview card', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => screen.getAllByText('17'));
    expect(screen.getAllByText('17')).toHaveLength(1);
    expect(screen.getAllByText('Public Repos')).toHaveLength(1);
    expect(screen.queryByText(/total forks/i)).not.toBeInTheDocument();
  });

  it('lists the stats as one labelled strip', async () => {
    setupFetch();
    renderGithub();
    const strip = screen.getByRole('list', { name: /github numbers/i });
    expect(within(strip).getAllByRole('listitem')).toHaveLength(githubStats.highlights.length);
  });

  it('serves from session cache without refetching on remount', async () => {
    setupFetch();
    const { unmount } = renderGithub();
    await waitFor(() => screen.getAllByText('17'));
    unmount();
    mockFetch.mockClear();
    renderGithub();
    await waitFor(() => screen.getAllByText('17'));
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('renders top languages after fetch', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => {
      expect(screen.getAllByText('Ruby').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Python').length).toBeGreaterThan(0);
    });
  });

  it('falls back to direct fetch when the proxy is unreachable', async () => {
    mockFetch.mockImplementation(url => {
      if (url.includes('/api/github')) return Promise.reject(new Error('no function'));
      if (url.includes('/repos'))
        return Promise.resolve({ ok: true, json: async () => [
          { stargazers_count: 3, forks_count: 1, language: 'Ruby' },
        ]});
      if (url.includes('/search/commits'))
        return Promise.resolve({ ok: true, json: async () => ({ total_count: 69 }) });
      return Promise.resolve({ ok: true, json: async () => ({ public_repos: 17, followers: 5 }) });
    });
    renderGithub();
    await waitFor(() => expect(screen.getAllByText('17').length).toBeGreaterThan(0));
    // Commit count comes from the search API, not the (commit-less) events feed.
    expect(screen.getAllByText('69').length).toBeGreaterThan(0);
  });

  it('falls back to direct fetch when the proxy returns an error status', async () => {
    mockFetch.mockImplementation(url => {
      if (url.includes('/api/github'))
        return Promise.resolve({ ok: false, status: 504, json: async () => ({ error: 'GitHub API timeout' }) });
      if (url.includes('/repos')) return Promise.resolve({ ok: true, json: async () => [] });
      if (url.includes('/search/commits'))
        return Promise.resolve({ ok: true, json: async () => ({ total_count: 69 }) });
      return Promise.resolve({ ok: true, json: async () => ({ public_repos: 17, followers: 5 }) });
    });
    renderGithub();
    await waitFor(() => expect(screen.getAllByText('17').length).toBeGreaterThan(0));
    expect(screen.queryByText(/could not fetch live data/i)).not.toBeInTheDocument();
  });

  it('shows error notice when everything fails', async () => {
    mockFetch.mockRejectedValue(new Error('Network error'));
    renderGithub();
    await waitFor(() =>
      expect(screen.getByText(/could not fetch live data/i)).toBeInTheDocument()
    );
  });

  it('falls back to the streak image when the proxy has no streak data', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => screen.getAllByText('17'));
    expect(screen.getByAltText(/github contribution streak/i)).toBeInTheDocument();
  });

  it('renders the streak natively, in the site type, when the proxy has it', async () => {
    mockFetch.mockImplementation(() => Promise.resolve({ ok: true, json: async () => ({
      ...apiPayload,
      streak: {
        total: 275, since: '2021-02-20',
        current: { length: 3, start: '2026-12-08', end: '2026-12-10' },
        longest: { length: 8, start: '2026-09-12', end: '2026-09-19' },
      },
    }) }));
    renderGithub();
    const panel = await screen.findByRole('region', { name: /contribution streak/i });
    expect(within(panel).getByText('275')).toBeInTheDocument();
    expect(within(panel).getByText(/since feb 2021/i)).toBeInTheDocument();
    expect(within(panel).getByText('3')).toBeInTheDocument();
    expect(within(panel).getByText(/dec 8 – dec 10/i)).toBeInTheDocument();
    expect(within(panel).getByText('8')).toBeInTheDocument();
    expect(within(panel).getByText(/sep 12 – sep 19/i)).toBeInTheDocument();
    expect(screen.queryByAltText(/streak/i)).not.toBeInTheDocument();
  });

  it('colours languages with theme shades, not GitHub language colours', async () => {
    setupFetch();
    renderGithub();
    await waitFor(() => screen.getAllByText('Ruby'));
    const inline = [...document.querySelectorAll('[style]')].map(e => e.getAttribute('style')).join(' ');
    expect(inline).not.toMatch(/#CC342D|#3572A5/i);
    expect(document.querySelectorAll('.gh-lang-seg')).toHaveLength(apiPayload.topLangs.length);
  });

  it('keeps the profile handle from breaking mid-name', () => {
    setupFetch();
    renderGithub();
    const handle = screen.getAllByRole('link', { name: `@${githubStats.username}` })[0];
    expect(handle).toHaveClass('gh-handle');
  });

  it('all highlight card labels are present', async () => {
    setupFetch();
    renderGithub();
    // recentCommits resolves to a runtime label, so assert via the resolved text.
    await waitFor(() => {
      githubStats.highlights.forEach(h => {
        const label = h.key === 'recentCommits' ? 'Commits (90d)' : h.label;
        expect(screen.getAllByText(label).length).toBeGreaterThan(0);
      });
    });
  });
});
