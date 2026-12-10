import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { AboutEducationSection } from './components/sections/AboutEducationSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceTimelineSection } from './components/sections/ExperienceTimelineSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { CaseStudyDrawer } from './components/ui/CaseStudyDrawer';
import { portfolioData } from './data/portfolioData';
import type { ProjectCaseStudy } from './types/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleSelectProject = useCallback(
    (project: ProjectCaseStudy, triggerEl: HTMLElement | null) => {
      lastTriggerRef.current = triggerEl;
      setSelectedProject(project);
    },
    [],
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
    const triggerEl = lastTriggerRef.current;
    if (triggerEl && typeof triggerEl.focus === 'function') {
      window.setTimeout(() => triggerEl.focus(), 40);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06060C] text-[#F5F5F7]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FF69B4] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#06060C]"
        >
          Skip to main content
        </a>

        <Navbar brandName={portfolioData.profile.fullName} navItems={portfolioData.navItems} />

        <main id="main-content">
          <HeroSection profile={portfolioData.profile} />

          <AboutEducationSection
            profile={portfolioData.profile}
            education={portfolioData.education}
          />

          <ExperienceTimelineSection timeline={portfolioData.timeline} />

          <ProjectsSection
            projects={portfolioData.projects}
            onSelectProject={handleSelectProject}
          />

          <SkillsSection domains={portfolioData.skillDomains} />

          <AchievementsSection achievements={portfolioData.achievements} />

          <ContactSection
            headline={portfolioData.contact.headline}
            lead={portfolioData.contact.lead}
            channels={portfolioData.contact.channels}
            ownerName={portfolioData.profile.fullName}
          />
        </main>

        <CaseStudyDrawer project={selectedProject} onClose={handleCloseDrawer} />
      </div>
    </MotionConfig>
  );
}
