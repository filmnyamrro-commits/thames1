import React, { useEffect, useState } from 'react';
import { Award, CloudRain, Compass, Home, Maximize2, Medal, Minimize2, RotateCcw, Sprout, Star, Trophy, Volume2, VolumeX } from 'lucide-react';
import { FOOD_INFO, getRewardForPoints, LEVEL_CONFIGS, REWARD_TIERS } from '../data/questions';
import {
  DifficultyLevel,
  FoodType,
  LeaderboardEntry,
  PlayerProfile,
  PlayerResultSummary,
} from '../types/game';
import { soundFX } from '../utils/sound';
import { AdventurerCharacterSvg } from './AdventurerSprite';
import { AvatarIllustration } from './AvatarIllustrations';
import { ConfirmExitMenuModal } from './ConfirmExitMenuModal';
import { BasketIllustration, FoodIllustration } from './FoodIllustrations';
import { LeaderboardPanel } from './LeaderboardPanel';
import { PodiumWinners } from './PodiumWinners';

interface SummaryScreenProps {
  profile: PlayerProfile;
  level: DifficultyLevel;
  collectedFoods: FoodType[];
  correctCount: number;
  wrongCount: number;
  fainted?: boolean;
  multiplayerResults?: PlayerResultSummary[] | null;
  leaderboard: LeaderboardEntry[];
  highlightEntryId: string | null;
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onClearLeaderboard: () => void;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  profile,
  level,
  collectedFoods,
  correctCount,
  wrongCount,
  fainted = false,
  multiplayerResults = null,
  leaderboard,
  highlightEntryId,
  isMuted,
  onToggleMute,
  isFullscreen = false,
  onToggleFullscreen,
  onClearLeaderboard,
  onPlayAgain,
  onBackToMenu,
}) => {
  const levelConfig = LEVEL_CONFIGS[level];
  const [showConfirmExit, setShowConfirmExit] = useState(false);
  const totalFoods = collectedFoods.length;
  const totalPoints = totalFoods; // 1 buah = 1 poin
  const isPerfectScore = !fainted && correctCount === levelConfig.totalChests && wrongCount === 0;
  const isLowFood = !multiplayerResults && totalFoods < 5;
  const reward = getRewardForPoints(totalPoints);

  const highlightIds = multiplayerResults
    ? multiplayerResults.map((r) => r.entryId)
    : highlightEntryId
    ? [highlightEntryId]
    : [];

  useEffect(() => {
    if (fainted || isLowFood) {
      soundFX.playDisappointed();
    } else {
      soundFX.playVictory(level);
    }
  }, [fainted, isLowFood, level]);

  const fruitCounts = collectedFoods.reduce<Record<string, number>>((acc, food) => {
    acc[food] = (acc[food] || 0) + 1;
    return acc;
  }, {});

  const renderRewardIcon = () => {
    switch (reward.id) {
      case 'gold':
        return <Trophy className="w-11 h-11 text-amber-600" />;
      case 'silver':
        return <Medal className="w-11 h-11 text-slate-600" />;
      case 'bronze':
        return <Compass className="w-11 h-11 text-orange-700" />;
      case 'sprout':
        return <Award className="w-11 h-11 text-emerald-700" />;
      default:
        return <Sprout className="w-11 h-11 text-emerald-700" />;
    }
  };

  const rewardCardColors =
    reward.id === 'gold'
      ? 'bg-amber-100 border-amber-600 text-amber-950'
      : reward.id === 'silver'
      ? 'bg-slate-100 border-slate-500 text-slate-900'
      : reward.id === 'bronze'
      ? 'bg-orange-100 border-orange-600 text-orange-950'
      : 'bg-emerald-100 border-emerald-700 text-emerald-950';

  const getResultHeadline = () => {
    if (fainted) {
      return 'KARAKTER PINGSAN KARENA KELAPARAN 0%!';
    }
    if (totalPoints >= 16) {
      return `SELAMAT! KAMU BERHASIL MENGUMPULKAN ${totalFoods} BUAH (${totalPoints} POIN)!`;
    }
    if (totalPoints >= 1) {
      return `BAGUS! KAMU MENGUMPULKAN ${totalFoods} BUAH (${totalPoints} POIN)!`;
    }
    return 'YAH, KERANJANGMU MASIH KOSONG! AYO COBA LAGI!';
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-8 bg-emerald-950 overflow-y-auto">
      {/* Backdrop */}
      <img
        src={levelConfig.backdropUrl}
        alt={`Latar hutan level ${levelConfig.label}`}
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none fixed inset-0 w-full h-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-emerald-950/60 via-emerald-950/75 to-emerald-950/95"
      />

      <main className="relative z-10 w-full max-w-4xl bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-5 sm:p-9 text-stone-900 my-4">
        <div className="flex flex-wrap justify-end gap-2 mb-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Nyalakan musik dan suara' : 'Matikan musik dan suara'}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-stone-900 text-xs sm:text-sm font-bold border border-amber-900/25 shadow-sm cursor-pointer transition-colors whitespace-nowrap"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-rose-600" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-700" />
            )}
            <span>{isMuted ? 'Suara Mati' : 'Suara Nyala'}</span>
          </button>

          {onToggleFullscreen && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh untuk proyektor'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-stone-900 text-xs sm:text-sm font-bold border border-amber-900/25 shadow-sm cursor-pointer transition-colors whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-amber-800" />
              ) : (
                <Maximize2 className="w-4 h-4 text-emerald-800" />
              )}
              <span>{isFullscreen ? 'Normal' : 'Layar Penuh'}</span>
            </button>
          )}
        </div>

        {/* Top Trophy, Player Profile & Basket / Multiplayer Duel Showcase */}
        <div className="flex flex-col items-center text-center mb-5">
          {multiplayerResults && multiplayerResults.length >= 2 ? (
            (() => {
              const sorted = [...multiplayerResults].sort((a, b) => {
                if (b.foods.length !== a.foods.length) return b.foods.length - a.foods.length;
                return b.correctCount - a.correctCount;
              });
              const topPts = sorted[0].foods.length;
              const winners = sorted.filter((r) => r.foods.length === topPts);
              const winnerText =
                winners.length === 1
                  ? `${winners[0].profile.name} MENANG!`
                  : winners.length === multiplayerResults.length
                  ? 'PERTANDINGAN SERI!'
                  : `JUARA BERSAMA: ${winners.map((w) => w.profile.name).join(' & ')}!`;

              return (
                <div className="w-full mb-4 rounded-3xl bg-gradient-to-b from-amber-100 via-emerald-50 to-amber-50 border-2 border-amber-700/45 p-4 sm:p-5 shadow-sm">
                  <p className="text-xs font-bold text-emerald-800 mb-1">
                    Hasil Multiplayer ({multiplayerResults.length} Pemain) · {levelConfig.label}
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-amber-950 mb-4">
                    {winnerText}
                  </h1>

                  <div
                    className={`grid grid-cols-1 ${
                      multiplayerResults.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                    } gap-3 text-left`}
                  >
                    {multiplayerResults.map((res, i) => {
                      const pts = res.foods.length;
                      const isMatchWinner = pts === topPts && winners.length < multiplayerResults.length;
                      return (
                        <div
                          key={res.entryId}
                          className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 ${
                            isMatchWinner
                              ? 'bg-amber-200/70 border-amber-700 shadow-sm'
                              : 'bg-white border-amber-900/15'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <AvatarIllustration
                              avatarId={res.profile.avatarId}
                              className="w-12 h-12 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-display text-base font-bold text-stone-900 truncate">
                                {res.profile.name} (P{i + 1})
                              </p>
                              <p className="text-xs font-semibold text-stone-600 tabular-nums">
                                Kls {res.profile.grade} · Benar {res.correctCount}/10
                              </p>
                              {res.fainted && (
                                <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-rose-100 border border-rose-300 text-rose-800 text-[10px] font-bold">
                                  Pingsan · Kelaparan 0%
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right shrink-0 tabular-nums">
                            <p className="font-mono text-lg font-bold text-amber-900">
                              {pts} Poin
                            </p>
                            <p className="text-[11px] font-bold text-emerald-800">
                              {pts} Buah
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()
          ) : fainted ? (
            <div className="w-full mb-4 rounded-3xl bg-gradient-to-b from-rose-200/80 via-amber-100/70 to-stone-100/80 border-2 border-rose-500/70 pt-5 pb-4 px-4 flex flex-col items-center relative overflow-hidden">
              <div className="relative flex items-center justify-center gap-4 mb-2 min-h-[115px]">
                <span className="font-display text-2xl text-amber-600 animate-star-pop">✦</span>
                <div className="w-24 h-28 sm:w-28 sm:h-32 -rotate-90 translate-y-2 drop-shadow-[0_8px_10px_rgba(0,0,0,0.2)]">
                  <AdventurerCharacterSvg
                    avatarId={profile.avatarId}
                    isFainted={true}
                  />
                </div>
                <span
                  className="font-display text-2xl text-amber-600 animate-star-pop"
                  style={{ animationDelay: '0.45s' }}
                >
                  ✦
                </span>
              </div>

              <p className="font-display text-base sm:text-lg font-bold text-rose-900">
                Bar kelaparan mencapai 0%! Karakter pingsan dan permainan berakhir.
              </p>
            </div>
          ) : isPerfectScore ? (
            <div className="w-full mb-4 rounded-3xl bg-gradient-to-b from-amber-200/80 via-emerald-100/80 to-amber-100/70 border-2 border-amber-600/50 pt-6 pb-4 px-4 flex flex-col items-center relative overflow-hidden">
              <div className="relative flex items-end justify-center gap-4 mb-2 min-h-[120px]">
                <Star
                  className="w-7 h-7 text-amber-500 fill-amber-400 animate-star-pop"
                  style={{ animationDelay: '0s' }}
                />
                <div className="w-24 h-28 sm:w-28 sm:h-32 animate-happy-jump drop-shadow-[0_10px_12px_rgba(0,0,0,0.22)]">
                  <AdventurerCharacterSvg
                    avatarId={profile.avatarId}
                    isCelebrating={true}
                  />
                </div>
                <Star
                  className="w-7 h-7 text-amber-500 fill-amber-400 animate-star-pop"
                  style={{ animationDelay: '0.45s' }}
                />
              </div>

              <p className="font-display text-lg sm:text-xl font-bold text-emerald-900">
                NILAI SEMPURNA! {correctCount}/{levelConfig.totalChests} JAWABAN BENAR!
              </p>
            </div>
          ) : isLowFood ? (
            <div className="w-full mb-4 rounded-3xl bg-gradient-to-b from-slate-200/80 via-stone-100/80 to-amber-100/60 border-2 border-slate-400/60 pt-5 pb-4 px-4 flex flex-col items-center relative overflow-hidden">
              <div className="relative flex items-center justify-center gap-4 mb-2 min-h-[110px]">
                <CloudRain className="w-7 h-7 text-sky-600 opacity-80 animate-float-slow" />
                <div className="w-24 h-28 sm:w-28 sm:h-32 animate-sad-slump drop-shadow-[0_8px_10px_rgba(0,0,0,0.18)]">
                  <AdventurerCharacterSvg
                    avatarId={profile.avatarId}
                    isSad={true}
                  />
                </div>
                <CloudRain
                  className="w-7 h-7 text-sky-600 opacity-80 animate-float-slow"
                  style={{ animationDelay: '0.8s' }}
                />
              </div>

              <p className="font-display text-base sm:text-lg font-bold text-slate-800">
                Yah, makanan terkumpul kurang dari 5 ({totalFoods} buah). Ayo coba lagi!
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-3 mb-3">
              <AvatarIllustration
                avatarId={profile.avatarId}
                className="w-16 h-16 sm:w-20 sm:h-20 border-2 border-amber-900/30 rounded-2xl shadow-sm"
              />
              <div className="relative">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-amber-200/80 border-4 border-amber-700/50 flex items-center justify-center shadow-md">
                  <BasketIllustration foodCount={totalFoods} className="w-14 h-14 sm:w-16 sm:h-16" />
                </div>
                <div className="absolute -right-2 -top-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-700 text-white flex items-center justify-center border-2 border-white shadow">
                  <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
            </div>
          )}

          {!multiplayerResults && (
            <>
              <p className="text-xs sm:text-sm font-bold text-emerald-800 tracking-wide mb-1">
                {profile.name} · Kelas {profile.grade} · {levelConfig.label}
              </p>

              <h1 className="font-display text-2xl sm:text-4xl font-bold text-amber-950 leading-tight [text-wrap:balance]">
                {getResultHeadline()}
              </h1>
            </>
          )}
        </div>

        {/* Juara 1, 2, 3 Winners Podium */}
        <div className="mb-6">
          <PodiumWinners
            entries={leaderboard}
            highlightEntryId={highlightEntryId}
            highlightEntryIds={highlightIds}
            currentGrade={profile.grade}
            currentLevel={level}
          />
        </div>

        {/* Earned Reward Banner */}
        <section
          aria-label="Hadiah yang didapat"
          className={`rounded-2xl border-2 p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left ${rewardCardColors}`}
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/90 border-2 border-current/20 flex items-center justify-center shrink-0 shadow-sm">
            {renderRewardIcon()}
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">
              Reward Pencapaian · {reward.badgeTitle}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5 mb-1">
              {reward.title}
            </h2>
            <p className="text-xs sm:text-sm opacity-90 leading-relaxed">{reward.description}</p>
          </div>
        </section>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <div className="bg-white rounded-2xl border-2 border-amber-900/15 p-3.5 text-center">
            <p className="text-xs font-bold text-stone-500 mb-1">Total Buah &amp; Poin</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-amber-700 tabular-nums">
              {totalPoints}
            </p>
            <p className="text-[11px] font-semibold text-stone-500">1 buah = 1 poin</p>
          </div>
          <div className="bg-emerald-50 rounded-2xl border-2 border-emerald-700/25 p-3.5 text-center">
            <p className="text-xs font-bold text-emerald-800 mb-1">Jawaban Benar</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
              {correctCount}
            </p>
          </div>
          <div className="bg-rose-50 rounded-2xl border-2 border-rose-600/25 p-3.5 text-center">
            <p className="text-xs font-bold text-rose-800 mb-1">Jawaban Salah</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-rose-600 tabular-nums">
              {wrongCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border-2 border-amber-900/15 p-3.5 text-center flex flex-col justify-center">
            <p className="text-xs font-bold text-stone-500 mb-1">Level &amp; Kelas</p>
            <p className="font-display text-base sm:text-lg font-bold text-stone-900 truncate">
              {level.toUpperCase()} · Kls {profile.grade}
            </p>
          </div>
        </div>

        {/* Reward Tier Guide */}
        <div className="bg-white/80 rounded-2xl border border-amber-900/15 p-3.5 mb-5">
          <p className="text-xs font-bold text-stone-600 mb-2">
            Daftar Tingkatan Reward (Maks. 30 Poin):
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {REWARD_TIERS.slice(0, 4).map((tier) => {
              const isCurrent = tier.id === reward.id;
              return (
                <div
                  key={tier.id}
                  className={`rounded-xl p-2 border tabular-nums ${
                    isCurrent
                      ? 'bg-amber-100 border-amber-700 font-bold text-amber-950'
                      : 'bg-stone-50 border-stone-200 text-stone-600'
                  }`}
                >
                  <div>
                    {tier.minPoints}–{tier.maxPoints} Poin
                  </div>
                  <div className="truncate">{tier.badgeTitle.replace(' Y4 Thames', '')}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Collected Food Basket Gallery */}
        <div className="bg-white rounded-2xl border-2 border-amber-900/15 p-4 sm:p-5 mb-6">
          <h2 className="font-display text-base sm:text-lg font-bold text-amber-950 mb-3">
            Buah yang Berhasil Dikumpulkan:
          </h2>
          {Object.keys(fruitCounts).length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {Object.entries(fruitCounts).map(([foodKey, count]) => {
                const food = foodKey as FoodType;
                return (
                  <div
                    key={food}
                    className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-amber-50/70 border border-amber-900/10 tabular-nums"
                  >
                    <FoodIllustration type={food} className="w-11 h-11 mb-1" />
                    <span className="text-xs font-bold text-stone-700 text-center">
                      {FOOD_INFO[food].name}
                    </span>
                    <span className="text-xs font-bold text-emerald-800">
                      ×{count} ({count} poin)
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-stone-600 text-center py-3">
              Belum ada buah yang terkumpul kali ini. Coba lagi dan jawab dengan cepat!
            </p>
          )}
        </div>

        {/* Post-Game Leaderboard Section */}
        <div className="mb-7">
          <LeaderboardPanel
            entries={leaderboard}
            highlightEntryId={highlightEntryId}
            highlightEntryIds={highlightIds}
            defaultGradeFilter="all"
            onClearAll={onClearLeaderboard}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onPlayAgain();
            }}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-xl font-bold border-b-4 border-amber-700 shadow-md cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            <RotateCcw className="w-5 h-5 stroke-[2.5]" />
            <span>MAIN LAGI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              setShowConfirmExit(true);
            }}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-display text-lg font-bold border-b-4 border-emerald-950 shadow-md cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            <Home className="w-5 h-5" />
            <span>KEMBALI KE MENU</span>
          </button>
        </div>
      </main>

      {showConfirmExit && (
        <ConfirmExitMenuModal
          onConfirm={() => {
            setShowConfirmExit(false);
            onBackToMenu();
          }}
          onCancel={() => setShowConfirmExit(false)}
        />
      )}
    </div>
  );
};
