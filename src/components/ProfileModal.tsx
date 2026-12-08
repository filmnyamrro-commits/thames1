import React, { useState } from 'react';
import { Check, UserPen, X } from 'lucide-react';
import { GradeLevel, PlayerProfile } from '../types/game';
import { soundFX } from '../utils/sound';
import { AVATAR_LIST, AvatarIllustration, getAvatarsForGrade } from './AvatarIllustrations';

interface ProfileModalProps {
  profile: PlayerProfile;
  onSave: (updated: PlayerProfile) => void;
  onClose: () => void;
}

const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState<GradeLevel>(profile.grade);
  const [avatarId, setAvatarId] = useState(profile.avatarId);
  const [errorMsg, setErrorMsg] = useState('');

  const gradeAvatars = getAvatarsForGrade(grade);

  const handleGradeChange = (nextGrade: GradeLevel) => {
    soundFX.playButtonClick();
    setGrade(nextGrade);
    const nextAvatars = getAvatarsForGrade(nextGrade);
    if (!nextAvatars.some((a) => a.id === avatarId) && nextAvatars.length > 0) {
      setAvatarId(nextAvatars[0].id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (cleaned.length < 1) {
      setErrorMsg('Nama pemain tidak boleh kosong.');
      return;
    }
    soundFX.playButtonClick();
    onSave({
      name: cleaned.slice(0, 24),
      avatarId,
      grade,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-6 sm:p-8 text-stone-900"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-amber-950 border-2 border-amber-800/30 flex items-center justify-center shrink-0">
              <UserPen className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="edit-profile-title"
                className="font-display text-2xl sm:text-3xl font-bold text-amber-950"
              >
                Edit Avatar &amp; Nama
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Profil ini akan tampil di dalam hutan dan papan peringkat.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onClose();
            }}
            aria-label="Tutup edit profil"
            className="p-2 rounded-xl bg-amber-200/80 hover:bg-amber-300 text-amber-950 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Name Input */}
        <div className="mb-5">
          <label
            htmlFor="player-name-input"
            className="block font-display text-base font-bold text-amber-950 mb-1.5"
          >
            Nama Pemain
          </label>
          <input
            id="player-name-input"
            type="text"
            maxLength={24}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Masukkan namamu..."
            className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-amber-900/25 focus:border-emerald-700 focus:outline-none text-base font-bold text-stone-900"
          />
          {errorMsg && (
            <p className="mt-1.5 text-xs font-bold text-rose-600">{errorMsg}</p>
          )}
        </div>

        {/* Grade 1-6 Selection (determines unique avatars per class) */}
        <div className="mb-5">
          <p className="font-display text-base font-bold text-amber-950 mb-2">
            Pilih Kelas (1 – 6)
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {GRADES.map((g) => {
              const active = grade === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGradeChange(g)}
                  className={`min-h-[42px] px-2 py-2 rounded-xl border-2 font-display text-sm font-bold cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-700 text-white border-emerald-950 shadow-sm'
                      : 'bg-white text-stone-800 border-amber-900/20 hover:bg-amber-100'
                  }`}
                >
                  Kelas {g}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade-Specific Avatar Grid */}
        <div className="mb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <p className="font-display text-base font-bold text-amber-950">
              Pilih Avatar Khusus Kelas {grade}
            </p>
            <span className="text-xs font-semibold text-emerald-800">
              {gradeAvatars.length} pilihan · Total {AVATAR_LIST.length} avatar berbeda
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {gradeAvatars.map((avatar) => {
              const isSelected = avatarId === avatar.id;
              return (
                <button
                  key={avatar.id}
                  type="button"
                  onClick={() => {
                    soundFX.playButtonClick();
                    setAvatarId(avatar.id);
                  }}
                  className={`relative flex flex-col items-center p-2.5 rounded-2xl border-2 cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-700 ring-2 ring-emerald-500/40 shadow-sm'
                      : 'bg-white border-amber-900/15 hover:bg-amber-100/70'
                  }`}
                >
                  <AvatarIllustration avatarId={avatar.id} className="w-14 h-14 mb-1.5" />
                  <span className="text-xs font-bold text-stone-800 text-center leading-tight">
                    {avatar.label}
                  </span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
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
            SIMPAN PROFIL
          </button>
        </div>
      </form>
    </div>
  );
};
