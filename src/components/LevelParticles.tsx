import React, { useMemo } from 'react';
import { DifficultyLevel } from '../types/game';

interface LevelParticlesProps {
  level: DifficultyLevel;
  compact?: boolean;
}

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  delay: string;
  duration: string;
  sizePx: number;
  variant: number;
}

export const LevelParticles: React.FC<LevelParticlesProps> = ({ level, compact = false }) => {
  const particles = useMemo<ParticleSpec[]>(() => {
    const counts: Record<DifficultyLevel, number> = compact
      ? { easy: 8, medium: 9, hard: 10, extreme: 16, impossible: 16 }
      : { easy: 14, medium: 16, hard: 18, extreme: 28, impossible: 26 };

    const count = counts[level];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(5 + ((i * 17 + (i % 3) * 9) % 90)).toFixed(1)}%`,
      top: `${(10 + ((i * 23 + (i % 4) * 7) % 78)).toFixed(1)}%`,
      delay: `${((i * 0.42) % 4.5).toFixed(2)}s`,
      duration: `${(2.8 + (i % 4) * 0.9).toFixed(2)}s`,
      sizePx: 6 + (i % 3) * 3,
      variant: i % 3,
    }));
  }, [level, compact]);

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      {level === 'easy' &&
        particles.map((p) =>
          p.variant === 0 ? (
            // Morning golden sunbeam pollen mote
            <span
              key={p.id}
              className="absolute rounded-full bg-amber-200/90 shadow-[0_0_8px_rgba(253,224,71,0.75)]"
              style={{
                width: p.sizePx,
                height: p.sizePx,
                left: p.left,
                top: p.top,
                animation: `fireflyGlow ${p.duration} ease-in-out ${p.delay} infinite`,
              }}
            />
          ) : (
            // Drifting spring leaf or blossom petal
            <span
              key={p.id}
              className={`absolute rounded-full border ${
                p.variant === 1
                  ? 'bg-lime-300/85 border-emerald-800/30'
                  : 'bg-pink-200/90 border-rose-400/40'
              }`}
              style={{
                width: p.sizePx + 4,
                height: Math.max(5, p.sizePx - 1),
                left: p.left,
                top: '-6%',
                animation: `leafDrift ${Number.parseFloat(p.duration) + 3.2}s linear ${p.delay} infinite`,
              }}
            />
          )
        )}

      {level === 'medium' &&
        particles.map((p) =>
          p.variant === 2 ? (
            // Drifting emerald river-valley leaf
            <span
              key={p.id}
              className="absolute rounded-full bg-teal-300/80 border border-teal-900/30"
              style={{
                width: p.sizePx + 3,
                height: Math.max(5, p.sizePx - 2),
                left: p.left,
                top: '-6%',
                animation: `leafDrift ${Number.parseFloat(p.duration) + 3}s linear ${p.delay} infinite`,
              }}
            />
          ) : (
            // Rising shimmering river mist bubble
            <span
              key={p.id}
              className={`absolute rounded-full border ${
                p.variant === 0
                  ? 'bg-cyan-200/35 border-cyan-100/75 shadow-[0_0_8px_rgba(103,232,249,0.5)]'
                  : 'bg-emerald-200/35 border-teal-100/75 shadow-[0_0_8px_rgba(110,231,183,0.45)]'
              }`}
              style={{
                width: p.sizePx + 2,
                height: p.sizePx + 2,
                left: p.left,
                bottom: '-6%',
                animation: `bubbleRise ${Number.parseFloat(p.duration) + 2.4}s ease-in-out ${p.delay} infinite`,
              }}
            />
          )
        )}

      {level === 'hard' &&
        particles.map((p) => (
          // Twilight golden-amber & emerald fireflies
          <span
            key={p.id}
            className={`absolute rounded-full ${
              p.variant === 0
                ? 'bg-amber-300 shadow-[0_0_12px_#FCD34D]'
                : p.variant === 1
                ? 'bg-yellow-200 shadow-[0_0_14px_#FDE047]'
                : 'bg-lime-300/90 shadow-[0_0_10px_#BEF264]'
            }`}
            style={{
              width: p.sizePx + 1,
              height: p.sizePx + 1,
              left: p.left,
              top: p.top,
              animation: `fireflyGlow ${p.duration} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}

      {level === 'extreme' &&
        particles.map((p) =>
          p.variant === 2 ? (
            // Crackling storm lightning sparks
            <span
              key={p.id}
              className={`absolute rounded-full ${
                p.id % 2 === 0
                  ? 'bg-fuchsia-300 shadow-[0_0_14px_#E879F9]'
                  : 'bg-amber-300 shadow-[0_0_14px_#F59E0B]'
              }`}
              style={{
                width: p.sizePx + 2,
                height: p.sizePx + 2,
                left: p.left,
                top: p.top,
                animation: `fireflyGlow ${(Number.parseFloat(p.duration) * 0.65).toFixed(2)}s ease-in-out ${p.delay} infinite`,
              }}
            />
          ) : (
            // Fast diagonal thunderstorm rain streaks
            <span
              key={p.id}
              className="absolute w-[2px] rounded-full bg-gradient-to-b from-sky-200/15 via-cyan-200/75 to-indigo-100/85"
              style={{
                height: compact ? 18 + (p.id % 3) * 6 : 24 + (p.id % 3) * 8,
                left: p.left,
                top: '-12%',
                animation: `rainStreak ${(1.1 + (p.id % 4) * 0.25).toFixed(2)}s linear ${(p.id * 0.19).toFixed(2)}s infinite`,
              }}
            />
          )
        )}

      {level === 'impossible' &&
        particles.map((p) =>
          p.variant === 2 ? (
            // Floating crimson/gold eclipse crystal shards
            <span
              key={p.id}
              className={`absolute rotate-45 ${
                p.id % 2 === 0
                  ? 'bg-rose-300/90 shadow-[0_0_12px_#FB7185]'
                  : 'bg-amber-200/90 shadow-[0_0_12px_#FBBF24]'
              }`}
              style={{
                width: p.sizePx + 2,
                height: p.sizePx + 2,
                left: p.left,
                top: p.top,
                animation: `crystalFloat ${p.duration} ease-in-out ${p.delay} infinite`,
              }}
            />
          ) : (
            // Rising glowing eclipse embers
            <span
              key={p.id}
              className={`absolute rounded-full ${
                p.variant === 0
                  ? 'bg-rose-400 shadow-[0_0_12px_#FB7185]'
                  : 'bg-amber-300 shadow-[0_0_12px_#F59E0B]'
              }`}
              style={{
                width: p.sizePx,
                height: p.sizePx,
                left: p.left,
                bottom: '-6%',
                animation: `emberRise ${(Number.parseFloat(p.duration) + 0.8).toFixed(2)}s ease-out ${p.delay} infinite`,
              }}
            />
          )
        )}
    </div>
  );
};
