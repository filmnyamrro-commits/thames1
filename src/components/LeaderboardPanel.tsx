import React, { useState } from 'react';
import { AlertTriangle, Crown, Trash2, Trophy } from 'lucide-react';
import { DifficultyLevel, GradeLevel, LeaderboardEntry } from '../types/game';
import { soundFX } from '../utils/sound';
import { AvatarIllustration } from './AvatarIllustrations';

interface LeaderboardPanelProps {
  entries: LeaderboardEntry[];
  highlightEntryId?: string | null;
  highlightEntryIds?: string[];
  defaultGradeFilter?: 'all' | GradeLevel;
  onClearAll?: () => void;
  maxRows?: number;
}

const GRADE_FILTERS: Array<'all' | GradeLevel> = ['all', 1, 2, 3, 4, 5, 6];
const LEVEL_FILTERS: Array<'all' | DifficultyLevel> = ['all', 'easy', 'medium', 'hard', 'extreme', 'impossible'];

export const LeaderboardPanel: React.FC<LeaderboardPanelProps> = ({
  entries,
  highlightEntryId = null,
  highlightEntryIds,
  defaultGradeFilter = 'all',
  onClearAll,
  maxRows = 15,
}) => {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>(defaultGradeFilter);
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const highlightedSet = new Set(
    highlightEntryIds && highlightEntryIds.length > 0
      ? highlightEntryIds
      : highlightEntryId
      ? [highlightEntryId]
      : []
  );

  const filtered = entries
    .filter((entry) => {
      if (gradeFilter !== 'all' && entry.grade !== gradeFilter) return false;
      if (levelFilter !== 'all' && entry.level !== levelFilter) return false;
      return true;
    })
    .slice(0, maxRows);

  return (
    <section
      aria-label="Papan Peringkat Pemain"
      className="bg-white rounded-2xl border-2 border-amber-900/15 p-4 sm:p-5 text-stone-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-amber-950">
              Papan Peringkat (Leaderboard)
            </h2>
            <p className="text-xs text-stone-500">
              Urutan berdasarkan poin tertinggi (1 buah = 1 poin)
            </p>
          </div>
        </div>

        {onClearAll && entries.length > 0 && (
          <div className="flex items-center gap-2">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setConfirmClear(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-700 text-xs font-bold border border-stone-300 cursor-pointer transition-colors whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset Skor</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playButtonClick();
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Ya, Hapus Semua
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playButtonClick();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filter Controls */}
      <div className="space-y-2 mb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {GRADE_FILTERS.map((gf) => {
            const active = gradeFilter === gf;
            return (
              <button
                key={String(gf)}
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setGradeFilter(gf);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-amber-100'
                }`}
              >
                {gf === 'all' ? 'Semua Kelas' : `Kelas ${gf}`}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {LEVEL_FILTERS.map((lf) => {
            const active = levelFilter === lf;
            return (
              <button
                key={lf}
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setLevelFilter(lf);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-amber-400 text-amber-950'
                    : 'bg-stone-100 text-stone-600 hover:bg-amber-100'
                }`}
              >
                {lf === 'all' ? 'Semua Level' : lf.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ranking List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl bg-amber-50/70 border border-amber-900/10 py-6 px-4 text-center text-sm text-stone-600">
          Belum ada skor tercatat untuk filter ini. Ayo selesaikan permainan untuk masuk ke
          papan peringkat!
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((entry, idx) => {
            const rank = idx + 1;
            const isHighlighted = highlightedSet.has(entry.id);
            const rankColors =
              rank === 1
                ? 'bg-amber-400 text-amber-950 border-amber-600'
                : rank === 2
                ? 'bg-slate-200 text-slate-900 border-slate-400'
                : rank === 3
                ? 'bg-orange-200 text-orange-950 border-orange-500'
                : 'bg-stone-100 text-stone-700 border-stone-300';

            return (
              <div
                key={entry.id}
                className={`flex items-center justify-between gap-3 p-2.5 sm:p-3 rounded-2xl border transition-colors ${
                  isHighlighted
                    ? 'bg-emerald-50 border-emerald-700 ring-2 ring-emerald-500/30'
                    : 'bg-amber-50/40 border-amber-900/10'
                }`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center font-mono text-sm font-bold shrink-0 tabular-nums ${rankColors}`}
                  >
                    {rank === 1 ? <Crown className="w-4 h-4" /> : rank}
                  </div>

                  <AvatarIllustration
                    avatarId={entry.avatarId}
                    className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm sm:text-base text-stone-900 truncate">
                        {entry.playerName}
                      </span>
                      {isHighlighted && (
                        <span className="text-xs font-bold text-emerald-700 whitespace-nowrap">
                          · Skor Baru!
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-stone-600 flex flex-wrap items-center gap-1.5 tabular-nums">
                      <span>Kelas {entry.grade}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.level.toUpperCase()}</span>
                      <span aria-hidden="true">·</span>
                      <span>Benar {entry.correctCount}/10</span>
                    </div>
                    {entry.cheated && (
                      <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-[11px] font-bold">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                        <span>Catatan: Pemain ini curang (memetik beri dari semak)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0 tabular-nums">
                  <p className="font-mono text-base sm:text-lg font-bold text-amber-800">
                    {entry.points} Poin
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-800">
                    {entry.fruitsCount} Buah
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
