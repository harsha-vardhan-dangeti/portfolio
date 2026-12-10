import { projects } from '../data/portfolio';
import { IconGithub, IconExternal } from './Icons';
import Architecture from './Architecture';

const hostOf = url => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const pad = n => String(n).padStart(2, '0');
const hasCode = p => p.github && p.github !== '#';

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

/* The screenshot in a browser frame. A public app's screenshot opens the app;
   a private one (demoLocked) opens the code, since its live URL is a sign-in page. */
function Shot({ p }) {
  const href = p.demoLocked ? p.github : p.demo;
  const frame = (
    <>
      <div className="feat-bar" aria-hidden="true">
        <span /><span /><span />
        <em>{hostOf(p.demo)}{p.demoLocked && ' · sample data'}</em>
      </div>
      <img src={p.image} alt={p.imageAlt} loading="lazy" width="1040" height="650" />
    </>
  );
  if (!href) return <div className="feat-shot">{frame}</div>;
  return (
    <a
      href={href}
      className="feat-shot"
      target="_blank"
      rel="noopener"
      aria-label={p.demoLocked ? `Read the ${p.title} code` : `Open ${p.title} ${(p.demoLabel ?? 'live site').toLowerCase()}`}
    >
      {frame}
    </a>
  );
}

function Actions({ p }) {
  if (p.demoLocked) {
    return (
      <div className="feat-actions">
        {hasCode(p) && (
          <a href={p.github} className="btn btn-primary" target="_blank" rel="noopener">
            <IconGithub /> Read the code
          </a>
        )}
        <a href={p.demo} className="btn btn-ghost" target="_blank" rel="noopener">
          <IconExternal /> Live app (private, sign-in only)
        </a>
      </div>
    );
  }
  return (
    <div className="feat-actions">
      <a href={p.demo} className="btn btn-primary" target="_blank" rel="noopener">
        <IconExternal /> {p.demoLabel ? `Open the ${p.demoLabel.toLowerCase()}` : 'Open live site'}
      </a>
      {hasCode(p) && (
        <a href={p.github} className="btn btn-ghost" target="_blank" rel="noopener">
          <IconGithub /> Read the code
        </a>
      )}
    </div>
  );
}

// Live, shipped projects: the strongest evidence on the site, so they get
// real screenshots, a jump list, and direct "open the app" links.
export default function FeaturedWork({ heading = 'Live projects', intro, headingLevel = 2 }) {
  const featured = projects.filter(p => p.featured);
  const Title = `h${headingLevel}`;

  return (
    <section id="work" className="feat" aria-label="Live projects">
      <div className="container">
        <div className="section-eyebrow r">/ projects</div>
        <div className="sec-head r d1">
          <Title className="h2">{heading}</Title>
          <span className="sec-rule" aria-hidden="true" />
        </div>
        <p className="r d2 feat-intro">
          {intro ?? 'Built and deployed end to end. Open them, click around, read the code.'}
        </p>

        <nav className="feat-jump r d2" aria-label="Projects on this page">
          {featured.map((p, i) => (
            <a key={p.slug} href={`#${p.slug}`}>
              <span className="feat-jump-num" aria-hidden="true">{pad(i + 1)}</span>
              <span className="feat-jump-name">{p.title}</span>
              <span className="feat-jump-kind">{p.kind}</span>
            </a>
          ))}
        </nav>

        <div className="feat-list">
          {featured.map((p, i) => (
            <article key={p.title} id={p.slug} className="feat-item r">
              {p.image ? (
                <div className={`feat-case${i % 2 ? ' flip' : ''}`}>
                  <Shot p={p} />
                  <div className="feat-body">
                    <CaseHead n={i + 1} p={p} />
                    <p className="feat-desc">{p.description}</p>
                    {p.highlights?.length > 0 && (
                      <ul className="feat-points">
                        {p.highlights.map(h => <li key={h}>{h}</li>)}
                      </ul>
                    )}
                    <Tags tags={p.tags} />
                    <Actions p={p} />
                  </div>
                </div>
              ) : (
                <div className="feat-compact">
                  <div>
                    <CaseHead n={i + 1} p={p} />
                    <p className="feat-desc">{p.description}</p>
                    {p.highlights?.length > 0 && (
                      <ul className="feat-points">
                        {p.highlights.map(h => <li key={h}>{h}</li>)}
                      </ul>
                    )}
                    <Tags tags={p.tags} />
                  </div>
                  <Actions p={p} />
                </div>
              )}
              {p.architecture && <Architecture title={p.title} architecture={p.architecture} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
