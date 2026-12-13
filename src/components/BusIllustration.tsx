import React from 'react';
import { motion } from 'motion/react';

interface BusIllustrationProps {
  isMoving?: boolean;
  headlightsOn?: boolean;
  scale?: number;
  direction?: 'right' | 'left';
  className?: string;
}

/**
 * Crisp, stylized 2.5D / Isometric Miniature Bus.
 * Features rotating wheels, suspension bounce, dual-tone orange/white body,
 * glowing headlights, and soft drop shadow.
 */
export const BusIllustration: React.FC<BusIllustrationProps> = ({
  isMoving = true,
  headlightsOn = true,
  scale = 1,
  direction = 'right',
  className = '',
}) => {
  return (
    <div
      className={`relative inline-block select-none ${className}`}
      style={{
        transform: `scale(${scale}) ${direction === 'left' ? 'scaleX(-1)' : ''}`,
        transformOrigin: 'center center',
      }}
      aria-label="Prakash's Journey Bus"
    >
      {/* Headlights Light Beam (Cast forward onto ground) */}
      {headlightsOn && (
        <motion.div
          animate={isMoving ? { opacity: [0.75, 0.9, 0.75] } : { opacity: 0.8 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute -right-28 top-8 w-32 h-14 pointer-events-none z-0"
          style={{
            background: 'linear-gradient(90deg, rgba(255, 230, 160, 0.5) 0%, rgba(255, 230, 160, 0) 100%)',
            clipPath: 'polygon(0% 30%, 100% 0%, 100% 100%, 0% 70%)',
          }}
        />
      )}

      {/* Ground Soft Contact Shadow */}
      <motion.div
        animate={isMoving ? { scaleX: [1, 1.04, 1], opacity: [0.35, 0.45, 0.35] } : { scaleX: 1, opacity: 0.3 }}
        transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
        className="absolute -bottom-2 left-3 right-3 h-3 bg-[#111111]/30 rounded-full blur-[2px] z-0"
      />

      {/* Main Bus Body with Suspension Bounce */}
      <motion.div
        animate={
          isMoving
            ? {
                y: [0, -2, 0, 1, 0],
                rotate: [0, -0.6, 0, 0.6, 0],
              }
            : { y: 0, rotate: 0 }
        }
        transition={{
          repeat: Infinity,
          duration: 0.8,
          ease: 'easeInOut',
        }}
        className="relative z-10"
      >
        <svg
          width="170"
          height="95"
          viewBox="0 0 170 95"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.12)]"
        >
          {/* Main Bus Chassis - Lower Half Orange (#FF5A36) */}
          <path
            d="M 12 36 L 152 36 Q 164 36 164 48 L 164 68 Q 164 74 156 74 L 14 74 Q 6 74 6 68 L 6 48 Q 6 36 12 36 Z"
            fill="#FF5A36"
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Upper Body / Roof Cabin - Off White / Cream */}
          <path
            d="M 14 18 L 140 18 Q 158 18 160 36 L 8 36 Q 10 18 14 18 Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Roof Rack Luggage Rail */}
          <path
            d="M 28 13 L 132 13 M 40 13 L 40 18 M 70 13 L 70 18 M 100 13 L 100 18 M 125 13 L 125 18"
            stroke="#111111"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Front Windshield (Right side - Direction of travel) */}
          <path
            d="M 132 21 L 153 34 L 126 34 L 126 21 Z"
            fill="#263BFF"
            fillOpacity="0.85"
            stroke="#111111"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Windshield Glass Reflection Accent */}
          <path d="M 132 23 L 146 32" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

          {/* Passenger Windows */}
          {/* Window 1 */}
          <rect
            x="96"
            y="21"
            width="24"
            height="13"
            rx="2"
            fill="#263BFF"
            fillOpacity="0.85"
            stroke="#111111"
            strokeWidth="2"
          />
          <line x1="99" y1="23" x2="107" y2="31" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

          {/* Window 2 */}
          <rect
            x="66"
            y="21"
            width="24"
            height="13"
            rx="2"
            fill="#263BFF"
            fillOpacity="0.85"
            stroke="#111111"
            strokeWidth="2"
          />
          <line x1="69" y1="23" x2="77" y2="31" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

          {/* Window 3 (Rear) */}
          <rect
            x="36"
            y="21"
            width="24"
            height="13"
            rx="2"
            fill="#263BFF"
            fillOpacity="0.85"
            stroke="#111111"
            strokeWidth="2"
          />
          <line x1="39" y1="23" x2="47" y2="31" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />

          {/* Side Graphic Stripe / Badge */}
          <rect x="8" y="44" width="152" height="6" fill="#FFFFFF" opacity="0.9" />
          <text
            x="84"
            y="49"
            textAnchor="middle"
            fill="#111111"
            fontSize="5.5"
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="bold"
            letterSpacing="0.8"
          >
            PRAKASH · UI/UX · DEV
          </text>

          {/* Door Outline */}
          <rect x="122" y="36" width="18" height="34" rx="1" fill="#FF5A36" stroke="#111111" strokeWidth="1.5" />
          <line x1="138" y1="52" x2="138" y2="56" stroke="#111111" strokeWidth="2" strokeLinecap="round" />

          {/* Front Headlight */}
          <rect
            x="160"
            y="50"
            width="5"
            height="9"
            rx="2"
            fill={headlightsOn ? '#FFE45E' : '#B8B5AD'}
            stroke="#111111"
            strokeWidth="1.5"
          />

          {/* Rear Taillight */}
          <rect x="5" y="52" width="4" height="8" rx="1.5" fill="#FF3333" stroke="#111111" strokeWidth="1.5" />

          {/* Front Chrome Bumper */}
          <rect x="156" y="66" width="10" height="5" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
          {/* Rear Bumper */}
          <rect x="4" y="66" width="8" height="5" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />

          {/* Wheel Wells */}
          <path d="M 28 74 A 14 14 0 0 1 56 74 Z" fill="#F5F3EE" stroke="#111111" strokeWidth="2" />
          <path d="M 114 74 A 14 14 0 0 1 142 74 Z" fill="#F5F3EE" stroke="#111111" strokeWidth="2" />
        </svg>

        {/* Rear Wheel with Rotation Animation */}
        <div className="absolute left-[30px] bottom-[2px] w-[24px] h-[24px]">
          <motion.div
            animate={isMoving ? { rotate: 360 } : { rotate: 0 }}
            transition={{ repeat: Infinity, duration: 0.6, ease: 'linear' }}
            className="w-full h-full rounded-full bg-[#111111] border-2 border-[#111111] flex items-center justify-center shadow-md"
          >
            <div className="w-[12px] h-[12px] rounded-full bg-[#FFFFFF] border border-[#111111] flex items-center justify-center">
              <div className="w-[4px] h-[4px] rounded-full bg-[#FF5A36]" />
            </div>
            {/* Wheel spokes */}
            <div className="absolute w-full h-[1.5px] bg-[#FFFFFF] opacity-50" />
            <div className="absolute h-full w-[1.5px] bg-[#FFFFFF] opacity-50" />
          </motion.div>
        </div>

        {/* Front Wheel with Rotation Animation */}
        <div className="absolute left-[116px] bottom-[2px] w-[24px] h-[24px]">
          <motion.div
            animate={isMoving ? { rotate: 360 } : { rotate: 0 }}
            transition={{ repeat: Infinity, duration: 0.6, ease: 'linear' }}
            className="w-full h-full rounded-full bg-[#111111] border-2 border-[#111111] flex items-center justify-center shadow-md"
          >
            <div className="w-[12px] h-[12px] rounded-full bg-[#FFFFFF] border border-[#111111] flex items-center justify-center">
              <div className="w-[4px] h-[4px] rounded-full bg-[#FF5A36]" />
            </div>
            {/* Wheel spokes */}
            <div className="absolute w-full h-[1.5px] bg-[#FFFFFF] opacity-50" />
            <div className="absolute h-full w-[1.5px] bg-[#FFFFFF] opacity-50" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
