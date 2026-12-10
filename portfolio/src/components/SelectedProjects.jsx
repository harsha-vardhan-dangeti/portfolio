import { Link } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { IconArrowRight, IconExternal, IconGithub } from './Icons';

const pad = n => String(n).padStart(2, '0');

// Home-page teaser: one numbered card per live project. Each card opens its
// case study on /projects (how it works, what it shows), with the live app and
// the code as smaller links underneath for anyone who wants to jump straight in.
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
          {featured.map((p, i) => (
            <li key={p.title} className={`sel-item r d${Math.min(i + 1, 4)}`}>
              <Link to={`/projects#${p.slug}`} className="sel-card" aria-label={`${p.title}: ${p.kind}. Read the case study`}>
                <div className="sel-thumb">
                  <img src={p.image} alt="" loading="lazy" width="1040" height="650" />
                </div>
                <div className="sel-meta">
                  <span className="sel-num">{pad(i + 1)}</span>
                  <div className="sel-text">
                    <h3 className="sel-name">{p.title}</h3>
                    <p className="sel-kind">{p.kind}</p>
                  </div>
                  <span className="sel-arrow" aria-hidden="true"><IconArrowRight /></span>
                </div>
              </Link>
              <div className="sel-links">
                {!p.demoLocked && (
                  <a href={p.demo} target="_blank" rel="noopener" aria-label={`${p.title} live ${(p.demoLabel ?? 'site').toLowerCase()}`}>
                    <IconExternal /> {p.demoLabel ?? 'Live'}
                  </a>
                )}
                {p.github && p.github !== '#' && (
                  <a href={p.github} target="_blank" rel="noopener" aria-label={`${p.title} code on GitHub`}>
                    <IconGithub /> Code
                  </a>
                )}
                {p.demoLocked && <span className="sel-private">Private app</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
