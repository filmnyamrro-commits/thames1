import React, { useEffect, useRef, useState } from 'react';
import { DifficultyLevel } from '../types/game';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

export type ForestAnimalType =
  | 'kelinci'
  | 'rubah'
  | 'bebek'
  | 'landak'
  | 'kura'
  | 'rusa';

export const ALL_FOREST_ANIMALS: ForestAnimalType[] = [
  'kelinci',
  'rubah',
  'bebek',
  'landak',
  'kura',
  'rusa',
];

const ANIMAL_NAMES: Record<ForestAnimalType, string> = {
  kelinci: 'Kelinci hutan',
  rubah: 'Rubah kecil',
  bebek: 'Bebek sungai',
  landak: 'Landak hutan',
  kura: 'Kura-kura hutan',
  rusa: 'Anak rusa hutan',
};

export function getAnimalsForLevel(level: DifficultyLevel): ForestAnimalType[] {
  switch (level) {
    case 'easy':
      return ['kelinci', 'bebek', 'rusa'];
    case 'medium':
      return ['bebek', 'kura', 'kelinci'];
    case 'hard':
      return ['rubah', 'landak', 'rusa'];
    case 'extreme':
      return ['landak', 'rubah', 'kura'];
    case 'impossible':
      return ['rubah', 'rusa', 'landak'];
  }
}

interface ForestFrogProps {
  paused?: boolean;
  animal?: ForestAnimalType;
  initialX?: number;
  initialY?: number;
  hopIntervalMs?: number;
  instanceId?: string;
}

