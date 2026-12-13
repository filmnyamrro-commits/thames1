import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DifficultyLevel } from '../types/game';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

interface MushroomSpot {
  id: number;
  xPercent: number;
  yPercent: number;
  noteIndex: number;
  noteSymbol: string;
  scaleClass: string;
}

const MUSHROOM_SPOTS: MushroomSpot[] = [
  { id: 0, xPercent: 24, yPercent: 39, noteIndex: 0, noteSymbol: '♪', scaleClass: 'w-9 h-9 sm:w-11 sm:h-11' },
  { id: 1, xPercent: 56, yPercent: 27, noteIndex: 1, noteSymbol: '♫', scaleClass: 'w-8 h-8 sm:w-10 sm:h-10' },
  { id: 2, xPercent: 76, yPercent: 36, noteIndex: 2, noteSymbol: '♪', scaleClass: 'w-9 h-9 sm:w-11 sm:h-11' },
  { id: 3, xPercent: 35, yPercent: 50, noteIndex: 3, noteSymbol: '♫', scaleClass: 'w-10 h-10 sm:w-12 sm:h-12' },
  { id: 4, xPercent: 89, yPercent: 67, noteIndex: 4, noteSymbol: '♪', scaleClass: 'w-9 h-9 sm:w-11 sm:h-11' },
  { id: 5, xPercent: 7, yPercent: 66, noteIndex: 5, noteSymbol: '♫', scaleClass: 'w-8 h-8 sm:w-10 sm:h-10' },
];

interface MushroomStyle {
  capColor: string;
  capShade: string;
  spotColor: string;
  stemFill: string;
  stemHighlight: string;
  grassStroke: string;
}

