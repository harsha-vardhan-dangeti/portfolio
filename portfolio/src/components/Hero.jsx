import { personal, hero } from '../data/portfolio';
import { IconArrowRight, IconGithub, IconLinkedIn, IconEmail, IconPin, IconSparkle } from './Icons';

export default function Hero() {
  const p = hero.portrait;

  return (
    <section id="hero" className="hero" aria-label="Introduction">
      {/* Giant word set behind the portrait, poster style. */}
      <div className="hero-bigword" aria-hidden="true">
        <span>{hero.bigWord}</span>
      </div>

      <div className="hero-portrait stagger s2">
        <img
          src={p.src}
          srcSet={`${p.srcSmall} 640w, ${p.src} ${p.width}w`}
          sizes="(max-width: 900px) 92vw, 46vw"
          width={p.width}
          height={p.height}
          alt={p.alt}
          fetchPriority="high"
        />
      </div>

      <div className="container hero-grid">

        {/* ── LEFT: who ── */}
        <div className="hero-left">
          <p className="hero-hello stagger s1">{hero.hello}</p>

          <h1 className="hero-name stagger s2">
            {personal.nameLine1}<br />{personal.nameLine2}
          </h1>

          <p className="hero-role stagger s2">{personal.title}</p>

          <p className="hero-tagline stagger s3">
            <strong>{hero.tagline.bold}</strong>{hero.tagline.rest}
          </p>

          {/* The nav already carries the resume, so the second action is a direct line. */}
          <div className="hero-ctas stagger s3">
            <a href="#work" className="btn btn-primary">
              See live projects <IconArrowRight />
            </a>
            <a href={`mailto:${personal.email}`} className="btn btn-ghost">
              Email me <IconEmail size={15} />
            </a>
          </div>

          <div className="hero-meta stagger s4">
            <span className="hero-loc"><IconPin size={13} />{personal.locationShort}</span>
            <span className="hero-meta-sep" aria-hidden="true" />
            <a href={personal.github.url} target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><IconGithub size={15} /></a>
            <a href={personal.linkedin.url} target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><IconLinkedIn size={15} /></a>
            <a href={`mailto:${personal.email}`} aria-label="Email" title="Email"><IconEmail size={15} /></a>
          </div>
        </div>

        {/* ── RIGHT: status and numbers ── */}
        <div className="hero-right">
          <div className="hero-callout stagger s2">
            <span className="hero-callout-icon"><IconSparkle size={13} /></span>
            <span>{hero.badge}</span>
          </div>

          <div className="hero-stats stagger s3" aria-label="Career highlights">
            {hero.stats.map(s => (
              <div key={s.value} className="hero-stat">
                <div className="stat-val">{s.value}</div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
