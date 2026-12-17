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
import { IntroLoader } from './components/IntroLoader';

const PROPOSAL: ProposalId = 'editorial';
const SECTION_IDS = ['hero', 'about', 'services', 'projects', 'quote', 'contact'] as const;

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

  // Navigation clavier (flèches haut/bas/gauche/droite) entre sections et éléments internes
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }

      const isDown = e.key === 'ArrowDown' || e.key === 'PageDown';
      const isUp = e.key === 'ArrowUp' || e.key === 'PageUp';
      const isRight = e.key === 'ArrowRight';
      const isLeft = e.key === 'ArrowLeft';

      if (!isDown && !isUp && !isRight && !isLeft) return;

      // Trouver la section actuellement visible
      let currentIdx = 0;
      let bestDist = Infinity;
      SECTION_IDS.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return;
        const dist = Math.abs(el.getBoundingClientRect().top);
        if (dist < bestDist) {
          bestDist = dist;
          currentIdx = idx;
        }
      });

      const currentSection = SECTION_IDS[currentIdx];

      // Flèches gauche/droite uniquement pour naviguer dans les réalisations
      if (isLeft || isRight) {
        if (currentSection === 'projects') {
          const stepEvent = new CustomEvent('section-step', {
            detail: { section: 'projects', direction: isRight ? 1 : -1 },
            cancelable: true,
          });
          if (!window.dispatchEvent(stepEvent)) {
            e.preventDefault();
          }
        }
        return;
      }

      e.preventDefault();
      const direction = isDown ? 1 : -1;

      if (currentSection === 'services' || currentSection === 'projects') {
        const stepEvent = new CustomEvent('section-step', {
          detail: { section: currentSection, direction },
          cancelable: true,
        });
        // Si la section a consommé l'événement (un élément interne a défilé), on reste sur la section
        if (!window.dispatchEvent(stepEvent)) {
          return;
        }
      }

      const nextIdx = Math.max(0, Math.min(SECTION_IDS.length - 1, currentIdx + direction));
      if (nextIdx !== currentIdx) {
        scrollToSection(SECTION_IDS[nextIdx]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <div className="min-h-screen transition-colors duration-700 relative selection:bg-neutral-900 selection:text-white bg-[#FAF9F6] text-neutral-900">
      <IntroLoader />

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