const MUSHROOM_PALETTES: Record<DifficultyLevel, MushroomStyle[]> = {
  easy: [
    { capColor: '#F43F5E', capShade: '#BE123C', spotColor: '#FFE4E6', stemFill: '#FEF3C7', stemHighlight: '#FDE68A', grassStroke: '#15803D' },
    { capColor: '#F59E0B', capShade: '#B45309', spotColor: '#FEF3C7', stemFill: '#FEF3C7', stemHighlight: '#FDE68A', grassStroke: '#15803D' },
    { capColor: '#10B981', capShade: '#047857', spotColor: '#D1FAE5', stemFill: '#FEF3C7', stemHighlight: '#FDE68A', grassStroke: '#15803D' },
    { capColor: '#8B5CF6', capShade: '#6D28D9', spotColor: '#EDE9FE', stemFill: '#FEF3C7', stemHighlight: '#FDE68A', grassStroke: '#15803D' },
    { capColor: '#EC4899', capShade: '#BE185D', spotColor: '#FCE7F3', stemFill: '#FEF3C7', stemHighlight: '#FDE68A', grassStroke: '#15803D' },
    { capColor: '#06B6D4', capShade: '#0E7490', spotColor: '#CFFAFE', stemFill: '#FEF3C7', stemHighlight: '#FDE68A', grassStroke: '#15803D' },
  ],
  medium: [
    { capColor: '#14B8A6', capShade: '#0F766E', spotColor: '#CCFBF1', stemFill: '#ECFDF5', stemHighlight: '#A7F3D0', grassStroke: '#0D9488' },
    { capColor: '#0EA5E9', capShade: '#0369A1', spotColor: '#E0F2FE', stemFill: '#F0FDFA', stemHighlight: '#99F6E4', grassStroke: '#0D9488' },
    { capColor: '#22C55E', capShade: '#15803D', spotColor: '#DCFCE7', stemFill: '#ECFDF5', stemHighlight: '#A7F3D0', grassStroke: '#0D9488' },
    { capColor: '#06B6D4', capShade: '#0E7490', spotColor: '#CFFAFE', stemFill: '#F0FDFA', stemHighlight: '#99F6E4', grassStroke: '#0D9488' },
    { capColor: '#38BDF8', capShade: '#0284C7', spotColor: '#F0F9FF', stemFill: '#ECFDF5', stemHighlight: '#A7F3D0', grassStroke: '#0D9488' },
    { capColor: '#2DD4BF', capShade: '#0F766E', spotColor: '#F0FDFA', stemFill: '#F0FDFA', stemHighlight: '#99F6E4', grassStroke: '#0D9488' },
  ],
  hard: [
    { capColor: '#F59E0B', capShade: '#92400E', spotColor: '#FEF08A', stemFill: '#DDD6FE', stemHighlight: '#FDE68A', grassStroke: '#4338CA' },
    { capColor: '#A855F7', capShade: '#6B21A8', spotColor: '#FDE047', stemFill: '#E9D5FF', stemHighlight: '#FDE68A', grassStroke: '#4338CA' },
    { capColor: '#F97316', capShade: '#9A3412', spotColor: '#FEF3C7', stemFill: '#DDD6FE', stemHighlight: '#FDE68A', grassStroke: '#4338CA' },
    { capColor: '#38BDF8', capShade: '#1D4ED8', spotColor: '#E0F2FE', stemFill: '#E0E7FF', stemHighlight: '#BAE6FD', grassStroke: '#4338CA' },
    { capColor: '#EAB308', capShade: '#854D0E', spotColor: '#FEF9C3', stemFill: '#DDD6FE', stemHighlight: '#FDE68A', grassStroke: '#4338CA' },
    { capColor: '#C084FC', capShade: '#7E22CE', spotColor: '#FAE8FF', stemFill: '#E9D5FF', stemHighlight: '#FDE68A', grassStroke: '#4338CA' },
  ],
  extreme: [
    { capColor: '#7E22CE', capShade: '#3B0764', spotColor: '#38BDF8', stemFill: '#CBD5E1', stemHighlight: '#E879F9', grassStroke: '#6D28D9' },
    { capColor: '#0284C7', capShade: '#0C4A6E', spotColor: '#F0ABFC', stemFill: '#CBD5E1', stemHighlight: '#38BDF8', grassStroke: '#6D28D9' },
    { capColor: '#C026D3', capShade: '#701A75', spotColor: '#BAE6FD', stemFill: '#E2E8F0', stemHighlight: '#F0ABFC', grassStroke: '#6D28D9' },
    { capColor: '#4F46E5', capShade: '#312E81', spotColor: '#FDE047', stemFill: '#CBD5E1', stemHighlight: '#38BDF8', grassStroke: '#6D28D9' },
    { capColor: '#06B6D4', capShade: '#164E63', spotColor: '#E879F9', stemFill: '#E2E8F0', stemHighlight: '#38BDF8', grassStroke: '#6D28D9' },
    { capColor: '#9333EA', capShade: '#581C87', spotColor: '#67E8F9', stemFill: '#CBD5E1', stemHighlight: '#E879F9', grassStroke: '#6D28D9' },
  ],
  impossible: [
    { capColor: '#E11D48', capShade: '#881337', spotColor: '#FDE047', stemFill: '#FECDD3', stemHighlight: '#FBBF24', grassStroke: '#9F1239' },
    { capColor: '#F59E0B', capShade: '#78350F', spotColor: '#FFF1F2', stemFill: '#FFE4E6', stemHighlight: '#FDE047', grassStroke: '#9F1239' },
    { capColor: '#BE123C', capShade: '#4C0519', spotColor: '#FDA4AF', stemFill: '#FECDD3', stemHighlight: '#FBBF24', grassStroke: '#9F1239' },
    { capColor: '#FB7185', capShade: '#9F1239', spotColor: '#FEF08A', stemFill: '#FFE4E6', stemHighlight: '#FDE047', grassStroke: '#9F1239' },
    { capColor: '#D97706', capShade: '#78350F', spotColor: '#FFE4E6', stemFill: '#FECDD3', stemHighlight: '#FBBF24', grassStroke: '#9F1239' },
    { capColor: '#F43F5E', capShade: '#881337', spotColor: '#FEF08A', stemFill: '#FFE4E6', stemHighlight: '#FDE047', grassStroke: '#9F1239' },
  ],
};

