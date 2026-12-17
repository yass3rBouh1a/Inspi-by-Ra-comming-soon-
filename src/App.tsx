import React, { useState, useEffect } from 'react';
import { ProposalId, ProjectItem } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { ProjectsGallery } from './components/ProjectsGallery';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { ProposalSwitcher } from './components/ProposalSwitcher';
import { ProjectModal } from './components/ProjectModal';
import { PROPOSALS } from './data/agencyData';

export default function App() {
  const [proposal, setProposal] = useState<ProposalId>('editorial');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Switch document class or background according to proposal
  useEffect(() => {
    const root = document.documentElement;
    if (proposal === 'art-object') {
      root.style.backgroundColor = '#0B0B0C';
      root.style.colorScheme = 'dark';
    } else if (proposal === 'quiet-luxury') {
      root.style.backgroundColor = '#F2ECE4';
      root.style.colorScheme = 'light';
    } else {
      root.style.backgroundColor = '#FAF9F6';
      root.style.colorScheme = 'light';
    }
  }, [proposal]);

  const activePropInfo = PROPOSALS.find((p) => p.id === proposal) || PROPOSALS[0];

  return (
    <div
      className={`min-h-screen transition-colors duration-700 relative selection:bg-neutral-900 selection:text-white ${
        proposal === 'art-object'
          ? 'bg-[#0B0B0C] text-neutral-100'
          : proposal === 'quiet-luxury'
          ? 'bg-[#F2ECE4] text-[#1E1B18]'
          : 'bg-[#FAF9F6] text-neutral-900'
      }`}
    >
      {/* Discreet Banner Header indicator for the currently viewed proposal */}
      <div
        className={`w-full py-1.5 px-4 text-center text-[10px] tracking-[0.25em] uppercase font-mono transition-colors duration-500 border-b ${
          proposal === 'art-object'
            ? 'bg-[#121214] text-neutral-400 border-neutral-800'
            : proposal === 'quiet-luxury'
            ? 'bg-[#EAE4DC] text-[#7A7165] border-[#DCD3C6]'
            : 'bg-[#F0EFEA] text-neutral-600 border-neutral-200'
        }`}
      >
        <span className="font-semibold text-current">{activePropInfo.name}</span>
        <span className="mx-2 opacity-40">·</span>
        <span className="hidden sm:inline opacity-70">{activePropInfo.tagline}</span>
        <span className="ml-2 text-current underline underline-offset-2 opacity-80 cursor-pointer" onClick={() => {
          const nextIdx = (PROPOSALS.findIndex(p => p.id === proposal) + 1) % PROPOSALS.length;
          setProposal(PROPOSALS[nextIdx].id);
        }}>
          (Alterner proposition)
        </span>
      </div>

      {/* 1. HEADER */}
      <Header
        proposal={proposal}
        onOpenQuoteModal={() => scrollToSection('quote')}
      />

      {/* 2. HERO */}
      <main>
        <Hero
          proposal={proposal}
          onExploreClick={() => scrollToSection('projects')}
          onQuoteClick={() => scrollToSection('quote')}
        />

        {/* 3. ABOUT */}
        <About proposal={proposal} />

        {/* 4. SERVICES */}
        <Services
          proposal={proposal}
        />

        {/* 5. PROJECTS / GALLERY */}
        <ProjectsGallery
          proposal={proposal}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 6. REQUEST A QUOTE */}
        <QuoteSection proposal={proposal} />
      </main>

      {/* 7. FOOTER */}
      <Footer proposal={proposal} />

      {/* Floating Proposal Switcher (3 Art Directions) */}
      <ProposalSwitcher
        currentProposal={proposal}
        onSelectProposal={(id) => setProposal(id)}
      />

      {/* Project Lightbox / Detailed Architectural View */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        proposal={proposal}
        onQuoteFromProject={() => scrollToSection('quote')}
      />
    </div>
  );
}
