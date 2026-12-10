import { Link } from 'react-router-dom';
import { experience } from '../data/portfolio';
import { IconArrowRight } from './Icons';
import { withFigures } from '../lib/figures';
import { companyTenure } from '../lib/tenure';

// One-glance answer to "what do you do today?" for the home page: three picked
// results, with the full role on /experience.
export default function NowSnapshot() {
  const job = experience.find(j => j.current) ?? experience[0];
  if (!job) return null;
  const picks = job.homeHighlights?.map(n => job.bullets[n]).filter(Boolean) ?? job.bullets.slice(0, 3);
  const more = job.bullets.length - picks.length;
  // Lead with the whole time at the company: the current role alone (~2 yrs)
  // undersells it. An earlier role there makes the current one a promotion.
  const tenure = companyTenure(experience, job.company);
  const earlier = experience.find(j => j !== job && j.company === job.company);
  const roleDates = job.dates.split('·')[0].trim();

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
            {tenure && (
              <p className="now-tenure">
                <strong>{tenure.years}</strong>
                <span>years at {job.company}, since {tenure.since}</span>
              </p>
            )}
            <p className="now-role">{job.role}</p>
            <p className="now-dates">{roleDates}</p>
            {earlier && <p className="now-where">Promoted from {earlier.role}</p>}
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
