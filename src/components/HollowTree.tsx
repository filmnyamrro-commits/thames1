import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

export const HollowTree: React.FC = () => {
  const [tapCount, setTapCount] = useState(0);
  const [isRustling, setIsRustling] = useState(false);
  const rustleTimerRef = useRef<number | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});

  const showDoNotDisturb = tapCount >= 10;

  useEffect(() => {
    return () => {
      if (rustleTimerRef.current) window.clearTimeout(rustleTimerRef.current);
    };
  }, []);

  const triggerTreeTap = () => {
    const nextCount = tapCount + 1;
    setTapCount(nextCount);

    soundFX.playOwlHoot();
    if (nextCount === 10) {
      window.setTimeout(() => {
        soundFX.playSignHang();
      }, 220);
    }

    setIsRustling(true);
    if (rustleTimerRef.current) window.clearTimeout(rustleTimerRef.current);
    rustleTimerRef.current = window.setTimeout(() => {
      setIsRustling(false);
    }, 420);
  };

  const tapHandlers = createInstantTapHandlers<HTMLButtonElement>(
    lastTapMapRef.current,
    'hollow-tree',
    triggerTreeTap
  );

  return (
    <div className="relative flex flex-col items-center select-none">
      <button
        type="button"
        onPointerDown={tapHandlers.onPointerDown}
        onClick={tapHandlers.onClick}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={
          showDoNotDisturb
            ? 'Pohon berlubang dengan papan bertuliskan DO NOT DISTURB'
            : 'Pohon dengan lubang kosong'
        }
        className={`group relative cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 rounded-2xl transition-transform duration-200 hover:scale-[1.04] active:scale-95 ${
          isRustling ? 'animate-impatient-tap' : ''
        }`}
      >
        <svg
          viewBox="0 0 140 165"
          className="w-24 h-28 sm:w-32 sm:h-36 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)] overflow-visible"
          aria-hidden="true"
        >
          {/* Ground shadow */}
          <ellipse cx="70" cy="154" rx="36" ry="8" fill="#052E16" opacity="0.45" />

          {/* Tree Trunk & Roots */}
          <path
            d="M52 149 C47 152 38 154 33 152 C42 145 48 136 51 124 L52 72 L88 72 L89 124 C92 136 98 145 107 152 C101 154 92 152 87 149 C80 146 75 147 70 148 C65 147 58 146 52 149 Z"
            fill="#6D4123"
            stroke="#3E2210"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Side branch */}
          <path
            d="M84 89 C94 84 103 77 109 70 C105 71 97 76 86 80 Z"
            fill="#6D4123"
            stroke="#3E2210"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Subtle bark lines */}
          <path
            d="M58 84 Q56 96 58 106 M82 115 Q83 128 80 139 M60 132 Q62 140 60 145"
            fill="none"
            stroke="#4B2B16"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Empty Hollow Opening (Lubang Kosong) */}
          <ellipse
            cx="70"
            cy="108"
            rx="12.5"
            ry="15.5"
            fill="#4A2914"
            stroke="#3A1F0E"
            strokeWidth="2.5"
          />
          <ellipse cx="70" cy="109" rx="9.5" ry="12.5" fill="#170C05" />
          {/* Inner depth rim so the hollow looks authentically empty */}
          <path
            d="M62 113 C64 104 76 104 78 113"
            fill="none"
            stroke="#2B170A"
            strokeWidth="2"
            opacity="0.85"
          />

          {/* Leafy Canopy Layers */}
          <circle cx="44" cy="57" r="24" fill="#15803D" stroke="#064E3B" strokeWidth="2.5" />
          <circle cx="96" cy="57" r="24" fill="#15803D" stroke="#064E3B" strokeWidth="2.5" />
          <circle cx="70" cy="36" r="28" fill="#16A34A" stroke="#064E3B" strokeWidth="2.5" />
          <circle cx="52" cy="48" r="21" fill="#22C55E" />
          <circle cx="88" cy="49" r="20" fill="#22C55E" />
          <circle cx="70" cy="32" r="22" fill="#4ADE80" opacity="0.45" />

          {/* Small foliage tufts around roots */}
          <ellipse cx="44" cy="150" rx="8" ry="4" fill="#15803D" />
          <ellipse cx="95" cy="150" rx="8" ry="4" fill="#15803D" />
        </svg>
      </button>

      {/* Wooden "DO NOT DISTURB" sign appearing outside the hollow after 10 clicks */}
      <AnimatePresence>
        {showDoNotDisturb && (
          <motion.div
            initial={{ opacity: 0, scale: 0.4, y: -8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -4 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="pointer-events-none absolute left-[64%] top-[54%] z-30 origin-top-left"
          >
            {/* Little wooden peg/branch connecting outside the hollow */}
            <div className="relative flex items-center">
              <div className="w-3.5 h-1.5 bg-amber-900 border border-amber-950 rounded-full -mr-1 shadow-sm" />
              <div className="relative bg-amber-100 border-2 border-amber-950 rounded-lg px-2.5 py-1 shadow-[0_4px_10px_rgba(0,0,0,0.45)] whitespace-nowrap">
                <span className="block font-display text-[10px] sm:text-xs font-extrabold tracking-wider text-rose-800 leading-none">
                  DO NOT DISTURB
                </span>
                {/* Tiny nail detail */}
                <span
                  aria-hidden="true"
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-stone-700 border border-stone-900"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
