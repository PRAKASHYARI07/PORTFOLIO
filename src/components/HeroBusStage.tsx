import React from 'react';
import { motion } from 'motion/react';
import { BusIllustration } from './BusIllustration';

export const HeroBusStage: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto h-[160px] sm:h-[190px] flex items-center justify-center select-none">
      {/* Background Soft Road Terrain / Horizon */}
      <div className="absolute inset-0 flex flex-col justify-end pointer-events-none">
        {/* Minimal Mountain / Hill Silhouettes */}
        <svg
          viewBox="0 0 500 100"
          className="w-full h-[50px] opacity-35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M 0 100 L 80 45 L 170 100 L 260 30 L 360 100 L 440 50 L 500 100 Z" fill="#E2DFD7" />
        </svg>

        {/* Minimalist Road Surface with Border */}
        <div className="relative w-full h-[36px] bg-[#FFFFFF] border-y-2 border-[#111111] shadow-[0_4px_12px_rgba(0,0,0,0.04)] flex items-center overflow-hidden">
          {/* Moving Road Center Dashes */}
          <motion.div
            animate={{ x: [-80, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
            className="flex gap-6 whitespace-nowrap opacity-60 w-[200%]"
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="inline-block w-8 h-[3px] bg-[#FF5A36] rounded-full shrink-0" />
            ))}
          </motion.div>
        </div>

        {/* Grass / Ground Base strip */}
        <div className="w-full h-[12px] bg-[#EAE7DE] border-b border-[#111111]" />
      </div>

      {/* Stylized Minimal Trees */}
      <div className="absolute left-4 sm:left-8 bottom-[48px] pointer-events-none flex items-end gap-3 z-0">
        {/* Tree 1 */}
        <div className="flex flex-col items-center">
          <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[24px] border-b-[#111111]" />
          <div className="w-[3px] h-[10px] bg-[#111111]" />
        </div>
        {/* Tree 2 */}
        <div className="flex flex-col items-center">
          <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[18px] border-b-[#6F6F6F]" />
          <div className="w-[2px] h-[8px] bg-[#111111]" />
        </div>
      </div>

      {/* Road Signboard: NEPAL -> DIGITAL JOURNEY */}
      <div className="absolute right-4 sm:right-8 bottom-[48px] pointer-events-none flex flex-col items-center z-0">
        <div className="px-2.5 py-1 bg-[#111111] text-white border border-[#111111] rounded-[4px] shadow-sm text-[9px] font-bold font-display tracking-widest uppercase flex items-center gap-1">
          <span>NEPAL</span>
          <span className="text-[#FF5A36]">→</span>
          <span>DEV</span>
        </div>
        <div className="w-[3px] h-[14px] bg-[#111111]" />
      </div>

      {/* The Animated Bus (enters smoothly on load, drives with physics) */}
      <motion.div
        initial={{ x: -180, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          delay: 0.9,
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 -bottom-[1px]"
      >
        <BusIllustration isMoving={true} headlightsOn={true} scale={0.9} />
      </motion.div>
    </div>
  );
};
