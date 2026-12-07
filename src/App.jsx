import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import DataStreamCanvas from './components/DataStreamCanvas';
import GlowingCursor from './components/GlowingCursor';
import PortfolioGuide from './components/PortfolioGuide';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CredentialsSection from './components/CredentialsSection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-slate-50 text-base leading-relaxed text-slate-900 motion-safe:transition-colors motion-safe:duration-200 dark:bg-[#050811] dark:text-slate-100 sm:text-lg">
      <DataStreamCanvas isDark={isDark} />
      <GlowingCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2.5 focus:text-base focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main id="main-content" className="safe-x relative z-10 overflow-x-clip">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <CredentialsSection />
      </main>

      <div className="relative z-10">
        <ContactFooter />
      </div>

      <PortfolioGuide />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
