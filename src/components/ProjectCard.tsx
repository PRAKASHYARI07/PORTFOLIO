import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight, Figma, Github, ExternalLink, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectProject: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onSelectProject,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      id={`project-${project.id}`}
      className="group relative border-2 border-[#111111] bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[8px_8px_0px_#111111] transition-all duration-300 hover:shadow-[12px_12px_0px_#FF5A36] space-y-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DFD7] pb-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-bold font-display">
            0{index + 1}
          </span>
          <span className="text-xs font-bold tracking-widest text-[#FF5A36] uppercase font-display">
            {project.subtitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#6F6F6F]">
            {project.role}
          </span>
          <span className="text-[#E2DFD7]">·</span>
          <span className="text-xs font-mono font-bold text-[#111111]">
            {project.year}
          </span>
        </div>
      </div>

      {/* Main Content Grid: Info & Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Project Details & Action Buttons */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <motion.h3
              animate={{ x: isHovered ? 6 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-display uppercase flex items-center gap-3"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                className={`w-8 h-8 text-[#FF5A36] transition-transform duration-300 ${
                  isHovered ? 'translate-x-1 -translate-y-1' : ''
                }`}
              />
            </motion.h3>
            <p className="text-base sm:text-lg text-[#6F6F6F] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Tools & Tech Tags */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold tracking-wider text-[#6F6F6F] uppercase font-display">
              TOOLS & TECHNOLOGIES
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 bg-[#F5F3EE] border border-[#111111] rounded-md text-xs font-bold font-display text-[#111111]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Primary & Direct Outbound Links */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111111] text-white text-xs font-bold tracking-wider uppercase font-display rounded-full hover:bg-[#FF5A36] transition-colors duration-200 shadow-md"
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Quick outbound links */}
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-3 bg-[#F5F3EE] border border-[#111111] text-xs font-bold tracking-wider uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
              title="Open Figma File / Prototype"
            >
              <Figma className="w-3.5 h-3.5 text-[#FF5A36]" />
              <span>FIGMA</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-3 bg-[#F5F3EE] border border-[#111111] text-xs font-bold tracking-wider uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
              title="Open Live Prototype"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#263BFF]" />
              <span>LIVE DEMO</span>
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-3 bg-[#F5F3EE] border border-[#111111] text-xs font-bold tracking-wider uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
              title="Open GitHub Repository"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GITHUB</span>
            </a>
          </div>
        </div>

        {/* Right Column: Large Editorial Project Image Mockup (Clickable with Custom VIEW cursor) */}
        <div
          className="lg:col-span-7 cursor-pointer"
          data-cursor="project"
          onClick={() => onSelectProject(project)}
        >
          <div className="relative overflow-hidden rounded-xl border-2 border-[#111111] bg-[#111111] aspect-[16/10] group-hover:border-[#FF5A36] transition-colors duration-300">
            {/* Project Image with Subtle Scale & Hover Animation */}
            <motion.img
              src={project.image}
              alt={`${project.title} - ${project.subtitle}`}
              animate={{ scale: isHovered ? 1.04 : 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />

            {/* Bottom Glass Overlay Bar */}
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#111111]/90 via-[#111111]/50 to-transparent flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF5A36]" />
                <span className="text-xs font-bold font-display tracking-wider uppercase">
                  {project.client}
                </span>
              </div>
              <span className="text-[11px] font-mono bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full">
                Interactive Case Study →
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
