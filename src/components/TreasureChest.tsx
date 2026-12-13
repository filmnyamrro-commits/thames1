import React, { useRef } from 'react';
import { Check, X } from 'lucide-react';
import { ChestStatus, DifficultyLevel, FoodType } from '../types/game';
import { createInstantTapHandlers } from '../utils/touch';
import { FoodIllustration } from './FoodIllustrations';

interface TreasureChestProps {
  index: number;
  level?: DifficultyLevel;
  status: ChestStatus;
  food: FoodType;
  earnedCount?: number;
  isActive: boolean;
  isKeyboardTarget?: boolean;
  keyboardTargetLabel?: string;
  disableMouse?: boolean;
  compact?: boolean;
  onClick: () => void;
}

type CamouflageType = 'bush' | 'fern' | 'grass' | 'mushroom';

const CAMOUFLAGE_TYPES: CamouflageType[] = ['bush', 'fern', 'grass', 'mushroom'];

interface ChestPalette {
  lidFill: string;
  lidOpenFill: string;
  baseFill: string;
  plankStroke: string;
  outline: string;
  bandFill: string;
  bandRim: string;
  lockFill: string;
  sparkleFill: string;
  glowBg: string;
  foliageDark: string;
  foliageMid: string;
  foliageLight: string;
  foliageOutline: string;
  accentDotA: string;
  accentDotB: string;
  shadowClass: string;
}

const CHEST_PALETTES: Record<DifficultyLevel, ChestPalette> = {
  easy: {
    lidFill: '#9A4810',
    lidOpenFill: '#78350F',
    baseFill: '#7C360D',
    plankStroke: '#602809',
    outline: '#3B1804',
    bandFill: '#EAB308',
    bandRim: '#D97706',
    lockFill: '#FACC15',
    sparkleFill: '#FEF08A',
    glowBg: 'bg-amber-300/75',
    foliageDark: '#15803D',
    foliageMid: '#16A34A',
    foliageLight: '#22C55E',
    foliageOutline: '#052E16',
    accentDotA: '#EF4444',
    accentDotB: '#FACC15',
    shadowClass: 'bg-emerald-950/60',
  },
  medium: {
    lidFill: '#854D27',
    lidOpenFill: '#6B3D1E',
    baseFill: '#6E3F20',
    plankStroke: '#522E15',
    outline: '#291709',
    bandFill: '#14B8A6',
    bandRim: '#0D9488',
    lockFill: '#2DD4BF',
    sparkleFill: '#CCFBF1',
    glowBg: 'bg-teal-300/75',
    foliageDark: '#0F766E',
    foliageMid: '#0D9488',
    foliageLight: '#2DD4BF',
    foliageOutline: '#042F2E',
    accentDotA: '#38BDF8',
    accentDotB: '#A7F3D0',
    shadowClass: 'bg-teal-950/65',
  },
  hard: {
    lidFill: '#583124',
    lidOpenFill: '#45251B',
    baseFill: '#47261C',
    plankStroke: '#331A13',
    outline: '#1C0D09',
    bandFill: '#F59E0B',
    bandRim: '#D97706',
    lockFill: '#FBBF24',
    sparkleFill: '#FDE68A',
    glowBg: 'bg-amber-400/75',
    foliageDark: '#312E81',
    foliageMid: '#065F46',
    foliageLight: '#F59E0B',
    foliageOutline: '#1E1B4B',
    accentDotA: '#FBBF24',
    accentDotB: '#C084FC',
    shadowClass: 'bg-indigo-950/70',
  },
  extreme: {
    lidFill: '#334155',
    lidOpenFill: '#1E293B',
    baseFill: '#1E293B',
    plankStroke: '#0F172A',
    outline: '#020617',
    bandFill: '#A855F7',
    bandRim: '#7E22CE',
    lockFill: '#38BDF8',
    sparkleFill: '#E0F2FE',
    glowBg: 'bg-fuchsia-400/75',
    foliageDark: '#3B0764',
    foliageMid: '#4C1D95',
    foliageLight: '#38BDF8',
    foliageOutline: '#09090B',
    accentDotA: '#E879F9',
    accentDotB: '#38BDF8',
    shadowClass: 'bg-purple-950/75',
  },
  impossible: {
    lidFill: '#6B122B',
    lidOpenFill: '#4C0D1E',
    baseFill: '#4A0D1E',
    plankStroke: '#350714',
    outline: '#190209',
    bandFill: '#FB7185',
    bandRim: '#E11D48',
    lockFill: '#FDE047',
    sparkleFill: '#FFF1F2',
    glowBg: 'bg-rose-400/80',
    foliageDark: '#450A0A',
    foliageMid: '#881337',
    foliageLight: '#FB7185',
    foliageOutline: '#180206',
    accentDotA: '#FDE047',
    accentDotB: '#FDA4AF',
    shadowClass: 'bg-rose-950/75',
  },
};

