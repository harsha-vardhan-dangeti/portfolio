import { talks } from '../data/portfolio';

export default function Talks({ headingLevel = 2 } = {}) {
  // 1 when this section opens its own page, 2 when it sits inside another.
  const Title = `h${headingLevel}`;
  return (
    <section id="talks" aria-label="Talks and achievements">
      <div className="container">
        <div className="section-eyebrow r">/ talks & achievements</div>
        <div className="sec-head r d1">
          <Title className="h2">Talks & Achievements</Title>
          <span className="sec-rule" aria-hidden="true" />
        </div>

        <div className="talks-list">
          {talks.map((t, i) => (
            <div key={i} className={`talk-card r d${i + 1}`}>
              <span className="talk-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="talk-title">{t.title}</h3>
                <div className="talk-meta">{t.meta}</div>
                <p className="talk-desc">{t.description}</p>
                {t.note && <p className="talk-note">{t.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
