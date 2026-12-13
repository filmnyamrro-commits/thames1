import React, { useEffect } from 'react';
import { ArrowRight, BookOpenCheck, Layers, ShieldAlert, Sparkles, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { DifficultyLevel, KeyboardScheme } from '../types/game';
import { soundFX } from '../utils/sound';

interface SquirrelTutorModalProps {
  level?: DifficultyLevel;
  contained?: boolean;
  playerLabel?: string;
  keyboardScheme?: KeyboardScheme | null;
  onClose: () => void;
}

const BASIC_TUTOR_VOICE_TEXT =
  'Hai petualang! Ingat ya: Kalimat transitif butuh objek yang dikenai tindakan, dan bisa diubah menjadi kalimat pasif dengan awalan di. Contohnya, Ibu memasak nasi. Sedangkan kalimat intransitif tidak butuh objek, biasanya hanya diikuti keterangan tempat atau waktu, seperti Adik tidur di kamar.';

const ADVANCED_TUTOR_VOICE_TEXT =
  'Hai penjelajah hebat! Untuk level lanjutan, ingat pola S P O Pelengkap dan Keterangan. Subjek adalah pelaku, Predikat adalah kata kerja, dan Objek adalah sasaran langsung tanpa kata depan yang bisa dipasifkan dengan awalan di. Hati-hati dengan Pelengkap setelah imbuhan ber atau ke-an, karena tidak bisa dipasifkan. Keterangan menjelaskan tempat, waktu, cara, atau alat. Waspadai juga kata berimbuhan me yang tetap intransitif seperti menguning, mendidih, dan meluap!';

const SquirrelIllustration: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 120 120"
    className={className}
    aria-hidden="true"
  >
    {/* Fluffy Curled Squirrel Tail */}
    <path
      d="M78 88 C108 86 116 46 98 26 C87 14 70 22 72 37 C74 49 85 52 80 65 C76 74 68 77 67 84 Z"
      fill="#B45309"
      stroke="#451A03"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M84 78 C100 72 104 45 94 33 C88 26 80 31 82 40 C84 50 91 56 85 69 Z"
      fill="#F59E0B"
      opacity="0.55"
    />

    {/* Body */}
    <ellipse
      cx="58"
      cy="80"
      rx="23"
      ry="24"
      fill="#C2410C"
      stroke="#451A03"
      strokeWidth="3"
    />
    {/* Warm Cream Belly */}
    <ellipse cx="55" cy="83" rx="14" ry="17" fill="#FEF3C7" />

    {/* Little Feet */}
    <ellipse cx="45" cy="102" rx="9" ry="5" fill="#9A3412" stroke="#451A03" strokeWidth="2.5" />
    <ellipse cx="68" cy="102" rx="9" ry="5" fill="#9A3412" stroke="#451A03" strokeWidth="2.5" />

    {/* Squirrel Ears */}
    <path
      d="M39 36 L34 15 L50 28 Z"
      fill="#C2410C"
      stroke="#451A03"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M40 31 L38 20 L46 27 Z" fill="#FDBA74" />
    <path
      d="M65 28 L76 14 L77 35 Z"
      fill="#C2410C"
      stroke="#451A03"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M68 27 L73 20 L74 31 Z" fill="#FDBA74" />

    {/* Head */}
    <ellipse
      cx="56"
      cy="46"
      rx="22"
      ry="19"
      fill="#EA580C"
      stroke="#451A03"
      strokeWidth="3"
    />
    {/* Cheeks / Snout */}
    <ellipse cx="52" cy="52" rx="15" ry="10" fill="#FEF3C7" />
    <ellipse cx="38" cy="51" rx="4" ry="2.5" fill="#FB7185" opacity="0.55" />
    <ellipse cx="67" cy="51" rx="4" ry="2.5" fill="#FB7185" opacity="0.55" />

    {/* Eyes */}
    <circle cx="46" cy="43" r="4" fill="#1C1917" />
    <circle cx="62" cy="43" r="4" fill="#1C1917" />
    <circle cx="47.2" cy="41.7" r="1.4" fill="#FFFFFF" />
    <circle cx="63.2" cy="41.7" r="1.4" fill="#FFFFFF" />

    {/* Wise Round Glasses */}
    <circle cx="46" cy="43" r="7.2" fill="none" stroke="#FBBF24" strokeWidth="2.2" />
    <circle cx="62" cy="43" r="7.2" fill="none" stroke="#FBBF24" strokeWidth="2.2" />
    <line x1="53.2" y1="43" x2="54.8" y2="43" stroke="#FBBF24" strokeWidth="2.2" />

    {/* Cute Nose & Happy Smile */}
    <ellipse cx="53.5" cy="49.5" rx="3" ry="2.2" fill="#451A03" />
    <path
      d="M49 54 Q53.5 58 58 54"
      fill="none"
      stroke="#451A03"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Tiny Acorn Held by Squirrel */}
    <ellipse cx="36" cy="78" rx="6.5" ry="5" fill="#EA580C" stroke="#451A03" strokeWidth="2.5" />
    <ellipse cx="75" cy="77" rx="6.5" ry="5" fill="#EA580C" stroke="#451A03" strokeWidth="2.5" />
    <g transform="translate(22, 62) rotate(-14)">
      <ellipse cx="10" cy="14" rx="7" ry="8.5" fill="#D97706" stroke="#451A03" strokeWidth="2.2" />
      <path
        d="M2 10 C4 4 16 4 18 10 Z"
        fill="#78350F"
        stroke="#451A03"
        strokeWidth="2.2"
      />
      <line x1="10" y1="5" x2="10" y2="1" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </svg>
);

