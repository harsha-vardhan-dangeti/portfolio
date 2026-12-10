import { Link } from 'react-router-dom';
import { about, personal } from '../data/portfolio';
import { withFigures } from '../lib/figures';
import { IconSparkle, StepIcon } from './Icons';

const pad = n => String(n).padStart(2, '0');

export default function About({ headingLevel = 2 } = {}) {
  // 1 when this section opens its own page, 2 when it sits inside another.
  const Title = `h${headingLevel}`;
  return (
    <section id="about" aria-label="About">
      <div className="container">
        <div className="section-eyebrow r">/ about</div>
        <div className="sec-head r d1">
          <Title className="h2">{about.heading}</Title>
          <span className="sec-rule" aria-hidden="true" />
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p className="about-lead r d1">{about.lead}</p>
            {about.paragraphs.map((p, i) => (
              <div key={p.label} className={`about-block r d${i + 2}`}>
                <span className="about-kicker">{pad(i + 1)} / {p.label}</span>
                <p>{withFigures(p.text)}</p>
              </div>
            ))}
          </div>

          {/* Poster-style portrait: square photo, a red block offset behind it,
              and a caption strip in the site's mono/display type. */}
          <figure className="about-portrait r d2" aria-labelledby="about-portrait-name">
            <div className="ap-frame">
              <img src={personal.avatar} alt={personal.name} width="480" height="480" loading="lazy" />
            </div>
            <figcaption className="ap-cap">
              <span className="ap-name" id="about-portrait-name">{personal.name}</span>
              <span className="ap-role">{personal.title}</span>
            </figcaption>
          </figure>
        </div>

        <dl className="about-facts r d2" aria-label="Quick facts">
          {about.facts.map(f => (
            <div key={f.label} className="about-fact">
              <dt className="row-lbl">{f.label}</dt>
              <dd className="row-val">
                {f.highlight ? <span className="avail-dot">{f.value}</span> : f.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="about-lower">
          <div className="process r d1">
            <h3 className="process-title" id="how-i-build">How I build</h3>
            <ol className="process-list" aria-labelledby="how-i-build">
              {about.process.map((s, i) => (
                <li key={s.name} className="process-step">
                  <span className="ps-num">{pad(i + 1)}</span>
                  <span className="ps-icon"><StepIcon name={s.icon} /></span>
                  <div className="ps-body">
                    <div className="ps-name">{s.name}</div>
                    <p className="ps-detail">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="quote-panel r d2">
            <span className="qp-mark" aria-hidden="true">“</span>
            <blockquote><p>{about.quote.text}</p></blockquote>
            <figcaption className="qp-sign">{about.quote.signature}</figcaption>
            <Link to="/#contact" className="qp-cta">
              {about.quote.cta} <IconSparkle size={12} />
            </Link>
          </figure>
        </div>
      </div>
    </section>
  );
}
