import Certifications from '../components/Certifications';
import Talks from '../components/Talks';

// Talks and the hackathon lead: they say more about the work than course badges.
export default function AchievementsPage() {
  return (
    <div className="page-wrap">
      <Talks headingLevel={1} />
      <div className="divider" />
      <Certifications />
    </div>
  );
}