interface FloatingNote {
  uid: number;
  mushroomId: number;
  symbol: string;
  color: string;
}

interface MusicalMushroomsProps {
  level?: DifficultyLevel;
  compact?: boolean;
}

export const MusicalMushrooms: React.FC<MusicalMushroomsProps> = ({
  level = 'easy',
  compact = false,
}) => {
  const [bouncingId, setBouncingId] = useState<number | null>(null);
  const [floatingNotes, setFloatingNotes] = useState<FloatingNote[]>([]);
  const bounceTimerRef = useRef<number | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});

  const visibleMushrooms = compact
    ? MUSHROOM_SPOTS.filter((m) => m.id === 0 || m.id === 4)
    : MUSHROOM_SPOTS;
  const palettes = MUSHROOM_PALETTES[level];

  useEffect(() => {
    return () => {
      if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
    };
  }, []);

  const triggerMushroomTap = (m: MushroomSpot, style: MushroomStyle) => {
    soundFX.playMushroomNote(m.noteIndex);

    setBouncingId(m.id);
    if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
    bounceTimerRef.current = window.setTimeout(() => {
      setBouncingId((prev) => (prev === m.id ? null : prev));
    }, 320);

    const uid = Date.now() + Math.random();
    setFloatingNotes((prev) => [
      ...prev.slice(-8),
      {
        uid,
        mushroomId: m.id,
        symbol: m.noteSymbol,
        color: style.spotColor,
      },
    ]);

    window.setTimeout(() => {
      setFloatingNotes((prev) => prev.filter((n) => n.uid !== uid));
    }, 850);
  };

  return (
    <>
      {visibleMushrooms.map((m) => {
        const style = palettes[m.id % palettes.length];
        const isBouncing = bouncingId === m.id;
        const notesForThis = floatingNotes.filter((n) => n.mushroomId === m.id);

        const tapHandlers = createInstantTapHandlers<HTMLButtonElement>(
          lastTapMapRef.current,
          `m-${m.id}`,
          () => triggerMushroomTap(m, style)
        );

        return (
          <div
            key={m.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-[6]"
            style={{ left: `${m.xPercent}%`, top: `${m.yPercent}%` }}
          >
            {/* Floating musical notes on tap */}
            <AnimatePresence>
              {notesForThis.map((note) => (
                <motion.span
                  key={note.uid}
                  initial={{ opacity: 0, y: 0, scale: 0.7 }}
                  animate={{ opacity: 1, y: -32, scale: 1.25 }}
                  exit={{ opacity: 0, y: -44, scale: 0.9 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 font-display text-lg sm:text-xl font-extrabold drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]"
                  style={{ color: note.color }}
                >
                  {note.symbol}
                </motion.span>
              ))}
            </AnimatePresence>

            <button
              type="button"
              onPointerDown={tapHandlers.onPointerDown}
              onClick={tapHandlers.onClick}
              onContextMenu={(e) => e.preventDefault()}
              aria-label={`Jamur musik ${m.id + 1}`}
              className={`group relative flex items-center justify-center min-w-[48px] min-h-[48px] cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 rounded-full p-0.5 transition-transform duration-200 hover:scale-110 ${
                isBouncing ? 'scale-x-115 scale-y-75' : 'scale-100'
              }`}
            >
              <svg
                viewBox="0 0 60 58"
                className={`${m.scaleClass} drop-shadow-[0_5px_8px_rgba(0,0,0,0.4)] overflow-visible`}
                aria-hidden="true"
              >
                {/* Ground shadow & level-themed moss/crystal tufts */}
                <ellipse cx="30" cy="51" rx="16" ry="4.5" fill="#052E16" opacity="0.45" />
                <path
                  d="M16 50 L13 42 M20 51 L19 45 M41 51 L43 44 M45 50 L48 43"
                  stroke={style.grassStroke}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Stem */}
                <path
                  d={
                    level === 'hard'
                      ? 'M25 27 L22 49 C22 52 38 52 38 49 L35 27 Z'
                      : 'M23 30 L21 49 C21 52 39 52 39 49 L37 30 Z'
                  }
                  fill={style.stemFill}
                  stroke="#271308"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M26 32 L25 48"
                  stroke={style.stemHighlight}
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* Gills under the cap */}
                <ellipse
                  cx="30"
                  cy={level === 'hard' ? 28 : 31}
                  rx="19"
                  ry="5"
                  fill={style.capShade}
                  stroke="#271308"
                  strokeWidth="2"
                />

                {/* Level-Specific Mushroom Cap Shape & Markings */}
                {level === 'impossible' ? (
                  /* Faceted Crystal Eclipse Mushroom */
                  <>
                    <polygon
                      points="7,31 18,12 30,6 42,12 53,31 30,34"
                      fill={style.capColor}
                      stroke="#271308"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <polygon points="30,6 22,22 30,34 38,22" fill={style.spotColor} opacity="0.45" />
                    <polygon points="18,16 21,21 18,26 15,21" fill={style.spotColor} />
                    <polygon points="41,19 44,23 41,27 38,23" fill={style.spotColor} />
                  </>
                ) : level === 'extreme' ? (
                  /* Pointed Storm Wizard Mushroom with Lightning Streaks */
                  <>
                    <path
                      d="M7 31 C11 19 22 6 30 5 C38 6 49 19 53 31 C43 34 17 34 7 31 Z"
                      fill={style.capColor}
                      stroke="#09090B"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M28 11 L24 20 H30 L26 28"
                      fill="none"
                      stroke={style.spotColor}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="40" cy="24" r="2.6" fill={style.spotColor} />
                    <circle cx="17" cy="25" r="2.2" fill={style.spotColor} />
                  </>
                ) : level === 'hard' ? (
                  /* Tall Glowing Twilight Lantern Mushroom */
                  <>
                    <path
                      d="M11 29 C11 13 20 5 30 5 C40 5 49 13 49 29 C41 32 19 32 11 29 Z"
                      fill={style.capColor}
                      stroke="#1E1B4B"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <circle cx="22" cy="17" r="3.4" fill={style.spotColor} />
                    <circle cx="35" cy="13" r="3.8" fill={style.spotColor} />
                    <circle cx="40" cy="23" r="2.8" fill={style.spotColor} />
                    <circle cx="27" cy="24" r="2.3" fill={style.spotColor} />
                  </>
                ) : level === 'medium' ? (
                  /* Wide Dewy Emerald River Umbrella Mushroom */
                  <>
                    <path
                      d="M5 31 C6 17 17 11 30 11 C43 11 54 17 55 31 C44 35 16 35 5 31 Z"
                      fill={style.capColor}
                      stroke="#042F2E"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <ellipse cx="21" cy="21" rx="4.2" ry="2.6" fill={style.spotColor} opacity="0.9" />
                    <ellipse cx="35" cy="17" rx="4.5" ry="2.8" fill={style.spotColor} opacity="0.9" />
                    <circle cx="43" cy="25" r="2.6" fill={style.spotColor} />
                    <circle cx="15" cy="27" r="2" fill={style.spotColor} />
                  </>
                ) : (
                  /* Classic Sunny Meadow Polka-Dot Mushroom */
                  <>
                    <path
                      d="M9 31 C9 15 19 8 30 8 C41 8 51 15 51 31 C43 34 17 34 9 31 Z"
                      fill={style.capColor}
                      stroke="#451A03"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <circle cx="21" cy="20" r="3.8" fill={style.spotColor} />
                    <circle cx="33" cy="15" r="4.3" fill={style.spotColor} />
                    <circle cx="41" cy="24" r="3.2" fill={style.spotColor} />
                    <circle cx="15" cy="26" r="2.2" fill={style.spotColor} />
                    <circle cx="31" cy="26" r="2.5" fill={style.spotColor} />
                  </>
                )}
              </svg>
            </button>
          </div>
        );
      })}
    </>
  );
};
