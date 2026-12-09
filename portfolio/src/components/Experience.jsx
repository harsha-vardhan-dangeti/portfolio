import { experience, education } from '../data/portfolio';

const pad = n => String(n).padStart(2, '0');

export default function Experience({ headingLevel = 2 } = {}) {
  // 1 when this section opens its own page, 2 when it sits inside another.
  const Title = `h${headingLevel}`;
  return (
    <section id="experience" aria-label="Work experience and education">
      <div className="container">

        {/* ── Work History ── */}
        <div className="section-eyebrow r">/ experience</div>
        <div className="sec-head r d1">
          <Title className="h2">Work History</Title>
          <span className="sec-rule" aria-hidden="true" />
        </div>

        <ol className="timeline">
          {experience.map((job, i) => (
            <li key={i} className={`tl-item r d${Math.min(i + 1, 4)}`}>
              <span className={`tl-num${job.current ? ' tl-num--current' : ''}`}>{pad(i + 1)}</span>
              <div className="tl-head">
                <h3 className="tl-role">{job.role}</h3>
                <span className="tl-dates">{job.dates}</span>
              </div>
              <div className="tl-company">{job.company}</div>
              <ul className="tl-bullets">
                {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
              <div className="tags tags--outline">
                {job.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </li>
          ))}
        </ol>

        {/* ── Education ── */}
        <div className="section-eyebrow r" style={{ marginTop: '4.5rem' }}>/ education</div>
        <div className="sec-head r d1">
          <h2>Education</h2>
          <span className="sec-rule" aria-hidden="true" />
        </div>

        <div className="edu-list">
          {education.map((edu, i) => (
            <article key={i} className={`edu-row r d${i + 1}`}>
              <div className="tl-head">
                <h3 className="tl-role">{edu.degree}</h3>
                <span className="tl-dates">{edu.dates}</span>
              </div>
              <div className="tl-company">
                {[edu.institution, edu.location].filter(Boolean).join(' · ')}
              </div>
              {(edu.field || edu.grade) && (
                <div className="edu-facts">
                  {edu.field && <span>{edu.field}</span>}
                  {edu.grade && <span className="edu-grade">{edu.grade}</span>}
                </div>
              )}
              {edu.highlights.length > 0 && (
                <ul className="tl-bullets">
                  {edu.highlights.map((h, j) => <li key={j}>{h}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
