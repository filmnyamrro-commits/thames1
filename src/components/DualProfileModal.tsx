import React, { useState } from 'react';
import { Check, Shuffle, Users, X } from 'lucide-react';
import { GradeLevel, MultiplayerPlayerCount, PlayerProfile } from '../types/game';
import { getPlayerControlMeta } from '../utils/multiplayer';
import { soundFX } from '../utils/sound';
import { AvatarIllustration, getAvatarsForGrade } from './AvatarIllustrations';

interface DualProfileModalProps {
  playerCount: MultiplayerPlayerCount;
  profiles: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
  onSave: (updated: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]) => void;
  onClose: () => void;
}

const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6];

export const DualProfileModal: React.FC<DualProfileModalProps> = ({
  playerCount,
  profiles,
  onSave,
  onClose,
}) => {
  const [drafts, setDrafts] = useState<
    [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
  >(profiles);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGradeChange = (playerIdx: number, nextGrade: GradeLevel) => {
    soundFX.playButtonClick();
    const nextAvatars = getAvatarsForGrade(nextGrade);
    setDrafts((prev) => {
      const copy = [...prev] as [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
      const current = copy[playerIdx];
      const fallbackIdx = playerIdx % nextAvatars.length;
      const nextAvatarId = nextAvatars.some((a) => a.id === current.avatarId)
        ? current.avatarId
        : nextAvatars[fallbackIdx].id;
      copy[playerIdx] = { ...current, grade: nextGrade, avatarId: nextAvatarId };
      return copy;
    });
  };

  const handleRandomizeAll = () => {
    soundFX.playButtonClick();
    setDrafts((prev) => {
      const used = new Set<string>();
      return prev.map((player, idx) => {
        if (idx >= playerCount) return player;
        const list = getAvatarsForGrade(player.grade);
        let pick = list[Math.floor(Math.random() * list.length)];
        let safety = 0;
        while (used.has(pick.id) && safety < list.length) {
          pick = list[(list.indexOf(pick) + 1) % list.length];
          safety += 1;
        }
        used.add(pick.id);
        return { ...player, avatarId: pick.id };
      }) as [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    for (let i = 0; i < playerCount; i += 1) {
      if (drafts[i].name.trim().length < 1) {
        setErrorMsg(`Nama Pemain ${i + 1} tidak boleh kosong.`);
        return;
      }
    }
    soundFX.playButtonClick();
    const cleaned = drafts.map((p, idx) => ({
      ...p,
      name: p.name.trim().slice(0, 24) || `Pemain ${idx + 1}`,
    })) as [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
    onSave(cleaned);
  };

  const activeIndices = Array.from({ length: playerCount }, (_, idx) => idx);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dual-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl max-h-[94vh] overflow-y-auto bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-5 sm:p-7 text-stone-900"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-amber-950 border-2 border-amber-800/30 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="dual-profile-title"
                className="font-display text-2xl sm:text-3xl font-bold text-amber-950"
              >
                {playerCount === 2
                  ? 'Ganti Avatar & Nama Keduanya'
                  : `Ganti Avatar & Nama (${playerCount} Pemain)`}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Atur avatar, kelas, dan nama untuk semua pemain yang ikut bermain.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandomizeAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-4 h-4" />
              <span>
                {playerCount === 2 ? 'Acak Avatar Keduanya' : 'Acak Semua Avatar'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playButtonClick();
                onClose();
              }}
              aria-label="Tutup edit profil pemain"
              className="p-2 rounded-xl bg-amber-200/80 hover:bg-amber-300 text-amber-950 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {errorMsg && (
          <p className="mb-4 px-3.5 py-2 rounded-xl bg-rose-100 border border-rose-400 text-xs sm:text-sm font-bold text-rose-700">
            {errorMsg}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-6">
          {activeIndices.map((idx) => {
            const player = drafts[idx];
            const ctrl = getPlayerControlMeta(idx, playerCount);
            const avatars = getAvatarsForGrade(player.grade);

            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border-2 ${ctrl.cardBorderClass} p-4 sm:p-5 shadow-sm`}
              >
                <div className="flex items-center justify-between gap-3 mb-3.5 pb-3 border-b border-stone-200">
                  <div className="flex items-center gap-3 min-w-0">
                    <AvatarIllustration avatarId={player.avatarId} className="w-12 h-12 shrink-0" />
                    <div className="min-w-0">
                      <h3 className={`font-display text-lg font-bold ${ctrl.titleTextClass}`}>
                        Pemain {idx + 1} ({ctrl.positionLabel})
                      </h3>
                      <p className="text-xs font-semibold text-stone-600">
                        Kontrol: {ctrl.shortControlLabel}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label
                    htmlFor={`mp-name-input-${idx}`}
                    className="block text-xs font-bold text-amber-950 mb-1"
                  >
                    Nama Pemain {idx + 1}
                  </label>
                  <input
                    id={`mp-name-input-${idx}`}
                    type="text"
                    maxLength={24}
                    value={player.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDrafts((prev) => {
                        const copy = [...prev] as [
                          PlayerProfile,
                          PlayerProfile,
                          PlayerProfile,
                          PlayerProfile,
                        ];
                        copy[idx] = { ...copy[idx], name: val };
                        return copy;
                      });
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={`Nama pemain ${idx + 1}...`}
                    className="w-full px-3.5 py-2 rounded-xl bg-amber-50/40 border-2 border-amber-900/20 focus:border-emerald-700 focus:outline-none text-sm font-bold text-stone-900"
                  />
                </div>

                <div className="mb-3">
                  <p className="text-xs font-bold text-amber-950 mb-1.5">
                    Kelas Pemain {idx + 1}:
                  </p>
                  <div className="grid grid-cols-6 gap-1.5">
                    {GRADES.map((g) => {
                      const active = player.grade === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => handleGradeChange(idx, g)}
                          className={`py-1.5 rounded-lg border-2 font-display text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                            active
                              ? ctrl.activeGradeClass
                              : 'bg-white text-stone-700 border-amber-900/15 hover:bg-amber-100'
                          }`}
                        >
                          Kls {g}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-amber-950 mb-1.5">
                    Avatar Khusus Kelas {player.grade} ({avatars.length} pilihan):
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {avatars.map((avatar) => {
                      const isSelected = player.avatarId === avatar.id;
                      return (
                        <button
                          key={avatar.id}
                          type="button"
                          onClick={() => {
                            soundFX.playButtonClick();
                            setDrafts((prev) => {
                              const copy = [...prev] as [
                                PlayerProfile,
                                PlayerProfile,
                                PlayerProfile,
                                PlayerProfile,
                              ];
                              copy[idx] = { ...copy[idx], avatarId: avatar.id };
                              return copy;
                            });
                          }}
                          className={`relative flex flex-col items-center p-2 rounded-xl border-2 cursor-pointer transition-all ${
                            isSelected
                              ? ctrl.activeAvatarClass
                              : 'bg-stone-50 border-amber-900/15 hover:bg-amber-100/60'
                          }`}
                        >
                          <AvatarIllustration avatarId={avatar.id} className="w-10 h-10 mb-1" />
                          <span className="text-[11px] font-bold text-stone-800 text-center leading-tight truncate w-full">
                            {avatar.label}
                          </span>
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-full ${ctrl.checkBadgeClass} flex items-center justify-center`}
                            >
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onClose();
            }}
            className="px-5 py-3 rounded-2xl bg-stone-200 hover:bg-stone-300 text-stone-800 font-display text-base font-bold cursor-pointer transition-colors whitespace-nowrap"
          >
            BATAL
          </button>
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-lg font-bold border-b-4 border-amber-700 shadow-md cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            {playerCount === 2
              ? 'SIMPAN AVATAR KEDUANYA'
              : `SIMPAN AVATAR (${playerCount} PEMAIN)`}
          </button>
        </div>
      </form>
    </div>
  );
};
