import { projects } from '../data/portfolio';
import { IconGithub, IconExternal } from './Icons';
import Architecture from './Architecture';

const hostOf = url => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const pad = n => String(n).padStart(2, '0');

function CaseHead({ n, p }) {
  return (
    <div className="feat-head">
      <span className="feat-num" aria-hidden="true">{pad(n)}</span>
      <div>
        <h3 className="feat-title">{p.title}</h3>
        <p className="feat-kind">{p.kind}</p>
      </div>
    </div>
  );
}

const Tags = ({ tags }) => (
  <div className="tags tags--outline">
    {tags.map(t => <span key={t} className="tag">{t}</span>)}
  </div>
);

// Live, shipped projects: the strongest evidence on the site, so they get
// real screenshots and direct "open the app" links rather than icon buttons.
export default function FeaturedWork({ heading = 'Live projects', intro }) {
  const featured = projects.filter(p => p.featured);
  const withImage = featured.filter(p => p.image);
  const compact = featured.filter(p => !p.image);

  return (
    <section id="work" className="feat" aria-label="Live projects">
      <div className="container">
        <div className="section-eyebrow r">/ projects</div>
        <div className="sec-head r d1">
          <h2>{heading}</h2>
          <span className="sec-rule" aria-hidden="true" />
        </div>
        <p className="r d2 feat-intro">
          {intro ?? 'Built and deployed end to end. Open them, click around, read the code.'}
        </p>

        <div className="feat-list">
          {withImage.map((p, i) => (
            <article key={p.title} className="feat-item r">
              <div className={`feat-case${i % 2 ? ' flip' : ''}`}>
                <a
                  href={p.demo}
                  className="feat-shot"
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open ${p.title} live site`}
                >
                  <div className="feat-bar" aria-hidden="true">
                    <span /><span /><span />
                    <em>{hostOf(p.demo)}</em>
                  </div>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" width="1040" height="650" />
                </a>

                <div className="feat-body">
                  <CaseHead n={featured.indexOf(p) + 1} p={p} />
                  <p className="feat-desc">{p.description}</p>
                  {p.highlights?.length > 0 && (
                    <ul className="feat-points">
                      {p.highlights.map(h => <li key={h}>{h}</li>)}
                    </ul>
                  )}
                  <Tags tags={p.tags} />
                  <div className="feat-actions">
                    <a href={p.demo} className="btn btn-primary" target="_blank" rel="noopener">
                      <IconExternal /> Open live site
                    </a>
                    {p.github && p.github !== '#' && (
                      <a href={p.github} className="btn btn-ghost" target="_blank" rel="noopener">
                        <IconGithub /> Read the code
                      </a>
                    )}
                  </div>
                </div>
              </div>
              {p.architecture && <Architecture title={p.title} architecture={p.architecture} />}
            </article>
          ))}

          {compact.map(p => (
            <article key={p.title} className="feat-item r">
              <div className="feat-compact">
                <div>
                  <CaseHead n={featured.indexOf(p) + 1} p={p} />
                  <p className="feat-desc">{p.description}</p>
                  {p.highlights?.length > 0 && (
                    <ul className="feat-points">
                      {p.highlights.map(h => <li key={h}>{h}</li>)}
                    </ul>
                  )}
                  <Tags tags={p.tags} />
                </div>
                <div className="feat-actions">
                  {p.github && p.github !== '#' && (
                    <a href={p.github} className="btn btn-primary" target="_blank" rel="noopener">
                      <IconGithub /> Read the code
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} className="btn btn-ghost" target="_blank" rel="noopener">
                      <IconExternal /> Live (sign-in required)
                    </a>
                  )}
                </div>
              </div>
              {p.architecture && <Architecture title={p.title} architecture={p.architecture} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
