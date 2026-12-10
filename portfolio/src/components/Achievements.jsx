import { talks, personal } from '../data/portfolio';
import { useCertifications } from '../hooks/useCertifications';
import { formatCertDate } from '../lib/credentials';
import { IconExternal } from './Icons';

// LinkedIn courses without their own credential URL link to the profile list.
const linkedinCertsPage = `${personal.linkedin.url.replace(/\/+$/, '')}/details/certifications/`;

// Home-page band: talks and the hackathon on the left, certificates on the
// right. It replaced the separate /achievements page, which now redirects here.
export default function Achievements() {
  const { certifications } = useCertifications(personal.credly);

  return (
    <section id="achievements" className="ach" aria-labelledby="achievements-title">
      <div className="container">
        <div className="section-eyebrow r">/ achievements</div>
        <div className="sec-head r d1">
          <h2 id="achievements-title" className="h2">Achievements</h2>
          <span className="sec-rule" aria-hidden="true" />
        </div>

        <div className="ach-grid">
          <div className="ach-col r d2">
            <h3 className="ach-sub">Talks &amp; recognition</h3>
            <div className="talks-list">
              {talks.map((t, i) => (
                <div key={t.title} className="talk-card">
                  <span className="talk-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4 className="talk-title">{t.title}</h4>
                    <div className="talk-meta">{t.meta}</div>
                    <p className="talk-desc">{t.description}</p>
                    {t.note && <p className="talk-note">{t.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ach-col r d3">
            <h3 className="ach-sub">Certifications</h3>
            <div className="certs-list">
              {certifications.map(c => (
                <div key={c.url || `${c.name}-${c.issuer}`} className="cert-card">
                  {c.image ? (
                    <img src={c.image} alt={c.name} className="cert-badge-img" loading="lazy" />
                  ) : c.badge ? (
                    <div className="cert-badge-emoji">{c.badge}</div>
                  ) : null}
                  <div className="cert-body">
                    <div className="cert-issuer">{c.issuer}</div>
                    <div className="cert-name">{c.name}</div>
                    {c.date && <div className="cert-date">{formatCertDate(c.date)}</div>}
                    <a href={c.url || linkedinCertsPage} className="cert-link" target="_blank" rel="noopener">
                      View credential <IconExternal />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
