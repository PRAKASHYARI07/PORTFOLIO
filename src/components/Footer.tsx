import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-14 sm:py-20 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto select-none">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#E2DFD7]">
        {/* Left Side: Brand Name & Title */}
        <div className="space-y-3">
          <div className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-[#111111] uppercase flex items-center gap-2">
            <span>PRAKASH YARI</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36]" />
          </div>

          <div className="text-xs sm:text-sm font-bold tracking-wider text-[#6F6F6F] font-display uppercase">
            UI/UX DESIGNER · FRONTEND DEVELOPER · VISUAL DESIGNER
          </div>

          <div className="text-xs font-mono text-[#111111]">
            NEPAL · 2026
          </div>
        </div>

        {/* Right Side: Navigation Links & Back to Top */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-bold font-display uppercase tracking-wider">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="text-[#6F6F6F] hover:text-[#111111] transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[#6F6F6F] hover:text-[#111111] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-[#6F6F6F] hover:text-[#111111] transition-colors"
          >
            Email
          </a>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FFFFFF] border border-[#111111] text-[#111111] rounded-full hover:bg-[#FF5A36] hover:text-white transition-colors shadow-sm"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Sub-credit */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6F6F6F]">
        <div>
          Designed in Figma & built with React & Tailwind CSS.
        </div>
        <div>
          © 2026 Prakash Yari. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
