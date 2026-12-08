import { Link } from 'react-router-dom';
import { IconArrowRight } from '../components/Icons';

export default function NotFoundPage() {
  return (
    <div className="page-wrap">
      <section className="nf" aria-label="Page not found">
        <div className="nf-big" aria-hidden="true">404</div>
        <div className="container nf-body">
          <div className="section-eyebrow">/ lost</div>
          <h1 className="nf-title">Page not found</h1>
          <p className="nf-text">That address doesn&apos;t match a page here. It may have moved, or the link has a typo.</p>
          <div className="nf-actions">
            <Link to="/" className="btn btn-primary">Back to home <IconArrowRight /></Link>
            <Link to="/projects" className="btn btn-ghost">See the projects</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
