import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { BusIllustration } from './BusIllustration';

export const BusScrollCompanion: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeStop, setActiveStop] = useState('01 HERO');
  const [isNearEnd, setIsNearEnd] = useState(false);

  const stops = [
    { id: 'hero', num: '01', name: 'HOME', pos: 0.0 },
    { id: 'about', num: '02', name: 'ABOUT', pos: 0.25 },
    { id: 'work', num: '03', name: 'PROJECTS', pos: 0.60 },
    { id: 'contact', num: '04', name: 'CONTACT', pos: 0.95 },
  ];

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setScrollPercent(latest);
      setIsNearEnd(latest > 0.94);

      let current = stops[0];
      for (const stop of stops) {
        if (latest >= stop.pos - 0.08) {
          current = stop;
        }
      }
      setActiveStop(`${current.num} ${current.name}`);
    });
  }, [scrollYProgress]);

  const handleStopClick = (stopId: string) => {
    const el = document.getElementById(stopId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Vertical Road Rail (Fixed on right edge) */}
      <aside
        aria-label="Portfolio Journey Road Navigator"
        className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center select-none"
      >
        {/* Road Track Background */}
        <div className="relative h-[420px] w-12 flex flex-col items-center">
          {/* Asphalt Road Lane */}
          <div className="absolute inset-y-0 w-3 bg-[#E2DFD7] border-x border-[#111111]/40 rounded-full overflow-hidden flex flex-col items-center">
            {/* Road dashed center line */}
            <div className="w-[1.5px] h-full border-r border-dashed border-[#FF5A36]/70" />
          </div>

          {/* Active Travel Progress Fill */}
          <div
            className="absolute top-0 w-3 bg-[#FF5A36] rounded-full transition-all duration-150"
            style={{ height: `${Math.min(100, Math.max(4, scrollPercent * 100))}%` }}
          />

          {/* Station Milestone Pins */}
          <div className="absolute inset-y-0 flex flex-col justify-between items-center py-2 z-10">
            {stops.map((stop) => {
              const isPassed = scrollPercent >= stop.pos - 0.05;
              return (
                <button
                  key={stop.id}
                  onClick={() => handleStopClick(stop.id)}
                  className="group relative flex items-center justify-center p-1"
                  title={`Go to ${stop.num} ${stop.name}`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-200 ${
                      isPassed
                        ? 'bg-[#111111] border-[#111111] scale-110'
                        : 'bg-[#FFFFFF] border-[#6F6F6F] group-hover:border-[#FF5A36]'
                    }`}
                  />

                  {/* Tooltip on hover */}
                  <span className="absolute right-7 px-2 py-0.5 bg-[#111111] text-white text-[10px] font-bold font-display rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                    {stop.num} {stop.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Gliding Miniature Bus following Scroll Progress */}
          <div
            className="absolute -left-12 pointer-events-none transition-transform duration-75 z-20"
            style={{
              top: `${Math.min(380, Math.max(0, scrollPercent * 370))}px`,
            }}
          >
            <div className="rotate-90 origin-center transform scale-[0.38]">
              <BusIllustration
                isMoving={!isNearEnd}
                headlightsOn={!isNearEnd}
                direction="right"
              />
            </div>
          </div>
        </div>

        {/* Small Journey HUD / Meter */}
        <div className="mt-4 px-2.5 py-1.5 bg-[#FFFFFF] border border-[#111111] rounded-md shadow-sm text-center">
          <div className="text-[9px] font-bold tracking-widest text-[#FF5A36] font-display uppercase">
            STATION
          </div>
          <div className="text-[11px] font-bold text-[#111111] font-display whitespace-nowrap">
            {activeStop}
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet Bottom Progress Road Strip */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F5F3EE]/90 backdrop-blur-md border-t border-[#E2DFD7] px-4 py-2 flex items-center justify-between shadow-lg select-none">
        <div className="flex items-center gap-2">
          <div className="w-10 h-5 relative overflow-hidden flex items-center">
            <div className="scale-[0.24] origin-left">
              <BusIllustration isMoving={!isNearEnd} headlightsOn={!isNearEnd} />
            </div>
          </div>
          <span className="text-[11px] font-bold font-display text-[#111111] tracking-wider uppercase">
            {activeStop}
          </span>
        </div>

        {/* Horizontal Mini Road Bar */}
        <div className="flex items-center gap-2">
          <div className="w-24 sm:w-36 h-2 bg-[#E2DFD7] rounded-full overflow-hidden border border-[#111111]/30">
            <div
              className="h-full bg-[#FF5A36] rounded-full transition-all duration-100"
              style={{ width: `${Math.min(100, Math.max(5, scrollPercent * 100))}%` }}
            />
          </div>
          <span className="text-[10px] font-mono font-medium text-[#6F6F6F]">
            {Math.round(scrollPercent * 100)}%
          </span>
        </div>
      </div>
    </>
  );
};
