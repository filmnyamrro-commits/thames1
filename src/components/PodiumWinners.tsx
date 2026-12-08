import React, { useState } from 'react';
import { AlertTriangle, Crown, Medal, Sparkles, Trophy } from 'lucide-react';
import { DifficultyLevel, GradeLevel, LeaderboardEntry } from '../types/game';
import { soundFX } from '../utils/sound';
import { AdventurerCharacterSvg } from './AdventurerSprite';

interface PodiumWinnersProps {
  entries: LeaderboardEntry[];
  highlightEntryId?: string | null;
  highlightEntryIds?: string[];
  currentGrade: GradeLevel;
  currentLevel: DifficultyLevel;
}

type PodiumScope = 'all' | 'grade' | 'level';

export const PodiumWinners: React.FC<PodiumWinnersProps> = ({
  entries,
  highlightEntryId = null,
  highlightEntryIds,
  currentGrade,
  currentLevel,
}) => {
  const [scope, setScope] = useState<PodiumScope>('all');

  const highlightedSet = new Set(
    highlightEntryIds && highlightEntryIds.length > 0
      ? highlightEntryIds
      : highlightEntryId
      ? [highlightEntryId]
      : []
  );

  const scopedEntries = entries.filter((entry) => {
    if (scope === 'grade') return entry.grade === currentGrade;
    if (scope === 'level') return entry.level === currentLevel;
    return true;
  });

  const first = scopedEntries[0] ?? null;
  const second = scopedEntries[1] ?? null;
  const third = scopedEntries[2] ?? null;

  const currentPlayerRankIndex =
    highlightedSet.size > 0
      ? scopedEntries.findIndex((entry) => highlightedSet.has(entry.id))
      : -1;
  const currentPlayerRank = currentPlayerRankIndex >= 0 ? currentPlayerRankIndex + 1 : null;
  const currentPlayerEntry =
    currentPlayerRankIndex >= 0 ? scopedEntries[currentPlayerRankIndex] : null;

  const slots: Array<{
    rank: 1 | 2 | 3;
    entry: LeaderboardEntry | null;
    pedestalHeightClass: string;
    pedestalColors: string;
    numberBadgeColors: string;
    delayMs: string;
    label: string;
  }> = [
    {
      rank: 2,
      entry: second,
      pedestalHeightClass: 'h-28 sm:h-32',
      pedestalColors:
        'bg-gradient-to-b from-slate-200 to-slate-300 border-slate-500 text-slate-900',
      numberBadgeColors: 'bg-slate-100 text-slate-800 border-slate-400',
      delayMs: '180ms',
      label: 'Juara 2',
    },
    {
      rank: 1,
      entry: first,
      pedestalHeightClass: 'h-36 sm:h-44',
      pedestalColors:
        'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-amber-700 text-amber-950',
      numberBadgeColors: 'bg-amber-100 text-amber-950 border-amber-700',
      delayMs: '320ms',
      label: 'Juara 1',
    },
    {
      rank: 3,
      entry: third,
      pedestalHeightClass: 'h-20 sm:h-24',
      pedestalColors:
        'bg-gradient-to-b from-orange-200 to-orange-300 border-orange-600 text-orange-950',
      numberBadgeColors: 'bg-orange-100 text-orange-950 border-orange-500',
      delayMs: '80ms',
      label: 'Juara 3',
    },
  ];

  return (
    <section
      aria-label="Podium Juara 1, 2, dan 3"
      className="rounded-3xl bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 border-3 border-amber-700/70 p-4 sm:p-6 text-white shadow-lg overflow-hidden relative"
    >
      {/* Subtle forest stage canopy highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-amber-300/15 to-transparent"
      />

      {/* Header + Scope Switcher */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-amber-950 border-2 border-amber-600 flex items-center justify-center shrink-0 shadow-sm">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-amber-200 leading-tight">
              Podium Juara 1, 2 &amp; 3
            </h2>
            <p className="text-xs text-emerald-100/90">
              Para pemenang terbaik naik ke podium hutan Y4 Thames
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter podium juara"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-emerald-950/65 border border-emerald-600/40 self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              setScope('all');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              scope === 'all'
                ? 'bg-amber-400 text-amber-950 shadow-sm'
                : 'text-emerald-100 hover:text-white'
            }`}
          >
            Semua
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              setScope('grade');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              scope === 'grade'
                ? 'bg-amber-400 text-amber-950 shadow-sm'
                : 'text-emerald-100 hover:text-white'
            }`}
          >
            Kelas {currentGrade}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              setScope('level');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              scope === 'level'
                ? 'bg-amber-400 text-amber-950 shadow-sm'
                : 'text-emerald-100 hover:text-white'
            }`}
          >
            {currentLevel.toUpperCase()}
          </button>
        </div>
      </div>

      {/* 3-Step Podium Stage: 2nd (left), 1st (center), 3rd (right) */}
      <div className="relative z-10 grid grid-cols-3 items-end gap-2 sm:gap-4 pt-3 px-1 sm:px-4">
        {slots.map((slot) => {
          const isCurrentRun =
            slot.entry !== null && highlightedSet.has(slot.entry.id);

          return (
            <div
              key={slot.rank}
              style={{ animationDelay: slot.delayMs }}
              className="flex flex-col items-center animate-podium-rise"
            >
              {/* Character standing on top of the pedestal */}
              {slot.entry ? (
                <div className="flex flex-col items-center mb-1.5 w-full">
                  <div className="relative flex flex-col items-center">
                    {slot.rank === 1 ? (
                      <Crown
                        aria-hidden="true"
                        className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300 fill-amber-300 drop-shadow mb-0.5 animate-float-slow"
                      />
                    ) : (
                      <Medal
                        aria-hidden="true"
                        className={`w-5 h-5 sm:w-6 sm:h-6 mb-0.5 drop-shadow ${
                          slot.rank === 2 ? 'text-slate-200' : 'text-orange-300'
                        }`}
                      />
                    )}

                    <div
                      className={`relative ${
                        slot.rank === 1
                          ? 'w-20 h-24 sm:w-24 sm:h-28 animate-happy-jump'
                          : 'w-16 h-20 sm:w-20 sm:h-24'
                      } drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]`}
                    >
                      <AdventurerCharacterSvg
                        avatarId={slot.entry.avatarId}
                        isCelebrating={slot.rank === 1 || isCurrentRun}
                      />
                    </div>
                  </div>

                  {/* Winner Name & Score above/on podium lip */}
                  <div className="text-center mt-1 max-w-full px-1">
                    <p
                      className={`font-display text-xs sm:text-base font-bold truncate ${
                        isCurrentRun ? 'text-amber-300' : 'text-white'
                      }`}
                    >
                      {slot.entry.playerName}
                    </p>
                    <p className="text-[10px] sm:text-xs text-emerald-100/90 truncate">
                      Kls {slot.entry.grade} · {slot.entry.level.toUpperCase()}
                    </p>
                    {isCurrentRun && (
                      <p className="text-[10px] sm:text-xs font-bold text-amber-300">
                        Kamu!
                      </p>
                    )}
                    {slot.entry.cheated && (
                      <p className="inline-flex items-center justify-center gap-1 text-[10px] font-bold text-rose-300 mt-0.5">
                        <AlertTriangle className="w-3 h-3 shrink-0" />
                        <span>Curang</span>
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-end mb-2 min-h-[104px] sm:min-h-[124px] text-center px-1">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-dashed border-emerald-400/45 bg-emerald-950/35 flex items-center justify-center mb-1.5">
                    <Medal className="w-5 h-5 text-emerald-300/60" />
                  </div>
                  <p className="text-[11px] sm:text-xs font-semibold text-emerald-200/75">
                    Menunggu Juara
                  </p>
                </div>
              )}

              {/* Podium Pedestal Column */}
              <div
                className={`w-full ${slot.pedestalHeightClass} rounded-t-2xl border-t-4 border-x-3 border-b-2 shadow-inner flex flex-col items-center justify-between py-2.5 sm:py-3 px-1.5 ${
                  slot.pedestalColors
                } ${isCurrentRun ? 'ring-3 ring-amber-300/80' : ''}`}
              >
                <div className="flex flex-col items-center">
                  <span
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center font-display text-sm sm:text-lg font-bold shadow-sm tabular-nums ${slot.numberBadgeColors}`}
                  >
                    {slot.rank}
                  </span>
                  <span className="font-display text-xs sm:text-sm font-bold mt-1">
                    {slot.label}
                  </span>
                </div>

                <div className="text-center tabular-nums">
                  {slot.entry ? (
                    <p className="font-mono text-xs sm:text-base font-bold">
                      {slot.entry.points} Poin
                    </p>
                  ) : (
                    <p className="font-mono text-xs opacity-60">—</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Wooden Stage Floor */}
      <div
        aria-hidden="true"
        className="relative z-10 h-3 w-full rounded-b-xl bg-amber-900 border-t-2 border-amber-700 shadow"
      />

      {/* Status Callout for Current Player */}
      {currentPlayerRank !== null && currentPlayerEntry && (
        <div className="relative z-10 mt-3.5 text-center text-xs sm:text-sm font-semibold text-amber-100 flex items-center justify-center gap-1.5">
          {currentPlayerRank <= 3 ? (
            <>
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                Hebat, {currentPlayerEntry.playerName}! Kamu naik ke podium{' '}
                <strong className="text-amber-300">Juara {currentPlayerRank}</strong> dengan{' '}
                <span className="font-mono tabular-nums">{currentPlayerEntry.points}</span> poin!
              </span>
            </>
          ) : (
            <span>
              Peringkat kamu saat ini: <strong className="text-amber-300">Juara #{currentPlayerRank}</strong>{' '}
              (<span className="font-mono tabular-nums">{currentPlayerEntry.points}</span> poin) —
              kumpulkan lebih banyak buah untuk naik ke podium 3 besar!
            </span>
          )}
        </div>
      )}
    </section>
  );
};
