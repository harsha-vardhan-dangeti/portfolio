import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { useScrollReveal } from './hooks/useScrollReveal';
import { usePageMeta } from './hooks/usePageMeta';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

import HomePage        from './pages/HomePage';
import AboutPage       from './pages/AboutPage';
import ExperiencePage  from './pages/ExperiencePage';
import ProjectsPage    from './pages/ProjectsPage';
import SkillsPage      from './pages/SkillsPage';
import AchievementsPage from './pages/AchievementsPage';
import GithubPage      from './pages/GithubPage';
import ContactPage     from './pages/ContactPage';
import NotFoundPage    from './pages/NotFoundPage';

// Must live inside the router to access useLocation
function Inner() {
  const { theme, toggle } = useTheme();
  useScrollReveal();
  usePageMeta();

  return (
    <>
      <ScrollToTop />
      <Nav theme={theme} onToggleTheme={toggle} />
      <main>
        <Routes>
          <Route path="/"             element={<HomePage />} />
          <Route path="/about"        element={<AboutPage />} />
          <Route path="/experience"   element={<ExperiencePage />} />
          <Route path="/projects"     element={<ProjectsPage />} />
          <Route path="/skills"       element={<SkillsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/github"       element={<GithubPage />} />
          <Route path="/contact"      element={<ContactPage />} />
          <Route path="*"             element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Inner />
    </BrowserRouter>
  );
}