const AnimalSvg: React.FC<{
  animal: ForestAnimalType;
  isHopping: boolean;
  isConfused: boolean;
  facingLeft: boolean;
}> = ({ animal, isHopping, isConfused, facingLeft }) => {
  const flipClass = facingLeft ? '-scale-x-100' : '';

  const renderEyes = (lx: number, ly: number, rx: number, ry: number) =>
    isConfused ? (
      <>
        <circle cx={lx} cy={ly} r="3.4" fill="#FFFFFF" stroke="#1C1917" strokeWidth="1" />
        <circle cx={rx} cy={ry} r="3.4" fill="#FFFFFF" stroke="#1C1917" strokeWidth="1" />
        <circle cx={lx + 1} cy={ly - 1} r="1.5" fill="#0F172A" />
        <circle cx={rx - 1} cy={ry + 1} r="1.9" fill="#0F172A" />
      </>
    ) : (
      <>
        <circle cx={lx} cy={ly} r="2.6" fill="#0F172A" />
        <circle cx={rx} cy={ry} r="2.6" fill="#0F172A" />
        <circle cx={lx + 0.8} cy={ly - 0.9} r="0.9" fill="#FFFFFF" />
        <circle cx={rx + 0.8} cy={ry - 0.9} r="0.9" fill="#FFFFFF" />
      </>
    );

  const renderMouth = (cx: number, cy: number, stroke = '#1C1917') =>
    isConfused ? (
      <path
        d={`M${cx - 4} ${cy} Q${cx - 1.8} ${cy - 2} ${cx} ${cy} T${cx + 4} ${cy}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    ) : (
      <path
        d={`M${cx - 4} ${cy - 0.5} Q${cx} ${cy + 3.2} ${cx + 4} ${cy - 0.5}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    );

  switch (animal) {
    case 'kelinci':
      return (
        <svg
          viewBox="0 0 64 60"
          className={`w-11 h-11 sm:w-13 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${flipClass}`}
          aria-hidden="true"
        >
          {/* Fluffy tail */}
          <circle cx="14" cy="39" r="5" fill="#FFFFFF" stroke="#44403C" strokeWidth="2" />
          {/* Long bunny ears */}
          <ellipse cx="27" cy="14" rx="4.5" ry="12" transform="rotate(-10 27 14)" fill="#FFFBEB" stroke="#44403C" strokeWidth="2" />
          <ellipse cx="27" cy="14" rx="2.2" ry="7.5" transform="rotate(-10 27 14)" fill="#FDA4AF" />
          <ellipse cx="38" cy="13" rx="4.5" ry="12" transform="rotate(8 38 13)" fill="#FFFBEB" stroke="#44403C" strokeWidth="2" />
          <ellipse cx="38" cy="13" rx="2.2" ry="7.5" transform="rotate(8 38 13)" fill="#FDA4AF" />
          {/* Body */}
          <ellipse cx="31" cy="40" rx="14" ry="11" fill="#FEF3C7" stroke="#44403C" strokeWidth="2.2" />
          <ellipse cx="34" cy="42" rx="8" ry="6.5" fill="#FFFFFF" />
          {/* Paws */}
          <ellipse cx="24" cy={isHopping ? 51 : 49} rx="5" ry="3" fill="#FFFBEB" stroke="#44403C" strokeWidth="1.8" />
          <ellipse cx="40" cy={isHopping ? 51 : 49} rx="5" ry="3" fill="#FFFBEB" stroke="#44403C" strokeWidth="1.8" />
          {/* Head */}
          <circle cx="34" cy="27" r="12" fill="#FFFBEB" stroke="#44403C" strokeWidth="2.2" />
          {renderEyes(30, 25, 40, 25)}
          <ellipse cx="36" cy="29.5" rx="2.2" ry="1.6" fill="#FB7185" />
          <circle cx="26" cy="29" r="2.1" fill="#FDA4AF" opacity="0.7" />
          <circle cx="43" cy="29" r="2.1" fill="#FDA4AF" opacity="0.7" />
          {renderMouth(36, 33, '#44403C')}
        </svg>
      );

    case 'rubah':
      return (
        <svg
          viewBox="0 0 64 56"
          className={`w-12 h-10 sm:w-14 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${flipClass}`}
          aria-hidden="true"
        >
          {/* Bushy orange & cream tail */}
          <path
            d="M19 39 C6 38 4 23 13 21 C18 20 22 27 22 35 Z"
            fill="#EA580C"
            stroke="#431407"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M9 24 C11 21 15 21 16 25 C13 27 10 27 9 24 Z" fill="#FFFBEB" />
          {/* Body */}
          <ellipse cx="32" cy="39" rx="14" ry="10.5" fill="#EA580C" stroke="#431407" strokeWidth="2.2" />
          <ellipse cx="36" cy="41" rx="7.5" ry="6.5" fill="#FEF3C7" />
          {/* Paws */}
          <rect x="24" y={isHopping ? 45 : 46} width="4.5" height="6" rx="2" fill="#292524" />
          <rect x="38" y={isHopping ? 45 : 46} width="4.5" height="6" rx="2" fill="#292524" />
          {/* Pointed ears */}
          <polygon points="24,20 22,8 32,16" fill="#C2410C" stroke="#431407" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="25,18 24,11 30,16" fill="#FED7AA" />
          <polygon points="39,16 46,8 47,21" fill="#C2410C" stroke="#431407" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="41,16 45,11 45,18" fill="#FED7AA" />
          {/* Head + white cheek fur */}
          <ellipse cx="36" cy="25" rx="13.5" ry="11" fill="#F97316" stroke="#431407" strokeWidth="2.2" />
          <path d="M24 27 Q36 35 48 27 Q43 36 36 36 Q29 36 24 27 Z" fill="#FFFBEB" />
          {renderEyes(31, 23, 42, 23)}
          <circle cx="37.5" cy="28" r="2.3" fill="#1C1917" />
          {renderMouth(37, 32, '#431407')}
        </svg>
      );

    case 'bebek':
      return (
        <svg
          viewBox="0 0 64 56"
          className={`w-11 h-10 sm:w-13 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${flipClass}`}
          aria-hidden="true"
        >
          {/* Orange webbed feet */}
          <path d="M25 46 L23 51 M36 46 L38 51" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="24" cy="51.5" rx="4.5" ry="2" fill="#F97316" stroke="#7C2D12" strokeWidth="1.4" />
          <ellipse cx="39" cy="51.5" rx="4.5" ry="2" fill="#F97316" stroke="#7C2D12" strokeWidth="1.4" />
          {/* Plump yellow duckling body */}
          <ellipse cx="29" cy="36" rx="16" ry="12" fill="#FACC15" stroke="#713F12" strokeWidth="2.2" />
          {/* Little wing */}
          <path
            d={isHopping ? 'M20 31 Q29 22 35 32 Q27 38 20 31 Z' : 'M19 35 Q28 29 34 37 Q26 42 19 35 Z'}
            fill="#EAB308"
            stroke="#713F12"
            strokeWidth="1.8"
          />
          {/* Head */}
          <circle cx="38" cy="22" r="11" fill="#FDE047" stroke="#713F12" strokeWidth="2.2" />
          {/* Top tuft */}
          <path d="M35 11 Q37 6 40 11" fill="none" stroke="#713F12" strokeWidth="2" strokeLinecap="round" />
          {/* Orange beak */}
          <ellipse
            cx="49"
            cy={isConfused ? 25 : 24}
            rx="6.5"
            ry="3.6"
            fill="#F97316"
            stroke="#7C2D12"
            strokeWidth="1.8"
          />
          {renderEyes(35, 20, 42, 20)}
          <circle cx="33" cy="25" r="2" fill="#FB7185" opacity="0.65" />
          {isConfused && (
            <path d="M46 24.5 Q49 23 52 24.5" fill="none" stroke="#7C2D12" strokeWidth="1.4" strokeLinecap="round" />
          )}
        </svg>
      );

    case 'landak':
      return (
        <svg
          viewBox="0 0 64 56"
          className={`w-11 h-10 sm:w-13 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${flipClass}`}
          aria-hidden="true"
        >
          {/* Spiky hedgehog back */}
          <path
            d="M10 40 L12 29 L18 30 L17 20 L25 22 L27 13 L35 18 L40 14 L44 24 L47 39 Z"
            fill="#78350F"
            stroke="#291507"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Tiny paws */}
          <ellipse cx="25" cy="48" rx="4" ry="2.5" fill="#FDBA74" stroke="#431407" strokeWidth="1.6" />
          <ellipse cx="42" cy="48" rx="4" ry="2.5" fill="#FDBA74" stroke="#431407" strokeWidth="1.6" />
          {/* Warm tan face & belly */}
          <ellipse cx="37" cy="35" rx="14.5" ry="12" fill="#FDE68A" stroke="#451A03" strokeWidth="2.2" />
          {/* Little round ear */}
          <circle cx="29" cy="24" r="4" fill="#FDE68A" stroke="#451A03" strokeWidth="1.8" />
          <circle cx="29" cy="24" r="2" fill="#FB7185" opacity="0.6" />
          {renderEyes(36, 32, 45, 32)}
          <circle cx="51" cy="35" r="2.5" fill="#1C1917" />
          <circle cx="34" cy="37" r="2" fill="#FB7185" opacity="0.6" />
          {renderMouth(42, 40, '#451A03')}
        </svg>
      );

    case 'kura':
      return (
        <svg
          viewBox="0 0 64 56"
          className={`w-12 h-10 sm:w-14 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${flipClass}`}
          aria-hidden="true"
        >
          {/* Cute stubby legs */}
          <rect x="17" y={isHopping ? 41 : 43} width="6.5" height="7" rx="3" fill="#4ADE80" stroke="#064E3B" strokeWidth="1.8" />
          <rect x="33" y={isHopping ? 41 : 43} width="6.5" height="7" rx="3" fill="#4ADE80" stroke="#064E3B" strokeWidth="1.8" />
          {/* Domed patterned shell */}
          <path
            d="M11 40 C11 21 21 15 29 15 C37 15 47 21 47 40 Z"
            fill="#0F766E"
            stroke="#042F2E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="29,19 22,27 25,35 33,35 36,27" fill="#14B8A6" stroke="#042F2E" strokeWidth="1.5" />
          <rect x="10" y="38" width="38" height="5" rx="2.5" fill="#FDE68A" stroke="#042F2E" strokeWidth="1.8" />
          {/* Peeking head */}
          <circle cx="49" cy="29" r="9.5" fill="#4ADE80" stroke="#064E3B" strokeWidth="2.2" />
          {renderEyes(47, 27, 54, 27)}
          <circle cx="45" cy="31.5" r="1.8" fill="#FB7185" opacity="0.65" />
          {renderMouth(51, 33.5, '#064E3B')}
        </svg>
      );

    case 'rusa':
      return (
        <svg
          viewBox="0 0 64 60"
          className={`w-11 h-11 sm:w-13 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${flipClass}`}
          aria-hidden="true"
        >
          {/* Little fluffy tail */}
          <ellipse cx="15" cy="38" rx="4" ry="3" fill="#FEF3C7" stroke="#451A03" strokeWidth="1.8" />
          {/* Slender legs */}
          <line x1="23" y1="45" x2="22" y2={isHopping ? 52 : 54} stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="39" y1="45" x2="40" y2={isHopping ? 52 : 54} stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          {/* Spotted fawn body */}
          <ellipse cx="30" cy="40" rx="14" ry="10" fill="#D97706" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="24" cy="37" r="2" fill="#FEF3C7" />
          <circle cx="30" cy="35" r="1.8" fill="#FEF3C7" />
          <circle cx="27" cy="41" r="1.6" fill="#FEF3C7" />
          {/* Tiny antlers & ears */}
          <path d="M35 16 L32 8 M33 11 L36 9" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <path d="M43 16 L46 8 M45 11 L42 9" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="29" cy="18" rx="4.5" ry="2.8" transform="rotate(-25 29 18)" fill="#B45309" stroke="#451A03" strokeWidth="1.8" />
          <ellipse cx="48" cy="18" rx="4.5" ry="2.8" transform="rotate(25 48 18)" fill="#B45309" stroke="#451A03" strokeWidth="1.8" />
          {/* Fawn head */}
          <circle cx="39" cy="25" r="10.5" fill="#F59E0B" stroke="#451A03" strokeWidth="2.2" />
          <ellipse cx="40" cy="29.5" rx="6.5" ry="4.5" fill="#FEF3C7" />
          {renderEyes(35, 23, 44, 23)}
          <circle cx="40.5" cy="28" r="2.1" fill="#451A03" />
          {renderMouth(40, 32, '#451A03')}
        </svg>
      );
  }
};

