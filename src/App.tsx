import React, { useState } from 'react';
import { Project } from './types';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BusScrollCompanion } from './components/BusScrollCompanion';
import { About } from './components/About';
import { SelectedWork } from './components/SelectedWork';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F5F3EE] text-[#111111] font-sans selection:bg-[#FF5A36] selection:text-white">
      {/* Subtle Custom Desktop Cursor */}
      <CustomCursor />

      {/* Fixed Header Navbar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Signature Scroll Bus Journey Companion */}
      <BusScrollCompanion />

      {/* Main Editorial Content Stream: Home, About, Projects, Contact */}
      <main className="relative z-10">
        {/* 01. Home / Hero Section */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* 02. About Me Section */}
        <About />

        {/* 03. Selected Projects (DROP, KAAM, FIXIT) */}
        <SelectedWork onSelectProject={(project) => setSelectedProject(project)} />

        {/* 04. Contact Section & Final Bus Station Stop */}
        <Contact />
      </main>

      {/* Editorial Footer */}
      <Footer />

      {/* Clean Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Resume / CV Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
