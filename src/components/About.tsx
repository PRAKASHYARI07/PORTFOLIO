import React from 'react';
import { motion } from 'motion/react';
import { personalInfo, portfolioImages } from '../data/portfolioData';
import { MapPin, GraduationCap, Compass, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  const { about } = personalInfo;

  const icons = [
    <MapPin key="pin" className="w-5 h-5 text-[#FF5A36]" />,
    <GraduationCap key="grad" className="w-5 h-5 text-[#FF5A36]" />,
    <Compass key="compass" className="w-5 h-5 text-[#FF5A36]" />,
    <Sparkles key="sparkles" className="w-5 h-5 text-[#FF5A36]" />,
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-[#E2DFD7]"
    >
      {/* Section Label */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-xs font-bold tracking-widest text-[#FF5A36] uppercase font-display">
          02 / ABOUT ME
        </span>
        <div className="h-[1px] w-12 bg-[#FF5A36]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Portrait */}
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[0.95] text-[#111111] font-display uppercase whitespace-pre-line">
            {about.heading}
          </h2>

          {/* Minimalist Editorial Portrait with Thin Border & Shadow */}
          <div className="relative group max-w-md">
            <div className="relative overflow-hidden rounded-xl border-2 border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0px_#111111]">
              <img
                src={portfolioImages.about}
                alt="Prakash Yari — UI/UX & Frontend Developer"
                className="w-full h-[360px] sm:h-[420px] object-cover object-center grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#FFFFFF]/90 backdrop-blur-sm border border-[#111111] rounded-lg flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider uppercase font-display text-[#111111]">
                  Prakash Yari
                </span>
                <span className="text-[11px] font-mono text-[#6F6F6F]">
                  Kathmandu, Nepal
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Bio Paragraphs & 4-Item Information Grid */}
        <div className="lg:col-span-7 space-y-12 lg:pt-4">
          {/* Paragraphs */}
          <div className="space-y-6 text-lg sm:text-xl text-[#6F6F6F] leading-relaxed">
            <p className="text-[#111111] font-medium text-xl sm:text-2xl leading-snug">
              {about.introParagraph1}
            </p>
            <p>
              {about.introParagraph2}
            </p>
            <p>
              {about.introParagraph3}
            </p>
          </div>

          {/* Structured 4-Item Information Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {about.infoGrid.map((item, index) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-5 bg-[#FFFFFF] border border-[#111111] rounded-xl shadow-[3px_3px_0px_#111111] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-widest text-[#6F6F6F] uppercase font-display">
                    {item.label}
                  </span>
                  {icons[index]}
                </div>
                <div className="text-base sm:text-lg font-bold text-[#111111] font-display">
                  {item.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Academic & Philosophy note */}
          <div className="p-6 bg-[#FFFFFF] border-l-4 border-l-[#FF5A36] border border-[#E2DFD7] rounded-r-xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#FF5A36] font-display">
              Tribhuvan University Affiliated
            </div>
            <p className="text-sm text-[#6F6F6F]">
              Currently enrolled in the Bachelor of Information Technology (BIT) curriculum with an emphasis on Human-Computer Interaction, Web Standards, and Modern Software Architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
