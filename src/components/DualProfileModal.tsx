import React, { useState } from 'react';
import { Check, Shuffle, Users, X } from 'lucide-react';
import { GradeLevel, PlayerProfile } from '../types/game';
import { soundFX } from '../utils/sound';
import { AvatarIllustration, getAvatarsForGrade } from './AvatarIllustrations';

interface DualProfileModalProps {
  profile1: PlayerProfile;
  profile2: PlayerProfile;
  onSave: (updated1: PlayerProfile, updated2: PlayerProfile) => void;
  onClose: () => void;
}

const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6];

export const DualProfileModal: React.FC<DualProfileModalProps> = ({
  profile1,
  profile2,
  onSave,
  onClose,
}) => {
  const [p1, setP1] = useState<PlayerProfile>(profile1);
  const [p2, setP2] = useState<PlayerProfile>(profile2);
  const [errorMsg, setErrorMsg] = useState('');

  const p1Avatars = getAvatarsForGrade(p1.grade);
  const p2Avatars = getAvatarsForGrade(p2.grade);

  const handleGradeChange = (playerNum: 1 | 2, nextGrade: GradeLevel) => {
    soundFX.playButtonClick();
    const nextAvatars = getAvatarsForGrade(nextGrade);
    if (playerNum === 1) {
      const nextAvatarId = nextAvatars.some((a) => a.id === p1.avatarId)
        ? p1.avatarId
        : nextAvatars[0].id;
      setP1((prev) => ({ ...prev, grade: nextGrade, avatarId: nextAvatarId }));
    } else {
      const fallbackIdx = nextAvatars.length > 1 ? 1 : 0;
      const nextAvatarId = nextAvatars.some((a) => a.id === p2.avatarId)
        ? p2.avatarId
        : nextAvatars[fallbackIdx].id;
      setP2((prev) => ({ ...prev, grade: nextGrade, avatarId: nextAvatarId }));
    }
  };

  const handleRandomizeBoth = () => {
    soundFX.playButtonClick();
    const list1 = getAvatarsForGrade(p1.grade);
    const list2 = getAvatarsForGrade(p2.grade);
    const pick1 = list1[Math.floor(Math.random() * list1.length)];
    let pick2 = list2[Math.floor(Math.random() * list2.length)];
    if (list2.length > 1 && pick2.id === pick1.id) {
      pick2 = list2[(list2.indexOf(pick2) + 1) % list2.length];
    }
    setP1((prev) => ({ ...prev, avatarId: pick1.id }));
    setP2((prev) => ({ ...prev, avatarId: pick2.id }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean1 = p1.name.trim();
    const clean2 = p2.name.trim();
    if (clean1.length < 1 || clean2.length < 1) {
      setErrorMsg('Nama Pemain 1 dan Pemain 2 tidak boleh kosong.');
      return;
    }
    soundFX.playButtonClick();
    onSave(
      { ...p1, name: clean1.slice(0, 24) },
      { ...p2, name: clean2.slice(0, 24) }
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dual-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-5xl max-h-[94vh] overflow-y-auto bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-5 sm:p-7 text-stone-900"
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
                Ganti Avatar &amp; Nama Keduanya
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Atur avatar, kelas, dan nama untuk Pemain 1 (Kiri) dan Pemain 2 (Kanan).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandomizeBoth}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-4 h-4" />
              <span>Acak Avatar Keduanya</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playButtonClick();
                onClose();
              }}
              aria-label="Tutup edit profil keduanya"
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {/* Player 1 (Left) */}
          <div className="bg-white rounded-2xl border-2 border-emerald-700/35 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-200">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarIllustration avatarId={p1.avatarId} className="w-12 h-12 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-emerald-900">
                    Pemain 1 (Layar Kiri)
                  </h3>
                  <p className="text-xs font-semibold text-stone-600">
                    Kontrol: Tombol A S W D + Space
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-3.5">
              <label
                htmlFor="p1-name-input"
                className="block text-xs font-bold text-amber-950 mb-1"
              >
                Nama Pemain 1
              </label>
              <input
                id="p1-name-input"
                type="text"
                maxLength={24}
                value={p1.name}
                onChange={(e) => {
                  setP1((prev) => ({ ...prev, name: e.target.value }));
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Nama pemain kiri..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50/40 border-2 border-amber-900/20 focus:border-emerald-700 focus:outline-none text-sm font-bold text-stone-900"
              />
            </div>

            <div className="mb-3.5">
              <p className="text-xs font-bold text-amber-950 mb-1.5">Kelas Pemain 1:</p>
              <div className="grid grid-cols-6 gap-1.5">
                {GRADES.map((g) => {
                  const active = p1.grade === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleGradeChange(1, g)}
                      className={`py-1.5 rounded-lg border-2 font-display text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-emerald-700 text-white border-emerald-950'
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
                Avatar Khusus Kelas {p1.grade} ({p1Avatars.length} pilihan):
              </p>
              <div className="grid grid-cols-4 gap-2">
                {p1Avatars.map((avatar) => {
                  const isSelected = p1.avatarId === avatar.id;
                  return (
                    <button
                      key={avatar.id}
                      type="button"
                      onClick={() => {
                        soundFX.playButtonClick();
                        setP1((prev) => ({ ...prev, avatarId: avatar.id }));
                      }}
                      className={`relative flex flex-col items-center p-2 rounded-xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-700 ring-2 ring-emerald-500/35'
                          : 'bg-stone-50 border-amber-900/15 hover:bg-amber-100/60'
                      }`}
                    >
                      <AvatarIllustration avatarId={avatar.id} className="w-11 h-11 mb-1" />
                      <span className="text-[11px] font-bold text-stone-800 text-center leading-tight truncate w-full">
                        {avatar.label}
                      </span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-700 text-white flex items-center justify-center"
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

          {/* Player 2 (Right) */}
          <div className="bg-white rounded-2xl border-2 border-amber-700/40 p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-200">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarIllustration avatarId={p2.avatarId} className="w-12 h-12 shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-amber-950">
                    Pemain 2 (Layar Kanan)
                  </h3>
                  <p className="text-xs font-semibold text-stone-600">
                    Kontrol: Klik Mouse
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-3.5">
              <label
                htmlFor="p2-name-input"
                className="block text-xs font-bold text-amber-950 mb-1"
              >
                Nama Pemain 2
              </label>
              <input
                id="p2-name-input"
                type="text"
                maxLength={24}
                value={p2.name}
                onChange={(e) => {
                  setP2((prev) => ({ ...prev, name: e.target.value }));
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Nama pemain kanan..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50/40 border-2 border-amber-900/20 focus:border-amber-700 focus:outline-none text-sm font-bold text-stone-900"
              />
            </div>

            <div className="mb-3.5">
              <p className="text-xs font-bold text-amber-950 mb-1.5">Kelas Pemain 2:</p>
              <div className="grid grid-cols-6 gap-1.5">
                {GRADES.map((g) => {
                  const active = p2.grade === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleGradeChange(2, g)}
                      className={`py-1.5 rounded-lg border-2 font-display text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-amber-500 text-amber-950 border-amber-900'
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
                Avatar Khusus Kelas {p2.grade} ({p2Avatars.length} pilihan):
              </p>
              <div className="grid grid-cols-4 gap-2">
                {p2Avatars.map((avatar) => {
                  const isSelected = p2.avatarId === avatar.id;
                  return (
                    <button
                      key={avatar.id}
                      type="button"
                      onClick={() => {
                        soundFX.playButtonClick();
                        setP2((prev) => ({ ...prev, avatarId: avatar.id }));
                      }}
                      className={`relative flex flex-col items-center p-2 rounded-xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-amber-50 border-amber-700 ring-2 ring-amber-500/40'
                          : 'bg-stone-50 border-amber-900/15 hover:bg-amber-100/60'
                      }`}
                    >
                      <AvatarIllustration avatarId={avatar.id} className="w-11 h-11 mb-1" />
                      <span className="text-[11px] font-bold text-stone-800 text-center leading-tight truncate w-full">
                        {avatar.label}
                      </span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-amber-600 text-white flex items-center justify-center"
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
            SIMPAN AVATAR KEDUANYA
          </button>
        </div>
      </form>
    </div>
  );
};
