import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, Lightbulb, XCircle, Zap } from 'lucide-react';
import { calculateFruitBonus, FOOD_INFO, getQuestionHint } from '../data/questions';
import { ForestChest, KeyboardScheme } from '../types/game';
import { soundFX } from '../utils/sound';
import { createScrollSafeTapHandlers, PointerStartPoint } from '../utils/touch';
import { FoodIllustration } from './FoodIllustrations';

interface QuestionModalProps {
  chest: ForestChest;
  timeLimitSeconds: number;
  paused?: boolean;
  contained?: boolean;
  keyboardControlled?: boolean;
  keyboardScheme?: KeyboardScheme | null;
  manageAudioMode?: boolean;
  playerLabel?: string;
  onResolve: (won: boolean, earnedCount: number, originRect: DOMRect | null) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
type KeyboardTarget = 'hint' | 0 | 1 | 2 | 3;

export const QuestionModal: React.FC<QuestionModalProps> = ({
  chest,
  timeLimitSeconds,
  paused = false,
  contained = false,
  keyboardControlled = false,
  keyboardScheme,
  manageAudioMode = true,
  playerLabel,
  onResolve,
}) => {
  const activeScheme: KeyboardScheme | null =
    keyboardScheme !== undefined ? keyboardScheme : keyboardControlled ? 'wasd' : null;
  const isKbControlled = activeScheme !== null;
  const actionKeyLabel =
    activeScheme === 'arrows' ? 'ENTER' : activeScheme === 'ijkl' ? 'O' : 'SPACE';
  const navGuideLabel =
    activeScheme === 'arrows'
      ? 'Ketuk / ↑↓←→ + ENTER'
      : activeScheme === 'ijkl'
      ? 'Ketuk / I J K L + O'
      : 'Ketuk / W A S D + SPACE';

  const [timeLeft, setTimeLeft] = useState<number>(timeLimitSeconds);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answeredTimeLeft, setAnsweredTimeLeft] = useState<number>(0);
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [kbTarget, setKbTarget] = useState<KeyboardTarget>(0);
  const foodPreviewRef = useRef<HTMLDivElement | null>(null);
  const answeredAtRef = useRef<number>(0);
  const pointerStartsRef = useRef<Map<number, PointerStartPoint>>(new Map());
  const lastTapMapRef = useRef<Record<string, number>>({});

  const isAnswered = selectedIndex !== null || timedOut;
  const isCorrect =
    selectedIndex !== null && selectedIndex === chest.question.correctIndex;
  const eliminatedOptionIndex = (chest.question.correctIndex + 1) % chest.question.options.length;

  const currentPotentialFruits = calculateFruitBonus(timeLeft, timeLimitSeconds);
  const earnedCount = isCorrect
    ? calculateFruitBonus(answeredTimeLeft, timeLimitSeconds)
    : 0;

  // Switch to distinct timer music while countdown is active (when managed locally)
  useEffect(() => {
    if (!manageAudioMode) return;
    if (!isAnswered) {
      soundFX.setMusicMode('timer');
      soundFX.setTimerUrgent(timeLeft <= 5);
    } else {
      soundFX.setTimerUrgent(false);
      soundFX.setMusicMode('forest');
    }
  }, [manageAudioMode, isAnswered, timeLeft]);

  useEffect(() => {
    if (!manageAudioMode) return;
    return () => {
      soundFX.setTimerUrgent(false);
      soundFX.setMusicMode('forest');
    };
  }, [manageAudioMode]);