export const ForestFrog: React.FC<ForestFrogProps> = ({
  paused = false,
  animal = 'kelinci',
  initialX = 35,
  initialY = 77,
  hopIntervalMs = 1300,
  instanceId = 'animal-0',
}) => {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: initialX, y: initialY });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [isConfused, setIsConfused] = useState(false);

  const dirXRef = useRef<1 | -1>(initialX > 55 ? -1 : 1);
  const hopAnimTimerRef = useRef<number | null>(null);
  const confusedTimerRef = useRef<number | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});

  useEffect(() => {
    return () => {
      if (hopAnimTimerRef.current) window.clearTimeout(hopAnimTimerRef.current);
      if (confusedTimerRef.current) window.clearTimeout(confusedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (paused || isConfused) return;

    const hopOnce = () => {
      setPos((prev) => {
        let dir = dirXRef.current;
        if (prev.x >= 78) dir = -1;
        else if (prev.x <= 22) dir = 1;
        else if (Math.random() < 0.24) dir = dir === 1 ? -1 : 1;

        dirXRef.current = dir;
        setFacingLeft(dir === -1);

        const stepX = (4.2 + Math.random() * 3.8) * dir;
        const stepY = (Math.random() - 0.5) * 4.5;
        return {
          x: Math.max(20, Math.min(80, prev.x + stepX)),
          y: Math.max(54, Math.min(84, prev.y + stepY)),
        };
      });

      setIsHopping(true);
      if (hopAnimTimerRef.current) window.clearTimeout(hopAnimTimerRef.current);
      hopAnimTimerRef.current = window.setTimeout(() => {
        setIsHopping(false);
      }, 420);
    };

    const intervalId = window.setInterval(hopOnce, hopIntervalMs);
    return () => window.clearInterval(intervalId);
  }, [paused, isConfused, hopIntervalMs]);

  const triggerAnimalTap = () => {
    soundFX.playFrogConfused();

    setIsHopping(false);
    setIsConfused(true);
    if (hopAnimTimerRef.current) window.clearTimeout(hopAnimTimerRef.current);
    if (confusedTimerRef.current) window.clearTimeout(confusedTimerRef.current);

    confusedTimerRef.current = window.setTimeout(() => {
      setIsConfused(false);
    }, 1850);
  };

  const tapHandlers = createInstantTapHandlers<HTMLButtonElement>(
    lastTapMapRef.current,
    instanceId,
    triggerAnimalTap
  );

  const animalLabel = ANIMAL_NAMES[animal];

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 z-15 transition-[left,top] duration-[420ms] ease-out"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
      }}
    >
      <div className="relative flex flex-col items-center">
        {/* Confused "?" Bubble */}
        {isConfused && (
          <div className="pointer-events-none mb-0.5 px-2.5 py-0.5 rounded-full bg-amber-50 border-2 border-amber-900 text-amber-950 font-display text-sm font-extrabold shadow-md animate-bounce">
            ?
          </div>
        )}

        <button
          type="button"
          onPointerDown={tapHandlers.onPointerDown}
          onClick={tapHandlers.onClick}
          onContextMenu={(e) => e.preventDefault()}
          aria-label={isConfused ? `${animalLabel} sedang kebingungan` : `${animalLabel} berjalan`}
          className="relative min-w-[48px] min-h-[48px] flex flex-col items-center justify-center cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-lime-300 rounded-full p-1 transition-transform active:scale-90"
        >
          {/* Ground shadow */}
          <div
            aria-hidden="true"
            className={`mx-auto w-9 h-2.5 rounded-full bg-emerald-950/45 blur-[1px] transition-transform duration-300 translate-y-9 ${
              isHopping ? 'scale-75 opacity-60' : 'scale-100 opacity-90'
            }`}
          />

          <div
            className={`transition-transform duration-300 ease-out ${
              isHopping
                ? '-translate-y-5 scale-y-108 scale-x-96'
                : isConfused
                ? 'translate-y-0 -rotate-6'
                : 'translate-y-0'
            }`}
          >
            <AnimalSvg
              animal={animal}
              isHopping={isHopping}
              isConfused={isConfused}
              facingLeft={facingLeft}
            />
          </div>
        </button>
      </div>
    </div>
  );
};
