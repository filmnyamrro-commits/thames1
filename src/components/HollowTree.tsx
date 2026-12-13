import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DifficultyLevel } from '../types/game';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

interface HollowTreeProps {
  level?: DifficultyLevel;
}

interface TreeTheme {
  shadowColor: string;
  trunkFill: string;
  trunkStroke: string;
  barkStroke: string;
  hollowRim: string;
  canopyBack: string;
  canopyMid: string;
  canopyFront: string;
  canopyHighlight: string;
  canopyOutline: string;
  rootTuft: string;
  accentFill: string;
}

const TREE_THEMES: Record<DifficultyLevel, TreeTheme> = {
  easy: {
    shadowColor: '#052E16',
    trunkFill: '#6D4123',
    trunkStroke: '#3E2210',
    barkStroke: '#4B2B16',
    hollowRim: '#4A2914',
    canopyBack: '#15803D',
    canopyMid: '#16A34A',
    canopyFront: '#22C55E',
    canopyHighlight: '#4ADE80',
    canopyOutline: '#064E3B',
    rootTuft: '#15803D',
    accentFill: '#FDE047',
  },
  medium: {
    shadowColor: '#042F2E',
    trunkFill: '#785032',
    trunkStroke: '#3F2716',
    barkStroke: '#52341E',
    hollowRim: '#4A2E1A',
    canopyBack: '#0F766E',
    canopyMid: '#0D9488',
    canopyFront: '#14B8A6',
    canopyHighlight: '#5EEAD4',
    canopyOutline: '#042F2E',
    rootTuft: '#0F766E',
    accentFill: '#99F6E4',
  },
  hard: {
    shadowColor: '#1E1B4B',
    trunkFill: '#4C3028',
    trunkStroke: '#241410',
    barkStroke: '#331E18',
    hollowRim: '#3A211A',
    canopyBack: '#9A3412',
    canopyMid: '#C2410C',
    canopyFront: '#EA580C',
    canopyHighlight: '#FBBF24',
    canopyOutline: '#431407',
    rootTuft: '#312E81',
    accentFill: '#FDE047',
  },
  extreme: {
    shadowColor: '#09090B',
    trunkFill: '#334155',
    trunkStroke: '#0F172A',
    barkStroke: '#1E293B',
    hollowRim: '#1E293B',
    canopyBack: '#3B0764',
    canopyMid: '#581C87',
    canopyFront: '#6D28D9',
    canopyHighlight: '#38BDF8',
    canopyOutline: '#09090B',
    rootTuft: '#4C1D95',
    accentFill: '#38BDF8',
  },
  impossible: {
    shadowColor: '#180206',
    trunkFill: '#291D24',
    trunkStroke: '#12080E',
    barkStroke: '#4C0519',
    hollowRim: '#4C0519',
    canopyBack: '#4C0519',
    canopyMid: '#881337',
    canopyFront: '#BE123C',
    canopyHighlight: '#FB7185',
    canopyOutline: '#180206',
    rootTuft: '#881337',
    accentFill: '#FDE047',
  },
};

