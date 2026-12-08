import { personal } from '../data/portfolio';
import { IconEmail, IconLinkedIn, IconGithub, IconArrowRight } from './Icons';

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact">
      <div className="container">
        <div className="section-eyebrow r">/ contact</div>

        <div className="contact-grid">
          <div className="contact-copy">
            <p className="contact-script r d1" aria-hidden="true">Say hello</p>
            <h2 className="contact-title r d1">Let's build something.</h2>
            <p className="contact-lede r d2">
              Open to backend and AI engineering roles: production services,
              message pipelines, and LLM workflows that hold up in production.
              Remote or hybrid.
            </p>
          </div>

          <div className="contact-panel r d2">
            <span className="cp-label">Email me</span>
            <a href={`mailto:${personal.email}`} className="contact-email-btn">
              <IconEmail size={16} />
              <span className="cp-email">{personal.email}</span>
              <span className="cp-go" aria-hidden="true"><IconArrowRight /></span>
            </a>

            <span className="cp-label">Or find me on</span>
            <div className="contact-social-row">
              <a href={personal.linkedin.url} className="contact-social-link" target="_blank" rel="noopener">
                <IconLinkedIn size={14} />
                {personal.linkedin.handle}
              </a>
              <a href={personal.github.url} className="contact-social-link" target="_blank" rel="noopener">
                <IconGithub size={14} />
                {personal.github.handle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