const FoliageCover: React.FC<{
  variant: CamouflageType;
  level: DifficultyLevel;
  isClosed: boolean;
}> = ({ variant, level, isClosed }) => {
  if (!isClosed) return null;
  const pal = CHEST_PALETTES[level];

  if (level === 'impossible') {
    // Jagged crimson crystal shards & dark thorns partially hiding the chest
    return (
      <svg
        viewBox="0 0 90 48"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[76px] sm:w-[86px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
      >
        <polygon
          points="10,44 20,16 32,44"
          fill={pal.foliageMid}
          stroke={pal.foliageOutline}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="26,44 38,20 48,44"
          fill={pal.foliageDark}
          stroke={pal.foliageOutline}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="56,44 68,14 80,44"
          fill={pal.foliageMid}
          stroke={pal.foliageOutline}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon points="18,24 23,36 16,36" fill={pal.foliageLight} opacity="0.7" />
        <polygon points="67,21 73,37 64,37" fill={pal.accentDotA} opacity="0.75" />
      </svg>
    );
  }

  if (level === 'extreme') {
    // Jagged storm brambles & glowing rock shards
    return (
      <svg
        viewBox="0 0 90 48"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[76px] sm:w-[86px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
      >
        <path
          d="M8 44 L16 20 L27 32 L38 14 L49 34 L61 17 L72 30 L82 22 L84 44 Z"
          fill={pal.foliageDark}
          stroke={pal.foliageOutline}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M15 43 L24 27 L34 38 L46 24 L56 39 L68 26 L77 43 Z"
          fill={pal.foliageMid}
          opacity="0.85"
        />
        <circle cx="29" cy="34" r="2.2" fill={pal.accentDotA} />
        <circle cx="63" cy="31" r="2.2" fill={pal.accentDotB} />
      </svg>
    );
  }

  switch (variant) {
    case 'bush':
      return (
        <svg
          viewBox="0 0 90 48"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-2 w-[72px] sm:w-[82px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
        >
          <path
            d="M8 44 C4 34 10 22 22 24 C24 14 38 11 46 20 C56 12 72 16 74 26 C84 26 87 36 82 44 Z"
            fill={pal.foliageDark}
            stroke={pal.foliageOutline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M16 42 C15 34 22 28 30 30 C35 23 47 24 51 31 C59 26 69 30 70 42 Z"
            fill={pal.foliageLight}
            opacity="0.6"
          />
          <circle cx="24" cy="34" r="2.2" fill={pal.accentDotA} />
          <circle cx="62" cy="33" r="2.2" fill={pal.accentDotB} />
        </svg>
      );

    case 'fern':
      return (
        <svg
          viewBox="0 0 90 48"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-2 w-[72px] sm:w-[82px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
        >
          <path
            d="M14 44 Q28 18 46 14 Q36 30 28 44 Z"
            fill={pal.foliageMid}
            stroke={pal.foliageOutline}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M36 44 Q48 14 70 16 Q56 31 48 44 Z"
            fill={pal.foliageDark}
            stroke={pal.foliageOutline}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M52 44 Q64 24 84 26 Q72 37 64 44 Z"
            fill={pal.foliageLight}
            stroke={pal.foliageOutline}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'grass':
      return (
        <svg
          viewBox="0 0 90 46"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[74px] sm:w-[84px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
        >
          <path
            d="M12 43 L18 16 L26 42 L34 12 L42 41 L51 15 L58 42 L68 18 L76 43 Z"
            fill={pal.foliageMid}
            stroke={pal.foliageOutline}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="28" r="2.6" fill={pal.accentDotA} />
          <circle cx="63" cy="27" r="2.6" fill={pal.accentDotB} />
        </svg>
      );

    case 'mushroom':
      return (
        <svg
          viewBox="0 0 90 48"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[74px] sm:w-[84px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
        >
          <path
            d="M8 44 C12 31 30 27 45 29 C60 27 78 31 82 44 Z"
            fill={pal.foliageDark}
            stroke={pal.foliageOutline}
            strokeWidth="2.2"
          />
          <rect
            x="19"
            y="29"
            width="7"
            height="11"
            rx="2"
            fill="#FEF3C7"
            stroke="#451A03"
            strokeWidth="1.8"
          />
          <path
            d="M12 31 C12 20 33 20 33 31 Z"
            fill={pal.accentDotA}
            stroke={pal.foliageOutline}
            strokeWidth="2"
          />
          <circle cx="20" cy="25" r="1.7" fill="#FFFBEB" />
          <circle cx="26" cy="27" r="1.5" fill="#FFFBEB" />
          <path
            d="M54 43 L60 21 L67 42 L74 23 L79 43 Z"
            fill={pal.foliageMid}
            stroke={pal.foliageOutline}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const TreasureChest: React.FC<TreasureChestProps> = ({
  index,
  level = 'easy',
  status,
  food,
  earnedCount = 1,
  isActive,
  isKeyboardTarget = false,
  keyboardTargetLabel = 'SPACE!',
  disableMouse = false,
  compact = false,
  onClick,
}) => {
  const lastTapMapRef = useRef<Record<string, number>>({});
  const isClosed = status === 'closed';
  const isWon = status === 'won';
  const isMissed = status === 'missed';
  const camouflage = CAMOUFLAGE_TYPES[index % CAMOUFLAGE_TYPES.length];
  const pal = CHEST_PALETTES[level];

  const tapHandlers = createInstantTapHandlers<HTMLButtonElement>(
    lastTapMapRef.current,
    `chest-${index}`,
    () => {
      if (disableMouse || !isClosed) return;
      onClick();
    }
  );

  return (
    <button
      type="button"
      onPointerDown={tapHandlers.onPointerDown}
      onClick={tapHandlers.onClick}
      onContextMenu={(e) => e.preventDefault()}
      tabIndex={disableMouse ? -1 : undefined}
      disabled={!isClosed}
      aria-label={
        isClosed
          ? `Buka kotak harta karun tersembunyi nomor ${index + 1}`
          : isWon
          ? `Kotak nomor ${index + 1} sudah dibuka, kamu mendapat makanan`
          : `Kotak nomor ${index + 1} sudah dibuka, kosong`
      }
      className={`group relative flex flex-col items-center justify-center ${
        compact ? 'min-w-[50px] min-h-[50px]' : 'min-w-[56px] min-h-[56px]'
      } p-1.5 touch-manipulation focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 rounded-2xl transition-transform duration-200 ${
        disableMouse ? 'pointer-events-none' : ''
      } ${
        isClosed
          ? disableMouse
            ? 'cursor-default'
            : 'cursor-pointer hover:scale-110 active:scale-95'
          : 'cursor-default opacity-90'
      }`}
    >
      {/* Keyboard Proximity Indicator */}
      {isClosed && isKeyboardTarget && (
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 px-2 py-0.5 rounded-lg bg-amber-300 text-amber-950 border-2 border-amber-800 text-[10px] font-display font-bold whitespace-nowrap shadow-md animate-bounce">
          {keyboardTargetLabel}
        </span>
      )}

      {/* Natural ground shadow */}
      <span
        aria-hidden="true"
        className={`absolute bottom-1 rounded-full blur-[2px] ${pal.shadowClass} ${
          compact ? 'w-11 sm:w-12 h-3' : 'w-14 sm:w-16 h-3.5'
        }`}
      />

      {/* Soft level-themed glint on hover/active/keyboardTarget */}
      {isClosed && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 -m-1 rounded-full transition-opacity duration-200 ${
            isActive || isKeyboardTarget
              ? `${pal.glowBg} opacity-100 scale-115`
              : `${pal.glowBg} opacity-0 group-hover:opacity-65`
          } blur-md`}
        />
      )}

      {/* Level-Themed Cartoon SVG Chest */}
      <div
        className={`relative transition-all duration-200 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] ${
          compact ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-12 h-12 sm:w-[60px] sm:h-[60px]'
        } ${
          isClosed
            ? isKeyboardTarget
              ? '-translate-y-1 brightness-110 saturate-110 scale-110'
              : 'translate-y-1 brightness-95 saturate-95 group-hover:-translate-y-1 group-hover:brightness-105 group-hover:saturate-110'
            : ''
        }`}
      >
        {isClosed ? (
          <svg viewBox="0 0 80 76" className="w-full h-full">
            {/* Lid silhouette varies slightly for Extreme/Impossible */}
            {level === 'impossible' ? (
              <polygon
                points="12,34 21,14 40,10 59,14 68,34"
                fill={pal.lidFill}
                stroke={pal.outline}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            ) : level === 'extreme' ? (
              <path
                d="M12 34 L17 16 Q40 10 63 16 L68 34 Z"
                fill={pal.lidFill}
                stroke={pal.outline}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M12 34 C12 18 24 12 40 12 C56 12 68 18 68 34 Z"
                fill={pal.lidFill}
                stroke={pal.outline}
                strokeWidth="3.2"
              />
            )}

            {/* Lid metallic/crystal bands */}
            <path
              d="M23 16 V34 M57 16 V34"
              stroke={pal.bandFill}
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <path d="M11 33 H69" stroke={pal.bandRim} strokeWidth="5.6" strokeLinecap="round" />

            {/* Chest Base */}
            <rect
              x="12"
              y="34"
              width="56"
              height="32"
              rx={level === 'impossible' || level === 'extreme' ? 3 : 6}
              fill={pal.baseFill}
              stroke={pal.outline}
              strokeWidth="3.2"
            />
            <path d="M12 45 H68 M12 56 H68" stroke={pal.plankStroke} strokeWidth="2.2" />

            {/* Vertical straps */}
            <rect
              x="20"
              y="34"
              width="6"
              height="32"
              fill={pal.bandFill}
              stroke={pal.outline}
              strokeWidth="2"
            />
            <rect
              x="54"
              y="34"
              width="6"
              height="32"
              fill={pal.bandFill}
              stroke={pal.outline}
              strokeWidth="2"
            />

            {/* Level-specific Lock Plate */}
            {level === 'impossible' ? (
              <>
                <polygon
                  points="40,26 48,37 40,48 32,37"
                  fill={pal.lockFill}
                  stroke={pal.outline}
                  strokeWidth="2.4"
                />
                <polygon points="40,30 44,37 40,44 36,37" fill="#FB7185" />
              </>
            ) : level === 'extreme' ? (
              <>
                <rect
                  x="33"
                  y="30"
                  width="14"
                  height="16"
                  rx="2"
                  fill={pal.lockFill}
                  stroke={pal.outline}
                  strokeWidth="2.5"
                />
                {/* Lightning rune on lock */}
                <path
                  d="M41 32 L37.5 38 H41 L39 44 L43 37 H39.5 Z"
                  fill={pal.outline}
                />
              </>
            ) : (
              <>
                <rect
                  x="33"
                  y="30"
                  width="14"
                  height="16"
                  rx="4"
                  fill={pal.lockFill}
                  stroke={pal.outline}
                  strokeWidth="2.5"
                />
                <circle cx="40" cy="36.5" r="2.5" fill={pal.outline} />
                <path d="M40 38 V42" stroke={pal.outline} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}

            {/* Sparkle hint on upper lid */}
            <path
              d="M52 19 L54 15 L56 19 L60 21 L56 23 L54 27 L52 23 L48 21 Z"
              fill={pal.sparkleFill}
              opacity="0.88"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 80 76" className="w-full h-full">
            {/* Open Lid tilted back */}
            <path
              d="M14 29 C14 14 25 8 40 8 C55 8 66 14 66 29 L62 34 L18 34 Z"
              fill={pal.lidOpenFill}
              stroke={pal.outline}
              strokeWidth="3"
            />
            <path d="M24 12 V32 M56 12 V32" stroke={pal.bandRim} strokeWidth="4.5" strokeLinecap="round" />

            {/* Interior */}
            <path
              d="M14 34 L66 34 L64 41 L16 41 Z"
              fill={isWon ? pal.sparkleFill : '#292524'}
              stroke={pal.outline}
              strokeWidth="2.5"
            />

            {/* Chest Base */}
            <rect
              x="12"
              y="38"
              width="56"
              height="28"
              rx={level === 'impossible' || level === 'extreme' ? 3 : 6}
              fill={isWon ? pal.baseFill : '#57534E'}
              stroke={pal.outline}
              strokeWidth="3"
            />
            <rect
              x="20"
              y="38"
              width="6"
              height="28"
              fill={isWon ? pal.bandFill : '#A8A29E'}
              stroke={pal.outline}
              strokeWidth="2"
            />
            <rect
              x="54"
              y="38"
              width="6"
              height="28"
              fill={isWon ? pal.bandFill : '#A8A29E'}
              stroke={pal.outline}
              strokeWidth="2"
            />
          </svg>
        )}

        {/* Mini food peeking if won */}
        {isWon && (
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 pointer-events-none">
            <FoodIllustration type={food} className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow" />
          </div>
        )}

        {/* Level-themed foreground foliage/crystals partially hiding closed chests */}
        <FoliageCover variant={camouflage} level={level} isClosed={isClosed} />
      </div>

      {/* Opened status badge */}
      {isClosed ? (
        <span className="mt-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-100/95 text-stone-900 border border-amber-800/60 shadow-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 tabular-nums">
          Buka Kotak #{index + 1}
        </span>
      ) : (
        <span
          className={`mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] sm:text-xs font-bold shadow-sm border tabular-nums ${
            isWon
              ? 'bg-emerald-700 text-white border-emerald-900'
              : 'bg-stone-700 text-stone-200 border-stone-900'
          }`}
        >
          {isWon && (
            <>
              <Check className="w-3 h-3 stroke-[3]" />
              <span>+{earnedCount} Buah</span>
            </>
          )}
          {isMissed && (
            <>
              <X className="w-3 h-3 stroke-[3]" />
              <span>Kosong</span>
            </>
          )}
        </span>
      )}
    </button>
  );
};
