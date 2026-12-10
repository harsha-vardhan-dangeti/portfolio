import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchGithubStats, fetchRecentCommits, fetchStreak } from '../lib/githubStats';
import handler from '../../api/github.js';

const mockFetch = vi.fn();
beforeEach(() => { global.fetch = mockFetch; });
afterEach(() => { vi.restoreAllMocks(); delete process.env.GITHUB_TOKEN; });

const ok = body => Promise.resolve({ ok: true, json: async () => body });

const happyGithub = url => {
  if (url.includes('/search/commits')) return ok({ total_count: 69 });
  if (url.includes('/repos')) return ok([
    { stargazers_count: 4, forks_count: 1, language: 'TypeScript' },
    { stargazers_count: 5, forks_count: 0, language: 'Python' },
  ]);
  return ok({ public_repos: 21, followers: 7 });
};

describe('fetchRecentCommits', () => {
  it('queries commit search for the last 90 days and returns total_count', async () => {
    mockFetch.mockImplementation(happyGithub);
    expect(await fetchRecentCommits('octo', {})).toBe(69);
    const url = decodeURIComponent(mockFetch.mock.calls[0][0]);
    expect(url).toContain('/search/commits?q=author:octo author-date:>=');
  });

  it('returns null when search fails', async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 403 });
    expect(await fetchRecentCommits('octo', {})).toBeNull();
  });
});

describe('fetchGithubStats', () => {
  it('aggregates user, repo and commit data without the events feed', async () => {
    mockFetch.mockImplementation(happyGithub);
    const stats = await fetchGithubStats('octo', {});
    expect(stats).toMatchObject({
      publicRepos: 21, followers: 7, totalStars: 9, totalForks: 1, recentCommits: 69,
    });
    expect(mockFetch.mock.calls.some(([u]) => u.includes('/events'))).toBe(false);
  });

  it('throws with the GitHub status when the user lookup fails', async () => {
    mockFetch.mockImplementation(url =>
      url.includes('/search') || url.includes('/repos')
        ? happyGithub(url)
        : Promise.resolve({ ok: false, status: 404 }));
    await expect(fetchGithubStats('nobody', {})).rejects.toMatchObject({ status: 404 });
  });
});

const streakJson = {
  mode: 'daily', totalContributions: 275, firstContribution: '2021-02-20',
  longestStreak: { start: '2026-09-12', end: '2026-09-19', length: 8 },
  currentStreak: { start: '2026-12-08', end: '2026-12-10', length: 3 },
};

describe('fetchStreak', () => {
  it('reads the streak service JSON for the user and keeps only what the page shows', async () => {
    mockFetch.mockImplementation(() => ok(streakJson));
    expect(await fetchStreak('octo')).toEqual({
      total: 275, since: '2021-02-20',
      current: { length: 3, start: '2026-12-08', end: '2026-12-10' },
      longest: { length: 8, start: '2026-09-12', end: '2026-09-19' },
    });
    const url = mockFetch.mock.calls.at(-1)[0];
    expect(url).toContain('streak-stats.demolab.com');
    expect(url).toContain('user=octo');
    expect(url).toContain('type=json');
  });

  it('returns null on an error status, a thrown fetch, or an unexpected shape', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 500 });
    expect(await fetchStreak('octo')).toBeNull();
    mockFetch.mockRejectedValueOnce(new Error('down'));
    expect(await fetchStreak('octo')).toBeNull();
    mockFetch.mockImplementationOnce(() => ok({ error: 'User not found' }));
    expect(await fetchStreak('octo')).toBeNull();
  });
});

describe('api/github handler', () => {
  const mockRes = () => {
    const res = { headers: {} };
    res.setHeader = (k, v) => { res.headers[k] = v; };
    res.status = code => { res.statusCode = code; return res; };
    res.json = body => { res.body = body; return res; };
    return res;
  };

  it('returns stats with a short edge cache', async () => {
    mockFetch.mockImplementation(happyGithub);
    const res = mockRes();
    await handler({ query: {} }, res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ recentCommits: 69, authed: false, totalContributions: null });
    expect(res.headers['Cache-Control']).toContain('s-maxage=300');
  });

  it('includes the contribution streak, fetched server-side because the service sends no CORS header', async () => {
    mockFetch.mockImplementation(url => (url.includes('streak-stats') ? ok(streakJson) : happyGithub(url)));
    const res = mockRes();
    await handler({ query: {} }, res);
    expect(res.body.streak).toMatchObject({ total: 275, current: { length: 3 }, longest: { length: 8 } });
  });

  it('still returns stats with streak null when the streak service fails', async () => {
    mockFetch.mockImplementation(url => (url.includes('streak-stats') ? Promise.reject(new Error('down')) : happyGithub(url)));
    const res = mockRes();
    await handler({ query: {} }, res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ recentCommits: 69, streak: null });
  });

  it('returns 504 and does not cache when GitHub times out', async () => {
    mockFetch.mockRejectedValue(Object.assign(new Error('timed out'), { name: 'TimeoutError' }));
    const res = mockRes();
    await handler({ query: {} }, res);
    expect(res.statusCode).toBe(504);
    expect(res.headers['Cache-Control']).toBe('no-store');
  });
});