export const HollowTree: React.FC<HollowTreeProps> = ({ level = 'easy' }) => {
  const [tapCount, setTapCount] = useState(0);
  const [isRustling, setIsRustling] = useState(false);
  const rustleTimerRef = useRef<number | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});

  const showDoNotDisturb = tapCount >= 10;
  const theme = TREE_THEMES[level];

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
          <ellipse cx="70" cy="154" rx="36" ry="8" fill={theme.shadowColor} opacity="0.45" />

          {/* Tree Trunk & Roots */}
          <path
            d="M52 149 C47 152 38 154 33 152 C42 145 48 136 51 124 L52 72 L88 72 L89 124 C92 136 98 145 107 152 C101 154 92 152 87 149 C80 146 75 147 70 148 C65 147 58 146 52 149 Z"
            fill={theme.trunkFill}
            stroke={theme.trunkStroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Side branch */}
          <path
            d="M84 89 C94 84 103 77 109 70 C105 71 97 76 86 80 Z"
            fill={theme.trunkFill}
            stroke={theme.trunkStroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Bark / Lightning / Crystal lines */}
          <path
            d="M58 84 Q56 96 58 106 M82 115 Q83 128 80 139 M60 132 Q62 140 60 145"
            fill="none"
            stroke={theme.barkStroke}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Empty Hollow Opening (Lubang Kosong) */}
          <ellipse
            cx="70"
            cy="108"
            rx="12.5"
            ry="15.5"
            fill={theme.hollowRim}
            stroke={theme.trunkStroke}
            strokeWidth="2.5"
          />
          <ellipse cx="70" cy="109" rx="9.5" ry="12.5" fill="#120A05" />
          <path
            d="M62 113 C64 104 76 104 78 113"
            fill="none"
            stroke={theme.trunkStroke}
            strokeWidth="2"
            opacity="0.85"
          />

          {/* Level-Specific Canopy Silhouette */}
          {level === 'impossible' ? (
            /* Crystal Eclipse Jagged Crown + Floating Crystal Shards */
            <>
              <polygon
                points="20,68 42,24 70,10 98,24 120,68 95,78 45,78"
                fill={theme.canopyBack}
                stroke={theme.canopyOutline}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <polygon
                points="32,66 50,32 70,18 90,32 108,66 86,74 54,74"
                fill={theme.canopyMid}
              />
              <polygon points="70,16 56,48 70,66 84,48" fill={theme.canopyFront} opacity="0.8" />
              <polygon points="48,36 53,46 48,54 43,46" fill={theme.accentFill} />
              <polygon points="94,40 98,48 94,55 90,48" fill={theme.canopyHighlight} />
            </>
          ) : level === 'extreme' ? (
            /* Ancient Storm Pine / Jagged Tempest Canopy */
            <>
              <polygon
                points="20,76 70,32 120,76"
                fill={theme.canopyBack}
                stroke={theme.canopyOutline}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polygon
                points="28,58 70,18 112,58"
                fill={theme.canopyMid}
                stroke={theme.canopyOutline}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polygon
                points="38,40 70,6 102,40"
                fill={theme.canopyFront}
                stroke={theme.canopyOutline}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Electric storm moss glint */}
              <path
                d="M68 18 L63 29 H71 L66 40"
                fill="none"
                stroke={theme.canopyHighlight}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </>
          ) : level === 'medium' ? (
            /* Emerald River Willow with Draping Vines */
            <>
              <circle cx="44" cy="55" r="24" fill={theme.canopyBack} stroke={theme.canopyOutline} strokeWidth="2.5" />
              <circle cx="96" cy="55" r="24" fill={theme.canopyBack} stroke={theme.canopyOutline} strokeWidth="2.5" />
              <circle cx="70" cy="34" r="28" fill={theme.canopyMid} stroke={theme.canopyOutline} strokeWidth="2.5" />
              <circle cx="52" cy="46" r="20" fill={theme.canopyFront} />
              <circle cx="88" cy="47" r="19" fill={theme.canopyFront} />
              <circle cx="70" cy="30" r="20" fill={theme.canopyHighlight} opacity="0.4" />
              {/* Draping willow vines */}
              <path
                d="M32 62 Q30 78 33 92 M43 66 Q41 84 44 98 M96 66 Q98 84 95 98 M108 60 Q110 76 107 90"
                fill="none"
                stroke={theme.canopyMid}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          ) : (
            /* Rounded Oak Canopy (Easy Sunny Green vs Hard Twilight Autumn + Fireflies) */
            <>
              <circle cx="44" cy="57" r="24" fill={theme.canopyBack} stroke={theme.canopyOutline} strokeWidth="2.5" />
              <circle cx="96" cy="57" r="24" fill={theme.canopyBack} stroke={theme.canopyOutline} strokeWidth="2.5" />
              <circle cx="70" cy="36" r="28" fill={theme.canopyMid} stroke={theme.canopyOutline} strokeWidth="2.5" />
              <circle cx="52" cy="48" r="21" fill={theme.canopyFront} />
              <circle cx="88" cy="49" r="20" fill={theme.canopyFront} />
              <circle cx="70" cy="32" r="22" fill={theme.canopyHighlight} opacity="0.45" />
              <circle cx="48" cy="42" r="2.4" fill={theme.accentFill} opacity="0.9" />
              <circle cx="86" cy="38" r="2.4" fill={theme.accentFill} opacity="0.9" />
              <circle cx="68" cy="24" r="2" fill={theme.accentFill} opacity="0.85" />
            </>
          )}

          {/* Small foliage/crystal tufts around roots */}
          <ellipse cx="44" cy="150" rx="8" ry="4" fill={theme.rootTuft} />
          <ellipse cx="95" cy="150" rx="8" ry="4" fill={theme.rootTuft} />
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
            <div className="relative flex items-center">
              <div className="w-3.5 h-1.5 bg-amber-900 border border-amber-950 rounded-full -mr-1 shadow-sm" />
              <div className="relative bg-amber-100 border-2 border-amber-950 rounded-lg px-2.5 py-1 shadow-[0_4px_10px_rgba(0,0,0,0.45)] whitespace-nowrap">
                <span className="block font-display text-[10px] sm:text-xs font-extrabold tracking-wider text-rose-800 leading-none">
                  DO NOT DISTURB
                </span>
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
