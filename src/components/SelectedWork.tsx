import React from 'react';
import { projectsData } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { Project } from '../types';

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject }) => {
  return (
    <section
      id="work"
      className="py-20 sm:py-28 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-[#E2DFD7]"
    >
      {/* Section Label & Editorial Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tracking-widest text-[#FF5A36] uppercase font-display">
              03 / PROJECTS
            </span>
            <div className="h-[1px] w-12 bg-[#FF5A36]" />
          </div>

          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.9] text-[#111111] font-display uppercase">
            THINGS<br />
            I'VE<br />
            BUILT.
          </h2>
        </div>

        <div className="max-w-md space-y-2">
          <p className="text-base sm:text-lg text-[#6F6F6F]">
            Selected concept and portfolio projects showcasing the end-to-end process from Figma component architecture to responsive React code.
          </p>
          <div className="text-xs font-mono font-bold text-[#FF5A36]">
            EXACTLY 03 FEATURED PRODUCT EXPERIENCES
          </div>
        </div>
      </div>

      {/* 3 Main Large Editorial Project Cards */}
      <div className="space-y-12 sm:space-y-16">
        {projectsData.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
};
