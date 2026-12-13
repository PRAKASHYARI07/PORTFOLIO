import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, ExternalLink, Github, Figma, CheckCircle2, Layers, Cpu, Eye } from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'intro' | 'design' | 'interaction' | 'development' | 'result'>('intro');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const tabs = [
    { id: 'intro', label: 'INTRODUCTION' },
    { id: 'design', label: 'DESIGN & FIGMA' },
    { id: 'interaction', label: 'INTERACTION' },
    { id: 'development', label: 'DEVELOPMENT' },
    { id: 'result', label: 'FINAL RESULT' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/70 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#F5F3EE] border-2 border-[#111111] rounded-2xl shadow-[12px_12px_0px_#111111] overflow-hidden my-8 z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 bg-[#FFFFFF] border-b-2 border-[#111111] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-[#111111] text-white text-xs font-bold font-display rounded uppercase">
                {project.title}
              </span>
              <span className="text-xs font-bold text-[#6F6F6F] font-display uppercase hidden sm:inline-block">
                {project.subtitle}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full border border-[#111111] bg-[#F5F3EE] hover:bg-[#FF5A36] hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex overflow-x-auto border-b border-[#E2DFD7] bg-[#FFFFFF] px-6 gap-2 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3 text-xs font-bold font-display tracking-wider uppercase whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#FF5A36] text-[#111111]'
                    : 'border-transparent text-[#6F6F6F] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
            {/* TAB: INTRODUCTION */}
            {activeTab === 'intro' && (
              <div className="space-y-6">
                <div className="relative rounded-xl overflow-hidden border-2 border-[#111111] aspect-[16/9] bg-black">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-display uppercase">
                    {project.title} — {project.subtitle}
                  </h3>
                  <p className="text-base sm:text-lg text-[#6F6F6F] leading-relaxed">
                    {project.caseStudy.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-white border border-[#111111] rounded-xl space-y-2">
                    <span className="text-xs font-bold text-[#FF5A36] font-display uppercase">
                      THE PROBLEM
                    </span>
                    <p className="text-xs sm:text-sm text-[#6F6F6F]">
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-[#111111] rounded-xl space-y-2">
                    <span className="text-xs font-bold text-[#FF5A36] font-display uppercase">
                      THE GOAL
                    </span>
                    <p className="text-xs sm:text-sm text-[#6F6F6F]">
                      {project.caseStudy.goal}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: DESIGN & FIGMA */}
            {activeTab === 'design' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold font-display text-[#111111] uppercase">
                    FIGMA DESIGN SYSTEM & SCREENS
                  </h4>
                  <p className="text-sm text-[#6F6F6F]">
                    {project.caseStudy.designSystem}
                  </p>
                </div>

                {/* Mockup Screen Breakdown */}
                {project.mockupScreens && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {project.mockupScreens.map((screen) => (
                      <div
                        key={screen.name}
                        className="p-4 bg-white border border-[#111111] rounded-xl space-y-1.5 shadow-[2px_2px_0px_#111111]"
                      >
                        <span className="px-2 py-0.5 bg-[#F5F3EE] border border-[#111111] text-[10px] font-bold font-display rounded uppercase text-[#111111]">
                          {screen.tag}
                        </span>
                        <div className="font-bold text-sm text-[#111111] font-display">
                          {screen.name}
                        </div>
                        <p className="text-xs text-[#6F6F6F] leading-snug">
                          {screen.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-5 bg-white border border-[#111111] rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#FF5A36] font-display uppercase">
                    <Layers className="w-4 h-4" />
                    <span>WIREFRAMES & ATOMIC TOKENS</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6F6F6F]">
                    {project.caseStudy.wireframes}
                  </p>
                </div>
              </div>
            )}

            {/* TAB: INTERACTION */}
            {activeTab === 'interaction' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold font-display text-[#111111] uppercase">
                    INTERACTION & PROTOTYPING
                  </h4>
                  <p className="text-sm text-[#6F6F6F]">
                    {project.caseStudy.prototype}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-white border border-[#111111] rounded-xl space-y-2 text-center">
                    <div className="text-2xl font-extrabold text-[#FF5A36] font-display">
                      300ms
                    </div>
                    <div className="text-xs font-bold text-[#111111] font-display uppercase">
                      Micro-Transitions
                    </div>
                    <p className="text-[11px] text-[#6F6F6F]">
                      Natural spring easing curves for sheet drawers and card expansion.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-[#111111] rounded-xl space-y-2 text-center">
                    <div className="text-2xl font-extrabold text-[#263BFF] font-display">
                      Touch Ready
                    </div>
                    <div className="text-xs font-bold text-[#111111] font-display uppercase">
                      Ergonomic Targets
                    </div>
                    <p className="text-[11px] text-[#6F6F6F]">
                      Oversized 48px+ tap surfaces tailored for mobile single-hand usage.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-[#111111] rounded-xl space-y-2 text-center">
                    <div className="text-2xl font-extrabold text-[#111111] font-display">
                      Smart Animate
                    </div>
                    <div className="text-xs font-bold text-[#111111] font-display uppercase">
                      Figma Logic
                    </div>
                    <p className="text-[11px] text-[#6F6F6F]">
                      Component variant interactions matching production React state.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#FFFFFF] border border-[#111111] rounded-xl space-y-2">
                  <span className="text-xs font-bold text-[#111111] font-display uppercase">
                    USER FLOW ARCHITECTURE
                  </span>
                  <p className="text-xs font-mono text-[#6F6F6F]">
                    {project.caseStudy.userFlow}
                  </p>
                </div>
              </div>
            )}

            {/* TAB: DEVELOPMENT */}
            {activeTab === 'development' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold font-display text-[#111111] uppercase">
                    FIGMA → REACT → BROWSER
                  </h4>
                  <p className="text-sm text-[#6F6F6F]">
                    {project.caseStudy.development}
                  </p>
                </div>

                <div className="p-4 bg-[#111111] text-white rounded-xl font-mono text-xs space-y-2 overflow-x-auto">
                  <div className="text-[#FF5A36]">// Frontend Stack Execution:</div>
                  <div className="text-gray-300">
                    Framework: <span className="text-emerald-400">React 19 + TypeScript</span><br />
                    Styling: <span className="text-cyan-400">Tailwind CSS 4.0</span><br />
                    Animations: <span className="text-amber-400">Motion (framer-motion)</span><br />
                    Bundler: <span className="text-purple-400">Vite</span>
                  </div>
                </div>

                <div className="p-4 bg-white border border-[#111111] rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#FF5A36] font-display uppercase">
                    <Cpu className="w-4 h-4" />
                    <span>CHALLENGES & SOLUTIONS</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6F6F6F]">
                    {project.caseStudy.challenges}
                  </p>
                </div>
              </div>
            )}

            {/* TAB: FINAL RESULT */}
            {activeTab === 'result' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold font-display text-[#111111] uppercase">
                    WHAT I LEARNED & TAKEAWAYS
                  </h4>
                  <p className="text-sm text-[#6F6F6F]">
                    {project.caseStudy.whatILearned}
                  </p>
                </div>

                <div className="p-6 bg-white border-2 border-[#111111] rounded-xl space-y-4 shadow-[4px_4px_0px_#111111]">
                  <div className="text-sm font-bold font-display text-[#111111] uppercase">
                    PROJECT KEY OUTCOMES
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3 bg-[#F5F3EE] rounded-lg">
                        <div className="text-xl font-extrabold text-[#FF5A36] font-display">
                          {m.value}
                        </div>
                        <div className="text-[10px] font-bold text-[#6F6F6F] uppercase font-display">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Direct Links Bar */}
            <div className="pt-4 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#111111] text-xs font-bold uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <Figma className="w-3.5 h-3.5 text-[#FF5A36]" />
                  <span>FIGMA →</span>
                </a>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF5A36] text-white text-xs font-bold uppercase font-display rounded-full hover:bg-[#111111] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>LIVE DEMO →</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#111111] text-xs font-bold uppercase font-display text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GITHUB →</span>
                </a>
              </div>

              <button
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-bold font-display uppercase text-[#6F6F6F] hover:text-[#111111]"
              >
                CLOSE [ESC]
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
