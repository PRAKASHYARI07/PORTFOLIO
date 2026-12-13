import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'project'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop devices with hover support
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isProject = target.closest('[data-cursor="project"]');
      const isInteractive = target.closest('button, a, input, textarea, [data-cursor="pointer"], .cursor-pointer');

      if (isProject) {
        setCursorType('project');
      } else if (isInteractive) {
        setCursorType('hover');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main Cursor follower */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: cursorType === 'project' ? 1 : cursorType === 'hover' ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 400,
          mass: 0.2,
        }}
      >
        {cursorType === 'project' ? (
          <div className="w-16 h-16 rounded-full bg-[#111111] text-white flex items-center justify-center text-[11px] font-bold tracking-widest uppercase shadow-xl font-display">
            VIEW
          </div>
        ) : cursorType === 'hover' ? (
          <div className="w-8 h-8 rounded-full border-2 border-[#FF5A36] bg-[#FF5A36]/10 backdrop-blur-[1px]" />
        ) : (
          <div className="w-3.5 h-3.5 rounded-full bg-[#111111]" />
        )}
      </motion.div>
    </>
  );
};
