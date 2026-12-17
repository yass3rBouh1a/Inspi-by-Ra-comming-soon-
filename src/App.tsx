import React, { useState, useEffect } from 'react';
import { ProposalId, ProjectItem } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { ProjectsGallery } from './components/ProjectsGallery';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

const PROPOSAL: ProposalId = 'editorial';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.backgroundColor = '#FAF9F6';
    root.style.colorScheme = 'light';
  }, []);

  return (
    <div className="min-h-screen transition-colors duration-700 relative selection:bg-neutral-900 selection:text-white bg-[#FAF9F6] text-neutral-900">
      {/* 1. HEADER */}
      <Header
        proposal={PROPOSAL}
        onOpenQuoteModal={() => scrollToSection('quote')}
      />

      {/* 2. HERO */}
      <main>
        <Hero
          proposal={PROPOSAL}
          onExploreClick={() => scrollToSection('projects')}
          onQuoteClick={() => scrollToSection('quote')}
        />

        {/* 3. ABOUT */}
        <About proposal={PROPOSAL} />

        {/* 4. SERVICES */}
        <Services
          proposal={PROPOSAL}
        />

        {/* 5. PROJECTS / GALLERY */}
        <ProjectsGallery
          proposal={PROPOSAL}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 6. REQUEST A QUOTE */}
        <QuoteSection proposal={PROPOSAL} />
      </main>

      {/* 7. FOOTER */}
      <Footer proposal={PROPOSAL} />

      {/* Project Lightbox / Detailed Architectural View */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        proposal={PROPOSAL}
        onQuoteFromProject={() => scrollToSection('quote')}
      />
    </div>
  );
}
