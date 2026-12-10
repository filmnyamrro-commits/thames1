import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  HelpCircle,
  Maximize2,
  Minimize2,
  Play,
  Trophy,
  UserPen,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  GradeLevel,
  LeaderboardEntry,
  MultiplayerPlayerCount,
  PlayerProfile,
} from '../types/game';
import { IDLE_TIMEOUT_MS, useIdleTimer } from '../hooks/useIdleTimer';
import { soundFX } from '../utils/sound';
import { AvatarIllustration, getAvatarMeta, getAvatarsForGrade } from './AvatarIllustrations';
import { DualProfileModal } from './DualProfileModal';
import { LeaderboardPanel } from './LeaderboardPanel';
import { ProfileModal } from './ProfileModal';

interface StartMenuProps {
  profile: PlayerProfile;
  profiles: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
  playerCount: MultiplayerPlayerCount;
  onChangePlayerCount: (count: MultiplayerPlayerCount) => void;
  leaderboard: LeaderboardEntry[];
  onUpdateProfile: (updated: PlayerProfile) => void;
  onUpdateAllProfiles: (
    updated: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
  ) => void;
  onClearLeaderboard: () => void;
  onStartPlay: () => void;
  onStartMultiplayer: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6];
const MP_COUNTS: MultiplayerPlayerCount[] = [2, 3, 4];

