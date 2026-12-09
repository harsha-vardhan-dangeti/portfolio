import FeaturedWork from '../components/FeaturedWork';
import Projects from '../components/Projects';

export default function ProjectsPage() {
  return (
    <div className="page-wrap">
      <FeaturedWork headingLevel={1} />
      <Projects />
    </div>
  );
}