  // Accurate countdown timer
  useEffect(() => {
    if (isAnswered || paused) return;

    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          answeredAtRef.current = Date.now();
          setTimedOut(true);
          soundFX.playTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isAnswered, paused]);

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    answeredAtRef.current = Date.now();
    setSelectedIndex(optionIndex);
    setAnsweredTimeLeft(timeLeft);
    if (optionIndex === chest.question.correctIndex) {
      soundFX.playCorrect();
    } else {
      soundFX.playWrong();
    }
  };

  const handleContinue = () => {
    soundFX.playButtonClick();
    const rect = foodPreviewRef.current
      ? foodPreviewRef.current.getBoundingClientRect()
      : null;
    onResolve(isCorrect, earnedCount, rect);
  };

  // Full multi-scheme keyboard navigation for split-screen multiplayer players
  useEffect(() => {
    if (!activeScheme || paused) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === 'INPUT' || targetEl.tagName === 'TEXTAREA')
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      let isPrev = false;
      let isNext = false;
      let isConfirm = false;

      if (activeScheme === 'wasd') {
        isPrev = key === 'w' || key === 'a';
        isNext = key === 's' || key === 'd';
        isConfirm = e.code === 'Space';
      } else if (activeScheme === 'arrows') {
        isPrev = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
        isNext = e.key === 'ArrowDown' || e.key === 'ArrowRight';
        isConfirm = e.key === 'Enter';
      } else if (activeScheme === 'ijkl') {
        isPrev = key === 'i' || key === 'j';
        isNext = key === 'k' || key === 'l';
        isConfirm = key === 'o';
      }

      if (!isPrev && !isNext && !isConfirm) return;

      e.preventDefault();
      e.stopPropagation();

      if (isAnswered) {
        if (isConfirm && !e.repeat && Date.now() - answeredAtRef.current > 240) {
          handleContinue();
        }
        return;
      }

      const validOptions: KeyboardTarget[] = ([0, 1, 2, 3] as const).filter(
        (idx) => !(showHint && idx === eliminatedOptionIndex)
      );
      const cycleList: KeyboardTarget[] = showHint
        ? validOptions
        : ['hint', ...validOptions];

      if (isNext) {
        setKbTarget((prev) => {
          const curIdx = cycleList.indexOf(prev);
          const nextIdx = curIdx === -1 ? 0 : (curIdx + 1) % cycleList.length;
          return cycleList[nextIdx];
        });
        soundFX.playButtonClick();
        return;
      }

      if (isPrev) {
        setKbTarget((prev) => {
          const curIdx = cycleList.indexOf(prev);
          const nextIdx =
            curIdx === -1 ? 0 : (curIdx - 1 + cycleList.length) % cycleList.length;
          return cycleList[nextIdx];
        });
        soundFX.playButtonClick();
        return;
      }

      if (isConfirm && !e.repeat) {
        if (kbTarget === 'hint') {
          if (!showHint) {
            soundFX.playIdleReminder();
            setShowHint(true);
            setKbTarget(validOptions[0] ?? 0);
          }
        } else {
          if (!(showHint && kbTarget === eliminatedOptionIndex)) {
            handleSelectOption(kbTarget);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const progressPercent = Math.max(0, Math.min(100, (timeLeft / timeLimitSeconds) * 100));
  const isUrgent = timeLeft <= 5 && !isAnswered;
  const foodMeta = FOOD_INFO[chest.food];

  const hintTapHandlers = createScrollSafeTapHandlers<HTMLButtonElement>(
    pointerStartsRef.current,
    lastTapMapRef.current,
    'hint',
    () => {
      if (showHint) return;
      soundFX.playIdleReminder();
      setShowHint(true);
    }
  );

  const continueTapHandlers = createScrollSafeTapHandlers<HTMLButtonElement>(
    pointerStartsRef.current,
    lastTapMapRef.current,
    'continue',
    handleContinue
  );

  return (
    <div
      role="dialog"
      aria-modal={!contained}
      aria-labelledby={`question-modal-title-${chest.index}`}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
      className={`${
        contained ? 'absolute inset-0 z-40 p-1.5 sm:p-2.5' : 'fixed inset-0 z-40 p-3 sm:p-6'
      } flex items-center justify-center bg-stone-950/70 backdrop-blur-sm`}
    >
      <div
        className={`w-full ${
          contained ? 'max-w-full max-h-full p-2.5 sm:p-3.5' : 'max-w-2xl max-h-[94dvh] p-5 sm:p-7'
        } overflow-y-auto touch-pan-y bg-amber-50 rounded-3xl border-4 border-amber-900 shadow-[0_24px_60px_rgba(0,0,0,0.55)] text-stone-900`}
      >
        {playerLabel && (
          <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-900">
            <span className="truncate">{playerLabel}</span>
            {isKbControlled && (
              <span className="text-amber-800 whitespace-nowrap">
                {navGuideLabel}
              </span>
            )}
          </div>
        )}

        {/* Header Row: Chest Number, Speed Fruit Bonus & Countdown Timer */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex flex-col">
            <span
              className={`font-display font-bold text-amber-950 ${
                contained ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
              }`}
            >
              Kotak #{chest.index + 1}
            </span>
            {!isAnswered && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 tabular-nums">
                <Zap className="w-3 h-3 text-amber-600 fill-amber-400" />
                +{currentPotentialFruits} Buah
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {!isAnswered && (
              <button
                type="button"
                disabled={showHint}
                onPointerDown={hintTapHandlers.onPointerDown}
                onPointerUp={hintTapHandlers.onPointerUp}
                onPointerCancel={hintTapHandlers.onPointerCancel}
                onClick={hintTapHandlers.onClick}
                className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] rounded-xl font-display text-xs font-bold border-2 touch-manipulation transition-all whitespace-nowrap ${
                  showHint
                    ? 'bg-sky-100 text-sky-800 border-sky-400 cursor-default'
                    : isKbControlled && kbTarget === 'hint'
                    ? 'bg-amber-300 hover:bg-amber-200 text-amber-950 border-emerald-700 ring-3 ring-emerald-500/50 shadow-sm cursor-pointer active:scale-95'
                    : 'bg-amber-300 hover:bg-amber-200 text-amber-950 border-amber-700/70 shadow-sm cursor-pointer active:scale-95'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-800" />
                <span>{showHint ? 'Petunjuk Aktif' : 'Petunjuk'}</span>
                {isKbControlled && !showHint && kbTarget === 'hint' && (
                  <span className="ml-1 text-[10px] font-mono bg-emerald-700 text-white px-1 rounded">
                    {actionKeyLabel}
                  </span>
                )}
              </button>
            )}

            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-mono text-xs sm:text-sm font-bold border-2 tabular-nums transition-colors ${
                isUrgent
                  ? 'bg-rose-100 text-rose-800 border-rose-500'
                  : 'bg-white text-emerald-900 border-emerald-700/40'
              }`}
            >
              <Clock className={`w-3.5 h-3.5 ${isUrgent ? 'text-rose-600' : 'text-emerald-700'}`} />
              <span>{timeLeft} detik</span>
            </div>
          </div>
        </div>

        {/* Timer Progress Bar */}
        <div
          aria-hidden="true"
          className="w-full h-2.5 rounded-full bg-amber-200/90 overflow-hidden border border-amber-900/20 mb-3.5"
        >
          <div
            className={`h-full transition-all duration-500 ease-linear ${
              isUrgent
                ? 'bg-rose-500'
                : timeLeft <= Math.ceil(timeLimitSeconds * 0.5)
                ? 'bg-amber-500'
                : 'bg-emerald-600'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question Text */}
        <div
          className={`bg-white rounded-2xl border-2 border-amber-900/15 shadow-sm mb-3 ${
            contained ? 'p-3' : 'p-4 sm:p-5 mb-4'
          }`}
        >
          <h2
            id={`question-modal-title-${chest.index}`}
            className={`font-bold text-stone-900 leading-snug ${
              contained ? 'text-sm sm:text-base' : 'text-base sm:text-xl'
            }`}
          >
            {chest.question.prompt}
          </h2>
        </div>

        {/* Hint Card (when player activates Petunjuk) */}
        {showHint && !isAnswered && (
          <div
            role="note"
            className="mb-3 flex items-start gap-2 rounded-2xl bg-sky-50 border-2 border-sky-400/80 px-3 py-2.5 text-sky-950 shadow-sm"
          >
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed">
              <strong className="font-display text-sky-900">Petunjuk: </strong>
              <span>{getQuestionHint(chest.question)}</span>
              <span className="block text-[11px] font-semibold text-sky-800 mt-0.5">
                1 pilihan jawaban yang salah telah dicoret untuk membantumu!
              </span>
            </div>
          </div>
        )}

        {/* 4 Multiple Choice Options (A, B, C, D) */}
        <div className={`grid grid-cols-1 ${contained ? 'gap-1.5 mb-2.5' : 'gap-2.5 sm:gap-3 mb-5'}`}>
          {chest.question.options.map((optionText, idx) => {
            const isThisSelected = selectedIndex === idx;
            const isThisCorrect = idx === chest.question.correctIndex;
            const isEliminatedByHint = showHint && !isAnswered && idx === eliminatedOptionIndex;
            const isKbFocused = isKbControlled && !isAnswered && kbTarget === idx;

            let optionClasses =
              'bg-white hover:bg-amber-100 border-amber-900/25 text-stone-900';

            if (isAnswered) {
              if (isThisCorrect) {
                optionClasses =
                  'bg-emerald-100 border-emerald-700 text-emerald-950 ring-2 ring-emerald-500/40';
              } else if (isThisSelected && !isThisCorrect) {
                optionClasses =
                  'bg-rose-100 border-rose-600 text-rose-950 ring-2 ring-rose-400/40';
              } else {
                optionClasses = 'bg-stone-100 border-stone-300 text-stone-500 opacity-75';
              }
            } else if (isEliminatedByHint) {
              optionClasses =
                'bg-stone-100 border-stone-200 text-stone-400 opacity-55 line-through';
            } else if (isKbFocused) {
              optionClasses =
                'bg-amber-100 border-emerald-700 text-stone-950 ring-3 ring-emerald-500/45 shadow-sm';
            }

            const optionTapHandlers = createScrollSafeTapHandlers<HTMLButtonElement>(
              pointerStartsRef.current,
              lastTapMapRef.current,
              `opt-${idx}`,
              () => handleSelectOption(idx)
            );

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered || isEliminatedByHint}
                onPointerDown={optionTapHandlers.onPointerDown}
                onPointerUp={optionTapHandlers.onPointerUp}
                onPointerCancel={optionTapHandlers.onPointerCancel}
                onClick={optionTapHandlers.onClick}
                className={`w-full ${
                  contained ? 'min-h-[42px] px-2.5 py-1.5 text-xs gap-2' : 'min-h-[54px] px-4 py-3 text-sm sm:text-base gap-3.5'
                } flex items-center rounded-2xl border-2 text-left font-semibold touch-manipulation transition-all duration-150 ${
                  !isAnswered && !isEliminatedByHint
                    ? 'cursor-pointer active:scale-[0.98]'
                    : 'cursor-default'
                } ${optionClasses}`}
              >
                <span
                  className={`${
                    contained ? 'w-6 h-6 text-xs' : 'w-8 h-8 text-base'
                  } rounded-xl flex items-center justify-center font-display font-bold shrink-0 border ${
                    isAnswered && isThisCorrect
                      ? 'bg-emerald-700 text-white border-emerald-900'
                      : isAnswered && isThisSelected && !isThisCorrect
                      ? 'bg-rose-600 text-white border-rose-800'
                      : isEliminatedByHint
                      ? 'bg-stone-200 text-stone-500 border-stone-300'
                      : isKbFocused
                      ? 'bg-emerald-700 text-white border-emerald-900'
                      : 'bg-amber-200 text-amber-950 border-amber-800/30'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 leading-snug">{optionText}</span>
                {isKbFocused && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white font-mono text-[10px] font-bold shrink-0">
                    {actionKeyLabel}
                  </span>
                )}
                {isAnswered && isThisCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Result Feedback Section */}
        {isAnswered && (
          <div
            className={`rounded-2xl border-2 ${contained ? 'p-3' : 'p-4 sm:p-5'} ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                : 'bg-rose-50 border-rose-600 text-rose-950'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {isCorrect ? (
                <div
                  ref={foodPreviewRef}
                  className="px-2.5 py-2 rounded-2xl bg-white border-2 border-emerald-600/40 shadow-sm flex items-center justify-center gap-1 shrink-0"
                >
                  {Array.from({ length: earnedCount }).map((_, i) => (
                    <FoodIllustration
                      key={i}
                      type={chest.food}
                      className={contained ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'}
                    />
                  ))}
                </div>
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-rose-100 border-2 border-rose-400 flex items-center justify-center shrink-0">
                  <XCircle className="w-7 h-7 text-rose-600" />
                </div>
              )}

              <div className="flex-1 text-center sm:text-left">
                <p
                  className={`font-display font-bold leading-tight mb-1 ${
                    contained ? 'text-base' : 'text-lg sm:text-xl'
                  }`}
                >
                  {isCorrect
                    ? 'BENAR! KAMU MENDAPATKAN MAKANAN!'
                    : timedOut
                    ? 'WAKTU HABIS! TIDAK DAPAT MAKANAN!'
                    : 'SALAH! TIDAK DAPAT MAKANAN!'}
                </p>

                {isCorrect && (
                  <p className="text-xs sm:text-sm font-bold text-emerald-800 mb-1 tabular-nums">
                    {earnedCount === 3
                      ? `Super Cepat! +${earnedCount} ${foodMeta.name} (+${earnedCount} Poin)`
                      : earnedCount === 2
                      ? `Cepat! +${earnedCount} ${foodMeta.name} (+${earnedCount} Poin)`
                      : `Tepat Waktu! +1 ${foodMeta.name} (+1 Poin)`}
                  </p>
                )}

                <p className="text-xs opacity-90 leading-relaxed">
                  <strong>Penjelasan:</strong> {chest.question.explanation}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onPointerDown={continueTapHandlers.onPointerDown}
                onPointerUp={continueTapHandlers.onPointerUp}
                onPointerCancel={continueTapHandlers.onPointerCancel}
                onClick={continueTapHandlers.onClick}
                className={`w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-2xl font-display ${
                  contained ? 'text-xs sm:text-sm' : 'text-base sm:text-lg'
                } font-bold border-b-4 shadow-md cursor-pointer active:scale-95 touch-manipulation transition-transform ${
                  isKbControlled ? 'ring-3 ring-emerald-500/45' : ''
                } ${
                  isCorrect
                    ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-700'
                    : 'bg-stone-800 hover:bg-stone-700 text-white border-stone-950'
                }`}
              >
                {isKbControlled
                  ? isCorrect
                    ? `KETUK / ${actionKeyLabel} · MASUKKAN`
                    : `KETUK / ${actionKeyLabel} · LANJUT`
                  : isCorrect
                  ? 'MASUKKAN KE KERANJANG'
                  : 'LANJUTKAN PETUALANGAN'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
