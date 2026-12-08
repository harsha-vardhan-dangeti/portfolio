import { Link } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { IconArrowRight } from './Icons';

const pad = n => String(n).padStart(2, '0');

// Home-page teaser: one numbered card per live project. The full case studies
// live on /projects; this just gets a reviewer into a running app in one click.
export default function SelectedProjects() {
  const featured = projects.filter(p => p.featured);

  return (
    <section id="work" className="sel" aria-label="Selected projects">
      <div className="container">
        <div className="section-eyebrow r">/ work</div>
        <div className="sec-head r d1">
          <h2>Selected projects</h2>
          <span className="sec-rule" aria-hidden="true" />
          <Link to="/projects" className="sel-all">
            View all projects <IconArrowRight />
          </Link>
        </div>

        <ol className="sel-grid" aria-label="Selected projects">
          {featured.map((p, i) => {
            // Job Hunt HQ is behind an allow-listed sign-in, so its card opens the code.
            const href = p.demoLocked ? p.github : p.demo;
            return (
              <li key={p.title} className={`sel-item r d${Math.min(i + 1, 4)}`}>
                <a href={href} className="sel-card" target="_blank" rel="noopener">
                  <div className="sel-thumb">
                    {p.image
                      ? <img src={p.image} alt={p.imageAlt} loading="lazy" width="1040" height="650" />
                      : (
                        <div className="sel-poster" aria-hidden="true">
                          <span className="sel-poster-word">{p.title}</span>
                          <span className="sel-poster-note">Private app · open the code</span>
                        </div>
                      )}
                  </div>
                  <div className="sel-meta">
                    <span className="sel-num">{pad(i + 1)}</span>
                    <div className="sel-text">
                      <h3 className="sel-name">{p.title}</h3>
                      <p className="sel-kind">{p.kind}</p>
                    </div>
                    <span className="sel-arrow" aria-hidden="true"><IconArrowRight /></span>
                  </div>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
