import { githubStats, personal } from '../data/portfolio';
import { useGithubData } from '../hooks/useGithubData';
import { IconStar } from './Icons';

const u = githubStats.username;

const streakUrl =
  `https://streak-stats.demolab.com/?user=${u}&theme=transparent&hide_border=true&background=121212&ring=e5252d&fire=ff4a4f&currStreakLabel=ff4a4f&sideLabels=a3a3a3&dates=858585&sideNums=f5f5f4&currStreakNum=f5f5f4`;

const icons = {
  folder: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
  star:   <IconStar />,
  people: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  commit: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><line x1="1.05" y1="12" x2="7" y2="12"/><line x1="17.01" y1="12" x2="22.96" y2="12"/></svg>,
};

function StatValue({ loading, value }) {
  if (loading) return <span className="gh-skeleton" aria-label="Loading…" />;
  if (value === undefined || value === null) return <span>—</span>;
  return <span>{value.toLocaleString()}</span>;
}

// Prefer the accurate last-year contribution total (token-only) over the
// commit-search count, and label honestly for whichever we actually have.
function resolveCommitStat(data) {
  if (data?.totalContributions != null) {
    return { label: 'Contributions (1y)', value: data.totalContributions };
  }
  return { label: 'Commits (90d)', value: data?.recentCommits };
}

// Streak dates are calendar days; format them in UTC so they never shift.
const day = iso => new Date(`${iso}T00:00:00Z`)
  .toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const month = iso => new Date(`${iso}T00:00:00Z`)
  .toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const range = s => (s.length === 0 ? 'Not active'
  : s.start === s.end ? day(s.start) : `${day(s.start)} – ${day(s.end)}`);

function StreakPanel({ streak, loading }) {
  let body;
  if (loading) {
    body = (
      <div className="gh-streak">
        {[0, 1, 2].map(i => (
          <div key={i} className="gh-streak-col"><span className="gh-skeleton" /></div>
        ))}
      </div>
    );
  } else if (streak) {
    body = (
      <div className="gh-streak">
        <div className="gh-streak-col">
          <span className="gh-streak-num">{streak.total.toLocaleString()}</span>
          <span className="gh-streak-lbl">Total contributions</span>
          {streak.since && <span className="gh-streak-range">since {month(streak.since)}</span>}
        </div>
        <div className="gh-streak-col is-current">
          <span className="gh-streak-ring"><span className="gh-streak-num">{streak.current.length}</span></span>
          <span className="gh-streak-lbl">Current streak</span>
          <span className="gh-streak-range">{range(streak.current)}</span>
        </div>
        <div className="gh-streak-col">
          <span className="gh-streak-num">{streak.longest.length}</span>
          <span className="gh-streak-lbl">Longest streak</span>
          <span className="gh-streak-range">{range(streak.longest)}</span>
        </div>
      </div>
    );
  } else {
    // The proxy couldn't reach the streak service (or isn't running, as in
    // plain `vite dev`): fall back to the service's own image.
    body = <img src={streakUrl} alt="GitHub contribution streak" className="gh-streak-img" loading="lazy" />;
  }

  return (
    <section className="gh-panel" aria-labelledby="gh-streak-title">
      <div className="gh-panel-head">
        <span className="gh-panel-label" id="gh-streak-title">Contribution streak</span>
        <span className="gh-panel-note">all public repos</span>
      </div>
      {body}
    </section>
  );
}

// Languages ranked by public repo count, shaded from the theme red down to grey.
function LanguagesPanel({ langs, loading }) {
  return (
    <section className="gh-panel" aria-labelledby="gh-langs-title">
      <div className="gh-panel-head">
        <span className="gh-panel-label" id="gh-langs-title">Top languages</span>
        <span className="gh-panel-note">share of public repos</span>
      </div>

      {loading && (
        <div className="gh-lang-rows">
          {[0, 1, 2, 3].map(i => <span key={i} className="gh-skeleton gh-skeleton-row" />)}
        </div>
      )}

      {!loading && langs.length === 0 && <p className="gh-empty">No public repos found.</p>}

      {!loading && langs.length > 0 && (
        <ul className="gh-lang-rows" role="list">
          {langs.map((l, i) => (
            <li key={l.lang} className="gh-lang-row">
              <span className={`gh-lang-dot gh-shade-${i}`} aria-hidden="true" />
              <span className="gh-lang-name">{l.lang}</span>
              <span className="gh-lang-track" aria-hidden="true">
                <span className={`gh-lang-seg gh-shade-${i}`} style={{ width: `${l.pct}%` }} />
              </span>
              <span className="gh-lang-pct">{l.pct}%</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function GithubStats({ headingLevel = 2 } = {}) {
  // 1 when this section opens its own page, 2 when it sits inside another.
  const Title = `h${headingLevel}`;
  const { data, loading, error } = useGithubData(u);

  return (
    <section id="github" aria-label="GitHub stats">
      <div className="container">
        <div className="section-eyebrow r">/ github</div>
        <div className="sec-head r d1" style={{ marginBottom: '1rem' }}>
          <Title className="h2">GitHub Activity</Title>
          <span className="sec-rule" aria-hidden="true" />
        </div>
        <p className="gh-intro r d2">
          Live numbers from my public GitHub,{' '}
          <a className="gh-handle" href={personal.github.url} target="_blank" rel="noopener">@{u}</a>.
          {error && <span className="gh-error"> (Could not fetch live data)</span>}
        </p>

        <ul className="gh-strip r d2" role="list" aria-label="GitHub numbers">
          {githubStats.highlights.map(h => {
            // Commit count resolves to accurate yearly contributions when a
            // token is set, otherwise the 90-day commit search count.
            const stat = h.key === 'recentCommits'
              ? resolveCommitStat(data)
              : { label: h.label, value: data?.[h.key] };
            return (
              <li key={h.key} className="gh-stat">
                <span className="gh-stat-icon" aria-hidden="true">{icons[h.icon]}</span>
                <span className="gh-stat-val"><StatValue loading={loading} value={stat.value} /></span>
                <span className="gh-stat-lbl">{stat.label}</span>
              </li>
            );
          })}
        </ul>

        <div className="gh-panels r d3">
          <StreakPanel streak={data?.streak} loading={loading} />
          <LanguagesPanel langs={data?.topLangs || []} loading={loading} />
        </div>

        <div className="gh-cta r d4">
          <a href={personal.github.url} className="btn btn-ghost" target="_blank" rel="noopener">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
