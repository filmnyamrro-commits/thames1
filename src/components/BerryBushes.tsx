import React, { useRef, useState } from 'react';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

interface BerryBushesProps {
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
  colorClass: string;
}

const BUSH_POSITIONS: BushPosition[] = [
  { id: 0, xPercent: 44, yPercent: 21 },
  { id: 1, xPercent: 8, yPercent: 42 },
  { id: 2, xPercent: 92, yPercent: 41 },
  { id: 3, xPercent: 26, yPercent: 83 },
];

const BERRY_SPOTS: BerrySpot[] = [
  { id: 0, leftPercent: 22, topPercent: 48, colorClass: 'bg-rose-500 border-rose-950' },
  { id: 1, leftPercent: 37, topPercent: 30, colorClass: 'bg-red-500 border-red-950' },
  { id: 2, leftPercent: 52, topPercent: 52, colorClass: 'bg-rose-600 border-rose-950' },
  { id: 3, leftPercent: 64, topPercent: 31, colorClass: 'bg-pink-500 border-rose-950' },
  { id: 4, leftPercent: 78, topPercent: 50, colorClass: 'bg-red-600 border-rose-950' },
  { id: 5, leftPercent: 34, topPercent: 68, colorClass: 'bg-rose-500 border-rose-950' },
  { id: 6, leftPercent: 67, topPercent: 67, colorClass: 'bg-red-500 border-rose-950' },
];

export const BerryBushes: React.FC<BerryBushesProps> = ({
  disabled = false,
  compact = false,
  onPickBerry,
}) => {
  const [pickedKeys, setPickedKeys] = useState<Record<string, boolean>>({});
  const lastTapMapRef = useRef<Record<string, number>>({});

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
          <div className={`relative ${compact ? 'w-20 h-14 sm:w-22 sm:h-15' : 'w-24 h-16 sm:w-28 sm:h-20'}`}>
            {/* Leafy Bush SVG */}
            <svg
              viewBox="0 0 112 76"
              className="w-full h-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.42)] pointer-events-none"
              aria-hidden="true"
            >
              <ellipse cx="56" cy="68" rx="44" ry="7" fill="#052E16" opacity="0.45" />
              <circle cx="28" cy="46" r="20" fill="#15803D" stroke="#052E16" strokeWidth="2.4" />
              <circle cx="84" cy="46" r="20" fill="#15803D" stroke="#052E16" strokeWidth="2.4" />
              <circle cx="56" cy="34" r="25" fill="#16A34A" stroke="#052E16" strokeWidth="2.4" />
              <circle cx="40" cy="44" r="18" fill="#22C55E" />
              <circle cx="72" cy="44" r="18" fill="#22C55E" />
              <ellipse cx="56" cy="54" rx="34" ry="15" fill="#16A34A" />
              <path
                d="M14 58 C34 66 78 66 98 58"
                fill="none"
                stroke="#052E16"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>

            {/* Clickable Berries on the Bush */}
            {visibleBerries.map((berry) => {
              const key = `${bush.id}-${berry.id}`;
              if (pickedKeys[key]) return null;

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
                    className={`relative block w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full border-2 shadow-sm transition-transform duration-150 group-hover/berry:scale-125 group-active/berry:scale-90 ${berry.colorClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className="block w-1.5 h-1.5 rounded-full bg-rose-200/90 translate-x-[2px] -translate-y-[2px]"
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
