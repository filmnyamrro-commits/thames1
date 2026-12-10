import React, { useState } from 'react';
import { ArrowLeft, Clock, Maximize2, Minimize2, PackageOpen, Play, Users, Volume2, VolumeX } from 'lucide-react';
import { LEVEL_CONFIGS } from '../data/questions';
import {
  DifficultyLevel,
  GameMode,
  MultiplayerPlayerCount,
  PlayerProfile,
} from '../types/game';
import { soundFX } from '../utils/sound';
import { DualProfileModal } from './DualProfileModal';

interface LevelSelectProps {
  gameMode?: GameMode;
  playerCount?: MultiplayerPlayerCount;
  onChangePlayerCount?: (count: MultiplayerPlayerCount) => void;
  profiles?: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
  onUpdateAllProfiles?: (
    updated: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
  ) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onSelectLevel: (level: DifficultyLevel) => void;
  onBackToMenu: () => void;
}

const ORDERED_LEVELS: DifficultyLevel[] = ['easy', 'medium', 'hard', 'extreme', 'impossible'];
const MP_COUNTS: MultiplayerPlayerCount[] = [2, 3, 4];

export const LevelSelect: React.FC<LevelSelectProps> = ({
  gameMode = 'solo',
  playerCount = 2,
  onChangePlayerCount,
  profiles,
  onUpdateAllProfiles,
  isMuted,
  onToggleMute,
  isFullscreen = false,
  onToggleFullscreen,
  onSelectLevel,
  onBackToMenu,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showDualModal, setShowDualModal] = useState(false);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-emerald-950 overflow-hidden">
      {/* Background gradient & subtle forest texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.2),_rgba(6,78,59,0.9)_65%)]"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1 flex flex-col">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onBackToMenu();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-white text-amber-950 font-bold text-sm sm:text-base border-b-4 border-amber-700/60 shadow-md cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>KEMBALI</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {gameMode === 'multiplayer' && profiles && onUpdateAllProfiles && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setShowDualModal(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-sm font-bold border-b-2 border-amber-700 shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Users className="w-4 h-4" />
                <span>
                  {playerCount === 2
                    ? 'Ganti Avatar Keduanya'
                    : `Ganti Avatar (${playerCount} Pemain)`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Nyalakan musik dan suara' : 'Matikan musik dan suara'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50/95 hover:bg-white text-stone-900 text-sm font-bold border-2 border-amber-900/30 shadow-md transition-transform duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50/95 hover:bg-white text-stone-900 text-sm font-bold border-2 border-amber-900/30 shadow-md transition-transform duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 text-amber-800" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-emerald-800" />
                )}
                <span className="hidden sm:inline">{isFullscreen ? 'Normal' : 'Layar Penuh'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8">
          {gameMode === 'multiplayer' && (
            <div className="mb-3 flex flex-col items-center gap-2">
              {onChangePlayerCount && (
                <div
                  role="group"
                  aria-label="Pilih jumlah pemain multiplayer"
                  className="inline-flex items-center gap-1 p-1 rounded-2xl bg-emerald-900/90 border border-emerald-500/40 shadow"
                >
                  {MP_COUNTS.map((cnt) => {
                    const active = playerCount === cnt;
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => {
                          soundFX.playButtonClick();
                          onChangePlayerCount(cnt);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl font-display text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-amber-400 text-amber-950 shadow-sm'
                            : 'text-emerald-100 hover:text-white'
                        }`}
                      >
                        {cnt} Pemain ({cnt}P)
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="text-xs sm:text-sm font-bold text-amber-300">
                {playerCount === 2
                  ? 'Mode 2 Pemain · Layar Sentuh langsung atau Kiri: ASWD+Spasi · Kanan: Mouse'
                  : playerCount === 3
                  ? 'Mode 3 Pemain · Layar Sentuh langsung atau P1: ASWD+Spasi · P2: Panah+Enter · P3: Mouse'
                  : 'Mode 4 Pemain · Layar Sentuh langsung atau P1: ASWD+Spasi · P2: Panah+Enter · P3: IJKL+O · P4: Mouse'}
              </p>
            </div>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-amber-100 drop-shadow mb-2 [text-wrap:balance]">
            PILIH LEVEL HUTAN
          </h1>
          <p className="text-emerald-100/90 text-sm sm:text-base max-w-xl mx-auto">
            Setiap level memiliki hutan berbeda dan 10 kotak harta karun berisi pertanyaan Bahasa Indonesia.
          </p>
        </div>

        {/* 5 Level Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 items-stretch my-auto">
          {ORDERED_LEVELS.map((levelKey) => {
            const cfg = LEVEL_CONFIGS[levelKey];
            const buttonStyles =
              levelKey === 'easy'
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-900'
                : levelKey === 'medium'
                ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-700'
                : levelKey === 'hard'
                ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-950'
                : levelKey === 'extreme'
                ? 'bg-purple-700 hover:bg-purple-600 text-white border-purple-950'
                : 'bg-red-800 hover:bg-red-700 text-white border-red-950';

            return (
              <article
                key={cfg.id}
                className="flex flex-col bg-amber-50 rounded-3xl border-4 border-amber-900/80 shadow-xl overflow-hidden transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Forest Thumbnail */}
                <div className="relative h-44 sm:h-48 w-full bg-emerald-900 overflow-hidden">
                  {!failedImages[cfg.id] ? (
                    <img
                      src={cfg.backdropUrl}
                      alt={`Pratinjau hutan untuk level ${cfg.label}`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cfg.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center text-amber-100 font-display text-xl">
                      {cfg.subtitle}
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-xs font-semibold text-amber-200">{cfg.subtitle}</p>
                    <h2 className="font-display text-2xl font-bold tracking-tight">
                      {cfg.label}
                    </h2>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-3 text-sm font-bold text-stone-700 mb-3 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-amber-700" />
                        {cfg.timeLimitSeconds} detik
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <PackageOpen className="w-4 h-4 text-emerald-700" />
                        {cfg.totalChests} kotak
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                      {cfg.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playButtonClick();
                      onSelectLevel(cfg.id);
                    }}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-display text-lg font-bold border-b-4 shadow-md cursor-pointer transition-all duration-150 active:translate-y-0.5 whitespace-nowrap ${buttonStyles}`}
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>PILIH {cfg.id.toUpperCase()}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {showDualModal && profiles && onUpdateAllProfiles && (
        <DualProfileModal
          playerCount={playerCount}
          profiles={profiles}
          onSave={(updated) => {
            onUpdateAllProfiles(updated);
            setShowDualModal(false);
          }}
          onClose={() => setShowDualModal(false)}
        />
      )}
    </div>
  );
};
