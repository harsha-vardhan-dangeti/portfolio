import Hero from '../components/Hero';
import SelectedProjects from '../components/SelectedProjects';
import NowSnapshot from '../components/NowSnapshot';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';

// The home page is the one-scroll pitch: who, proof (live work), current
// role, talks and certificates, then how to reach me — so a reviewer never
// has to hunt through tabs.
export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedProjects />
      <NowSnapshot />
      <Achievements />
      <Contact />
    </>
  );
}
