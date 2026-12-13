import React, { useEffect } from 'react';
import { ArrowRight, BookOpenCheck, Sparkles, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { KeyboardScheme } from '../types/game';
import { soundFX } from '../utils/sound';

interface SquirrelTutorModalProps {
  contained?: boolean;
  playerLabel?: string;
  keyboardScheme?: KeyboardScheme | null;
  onClose: () => void;
}

const TUTOR_VOICE_TEXT =
  'Hai petualang! Ingat ya: Kalimat transitif butuh objek yang dikenai tindakan, dan bisa diubah menjadi kalimat pasif dengan awalan di. Contohnya, Ibu memasak nasi. Sedangkan kalimat intransitif tidak butuh objek, biasanya hanya diikuti keterangan tempat atau waktu, seperti Adik tidur di kamar.';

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
  contained = false,
  playerLabel,
  keyboardScheme = null,
  onClose,
}) => {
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
          contained ? 'max-w-lg p-3 sm:p-4' : 'max-w-2xl p-4 sm:p-6'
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
              <span>{playerLabel ? `Bantuan Tupai · ${playerLabel}` : 'Tupai Hutan Bijak'}</span>
            </p>
            <h2
              id="squirrel-tutor-title"
              className={`font-display ${
                contained ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
              } font-bold text-amber-950 leading-tight`}
            >
              Yuk Ingat Lagi: Transitif vs Intransitif!
            </h2>
            <p className={`${contained ? 'text-xs sm:text-sm' : 'text-sm'} text-stone-700 mt-1`}>
              Kamu salah 3 kali berturut-turut. Jangan menyerah ya, ini cara cepat membedakannya:
            </p>
          </div>
        </div>

        {/* Comparison Cards */}
        <div
          className={`grid grid-cols-1 ${
            contained ? 'gap-2.5' : 'sm:grid-cols-2 gap-3.5'
          } mb-4`}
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

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              soundFX.speakTutorExplanation(TUTOR_VOICE_TEXT);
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
