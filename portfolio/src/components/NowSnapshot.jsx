import { Link } from 'react-router-dom';
import { experience } from '../data/portfolio';
import { IconArrowRight } from './Icons';

// A result's headline figure: "200 TB", "80%", "8,000+", "500+".
const FIGURE = /(\d[\d,.]*(?:\s?TB|%|\+))/;

/** The bullet with its figures in <strong>, so a skim still catches the numbers. */
function withFigures(text) {
  return text.split(FIGURE).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

// One-glance answer to "what do you do today?" for the home page: three picked
// results, with the full role on /experience.
export default function NowSnapshot() {
  const job = experience.find(j => j.current) ?? experience[0];
  if (!job) return null;
  const picks = job.homeHighlights?.map(n => job.bullets[n]).filter(Boolean) ?? job.bullets.slice(0, 3);
  const more = job.bullets.length - picks.length;

  return (
    <section className="now" aria-label="Current role">
      <div className="container">
        <div className="section-eyebrow r">/ now</div>
        <div className="sec-head r d1">
          <h2 className="now-heading">Right now</h2>
          <span className="sec-rule" aria-hidden="true" />
        </div>
        <div className="now-grid">
          <div className="now-card r d1">
            <p className="now-role">{job.role}</p>
            <p className="now-where">{job.company}</p>
            <p className="now-dates">{job.dates}</p>
            <Link to="/experience" className="now-link">
              Full experience and education <IconArrowRight />
            </Link>
          </div>
          <div className="r d2">
            <ul className="now-points">
              {picks.map(b => <li key={b}>{withFigures(b)}</li>)}
            </ul>
            {more > 0 && (
              <p className="now-more">
                <Link to="/experience">{more} more results on the Experience page</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