export const SquirrelTutorModal: React.FC<SquirrelTutorModalProps> = ({
  level = 'easy',
  contained = false,
  playerLabel,
  keyboardScheme = null,
  onClose,
}) => {
  const isAdvancedLevel =
    level === 'hard' || level === 'extreme' || level === 'impossible';

  const levelBadgeText =
    level === 'impossible'
      ? 'Level Mustahil'
      : level === 'extreme'
      ? 'Level Ekstrem'
      : 'Level Sulit';

  useEffect(() => {
    soundFX.playSquirrelChatter();
    return () => {
      soundFX.stopVoice();
    };
  }, []);

  useEffect(() => {
    if (!keyboardScheme) return;
    const actionHint =
      keyboardScheme === 'arrows' ? 'Enter' : keyboardScheme === 'ijkl' ? 'o' : 'Space';

    const handleKeyDown = (e: KeyboardEvent) => {
      const match =
        actionHint === 'Space'
          ? e.code === 'Space'
          : actionHint === 'Enter'
          ? e.key === 'Enter'
          : e.key.toLowerCase() === 'o';
      if (match && !e.repeat) {
        e.preventDefault();
        soundFX.playButtonClick();
        soundFX.stopVoice();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboardScheme, onClose]);

  const dismissLabel =
    keyboardScheme === 'arrows'
      ? 'Siap, Lanjut! (ENTER)'
      : keyboardScheme === 'ijkl'
      ? 'Siap, Lanjut! (O)'
      : keyboardScheme === 'wasd'
      ? 'Siap, Lanjut! (SPASI)'
      : 'Siap, Lanjut Berpetualang!';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="squirrel-tutor-title"
      className={`${
        contained ? 'absolute inset-0 z-40 p-2 sm:p-3' : 'fixed inset-0 z-50 p-3 sm:p-5'
      } flex items-center justify-center bg-emerald-950/80 backdrop-blur-sm`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full ${
          contained
            ? 'max-w-xl p-3 sm:p-4'
            : isAdvancedLevel
            ? 'max-w-3xl p-4 sm:p-6'
            : 'max-w-2xl p-4 sm:p-6'
        } max-h-full overflow-y-auto rounded-3xl bg-amber-50 border-4 border-amber-900 shadow-2xl text-stone-900`}
      >
        {/* Header with Cute Wise Squirrel */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div className="shrink-0 rounded-2xl bg-amber-100/90 border-2 border-amber-700/40 p-1.5 shadow-inner animate-float-slow">
            <SquirrelIllustration
              className={contained ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-20 h-20 sm:w-24 sm:h-24'}
            />
          </div>

          <div className="text-center sm:text-left flex-1 min-w-0">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>
                {playerLabel
                  ? `Bantuan Tupai · ${playerLabel}`
                  : isAdvancedLevel
                  ? `Tupai Guru Senior · ${levelBadgeText}`
                  : 'Tupai Hutan Bijak'}
              </span>
            </p>
            <h2
              id="squirrel-tutor-title"
              className={`font-display ${
                contained ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
              } font-bold text-amber-950 leading-tight`}
            >
              {isAdvancedLevel
                ? 'Bedah Lengkap: Transitif, Intransitif & Pola SPOK!'
                : 'Yuk Ingat Lagi: Transitif vs Intransitif!'}
            </h2>
            <p className={`${contained ? 'text-xs sm:text-sm' : 'text-sm'} text-stone-700 mt-1`}>
              {isAdvancedLevel
                ? 'Kamu salah 3 kali berturut-turut di level tantangan tinggi. Yuk pahami pola SPOK, pelengkap, dan jebakan imbuhan agar tidak tertipu!'
                : 'Kamu salah 3 kali berturut-turut. Jangan menyerah ya, ini cara cepat membedakannya:'}
            </p>
          </div>
        </div>

        {/* Comparison Cards: Transitif vs Intransitif */}
        <div
          className={`grid grid-cols-1 ${
            contained ? 'gap-2.5' : 'sm:grid-cols-2 gap-3.5'
          } ${isAdvancedLevel ? 'mb-3' : 'mb-4'}`}
        >
          {/* Transitif Card */}
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-700/60 p-3 sm:p-3.5 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <BookOpenCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <h3 className="font-display text-base sm:text-lg font-bold text-emerald-950">
                1. Kalimat TRANSITIF
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-bold text-emerald-900 mb-1">
              Pola: Subjek + Predikat + <span className="underline decoration-2">Objek (O)</span>
            </p>
            <ul className="text-xs sm:text-sm text-stone-700 space-y-1 leading-snug">
              <li>
                • <strong>WAJIB punya Objek</strong> yang dikenai tindakan.
              </li>
              <li>
                • Bisa menjawab tanya <em>&ldquo;Apa?&rdquo;</em> atau <em>&ldquo;Siapa?&rdquo;</em>, dan <strong>bisa diubah menjadi pasif (di-)</strong>.
              </li>
            </ul>
            <div className="mt-2 rounded-xl bg-white/90 border border-emerald-300 px-2.5 py-1.5 text-xs text-emerald-950">
              <span className="font-bold">Contoh:</span> Ibu memasak <strong>nasi</strong>.
              <br />
              <span className="text-emerald-700 font-semibold">
                Memasak apa? Nasi (Objek) → Nasi dimasak Ibu.
              </span>
            </div>
          </div>

          {/* Intransitif Card */}
          <div className="rounded-2xl bg-orange-50 border-2 border-amber-700/60 p-3 sm:p-3.5 shadow-sm">
            <div className="flex items-center gap-2 mb-1.5">
              <BookOpenCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <h3 className="font-display text-base sm:text-lg font-bold text-amber-950">
                2. Kalimat INTRANSITIF
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-bold text-amber-900 mb-1">
              Pola: Subjek + Predikat <span className="text-stone-600">(Tanpa Objek)</span>
            </p>
            <ul className="text-xs sm:text-sm text-stone-700 space-y-1 leading-snug">
              <li>
                • <strong>TIDAK butuh Objek</strong> karena artinya sudah lengkap.
              </li>
              <li>
                • Kata setelah kata kerja biasanya <strong>Keterangan</strong> (tempat/waktu) atau <strong>Pelengkap</strong>, jadi <strong>tidak bisa dipasifkan</strong>.
              </li>
            </ul>
            <div className="mt-2 rounded-xl bg-white/90 border border-amber-300 px-2.5 py-1.5 text-xs text-amber-950">
              <span className="font-bold">Contoh:</span> Adik tidur <strong>di kamar</strong>.
              <br />
              <span className="text-amber-800 font-semibold">
                &ldquo;di kamar&rdquo; itu Keterangan tempat, bukan Objek!
              </span>
            </div>
          </div>
        </div>

        {/* Detailed SPOK + Advanced Traps Section for Hard, Extreme, and Impossible */}
        {isAdvancedLevel && (
          <div className="space-y-3 mb-4">
            {/* Bedah Pola SPOK + Pelengkap */}
            <div className="rounded-2xl bg-white/95 border-2 border-amber-900/35 p-3 sm:p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-4 h-4 text-amber-800 shrink-0" />
                <h3 className="font-display text-sm sm:text-base font-bold text-amber-950">
                  Bedah Pola Kalimat: S - P - O - Pel - K (SPOK)
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700 leading-snug">
                <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-2">
                  <strong className="text-amber-950">S (Subjek) & P (Predikat):</strong>{' '}
                  <strong>S</strong> adalah pelaku/pokok (<em>Ibu, Kucing, Penjelajah</em>);{' '}
                  <strong>P</strong> adalah kata kerja tindakan atau keadaan.
                </div>
                <div className="rounded-xl bg-emerald-50/90 border border-emerald-200 p-2">
                  <strong className="text-emerald-950">O (Objek):</strong>{' '}
                  Sasaran langsung berupa kata benda <strong>tanpa kata depan</strong>, bisa pindah ke depan saat dipasifkan (<em>di-</em>).
                </div>
                <div className="rounded-xl bg-rose-50/90 border border-rose-200 p-2">
                  <strong className="text-rose-950">Pel (Pelengkap):</strong>{' '}
                  Mirip objek, tetapi <strong>TIDAK bisa dipasifkan</strong>! Muncul setelah imbuhan{' '}
                  <em>ber-</em> / <em>ke-an</em> (<em>bermain gitar, kehilangan jejak</em>) atau setelah Objek pada kata kerja <em>-kan/-i</em>.
                </div>
                <div className="rounded-xl bg-sky-50/90 border border-sky-200 p-2">
                  <strong className="text-sky-950">K (Keterangan):</strong>{' '}
                  Menjelaskan tempat (<em>di dapur</em>), waktu (<em>tadi pagi</em>), cara (<em>dengan teliti</em>), atau alat (<em>dengan gergaji</em>). Posisinya fleksibel (bisa di depan: <em>K-S-P-O</em>).
                </div>
              </div>

              <div className="mt-2.5 rounded-xl bg-amber-100/75 border border-amber-300 px-2.5 py-2 text-xs text-amber-950 space-y-1">
                <p>
                  <strong>Contoh SPOKK:</strong> <em>Ibu (S)</em> + <em>memotong (P)</em> +{' '}
                  <em>sayur (O)</em> + <em>di dapur (K. tempat)</em> + <em>dengan rapi (K. cara)</em>.
                </p>
                <p>
                  <strong>Contoh Dwitransitif (-kan/-i):</strong> <em>Ayah (S)</em> +{' '}
                  <em>membelikan (P)</em> + <em>adik (O)</em> + <em>sepeda baru (Pel)</em> →{' '}
                  Pasif: <em><strong>Adik</strong> dibelikan sepeda baru oleh ayah.</em>
                </p>
              </div>
            </div>

            {/* Level-specific Grammar Traps */}
            <div className="rounded-2xl bg-purple-50/90 border-2 border-purple-700/45 p-3 sm:p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <ShieldAlert className="w-4 h-4 text-purple-800 shrink-0" />
                <h3 className="font-display text-sm sm:text-base font-bold text-purple-950">
                  Jebakan Penting di {levelBadgeText}
                </h3>
              </div>
              <ul className="text-xs text-stone-800 space-y-1.5 leading-snug">
                <li>
                  • <strong>Uji Pasif &ldquo;di-&rdquo; &amp; Imbuhan ber-/ke-an/ter-:</strong>{' '}
                  Kata kerja berawalan <em>ber-</em> (<em>bernyanyi, bertopi, bermain</em>) dan <em>ke-an</em> (<em>kehujanan, kehilangan</em>) bersifat <strong>intransitif</strong>, sehingga kata benda sesudahnya adalah <strong>Pelengkap</strong>, bukan Objek!
                </li>
                <li>
                  • <strong>Kata Dasar Sama, Imbuhan Beda:</strong>{' '}
                  <em>berbicara</em> / <em>bernyanyi</em> = intransitif, sedangkan <em>membicarakan</em> / <em>menyanyikan lagu</em> = transitif.
                </li>
                {(level === 'extreme' || level === 'impossible') && (
                  <li>
                    • <strong>Kalimat Transitif Tanpa Objek = Salah:</strong>{' '}
                    Predikat seperti <em>meletakkan</em> wajib langsung diikuti benda (bukan langsung <em>&ldquo;meletakkan di atas meja&rdquo;</em>).
                  </li>
                )}
                {level === 'impossible' && (
                  <>
                    <li>
                      • <strong>Jebakan Imbuhan me- Intransitif:</strong>{' '}
                      Tidak semua kata berawalan <em>me-</em> butuh objek! Kata proses/keadaan seperti{' '}
                      <strong>menguning, mendidih, meluap, membatu</strong> tetap bersifat <strong>intransitif</strong>.
                    </li>
                    <li>
                      • <strong>Inversi, Pasif ter-, &amp; Kata Depan:</strong>{' '}
                      Pada inversi <em>&ldquo;Diambil petugas kotak itu&rdquo;</em>, objek aktifnya adalah <em>kotak itu</em>. Verba transitif seperti <em>mendiskusikan</em> harus langsung diikuti objek tanpa kata depan <em>tentang/mengenai</em>.
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              soundFX.speakTutorExplanation(
                isAdvancedLevel ? ADVANCED_TUTOR_VOICE_TEXT : BASIC_TUTOR_VOICE_TEXT
              );
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-amber-100 text-amber-950 font-bold text-xs sm:text-sm border-2 border-amber-900/35 shadow-sm cursor-pointer transition-transform active:scale-95"
          >
            <Volume2 className="w-4 h-4 text-emerald-700" />
            <span>Dengarkan Penjelasan Tupai</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              soundFX.stopVoice();
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm sm:text-base border-b-4 border-emerald-900 shadow-md cursor-pointer transition-transform active:scale-95"
          >
            <span>{dismissLabel}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
