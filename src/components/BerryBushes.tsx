import React, { useRef, useState } from 'react';
import { DifficultyLevel } from '../types/game';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

interface BerryBushesProps {
  level?: DifficultyLevel;
  disabled?: boolean;
  compact?: boolean;
  onPickBerry: (originRect: DOMRect | null) => void;
}

interface BushPosition {
  id: number;
  xPercent: number;
  yPercent: number;
}

interface BerrySpot {
  id: number;
  leftPercent: number;
  topPercent: number;
}

const BUSH_POSITIONS: BushPosition[] = [
  { id: 0, xPercent: 44, yPercent: 21 },
  { id: 1, xPercent: 8, yPercent: 42 },
  { id: 2, xPercent: 92, yPercent: 41 },
  { id: 3, xPercent: 26, yPercent: 83 },
];

const BERRY_SPOTS: BerrySpot[] = [
  { id: 0, leftPercent: 22, topPercent: 48 },
  { id: 1, leftPercent: 37, topPercent: 30 },
  { id: 2, leftPercent: 52, topPercent: 52 },
  { id: 3, leftPercent: 64, topPercent: 31 },
  { id: 4, leftPercent: 78, topPercent: 50 },
  { id: 5, leftPercent: 34, topPercent: 68 },
  { id: 6, leftPercent: 67, topPercent: 67 },
];

interface BushTheme {
  shadowColor: string;
  outerLeaf: string;
  midLeaf: string;
  brightLeaf: string;
  outline: string;
  berryColors: string[];
  highlightClass: string;
  accentFill: string;
}

const BUSH_THEMES: Record<DifficultyLevel, BushTheme> = {
  easy: {
    shadowColor: '#052E16',
    outerLeaf: '#15803D',
    midLeaf: '#16A34A',
    brightLeaf: '#22C55E',
    outline: '#052E16',
    berryColors: [
      'bg-rose-500 border-rose-950',
      'bg-red-500 border-red-950',
      'bg-pink-500 border-rose-950',
    ],
    highlightClass: 'bg-rose-200/90',
    accentFill: '#FEF08A',
  },
  medium: {
    shadowColor: '#042F2E',
    outerLeaf: '#0F766E',
    midLeaf: '#0D9488',
    brightLeaf: '#2DD4BF',
    outline: '#042F2E',
    berryColors: [
      'bg-sky-500 border-sky-950',
      'bg-indigo-500 border-indigo-950',
      'bg-cyan-400 border-teal-950',
    ],
    highlightClass: 'bg-cyan-100/95',
    accentFill: '#99F6E4',
  },
  hard: {
    shadowColor: '#1E1B4B',
    outerLeaf: '#312E81',
    midLeaf: '#065F46',
    brightLeaf: '#047857',
    outline: '#0F172A',
    berryColors: [
      'bg-amber-400 border-amber-950 shadow-[0_0_6px_rgba(251,191,36,0.75)]',
      'bg-orange-500 border-orange-950 shadow-[0_0_6px_rgba(249,115,22,0.7)]',
      'bg-purple-500 border-purple-950 shadow-[0_0_6px_rgba(168,85,247,0.7)]',
    ],
    highlightClass: 'bg-amber-100/95',
    accentFill: '#FCD34D',
  },
  extreme: {
    shadowColor: '#09090B',
    outerLeaf: '#2E1065',
    midLeaf: '#4C1D95',
    brightLeaf: '#6D28D9',
    outline: '#020617',
    berryColors: [
      'bg-fuchsia-500 border-fuchsia-950 shadow-[0_0_7px_rgba(217,70,239,0.85)]',
      'bg-cyan-400 border-cyan-950 shadow-[0_0_7px_rgba(34,211,238,0.85)]',
      'bg-violet-400 border-violet-950 shadow-[0_0_7px_rgba(167,139,250,0.8)]',
    ],
    highlightClass: 'bg-white/95',
    accentFill: '#38BDF8',
  },
  impossible: {
    shadowColor: '#180206',
    outerLeaf: '#450A0A',
    midLeaf: '#881337',
    brightLeaf: '#BE123C',
    outline: '#180206',
    berryColors: [
      'bg-rose-400 border-rose-950 shadow-[0_0_8px_rgba(251,113,133,0.9)]',
      'bg-amber-300 border-amber-950 shadow-[0_0_8px_rgba(252,211,77,0.9)]',
      'bg-red-500 border-red-950 shadow-[0_0_8px_rgba(239,68,68,0.85)]',
    ],
    highlightClass: 'bg-amber-100/95',
    accentFill: '#FDE047',
  },
};

