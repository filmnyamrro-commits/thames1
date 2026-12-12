import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

interface MushroomSpot {
  id: number;
  xPercent: number;
  yPercent: number;
  noteIndex: number;
  capColor: string;
  capShade: string;
  spotColor: string;
  noteSymbol: string;
  scaleClass: string;
}

const MUSHROOMS: MushroomSpot[] = [
  {
    id: 0,
    xPercent: 24,
    yPercent: 39,
    noteIndex: 0,
    capColor: '#F43F5E',
    capShade: '#BE123C',
    spotColor: '#FFE4E6',
    noteSymbol: '♪',
    scaleClass: 'w-9 h-9 sm:w-11 sm:h-11',
  },
  {
    id: 1,
    xPercent: 56,
    yPercent: 27,
    noteIndex: 1,
    capColor: '#F59E0B',
    capShade: '#B45309',
    spotColor: '#FEF3C7',
    noteSymbol: '♫',
    scaleClass: 'w-8 h-8 sm:w-10 sm:h-10',
  },
  {
    id: 2,
    xPercent: 76,
    yPercent: 36,
    noteIndex: 2,
    capColor: '#10B981',
    capShade: '#047857',
    spotColor: '#D1FAE5',
    noteSymbol: '♪',
    scaleClass: 'w-9 h-9 sm:w-11 sm:h-11',
  },
  {
    id: 3,
    xPercent: 35,
    yPercent: 50,
    noteIndex: 3,
    capColor: '#8B5CF6',
    capShade: '#6D28D9',
    spotColor: '#EDE9FE',
    noteSymbol: '♫',
    scaleClass: 'w-10 h-10 sm:w-12 sm:h-12',
  },
  {
    id: 4,
    xPercent: 89,
    yPercent: 67,
    noteIndex: 4,
    capColor: '#EC4899',
    capShade: '#BE185D',
    spotColor: '#FCE7F3',
    noteSymbol: '♪',
    scaleClass: 'w-9 h-9 sm:w-11 sm:h-11',
  },
  {
    id: 5,
    xPercent: 7,
    yPercent: 66,
    noteIndex: 5,
    capColor: '#06B6D4',
    capShade: '#0E7490',
    spotColor: '#CFFAFE',
    noteSymbol: '♫',
    scaleClass: 'w-8 h-8 sm:w-10 sm:h-10',
  },
];

interface FloatingNote {
  uid: number;
  mushroomId: number;
  symbol: string;
  color: string;
}

interface MusicalMushroomsProps {
  compact?: boolean;
}

export const MusicalMushrooms: React.FC<MusicalMushroomsProps> = ({ compact = false }) => {
  const [bouncingId, setBouncingId] = useState<number | null>(null);
  const [floatingNotes, setFloatingNotes] = useState<FloatingNote[]>([]);
  const bounceTimerRef = useRef<number | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});

  const visibleMushrooms = compact
    ? MUSHROOMS.filter((m) => m.id === 0 || m.id === 4)
    : MUSHROOMS;

  useEffect(() => {
    return () => {
      if (bounceTimerRef.current) window.clearTimeout(bounceTimerRef.current);
    };
  }, []);

  const triggerMushroomTap = (m: MushroomSpot) => {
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
        color: m.spotColor,
      },
    ]);

    window.setTimeout(() => {
      setFloatingNotes((prev) => prev.filter((n) => n.uid !== uid));
    }, 850);
  };

  return (
    <>
      {visibleMushrooms.map((m) => {
        const isBouncing = bouncingId === m.id;
        const notesForThis = floatingNotes.filter((n) => n.mushroomId === m.id);

        const tapHandlers = createInstantTapHandlers<HTMLButtonElement>(
          lastTapMapRef.current,
          `m-${m.id}`,
          () => triggerMushroomTap(m)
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
                {/* Ground shadow & moss blades */}
                <ellipse cx="30" cy="51" rx="16" ry="4.5" fill="#052E16" opacity="0.45" />
                <path
                  d="M16 50 L13 42 M20 51 L19 45 M41 51 L43 44 M45 50 L48 43"
                  stroke="#15803D"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Cream stem */}
                <path
                  d="M23 30 L21 49 C21 52 39 52 39 49 L37 30 Z"
                  fill="#FEF3C7"
                  stroke="#451A03"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M26 32 L25 48"
                  stroke="#FDE68A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* Gills under the cap */}
                <ellipse
                  cx="30"
                  cy="31"
                  rx="19"
                  ry="5"
                  fill={m.capShade}
                  stroke="#451A03"
                  strokeWidth="2"
                />

                {/* Colorful mushroom cap */}
                <path
                  d="M9 31 C9 15 19 8 30 8 C41 8 51 15 51 31 C43 34 17 34 9 31 Z"
                  fill={m.capColor}
                  stroke="#451A03"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                {/* Cute polka spots */}
                <circle cx="21" cy="20" r="3.8" fill={m.spotColor} />
                <circle cx="33" cy="15" r="4.3" fill={m.spotColor} />
                <circle cx="41" cy="24" r="3.2" fill={m.spotColor} />
                <circle cx="15" cy="26" r="2.2" fill={m.spotColor} />
                <circle cx="31" cy="26" r="2.5" fill={m.spotColor} />
              </svg>
            </button>
          </div>
        );
      })}
    </>
  );
};
