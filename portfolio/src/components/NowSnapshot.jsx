import { Link } from 'react-router-dom';
import { experience } from '../data/portfolio';
import { IconArrowRight } from './Icons';

// One-glance answer to "what do you do today?" for the home page.
export default function NowSnapshot() {
  const job = experience.find(j => j.current) ?? experience[0];
  if (!job) return null;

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
          <ul className="now-points r d2">
            {job.bullets.map(b => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