export const BerryBushes: React.FC<BerryBushesProps> = ({
  level = 'easy',
  disabled = false,
  compact = false,
  onPickBerry,
}) => {
  const [pickedKeys, setPickedKeys] = useState<Record<string, boolean>>({});
  const lastTapMapRef = useRef<Record<string, number>>({});
  const theme = BUSH_THEMES[level];

  const visibleBushes = compact
    ? BUSH_POSITIONS.filter((b) => b.id === 1 || b.id === 2)
    : BUSH_POSITIONS;
  const visibleBerries = compact
    ? BERRY_SPOTS.filter((spot) => spot.id === 0 || spot.id === 2 || spot.id === 3 || spot.id === 6)
    : BERRY_SPOTS;

  const triggerPickBerry = (
    bushId: number,
    berryId: number,
    e: React.PointerEvent<HTMLButtonElement> | React.MouseEvent<HTMLButtonElement>
  ) => {
    if (disabled) return;
    const key = `${bushId}-${berryId}`;
    if (pickedKeys[key]) return;

    const rect = e.currentTarget.getBoundingClientRect();
    setPickedKeys((prev) => ({ ...prev, [key]: true }));
    soundFX.playBerryPluck();
    onPickBerry(rect);
  };

  return (
    <>
      {visibleBushes.map((bush) => (
        <div
          key={bush.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-[8] select-none"
          style={{ left: `${bush.xPercent}%`, top: `${bush.yPercent}%` }}
        >
          <div
            className={`relative ${
              compact ? 'w-20 h-14 sm:w-22 sm:h-15' : 'w-24 h-16 sm:w-28 sm:h-20'
            }`}
          >
            {/* Level-Themed Bush SVG */}
            <svg
              viewBox="0 0 112 76"
              className="w-full h-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.42)] pointer-events-none"
              aria-hidden="true"
            >
              <ellipse cx="56" cy="68" rx="44" ry="7" fill={theme.shadowColor} opacity="0.45" />

              {level === 'impossible' ? (
                /* Crystalline thorny eclipse bush */
                <>
                  <path
                    d="M12 58 L20 26 L36 38 L56 12 L74 36 L92 24 L100 58 Z"
                    fill={theme.outerLeaf}
                    stroke={theme.outline}
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20 58 L32 32 L47 42 L57 22 L72 41 L84 32 L92 58 Z"
                    fill={theme.midLeaf}
                    stroke={theme.outline}
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <polygon points="34,54 44,30 56,54" fill={theme.brightLeaf} opacity="0.75" />
                  <polygon points="58,54 68,28 79,54" fill={theme.brightLeaf} opacity="0.75" />
                  {/* Tiny crystal accents */}
                  <polygon points="56,16 59,23 56,28 53,23" fill={theme.accentFill} />
                  <polygon points="24,33 27,39 24,44 21,39" fill={theme.accentFill} />
                </>
              ) : level === 'extreme' ? (
                /* Jagged storm-jungle bramble bush */
                <>
                  <path
                    d="M10 58 L18 32 L30 40 L40 18 L56 30 L72 16 L84 38 L96 30 L102 58 Z"
                    fill={theme.outerLeaf}
                    stroke={theme.outline}
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <circle cx="34" cy="46" r="17" fill={theme.midLeaf} />
                  <circle cx="76" cy="46" r="17" fill={theme.midLeaf} />
                  <circle cx="56" cy="40" r="20" fill={theme.brightLeaf} opacity="0.8" />
                  <circle cx="48" cy="30" r="2.2" fill={theme.accentFill} />
                  <circle cx="74" cy="34" r="2.2" fill={theme.accentFill} />
                </>
              ) : level === 'medium' ? (
                /* Lush river-fern & lily-leaf bush */
                <>
                  <path
                    d="M10 58 Q22 22 44 24 Q34 44 32 58 Z"
                    fill={theme.outerLeaf}
                    stroke={theme.outline}
                    strokeWidth="2.2"
                  />
                  <path
                    d="M102 58 Q90 22 68 24 Q78 44 80 58 Z"
                    fill={theme.outerLeaf}
                    stroke={theme.outline}
                    strokeWidth="2.2"
                  />
                  <circle cx="32" cy="46" r="19" fill={theme.midLeaf} stroke={theme.outline} strokeWidth="2.2" />
                  <circle cx="80" cy="46" r="19" fill={theme.midLeaf} stroke={theme.outline} strokeWidth="2.2" />
                  <circle cx="56" cy="34" r="24" fill={theme.brightLeaf} stroke={theme.outline} strokeWidth="2.2" />
                  <ellipse cx="56" cy="54" rx="34" ry="14" fill={theme.midLeaf} />
                  <circle cx="44" cy="27" r="2.2" fill={theme.accentFill} />
                  <circle cx="66" cy="29" r="2" fill={theme.accentFill} />
                </>
              ) : (
                /* Classic rounded forest bush (Easy & Hard with distinct dusk/spring palette) */
                <>
                  <circle cx="28" cy="46" r="20" fill={theme.outerLeaf} stroke={theme.outline} strokeWidth="2.4" />
                  <circle cx="84" cy="46" r="20" fill={theme.outerLeaf} stroke={theme.outline} strokeWidth="2.4" />
                  <circle cx="56" cy="34" r="25" fill={theme.midLeaf} stroke={theme.outline} strokeWidth="2.4" />
                  <circle cx="40" cy="44" r="18" fill={theme.brightLeaf} />
                  <circle cx="72" cy="44" r="18" fill={theme.brightLeaf} />
                  <ellipse cx="56" cy="54" rx="34" ry="15" fill={theme.midLeaf} />
                  <circle cx="56" cy="24" r="2.4" fill={theme.accentFill} opacity="0.9" />
                  <circle cx="24" cy="38" r="2" fill={theme.accentFill} opacity="0.85" />
                </>
              )}

              <path
                d="M14 58 C34 66 78 66 98 58"
                fill="none"
                stroke={theme.outline}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            {/* Clickable Berries on the Bush */}
            {visibleBerries.map((berry) => {
              const key = `${bush.id}-${berry.id}`;
              if (pickedKeys[key]) return null;
              const berryColorClass =
                theme.berryColors[berry.id % theme.berryColors.length];

              const tapHandlers = createInstantTapHandlers<HTMLButtonElement>(
                lastTapMapRef.current,
                key,
                (e) => triggerPickBerry(bush.id, berry.id, e)
              );

              return (
                <button
                  key={key}
                  type="button"
                  disabled={disabled}
                  onPointerDown={tapHandlers.onPointerDown}
                  onClick={tapHandlers.onClick}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label="Petik beri di semak"
                  className="group/berry absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  style={{
                    left: `${berry.leftPercent}%`,
                    top: `${berry.topPercent}%`,
                  }}
                >
                  <span
                    className={`relative block w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full border-2 shadow-sm transition-transform duration-150 group-hover/berry:scale-125 group-active/berry:scale-90 ${berryColorClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block w-1.5 h-1.5 rounded-full translate-x-[2px] -translate-y-[2px] ${theme.highlightClass}`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
};
