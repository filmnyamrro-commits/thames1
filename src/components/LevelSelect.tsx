import React, { useState } from 'react';
import { ArrowLeft, Clock, PackageOpen, Play, Users, Volume2, VolumeX } from 'lucide-react';
import { LEVEL_CONFIGS } from '../data/questions';
import { DifficultyLevel, GameMode, PlayerProfile } from '../types/game';
import { soundFX } from '../utils/sound';
import { DualProfileModal } from './DualProfileModal';

interface LevelSelectProps {
  gameMode?: GameMode;
  profile1?: PlayerProfile;
  profile2?: PlayerProfile;
  onUpdateDualProfiles?: (updated1: PlayerProfile, updated2: PlayerProfile) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onSelectLevel: (level: DifficultyLevel) => void;
  onBackToMenu: () => void;
}

const ORDERED_LEVELS: DifficultyLevel[] = ['easy', 'medium', 'hard', 'extreme'];

export const LevelSelect: React.FC<LevelSelectProps> = ({
  gameMode = 'solo',
  profile1,
  profile2,
  onUpdateDualProfiles,
  isMuted,
  onToggleMute,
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

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1 flex flex-col">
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

          <div className="flex items-center gap-2.5">
            {gameMode === 'multiplayer' && profile1 && profile2 && onUpdateDualProfiles && (
              <button
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setShowDualModal(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-sm font-bold border-b-2 border-amber-700 shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Users className="w-4 h-4" />
                <span>Ganti Avatar Keduanya</span>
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
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10">
          {gameMode === 'multiplayer' && (
            <p className="text-xs sm:text-sm font-bold text-amber-300 mb-1.5">
              Mode Multiplayer · Layar Terbagi 2 Pemain (Kiri: ASWD + Spasi · Kanan: Mouse)
            </p>
          )}
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-amber-100 drop-shadow mb-2 [text-wrap:balance]">
            PILIH LEVEL HUTAN
          </h1>
          <p className="text-emerald-100/90 text-sm sm:text-base max-w-xl mx-auto">
            Setiap level memiliki hutan berbeda dan 10 kotak harta karun berisi pertanyaan Bahasa Indonesia.
          </p>
        </div>

        {/* 4 Level Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch my-auto">
          {ORDERED_LEVELS.map((levelKey) => {
            const cfg = LEVEL_CONFIGS[levelKey];
            const buttonStyles =
              levelKey === 'easy'
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-900'
                : levelKey === 'medium'
                ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-700'
                : levelKey === 'hard'
                ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-950'
                : 'bg-purple-700 hover:bg-purple-600 text-white border-purple-950';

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

      {showDualModal && profile1 && profile2 && onUpdateDualProfiles && (
        <DualProfileModal
          profile1={profile1}
          profile2={profile2}
          onSave={(u1, u2) => {
            onUpdateDualProfiles(u1, u2);
            setShowDualModal(false);
          }}
          onClose={() => setShowDualModal(false)}
        />
      )}
    </div>
  );
};
