import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileDown } from 'lucide-react';
import { HeroBusStage } from './HeroBusStage';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const headlineLines = ['DESIGNING', 'DIGITAL', 'EXPERIENCES.'];

  const scrollToWork = () => {
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-36 pb-12 sm:pb-16 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-[#E2DFD7]"
    >
      {/* Top Section / Header Meta */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Headline & Supporting Info */}
        <div className="lg:col-span-8 space-y-6">
          {/* Small tracked uppercase label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FF5A36]" />
            <p className="text-xs sm:text-sm font-bold tracking-widest text-[#111111] uppercase font-display">
              UI/UX DESIGNER · FRONTEND DEVELOPER
            </p>
            <span className="hidden sm:inline-block text-[#E2DFD7]">|</span>
            <span className="hidden sm:inline-block text-xs font-semibold tracking-wider text-[#6F6F6F] uppercase font-display">
              BIT Student · Nepal
            </span>
          </motion.div>

          {/* Giant Editorial Headline (Line by Line reveal) */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[115px] font-extrabold tracking-tighter leading-[0.9] text-[#111111] font-display uppercase">
            {headlineLines.map((line, idx) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2 + idx * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Right Asymmetric Meta Details (Location & Availability) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="lg:col-span-4 lg:pt-4 space-y-4 text-left lg:text-right"
        >
          <div className="inline-block px-3 py-1.5 bg-[#FFFFFF] border border-[#111111] rounded-full shadow-sm text-xs font-semibold text-[#111111] font-display">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-2 animate-pulse" />
            AVAILABLE FOR INTERNSHIPS & FREELANCE
          </div>

          <p className="text-xs font-mono text-[#6F6F6F]">
            LOCATED IN NEPAL · 2026<br />
            FIGMA → REACT → BROWSER
          </p>
        </motion.div>
      </div>

      {/* Mid & Bottom Row: Description, CTA Buttons & Signature Bus Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-10 sm:pt-14">
        {/* Supporting text & Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-8"
        >
          <p className="text-lg sm:text-xl text-[#6F6F6F] leading-relaxed max-w-xl font-normal">
            I'm <strong className="text-[#111111] font-semibold">Prakash</strong> — a UI/UX Designer and Frontend Developer who enjoys turning ideas into clean, interactive and responsive digital experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToWork}
              className="group relative inline-flex items-center gap-3 px-7 py-4 bg-[#111111] text-white text-sm font-bold tracking-wider uppercase font-display rounded-full overflow-hidden hover:bg-[#FF5A36] transition-colors duration-300 shadow-md"
            >
              <span>VIEW MY WORK</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>

            <button
              onClick={onOpenResume}
              className="group inline-flex items-center gap-2 px-7 py-4 bg-transparent text-[#111111] border-2 border-[#111111] text-sm font-bold tracking-wider uppercase font-display rounded-full hover:bg-[#111111] hover:text-white transition-all duration-300"
            >
              <FileDown className="w-4 h-4" />
              <span>DOWNLOAD CV</span>
            </button>
          </div>
        </motion.div>

        {/* The Animated Miniature Bus Signature Stage */}
        <div className="lg:col-span-6 pt-4 lg:pt-0">
          <HeroBusStage />
        </div>
      </div>
    </section>
  );
};
