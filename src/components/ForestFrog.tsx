import React, { useEffect, useRef, useState } from 'react';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';

interface ForestFrogProps {
  paused?: boolean;
}

export const ForestFrog: React.FC<ForestFrogProps> = ({ paused = false }) => {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 35, y: 77 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [isConfused, setIsConfused] = useState(false);

  const dirXRef = useRef<1 | -1>(1);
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
        if (prev.x >= 76) dir = -1;
        else if (prev.x <= 24) dir = 1;
        else if (Math.random() < 0.22) dir = dir === 1 ? -1 : 1;

        dirXRef.current = dir;
        setFacingLeft(dir === -1);

        const stepX = (4.5 + Math.random() * 3.5) * dir;
        const stepY = (Math.random() - 0.5) * 4;
        return {
          x: Math.max(22, Math.min(78, prev.x + stepX)),
          y: Math.max(68, Math.min(84, prev.y + stepY)),
        };
      });

      setIsHopping(true);
      if (hopAnimTimerRef.current) window.clearTimeout(hopAnimTimerRef.current);
      hopAnimTimerRef.current = window.setTimeout(() => {
        setIsHopping(false);
      }, 420);
    };

    const intervalId = window.setInterval(hopOnce, 1250);
    return () => window.clearInterval(intervalId);
  }, [paused, isConfused]);

  const triggerFrogTap = () => {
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
    'frog',
    triggerFrogTap
  );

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
          aria-label={isConfused ? 'Katak sedang kebingungan' : 'Katak hutan melompat'}
          className="relative min-w-[48px] min-h-[48px] flex flex-col items-center justify-center cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-lime-300 rounded-full p-1 transition-transform active:scale-90"
        >
          {/* Ground shadow shrinks slightly while frog is airborne */}
          <div
            aria-hidden="true"
            className={`mx-auto w-9 h-2.5 rounded-full bg-emerald-950/45 blur-[1px] transition-transform duration-300 translate-y-9 ${
              isHopping ? 'scale-75 opacity-60' : 'scale-100 opacity-90'
            }`}
          />

          <div
            className={`transition-transform duration-300 ease-out ${
              isHopping
                ? '-translate-y-6 scale-y-110 scale-x-95'
                : isConfused
                ? 'translate-y-0 -rotate-6'
                : 'translate-y-0'
            }`}
          >
            <svg
              viewBox="0 0 64 56"
              className={`w-11 h-10 sm:w-13 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] transition-transform duration-200 ${
                facingLeft ? '-scale-x-100' : ''
              }`}
              aria-hidden="true"
            >
              {/* Back folded / jumping legs */}
              <path
                d={
                  isHopping
                    ? 'M16 42 C8 46 6 52 14 52 C20 52 24 47 26 42 Z'
                    : 'M14 38 C7 36 6 47 16 48 C22 48 25 44 25 40 Z'
                }
                fill="#15803D"
                stroke="#052E16"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d={
                  isHopping
                    ? 'M48 42 C56 46 58 52 50 52 C44 52 40 47 38 42 Z'
                    : 'M50 38 C57 36 58 47 48 48 C42 48 39 44 39 40 Z'
                }
                fill="#15803D"
                stroke="#052E16"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Main chubby frog body */}
              <ellipse
                cx="32"
                cy="34"
                rx="18"
                ry="14"
                fill="#22C55E"
                stroke="#052E16"
                strokeWidth="2.2"
              />

              {/* Cream belly */}
              <ellipse cx="33" cy="38" rx="12" ry="8.5" fill="#DCFCE7" />

              {/* Cute front little legs */}
              <path
                d="M22 39 L19 49 M42 39 L45 49"
                stroke="#052E16"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M22 39 L19 49 M42 39 L45 49"
                stroke="#22C55E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Popping eye bumps */}
              <circle
                cx="24"
                cy="18"
                r="7.5"
                fill="#22C55E"
                stroke="#052E16"
                strokeWidth="2.2"
              />
              <circle
                cx="40"
                cy="18"
                r="7.5"
                fill="#22C55E"
                stroke="#052E16"
                strokeWidth="2.2"
              />

              {/* Eye whites */}
              <circle cx="24" cy="18" r="5" fill="#FFFFFF" />
              <circle cx="40" cy="18" r="5" fill="#FFFFFF" />

              {/* Pupils: tilted confused look vs cheerful */}
              {isConfused ? (
                <>
                  <circle cx="25.5" cy="16.5" r="2.1" fill="#0F172A" />
                  <circle cx="38.5" cy="19.5" r="2.7" fill="#0F172A" />
                </>
              ) : (
                <>
                  <circle cx="25.5" cy="18" r="2.5" fill="#0F172A" />
                  <circle cx="41.5" cy="18" r="2.5" fill="#0F172A" />
                  <circle cx="26.3" cy="17" r="0.9" fill="#FFFFFF" />
                  <circle cx="42.3" cy="17" r="0.9" fill="#FFFFFF" />
                </>
              )}

              {/* Cheek blush */}
              <circle cx="19" cy="27" r="2.3" fill="#FDA4AF" opacity="0.7" />
              <circle cx="45" cy="27" r="2.3" fill="#FDA4AF" opacity="0.7" />

              {/* Mouth: wavy confused mouth vs smile */}
              {isConfused ? (
                <path
                  d="M27 29 Q29.5 27 32 29 T37 29"
                  fill="none"
                  stroke="#052E16"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M24 27 Q32 33 40 27"
                  fill="none"
                  stroke="#052E16"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
};
