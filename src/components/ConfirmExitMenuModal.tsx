import React, { useEffect } from 'react';
import { Home } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface ConfirmExitMenuModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmExitMenuModal: React.FC<ConfirmExitMenuModalProps> = ({
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFX.playButtonClick();
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-exit-menu-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/65 backdrop-blur-sm"
    >
      <div className="w-full max-w-md bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-2xl p-6 sm:p-7 text-center text-stone-900">
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-amber-200 border-2 border-amber-800/30 text-amber-950 flex items-center justify-center shadow-sm">
          <Home className="w-7 h-7" />
        </div>

        <h2
          id="confirm-exit-menu-title"
          className="font-display text-xl sm:text-2xl font-bold text-amber-950 leading-snug mb-6 [text-wrap:balance]"
        >
          Apakah anda ingin kembali ke menu?
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onConfirm();
            }}
            className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-display text-lg font-bold border-b-4 border-emerald-900 shadow-md cursor-pointer transition-transform active:scale-95"
          >
            Iya!
          </button>

          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              onCancel();
            }}
            className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-amber-300 hover:bg-amber-200 text-amber-950 font-display text-lg font-bold border-b-4 border-amber-700 shadow-md cursor-pointer transition-transform active:scale-95"
          >
            Tidak!
          </button>
        </div>
      </div>
    </div>
  );
};
