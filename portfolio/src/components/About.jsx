import { Link } from 'react-router-dom';
import { about } from '../data/portfolio';
import Avatar from './Avatar';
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
            {about.paragraphs.map((p, i) => (
              <p key={i} className={`r d${i + 1}`}>{p}</p>
            ))}
          </div>

          <aside className="about-card r d2" aria-label="Quick facts">
            <Avatar />
            {about.facts.map((f, i) => (
              <div key={i} className="about-row">
                <div className="row-lbl">{f.label}</div>
                <div className="row-val">
                  {f.highlight
                    ? <span className="avail-dot">{f.value}</span>
                    : f.value}
                </div>
              </div>
            ))}
          </aside>
        </div>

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
            <Link to="/contact" className="qp-cta">
              {about.quote.cta} <IconSparkle size={12} />
            </Link>
          </figure>
        </div>
      </div>
    </section>
  );
}