export const StartMenu: React.FC<StartMenuProps> = ({
  profile,
  profiles,
  playerCount,
  onChangePlayerCount,
  leaderboard,
  onUpdateProfile,
  onUpdateAllProfiles,
  onClearLeaderboard,
  onStartPlay,
  onStartMultiplayer,
  isMuted,
  onToggleMute,
  isFullscreen = false,
  onToggleFullscreen,
}) => {
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showDualProfileModal, setShowDualProfileModal] = useState(false);
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [titleClickCount, setTitleClickCount] = useState(0);
  const [showTitleEasterEgg, setShowTitleEasterEgg] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bgImgFailed, setBgImgFailed] = useState(false);

  const avatarMeta = getAvatarMeta(profile.avatarId);
  const activeMultiplayerProfiles = profiles.slice(0, playerCount);

  const { isIdle, dismissIdle } = useIdleTimer(
    !showHowToPlay &&
      !showProfileModal &&
      !showDualProfileModal &&
      !showLeaderboardModal &&
      !showTitleEasterEgg,
    IDLE_TIMEOUT_MS,
    () => {
      soundFX.playIdleReminder();
    }
  );

  const handleTitleClick = () => {
    setTitleClickCount((prev) => {
      const next = prev + 1;
      if (next >= 20) {
        soundFX.playFunnyBoing();
        setShowTitleEasterEgg(true);
        return 0;
      }
      soundFX.playButtonClick();
      return next;
    });
  };

  const handleOpenGuide = () => {
    soundFX.playButtonClick();
    setShowHowToPlay(true);
  };

  const handleCloseGuide = () => {
    soundFX.playButtonClick();
    setShowHowToPlay(false);
  };

  const handleStart = () => {
    soundFX.playButtonClick();
    onStartPlay();
  };

  const handleSelectGrade = (grade: GradeLevel) => {
    soundFX.playButtonClick();
    const gradeAvatars = getAvatarsForGrade(grade);
    const nextAvatarId = gradeAvatars.some((a) => a.id === profile.avatarId)
      ? profile.avatarId
      : gradeAvatars[0].id;
    onUpdateProfile({ ...profile, grade, avatarId: nextAvatarId });
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-emerald-950">
      {/* Forest Background Image + Fallback */}
      {!bgImgFailed ? (
        <img
          src="/src/assets/images/forest_backdrop_easy_1795760997629.jpg"
          alt="Latar belakang hutan petualangan yang rimbun dan cerah"
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setBgImgFailed(true)}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-sky-300 via-emerald-700 to-emerald-950"
        />
      )}

      {/* Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-emerald-950/55 via-emerald-950/35 to-emerald-950/75"
      />

      {/* Top Controls */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-amber-100/95 text-sm font-semibold drop-shadow">
          <Compass className="w-5 h-5 text-amber-300" />
          <span>Petualangan Bahasa Indonesia</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              setShowLeaderboardModal(true);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-300 hover:bg-amber-200 text-amber-950 text-sm font-bold border-2 border-amber-900/30 shadow-md transition-transform duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Trophy className="w-4 h-4 text-amber-800" />
            <span>Leaderboard</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Nyalakan suara permainan' : 'Matikan suara permainan'}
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
      </header>

      {/* Main Hero Showcase */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 py-6">
        <div className="w-full max-w-5xl bg-amber-50/95 backdrop-blur-sm rounded-3xl border-4 border-amber-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.45)] p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          {/* Adventurer Portrait & Profile Card Column */}
          <div className="md:col-span-5 flex flex-col items-center gap-4 relative">
            {showTitleEasterEgg ? (
              <div
                role="status"
                aria-live="polite"
                className="relative z-20 w-full max-w-xs bg-amber-100 text-stone-900 rounded-2xl border-3 border-amber-900 shadow-lg px-4 py-3 text-center"
              >
                <p className="font-display text-sm sm:text-base font-bold text-amber-950 leading-snug mb-2">
                  Tolong mainkan permainan yang sesungguhnya.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playButtonClick();
                    setShowTitleEasterEgg(false);
                  }}
                  className="px-5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-sm font-bold border-b-2 border-amber-700 cursor-pointer transition-transform active:scale-95"
                >
                  Oke!
                </button>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3.5 h-3.5 rotate-45 bg-amber-100 border-r-3 border-b-3 border-amber-900"
                />
              </div>
            ) : (
              isIdle && (
                <div
                  role="status"
                  aria-live="polite"
                  className="relative z-20 w-full max-w-xs bg-white text-stone-900 rounded-2xl border-3 border-amber-900 shadow-lg px-4 py-2.5 text-center"
                >
                  <p className="font-display text-sm font-bold text-amber-950 mb-1.5">
                    Halo, apakah kamu masih di sini? Ayo mulai petualangan!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playButtonClick();
                      dismissIdle();
                    }}
                    className="px-3.5 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-xs font-bold border-b-2 border-amber-700 cursor-pointer"
                  >
                    Aku masih di sini!
                  </button>
                </div>
              )
            )}

            <div
              className={`relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-4 border-emerald-800 shadow-lg bg-emerald-100 flex items-center justify-center ${
                showTitleEasterEgg || isIdle ? 'animate-impatient-tap' : 'animate-float-slow'
              }`}
            >
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/adventurer_hero_1795761000181.jpg"
                  alt="Karakter petualang hutan cilik dengan keranjang makanan"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-emerald-900 p-4 text-center">
                  <Compass className="w-16 h-16 mb-2 text-emerald-700" />
                  <span className="font-display text-lg font-bold">Petualang Hutan</span>
                </div>
              )}
            </div>

            {/* Player Profile Strip with Edit Avatar & Name Button */}
            <div className="w-full max-w-xs bg-white rounded-2xl border-2 border-amber-900/20 p-3 shadow-sm flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <AvatarIllustration
                  avatarId={profile.avatarId}
                  className="w-12 h-12 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display font-bold text-base text-stone-900 truncate">
                    {profile.name}
                  </p>
                  <p className="text-xs font-semibold text-stone-600 truncate">
                    {avatarMeta.label} · Kelas {profile.grade}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setShowProfileModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold border border-amber-800/30 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <UserPen className="w-3.5 h-3.5" />
                <span>Edit Avatar &amp; Nama</span>
              </button>
            </div>

            {/* Multiplayer 2-4 Players Switcher & Avatar Customizer Card */}
            <div className="w-full max-w-xs bg-emerald-50/90 rounded-2xl border-2 border-emerald-800/25 p-3 shadow-sm space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-emerald-950">
                  Mode Multiplayer:
                </span>
                <div
                  role="group"
                  aria-label="Pilih jumlah pemain multiplayer"
                  className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-white border border-emerald-800/20"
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
                        className={`px-2 py-1 rounded-lg font-display text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'text-stone-700 hover:bg-amber-100'
                        }`}
                      >
                        {cnt}P
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center -space-x-2 shrink-0">
                  {activeMultiplayerProfiles.map((p, idx) => (
                    <AvatarIllustration
                      key={idx}
                      avatarId={p.avatarId}
                      className="w-8 h-8 rounded-xl ring-2 ring-white"
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFX.playButtonClick();
                    setShowDualProfileModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold border border-emerald-950/30 cursor-pointer transition-colors whitespace-nowrap shrink-0"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>
                    {playerCount === 2 ? 'Ganti Avatar Keduanya' : `Ganti Avatar (${playerCount}P)`}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Title, Class Picker & CTA Column */}
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-sm sm:text-base font-bold text-emerald-800 tracking-wide mb-1.5">
              Game Edukasi Kalimat Transitif &amp; Intransitif
            </p>

            <h1
              onClick={handleTitleClick}
              title={titleClickCount > 0 ? `Klik ${titleClickCount}/20` : undefined}
              className="font-display text-4xl sm:text-5xl font-bold text-amber-950 leading-[1.08] tracking-tight mb-1.5 [text-wrap:balance] select-none cursor-pointer transition-transform active:scale-[0.98]"
            >
              Mencari Makanan Y4 Thames
            </h1>

            <p className="font-display text-sm sm:text-base font-bold text-amber-800 mb-3">
              Group 5: Yoan, Katniss, Tita
            </p>

            <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-xl mb-5">
              Kamu tersesat di dalam hutan! Buka kotak harta karun dan jawab pertanyaan Bahasa
              Indonesia secepat mungkin. Setiap <strong>1 buah = 1 poin</strong> dan membuka hadiah
              spesial serta peringkat di leaderboard!
            </p>

            {/* Class 1-6 Quick Picker */}
            <div className="w-full mb-6">
              <p className="text-xs sm:text-sm font-bold text-amber-950 mb-2">
                Pilih Kelas (1 sampai 6):
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {GRADES.map((g) => {
                  const isActive = profile.grade === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleSelectGrade(g)}
                      className={`min-h-[42px] px-2.5 py-2 rounded-xl border-2 font-display text-sm font-bold cursor-pointer transition-all duration-150 whitespace-nowrap ${
                        isActive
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

            {/* Primary Action Buttons */}
            <div className="w-full flex flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleStart}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-lg sm:text-xl font-bold border-b-4 border-amber-700 shadow-md transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-950" />
                <span>MULAI BERMAIN</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  onStartMultiplayer();
                }}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-display text-lg font-bold border-b-4 border-indigo-900 shadow-md transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Users className="w-5 h-5" />
                <span>MULTIPLAYER ({playerCount}P)</span>
              </button>

              <button
                type="button"
                onClick={handleOpenGuide}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-display text-lg font-bold border-b-4 border-emerald-950 shadow-md transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <HelpCircle className="w-5 h-5" />
                <span>CARA BERMAIN</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Quiet Caption */}
      <footer className="relative z-10 text-center pb-4 px-4 text-xs sm:text-sm text-amber-100/90 font-medium">
        Mencari Makanan Y4 Thames · 5 Level Hutan · Mode 1–4 Pemain · Kelas 1–6 · 1 Buah = 1 Poin
      </footer>

      {/* Modal CARA BERMAIN */}
      {showHowToPlay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-to-play-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-6 sm:p-8 text-stone-900">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h2
                  id="how-to-play-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-amber-950"
                >
                  CARA BERMAIN
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCloseGuide}
                aria-label="Tutup panduan cara bermain"
                className="p-2 rounded-xl bg-amber-200/80 hover:bg-amber-300 text-amber-950 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-stone-700">
              <div className="bg-white rounded-2xl border border-amber-900/15 p-4 space-y-2.5">
                <h3 className="font-display text-lg font-bold text-emerald-900">
                  Langkah Petualangan:
                </h3>
                <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                  <li>
                    Atur <strong>Avatar, Nama, dan Kelas (1–6)</strong> kamu di halaman awal.
                  </li>
                  <li>
                    Pilih tingkat kesulitan hutan: <strong>EASY</strong> (20 detik),{' '}
                    <strong>MEDIUM</strong> (15 detik), <strong>HARD</strong> (10 detik),{' '}
                    <strong>EXTREME</strong> (7 detik), atau <strong>IMPOSSIBLE</strong> (5 detik).
                  </li>
                  <li>
                    Ketuk atau klik <strong>kotak harta karun</strong> yang tersebar di hutan (atau
                    ketuk tanah untuk berjalan) dan jawab soal Bahasa Indonesia sebelum waktu habis!
                  </li>
                  <li>
                    <strong>Semakin cepat menjawab benar, semakin banyak buah yang didapat:</strong>{' '}
                    Sangat Cepat = <strong>3 buah</strong>, Cepat = <strong>2 buah</strong>, Tepat
                    Waktu = <strong>1 buah</strong>.
                  </li>
                  <li>
                    Setiap <strong>1 buah = 1 poin</strong>. Setelah selesai, kamu mendapatkan{' '}
                    <strong>reward spesial</strong> dan skormu masuk ke <strong>Leaderboard</strong>!
                  </li>
                  <li>
                    <strong>Mode Multiplayer (2, 3, atau 4 Pemain Layar Terbagi):</strong> Mendukung
                    sentuhan bersamaan di <strong>layar sentuh &amp; proyektor interaktif</strong>—masing-masing
                    pemain cukup mengetuk area layarnya secara langsung! Jika memakai keyboard/mouse:
                    P1 (<strong>ASWD + SPACE</strong>), P2 pada 3P/4P (<strong>Panah + ENTER</strong>
                    ), P3 pada 4P (<strong>IJKL + O</strong>), dan layar terakhir (<strong>Mouse</strong>).
                  </li>
                </ol>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-emerald-50 rounded-2xl border border-emerald-700/25 p-4">
                  <h4 className="font-display text-base font-bold text-emerald-900 mb-1.5">
                    Kalimat Transitif
                  </h4>
                  <p className="text-sm text-stone-700 mb-2">
                    Kalimat yang <strong>membutuhkan objek</strong> agar maknanya lengkap.
                  </p>
                  <ul className="text-sm text-emerald-950 space-y-1 font-medium">
                    <li>• Ibu memasak <u>nasi</u>.</li>
                    <li>• Adik membaca <u>buku</u>.</li>
                    <li>• Ayah mencuci <u>mobil</u>.</li>
                  </ul>
                </div>

                <div className="bg-amber-100/70 rounded-2xl border border-amber-800/25 p-4">
                  <h4 className="font-display text-base font-bold text-amber-950 mb-1.5">
                    Kalimat Intransitif
                  </h4>
                  <p className="text-sm text-stone-700 mb-2">
                    Kalimat yang <strong>tidak membutuhkan objek</strong> agar maknanya lengkap.
                  </p>
                  <ul className="text-sm text-amber-950 space-y-1 font-medium">
                    <li>• Adik tidur.</li>
                    <li>• Burung terbang.</li>
                    <li>• Ibu tersenyum.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleCloseGuide}
                className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-lg font-bold border-b-4 border-amber-700 cursor-pointer transition-transform active:scale-95"
              >
                MENGERTI!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Edit Avatar & Nama (Solo) */}
      {showProfileModal && (
        <ProfileModal
          profile={profile}
          onSave={(updated) => {
            onUpdateProfile(updated);
            setShowProfileModal(false);
          }}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {/* Modal Ganti Avatar Pemain (Multiplayer 2-4P) */}
      {showDualProfileModal && (
        <DualProfileModal
          playerCount={playerCount}
          profiles={profiles}
          onSave={(updated) => {
            onUpdateAllProfiles(updated);
            setShowDualProfileModal(false);
          }}
          onClose={() => setShowDualProfileModal(false)}
        />
      )}

      {/* Modal Leaderboard dari Menu Awal */}
      {showLeaderboardModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Papan Peringkat Mencari Makanan Y4 Thames"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-sm"
        >
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-amber-950">
                Papan Peringkat Y4 Thames
              </h2>
              <button
                type="button"
                onClick={() => {
                  soundFX.playButtonClick();
                  setShowLeaderboardModal(false);
                }}
                aria-label="Tutup papan peringkat"
                className="p-2 rounded-xl bg-amber-200/80 hover:bg-amber-300 text-amber-950 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <LeaderboardPanel
              entries={leaderboard}
              defaultGradeFilter="all"
              onClearAll={onClearLeaderboard}
            />
          </div>
        </div>
      )}
    </div>
  );
};
