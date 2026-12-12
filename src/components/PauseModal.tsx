import React, { useEffect } from 'react';
import { Home, Pause, Play, RotateCcw } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface PauseModalProps {
  suspendedByConfirm?: boolean;
  onResume: () => void;
  onRestart?: () => void;
  onRequestExitMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  suspendedByConfirm = false,
  onResume,
  onRestart,
  onRequestExitMenu,
}) => {
  useEffect(() => {
    if (suspendedByConfirm) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFX.playButtonClick();
        onResume();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [suspendedByConfirm, onResume]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
      className="fixed inset-0 z-[45] flex items-center justify-center p-4 bg-stone-950/65 backdrop-blur-sm"
    >
      <div className="w-full max-w-md bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-6 sm:p-8 text-center text-stone-900">
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-amber-300 border-2 border-amber-800/35 text-amber-950 flex items-center justify-center shadow-sm">
          <Pause className="w-7 h-7 fill-amber-950" />
        </div>

        <h2
          id="pause-modal-title"
          className="font-display text-2xl sm:text-3xl font-bold text-amber-950 mb-2"
        >
          Permainan Dijeda
        </h2>
        <p className="text-sm text-stone-600 mb-6">
          Istirahat sejenak di tengah hutan sebelum melanjutkan pencarian buah.
        </p>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onResume();
            }}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-display text-lg font-bold border-b-4 border-emerald-900 shadow-md cursor-pointer touch-manipulation transition-transform active:scale-95"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Lanjutkan petualangan</span>
          </button>

          {onRestart && (
            <button
              type="button"
              onClick={() => {
                soundFX.playButtonClick();
                onRestart();
              }}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-display text-lg font-bold border-b-4 border-sky-900 shadow-md cursor-pointer touch-manipulation transition-transform active:scale-95"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Ulangi permainan</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onRequestExitMenu();
            }}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-200 hover:bg-amber-300 text-amber-950 font-display text-lg font-bold border-b-4 border-amber-700/70 shadow-md cursor-pointer touch-manipulation transition-transform active:scale-95"
          >
            <Home className="w-5 h-5" />
            <span>Kembali ke menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
