import React, { useRef } from 'react';
import { Check, X } from 'lucide-react';
import { ChestStatus, FoodType } from '../types/game';
import { createInstantTapHandlers } from '../utils/touch';
import { FoodIllustration } from './FoodIllustrations';

interface TreasureChestProps {
  index: number;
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

const FoliageCover: React.FC<{ variant: CamouflageType; isClosed: boolean }> = ({
  variant,
  isClosed,
}) => {
  if (!isClosed) return null;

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
            fill="#15803D"
            stroke="#052E16"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M16 42 C15 34 22 28 30 30 C35 23 47 24 51 31 C59 26 69 30 70 42 Z"
            fill="#22C55E"
            opacity="0.7"
          />
          {/* Tiny forest berries */}
          <circle cx="24" cy="34" r="2.2" fill="#EF4444" />
          <circle cx="62" cy="33" r="2.2" fill="#FACC15" />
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
            fill="#16A34A"
            stroke="#052E16"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M36 44 Q48 14 70 16 Q56 31 48 44 Z"
            fill="#15803D"
            stroke="#052E16"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M52 44 Q64 24 84 26 Q72 37 64 44 Z"
            fill="#22C55E"
            stroke="#052E16"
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
            fill="#16A34A"
            stroke="#052E16"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="28" r="2.6" fill="#FDE047" />
          <circle cx="63" cy="27" r="2.6" fill="#FB7185" />
        </svg>
      );

    case 'mushroom':
      return (
        <svg
          viewBox="0 0 90 48"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-[74px] sm:w-[84px] h-10 transition-transform duration-200 group-hover:translate-y-1 group-hover:opacity-85 drop-shadow-sm"
        >
          {/* Mossy mound */}
          <path
            d="M8 44 C12 31 30 27 45 29 C60 27 78 31 82 44 Z"
            fill="#15803D"
            stroke="#052E16"
            strokeWidth="2.2"
          />
          {/* Small spotted mushroom on corner */}
          <rect x="19" y="29" width="7" height="11" rx="2" fill="#FEF3C7" stroke="#451A03" strokeWidth="1.8" />
          <path
            d="M12 31 C12 20 33 20 33 31 Z"
            fill="#EF4444"
            stroke="#450A0A"
            strokeWidth="2"
          />
          <circle cx="20" cy="25" r="1.7" fill="#FFFBEB" />
          <circle cx="26" cy="27" r="1.5" fill="#FFFBEB" />
          {/* Tall grass tuft on right */}
          <path
            d="M54 43 L60 21 L67 42 L74 23 L79 43 Z"
            fill="#22C55E"
            stroke="#052E16"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const TreasureChest: React.FC<TreasureChestProps> = ({
  index,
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
        className={`absolute bottom-1 rounded-full bg-emerald-950/60 blur-[2px] ${
          compact ? 'w-11 sm:w-12 h-3' : 'w-14 sm:w-16 h-3.5'
        }`}
      />

      {/* Soft subtle golden glint only on hover/active/keyboardTarget so chest stays semi-hidden */}
      {isClosed && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 -m-1 rounded-full transition-opacity duration-200 ${
            isActive || isKeyboardTarget
              ? 'bg-amber-300/75 opacity-100 scale-115'
              : 'bg-amber-300/40 opacity-0 group-hover:opacity-100'
          } blur-md`}
        />
      )}

      {/* Semi-tucked Cartoon SVG Chest */}
      <div
        className={`relative transition-all duration-200 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] ${
          compact ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-12 h-12 sm:w-[60px] sm:h-[60px]'
        } ${
          isClosed
            ? isKeyboardTarget
              ? '-translate-y-1 brightness-110 saturate-110 scale-110'
              : 'translate-y-1 brightness-90 saturate-90 group-hover:-translate-y-1 group-hover:brightness-105 group-hover:saturate-110'
            : ''
        }`}
      >
        {isClosed ? (
          <svg viewBox="0 0 80 76" className="w-full h-full">
            {/* Lid */}
            <path
              d="M12 34 C12 18 24 12 40 12 C56 12 68 18 68 34 Z"
              fill="#9A4810"
              stroke="#3B1804"
              strokeWidth="3.2"
            />
            {/* Lid gold bands */}
            <path
              d="M23 16 V34 M57 16 V34"
              stroke="#EAB308"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <path d="M11 33 H69" stroke="#D97706" strokeWidth="5.6" strokeLinecap="round" />

            {/* Chest Base */}
            <rect
              x="12"
              y="34"
              width="56"
              height="32"
              rx="6"
              fill="#7C360D"
              stroke="#3B1804"
              strokeWidth="3.2"
            />
            <path d="M12 45 H68 M12 56 H68" stroke="#602809" strokeWidth="2.2" />
            {/* Vertical gold straps */}
            <rect x="20" y="34" width="6" height="32" fill="#EAB308" stroke="#3B1804" strokeWidth="2" />
            <rect x="54" y="34" width="6" height="32" fill="#EAB308" stroke="#3B1804" strokeWidth="2" />

            {/* Lock plate with subtle glint */}
            <rect
              x="33"
              y="30"
              width="14"
              height="16"
              rx="4"
              fill="#FACC15"
              stroke="#3B1804"
              strokeWidth="2.5"
            />
            <circle cx="40" cy="36.5" r="2.5" fill="#3B1804" />
            <path d="M40 38 V42" stroke="#3B1804" strokeWidth="2.4" strokeLinecap="round" />

            {/* Tiny sparkle hint on upper lid so kids can still spot it */}
            <path
              d="M52 19 L54 15 L56 19 L60 21 L56 23 L54 27 L52 23 L48 21 Z"
              fill="#FEF08A"
              opacity="0.85"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 80 76" className="w-full h-full">
            {/* Open Lid tilted back */}
            <path
              d="M14 29 C14 14 25 8 40 8 C55 8 66 14 66 29 L62 34 L18 34 Z"
              fill="#78350F"
              stroke="#451A03"
              strokeWidth="3"
            />
            <path d="M24 12 V32 M56 12 V32" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />

            {/* Dark interior */}
            <path
              d="M14 34 L66 34 L64 41 L16 41 Z"
              fill={isWon ? '#FEF08A' : '#292524'}
              stroke="#451A03"
              strokeWidth="2.5"
            />

            {/* Chest Base */}
            <rect
              x="12"
              y="38"
              width="56"
              height="28"
              rx="6"
              fill={isWon ? '#92400E' : '#78716C'}
              stroke="#451A03"
              strokeWidth="3"
            />
            <rect
              x="20"
              y="38"
              width="6"
              height="28"
              fill={isWon ? '#FBBF24' : '#A8A29E'}
              stroke="#451A03"
              strokeWidth="2"
            />
            <rect
              x="54"
              y="38"
              width="6"
              height="28"
              fill={isWon ? '#FBBF24' : '#A8A29E'}
              stroke="#451A03"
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

        {/* Natural foreground foliage partially hiding closed chests */}
        <FoliageCover variant={camouflage} isClosed={isClosed} />
      </div>

      {/* Opened status badge (closed chests stay blended without bright label until hovered) */}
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
