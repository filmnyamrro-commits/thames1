import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Maximize2, Minimize2, PackageOpen, Pause, Utensils, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_FOODS, LEVEL_CONFIGS, shuffleArray } from '../data/questions';
import { DifficultyLevel, FoodType, ForestChest, PlayerProfile, Question } from '../types/game';
import { IDLE_TIMEOUT_MS, useIdleTimer } from '../hooks/useIdleTimer';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';
import { AdventurerSprite } from './AdventurerSprite';
import { AvatarIllustration } from './AvatarIllustrations';
import { BasketIllustration, FoodIllustration } from './FoodIllustrations';
import { BerryBushes } from './BerryBushes';
import { ConfirmExitMenuModal } from './ConfirmExitMenuModal';
import { ForestFrog, getAnimalsForLevel } from './ForestFrog';
import { HollowTree } from './HollowTree';
import { LevelParticles } from './LevelParticles';
import { MusicalMushrooms } from './MusicalMushrooms';
import { PauseModal } from './PauseModal';
import { QuestionModal } from './QuestionModal';
import { SquirrelTutorModal } from './SquirrelTutorModal';
import { TreasureChest } from './TreasureChest';

interface ForestGameProps {
  profile: PlayerProfile;
  level: DifficultyLevel;
  questions: Question[];
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onExitToMenu: () => void;
  onRestartGame: () => void;
  onGameComplete: (
    collectedFoods: FoodType[],
    correctCount: number,
    wrongCount: number,
    cheated: boolean,
    fainted?: boolean
  ) => void;
}

interface FlyingFoodState {
  id: number;
  food: FoodType;
  count: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

// 10 semi-tucked scenic coordinates nestled near bushes, roots, and forest edges
const CHEST_COORDINATES: Array<{ x: number; y: number }> = [
  { x: 11, y: 27 },
  { x: 31, y: 19 },
  { x: 67, y: 21 },
  { x: 89, y: 28 },
  { x: 18, y: 55 },
  { x: 47, y: 39 },
  { x: 81, y: 51 },
  { x: 12, y: 80 },
  { x: 54, y: 76 },
  { x: 86, y: 81 },
];

export const ForestGame: React.FC<ForestGameProps> = ({
  profile,
  level,
  questions,
  isMuted,
  onToggleMute,
  isFullscreen = false,
  onToggleFullscreen,
  onExitToMenu,
  onRestartGame,
  onGameComplete,
}) => {
  const levelConfig = LEVEL_CONFIGS[level];

  const [chests, setChests] = useState<ForestChest[]>(() => {
    const shuffledFoods = shuffleArray(ALL_FOODS);
    return CHEST_COORDINATES.map((pos, idx) => ({
      index: idx,
      xPercent: pos.x,
      yPercent: pos.y,
      food: shuffledFoods[idx % shuffledFoods.length],
      earnedCount: 0,
      question: questions[idx],
      status: 'closed',
    }));
  });

  const [activeChestIndex, setActiveChestIndex] = useState<number | null>(null);
  const [modalChestIndex, setModalChestIndex] = useState<number | null>(null);
  const [adventurerPos, setAdventurerPos] = useState<{ x: number; y: number }>({
    x: 50,
    y: 62,
  });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  const [collectedFoods, setCollectedFoods] = useState<FoodType[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [hunger, setHunger] = useState(70);
  const [basketBouncing, setBasketBouncing] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [isSadResult, setIsSadResult] = useState(false);
  const [isFainted, setIsFainted] = useState(false);
  const [isDancing, setIsDancing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmExit, setShowConfirmExit] = useState(false);
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);
  const [showSquirrelTutor, setShowSquirrelTutor] = useState(false);
  const [flyingFood, setFlyingFood] = useState<FlyingFoodState | null>(null);
  const [flyingBerries, setFlyingBerries] = useState<FlyingFoodState[]>([]);
  const [tapRipples, setTapRipples] = useState<Array<{ id: number; xPercent: number; yPercent: number }>>([]);
  const [bgFailed, setBgFailed] = useState(false);

  const basketRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageBoxRef = useRef<HTMLDivElement | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});
  const collectedFoodsRef = useRef<FoodType[]>([]);
  const cheatedRef = useRef(false);
  const openTimerRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const moveTimerRef = useRef<number | null>(null);
  const danceTimerRef = useRef<number | null>(null);
  const konamiBufferRef = useRef<string[]>([]);
  const pendingTutorCompletionRef = useRef<{
    updatedChests: ForestChest[];
    nextFoods: FoodType[];
    nextCorrect: number;
    nextWrong: number;
  } | null>(null);

  const canCheckIdle =
    modalChestIndex === null &&
    activeChestIndex === null &&
    !isPaused &&
    !showConfirmExit &&
    !showSquirrelTutor &&
    !isCelebrating &&
    !isSadResult &&
    !isFainted &&
    flyingFood === null &&
    chests.some((c) => c.status === 'closed');

  const { isIdle, dismissIdle } = useIdleTimer(canCheckIdle, IDLE_TIMEOUT_MS, () => {
    soundFX.playIdleReminder();
  });

  const isHungry = hunger < 60;
  const isVeryHungry = hunger < 35;

  // Periodic stomach growl audio when the character is hungry in the forest
  useEffect(() => {
    if (
      !isHungry ||
      isFainted ||
      isPaused ||
      showConfirmExit ||
      showSquirrelTutor ||
      modalChestIndex !== null ||
      activeChestIndex !== null ||
      isCelebrating ||
      isSadResult ||
      chests.every((c) => c.status !== 'closed')
    ) {
      return;
    }
    const intervalMs = isVeryHungry ? 7500 : 11500;
    const growlId = window.setInterval(() => {
      soundFX.playStomachGrowl(isVeryHungry);
    }, intervalMs);
    return () => window.clearInterval(growlId);
  }, [
    isHungry,
    isVeryHungry,
    isFainted,
    isPaused,
    showConfirmExit,
    showSquirrelTutor,
    modalChestIndex,
    activeChestIndex,
    isCelebrating,
    isSadResult,
    chests,
  ]);

  // Periodic level-specific ambient atmosphere sound effect during active exploration
  useEffect(() => {
    if (
      isFainted ||
      isPaused ||
      showConfirmExit ||
      showSquirrelTutor ||
      modalChestIndex !== null ||
      isCelebrating ||
      isSadResult
    ) {
      return;
    }
    const ambientIntervalMs =
      level === 'impossible' ? 8500 : level === 'extreme' ? 9000 : 10500;
    const ambientId = window.setInterval(() => {
      soundFX.playLevelAmbient(level);
    }, ambientIntervalMs);
    return () => window.clearInterval(ambientId);
  }, [
    level,
    isFainted,
    isPaused,
    showConfirmExit,
    showSquirrelTutor,
    modalChestIndex,
    isCelebrating,
    isSadResult,
  ]);

  // Clean up any pending timers on unmount
  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
      if (moveTimerRef.current) window.clearTimeout(moveTimerRef.current);
      if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
    };
  }, []);

  // Arrow-key movement + Konami arrow code (↑ ↑ ↓ ↓ ← → ← →) dance trigger
  useEffect(() => {
    const KONAMI_ARROWS = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
    ];
    const STEP = 3.5;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        modalChestIndex !== null ||
        activeChestIndex !== null ||
        isPaused ||
        showConfirmExit ||
        showSquirrelTutor ||
        isCelebrating ||
        isSadResult ||
        isFainted
      ) {
        return;
      }

      if (
        e.key !== 'ArrowUp' &&
        e.key !== 'ArrowDown' &&
        e.key !== 'ArrowLeft' &&
        e.key !== 'ArrowRight'
      ) {
        return;
      }

      e.preventDefault();

      // Move character slightly in the forest
      if (e.key === 'ArrowLeft') setFacingLeft(true);
      if (e.key === 'ArrowRight') setFacingLeft(false);

      setAdventurerPos((prev) => {
        let nextX = prev.x;
        let nextY = prev.y;
        if (e.key === 'ArrowLeft') nextX -= STEP;
        if (e.key === 'ArrowRight') nextX += STEP;
        if (e.key === 'ArrowUp') nextY -= STEP;
        if (e.key === 'ArrowDown') nextY += STEP;
        return {
          x: Math.max(6, Math.min(94, nextX)),
          y: Math.max(18, Math.min(88, nextY)),
        };
      });

      setIsMoving(true);
      if (moveTimerRef.current) window.clearTimeout(moveTimerRef.current);
      moveTimerRef.current = window.setTimeout(() => {
        setIsMoving(false);
      }, 180);

      // Track Konami arrow sequence
      const nextBuf = [...konamiBufferRef.current, e.key].slice(-KONAMI_ARROWS.length);
      konamiBufferRef.current = nextBuf;

      if (
        nextBuf.length === KONAMI_ARROWS.length &&
        nextBuf.every((key, idx) => key === KONAMI_ARROWS[idx])
      ) {
        konamiBufferRef.current = [];
        setIsDancing(true);
        soundFX.playDanceParty();
        if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
        danceTimerRef.current = window.setTimeout(() => {
          setIsDancing(false);
        }, 4500);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    modalChestIndex,
    activeChestIndex,
    isPaused,
    showConfirmExit,
    showSquirrelTutor,
    isCelebrating,
    isSadResult,
    isFainted,
  ]);

  const openedCount = chests.filter((c) => c.status !== 'closed').length;

  const handleChestClick = (chest: ForestChest) => {
    if (
      chest.status !== 'closed' ||
      activeChestIndex !== null ||
      modalChestIndex !== null ||
      isPaused ||
      showConfirmExit ||
      showSquirrelTutor ||
      isFainted ||
      flyingFood !== null
    ) {
      return;
    }

    soundFX.playChestOpen();
    setActiveChestIndex(chest.index);

    // Move adventurer sprite smoothly beside the selected chest
    setFacingLeft(chest.xPercent < adventurerPos.x);
    setIsMoving(true);
    const offsetX = chest.xPercent > 50 ? chest.xPercent - 7 : chest.xPercent + 7;
    setAdventurerPos({
      x: Math.max(8, Math.min(92, offsetX)),
      y: Math.min(88, chest.yPercent + 5),
    });

    openTimerRef.current = window.setTimeout(() => {
      setIsMoving(false);
      setModalChestIndex(chest.index);
    }, 280);
  };

  const handleStageGroundTap = (
    e: React.PointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>
  ) => {
    if (
      modalChestIndex !== null ||
      activeChestIndex !== null ||
      isPaused ||
      showConfirmExit ||
      showSquirrelTutor ||
      isCelebrating ||
      isSadResult ||
      isFainted ||
      flyingFood !== null
    ) {
      return;
    }

    const box = stageBoxRef.current?.getBoundingClientRect();
    if (!box || box.width === 0 || box.height === 0) return;

    dismissIdle();
    const rawX = ((e.clientX - box.left) / box.width) * 100;
    const rawY = ((e.clientY - box.top) / box.height) * 100;
    const nextX = Math.max(7, Math.min(93, rawX));
    const nextY = Math.max(18, Math.min(88, rawY));

    const rippleId = Date.now() + Math.random();
    setTapRipples((prev) => [...prev.slice(-4), { id: rippleId, xPercent: nextX, yPercent: nextY }]);
    window.setTimeout(() => {
      setTapRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 440);

    soundFX.playFootstep();
    setFacingLeft(nextX < adventurerPos.x);
    setAdventurerPos({ x: nextX, y: nextY });
    setIsMoving(true);
    if (moveTimerRef.current) window.clearTimeout(moveTimerRef.current);
    moveTimerRef.current = window.setTimeout(() => {
      setIsMoving(false);
    }, 280);
  };

  const stageGroundTapHandlers = createInstantTapHandlers<HTMLDivElement>(
    lastTapMapRef.current,
    'solo-ground',
    handleStageGroundTap,
    { stopPropagation: false }
  );

  const checkAllCompleted = useCallback(
    (
      updatedChests: ForestChest[],
      nextFoods: FoodType[],
      nextCorrect: number,
      nextWrong: number,
      delayMs: number
    ) => {
      const remaining = updatedChests.filter((c) => c.status === 'closed').length;
      if (remaining === 0) {
        const isPerfect = nextCorrect === updatedChests.length && nextWrong === 0;
        const isLowFood = nextFoods.length < 5;
        if (isPerfect) {
          setIsCelebrating(true);
        } else if (isLowFood) {
          setIsSadResult(true);
        }
        finishTimerRef.current = window.setTimeout(
          () => {
            onGameComplete(nextFoods, nextCorrect, nextWrong, cheatedRef.current);
          },
          isPerfect ? Math.max(delayMs, 1400) : isLowFood ? Math.max(delayMs, 1200) : delayMs
        );
      }
    },
    [onGameComplete]
  );

  const handlePickBerry = useCallback(
    (originRect: DOMRect | null) => {
      if (
        modalChestIndex !== null ||
        activeChestIndex !== null ||
        isPaused ||
        showConfirmExit ||
        showSquirrelTutor ||
        isCelebrating ||
        isSadResult ||
        isFainted ||
        chests.every((c) => c.status !== 'closed')
      ) {
        return;
      }

      cheatedRef.current = true;
      const nextFoods: FoodType[] = [...collectedFoodsRef.current, 'beri'];
      collectedFoodsRef.current = nextFoods;
      setCollectedFoods(nextFoods);

      setBasketBouncing(true);
      window.setTimeout(() => setBasketBouncing(false), 450);

      const basketRect = basketRef.current?.getBoundingClientRect();
      if (basketRect && originRect) {
        const berryId = Date.now() + Math.random();
        setFlyingBerries((prev) => [
          ...prev.slice(-6),
          {
            id: berryId,
            food: 'beri',
            count: 1,
            startX: originRect.left + originRect.width / 2,
            startY: originRect.top + originRect.height / 2,
            endX: basketRect.left + basketRect.width / 2,
            endY: basketRect.top + basketRect.height / 2,
          },
        ]);

        window.setTimeout(() => {
          setFlyingBerries((prev) => prev.filter((item) => item.id !== berryId));
        }, 460);
      }
    },
    [
      modalChestIndex,
      activeChestIndex,
      isPaused,
      showConfirmExit,
      showSquirrelTutor,
      isCelebrating,
      isSadResult,
      isFainted,
      chests,
    ]
  );

  const handleResolveQuestion = (
    won: boolean,
    earnedCount: number,
    originRect: DOMRect | null
  ) => {
    if (modalChestIndex === null) return;
    const resolvedIndex = modalChestIndex;
    const chestFood = chests[resolvedIndex].food;

    const updatedChests = chests.map((c) =>
      c.index === resolvedIndex
        ? {
            ...c,
            status: won ? ('won' as const) : ('missed' as const),
            earnedCount: won ? earnedCount : 0,
          }
        : c
    );
    setChests(updatedChests);
    setModalChestIndex(null);
    setActiveChestIndex(null);

    if (won && earnedCount > 0) {
      const gainedFruits = Array.from({ length: earnedCount }, () => chestFood);
      const nextCorrect = correctCount + 1;
      setConsecutiveWrong(0);
      setCorrectCount((prev) => prev + 1);
      setHunger((prev) => Math.min(100, prev + 15));

      // Trigger flying food-to-basket animation
      const basketRect = basketRef.current?.getBoundingClientRect();
      if (basketRect) {
        const startX = originRect
          ? originRect.left + originRect.width / 2
          : window.innerWidth / 2;
        const startY = originRect
          ? originRect.top + originRect.height / 2
          : window.innerHeight / 2;
        const endX = basketRect.left + basketRect.width / 2;
        const endY = basketRect.top + basketRect.height / 2;

        setFlyingFood({
          id: Date.now(),
          food: chestFood,
          count: earnedCount,
          startX,
          startY,
          endX,
          endY,
        });

        window.setTimeout(() => {
          soundFX.playBasketDrop();
          const updatedFoods = [...collectedFoodsRef.current, ...gainedFruits];
          collectedFoodsRef.current = updatedFoods;
          setCollectedFoods(updatedFoods);
          setFlyingFood(null);
          setBasketBouncing(true);
          window.setTimeout(() => setBasketBouncing(false), 550);
          checkAllCompleted(updatedChests, updatedFoods, nextCorrect, wrongCount, 650);
        }, 580);
      } else {
        const updatedFoods = [...collectedFoodsRef.current, ...gainedFruits];
        collectedFoodsRef.current = updatedFoods;
        setCollectedFoods(updatedFoods);
        checkAllCompleted(updatedChests, updatedFoods, nextCorrect, wrongCount, 400);
      }
    } else {
      const nextWrong = wrongCount + 1;
      const nextHunger = Math.max(0, hunger - 15);
      const remainingAfter = updatedChests.filter((c) => c.status === 'closed').length;
      setWrongCount((prev) => prev + 1);
      setHunger(nextHunger);

      if (nextHunger <= 0) {
        setConsecutiveWrong(0);
        setIsFainted(true);
        soundFX.playFaint();
        finishTimerRef.current = window.setTimeout(() => {
          onGameComplete(
            collectedFoodsRef.current,
            correctCount,
            nextWrong,
            cheatedRef.current,
            true
          );
        }, 1900);
        return;
      }

      const nextStreak = consecutiveWrong + 1;
      if (nextStreak >= 3) {
        setConsecutiveWrong(0);
        setShowSquirrelTutor(true);
        if (remainingAfter === 0) {
          pendingTutorCompletionRef.current = {
            updatedChests,
            nextFoods: collectedFoodsRef.current,
            nextCorrect: correctCount,
            nextWrong,
          };
        }
        return;
      }

      setConsecutiveWrong(nextStreak);
      if (remainingAfter > 0 && nextHunger < 60) {
        soundFX.playStomachGrowl(nextHunger < 35);
      }
      checkAllCompleted(updatedChests, collectedFoodsRef.current, correctCount, nextWrong, 450);
    }
  };

  const activeModalChest =
    modalChestIndex !== null ? chests[modalChestIndex] : null;

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="relative h-dvh min-h-[520px] w-full flex flex-col bg-emerald-950 overflow-hidden select-none"
    >
      {/* Compact Top HUD */}
      <header className="relative z-30 w-full bg-amber-50/95 backdrop-blur-sm border-b-4 border-amber-900/80 shadow-md px-3 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {/* Left Controls */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                soundFX.playButtonClick();
                setShowConfirmExit(true);
              }}
              aria-label="Kembali ke menu utama"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold text-xs sm:text-sm border-b-2 border-amber-700/60 cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playButtonClick();
                setIsPaused(true);
              }}
              aria-label="Jeda permainan"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-amber-100 text-amber-950 font-bold text-xs sm:text-sm border border-amber-900/25 border-b-2 border-b-amber-900/35 cursor-pointer transition-transform active:scale-95 whitespace-nowrap shrink-0"
            >
              <Pause className="w-4 h-4" />
              <span className="hidden sm:inline">Pause</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
              className="p-2 rounded-xl bg-white hover:bg-amber-100 text-stone-800 border border-amber-900/20 cursor-pointer transition-colors shrink-0"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600" />
              ) : (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700" />
              )}
            </button>

            {onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh untuk proyektor'}
                title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh Proyektor'}
                className="p-2 rounded-xl bg-white hover:bg-amber-100 text-stone-800 border border-amber-900/20 cursor-pointer transition-colors shrink-0"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5 text-amber-800" />
                ) : (
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-800" />
                )}
              </button>
            )}

            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-white border border-amber-900/20 min-w-0">
              <AvatarIllustration avatarId={profile.avatarId} className="w-7 h-7 shrink-0" />
              <div className="leading-tight min-w-0">
                <p className="text-xs font-bold text-stone-900 truncate max-w-[110px]">
                  {profile.name}
                </p>
                <p className="text-[10px] font-semibold text-emerald-800 whitespace-nowrap">
                  Kelas {profile.grade} · {levelConfig.id.toUpperCase()}
                </p>
              </div>
            </div>
          </div>

          {/* Right HUD Counters: Hunger Bar, Chests & Food Basket */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 shrink-0">
            {/* Hunger Bar (Bar Kelaparan) */}
            <div
              role="status"
              aria-label={`Tingkat kelaparan: ${hunger} persen`}
              className={`flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border-2 shadow-sm ${
                hunger < 35
                  ? 'border-rose-500/70'
                  : hunger < 60
                  ? 'border-amber-500/70'
                  : 'border-amber-900/20'
              }`}
            >
              <Utensils
                className={`w-4 h-4 shrink-0 ${
                  hunger < 35
                    ? 'text-rose-600'
                    : hunger < 60
                    ? 'text-amber-600'
                    : 'text-emerald-700'
                }`}
              />
              <div className="leading-tight">
                <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs font-bold mb-1">
                  <span className="text-stone-600">Kelaparan</span>
                  <span
                    className={`tabular-nums ${
                      hunger < 35
                        ? 'text-rose-600'
                        : hunger < 60
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {hunger < 35 ? 'Lapar!' : hunger < 60 ? 'Agak Lapar' : 'Kenyang'} ({hunger}%)
                  </span>
                </div>
                <div className="w-24 sm:w-32 h-2.5 rounded-full bg-stone-200 overflow-hidden border border-stone-300">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      hunger < 35
                        ? 'bg-rose-500'
                        : hunger < 60
                        ? 'bg-amber-400'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${hunger}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Chest Progress */}
            <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border-2 border-amber-900/20 shadow-sm">
              <PackageOpen className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0" />
              <div className="leading-tight">
                <p className="text-[10px] sm:text-xs font-bold text-stone-500">Kotak Dibuka</p>
                <p className="font-mono text-sm sm:text-base font-bold text-stone-900 tabular-nums">
                  {openedCount} / {chests.length}
                </p>
              </div>
            </div>

            {/* Food Basket Target */}
            <div
              ref={basketRef}
              className={`flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-xl bg-emerald-50 border-2 border-emerald-700/40 shadow-sm ${
                basketBouncing ? 'animate-basket-bounce' : ''
              }`}
            >
              <BasketIllustration
                foodCount={collectedFoods.length}
                className="w-8 h-8 sm:w-10 sm:h-10 shrink-0"
              />
              <div className="leading-tight">
                <p className="text-[10px] sm:text-xs font-bold text-emerald-800">
                  Buah (1 Buah = 1 Poin)
                </p>
                <p className="font-mono text-sm sm:text-lg font-bold text-emerald-950 tabular-nums">
                  {collectedFoods.length} Buah · {collectedFoods.length} Poin
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Forest Stage */}
      <main ref={stageRef} className="relative flex-1 w-full overflow-hidden touch-none">
        {/* Forest Backdrop Image + Fallback */}
        {!bgFailed ? (
          <img
            src={levelConfig.backdropUrl}
            alt={`Pemandangan hutan ${levelConfig.subtitle}`}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setBgFailed(true)}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-emerald-600 via-emerald-800 to-emerald-950"
          />
        )}

        {/* Subtle Atmospheric Tint */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-b ${levelConfig.themeTint} pointer-events-none`}
        />

        {/* Ambient Forest Particles per Difficulty Level */}
        <LevelParticles level={level} />

        {/* 10 Scattered Treasure Chests & Background Interactive Props */}
        <div
          ref={stageBoxRef}
          onPointerDown={stageGroundTapHandlers.onPointerDown}
          onClick={stageGroundTapHandlers.onClick}
          className="relative z-10 w-full h-full max-w-6xl mx-auto touch-none"
        >
          {/* Visual Touch Tap Ripples for Projector Screen Feedback */}
          {tapRipples.map((r) => (
            <span
              key={r.id}
              aria-hidden="true"
              className="pointer-events-none absolute z-25 w-12 h-12 rounded-full border-3 border-amber-300 bg-amber-300/25 animate-tap-ripple"
              style={{ left: `${r.xPercent}%`, top: `${r.yPercent}%` }}
            />
          ))}
          {/* Interactive Musical Background Mushrooms */}
          <MusicalMushrooms level={level} />

          {/* Interactive Berry Bushes */}
          <BerryBushes
            level={level}
            disabled={
              modalChestIndex !== null ||
              activeChestIndex !== null ||
              isPaused ||
              showConfirmExit ||
              isCelebrating ||
              isSadResult ||
              isFainted ||
              openedCount >= chests.length
            }
            onPickBerry={handlePickBerry}
          />

          {chests.map((chest) => (
            <div
              key={chest.index}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              style={{
                left: `${chest.xPercent}%`,
                top: `${chest.yPercent}%`,
              }}
            >
              <TreasureChest
                index={chest.index}
                level={level}
                status={chest.status}
                food={chest.food}
                earnedCount={chest.earnedCount}
                isActive={activeChestIndex === chest.index}
                onClick={() => handleChestClick(chest)}
              />
            </div>
          ))}

          {/* Interactive Tree with Empty Hollow */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ left: '68%', top: '61%' }}
          >
            <HollowTree level={level} />
          </div>

          {/* Hopping Forest Animals */}
          {getAnimalsForLevel(level).map((animal, idx) => {
            const spawns = [
              { x: 35, y: 76, hop: 1250 },
              { x: 65, y: 75, hop: 1480 },
              { x: 49, y: 57, hop: 1720 },
            ];
            const spot = spawns[idx % spawns.length];
            return (
              <ForestFrog
                key={`${level}-${animal}-${idx}`}
                animal={animal}
                initialX={spot.x}
                initialY={spot.y}
                hopIntervalMs={spot.hop}
                instanceId={`solo-${level}-${idx}`}
                paused={
                  modalChestIndex !== null ||
                  isPaused ||
                  showConfirmExit ||
                  showSquirrelTutor ||
                  isCelebrating ||
                  isSadResult ||
                  isFainted
                }
              />
            );
          })}

          {/* Walking Adventurer Character */}
          <AdventurerSprite
            xPercent={adventurerPos.x}
            yPercent={adventurerPos.y}
            facingLeft={facingLeft}
            isMoving={isMoving}
            isCelebrating={isCelebrating}
            isImpatient={isIdle}
            isSad={isSadResult}
            isDancing={isDancing}
            isHungry={hunger < 60}
            isVeryHungry={hunger < 35}
            isFainted={isFainted}
            onDismissImpatient={() => {
              soundFX.playButtonClick();
              dismissIdle();
            }}
            avatarId={profile.avatarId}
          />
        </div>

        {/* Bottom Prompt Helper Bar */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 z-20 px-4 w-full max-w-md text-center">
          <div
            className={`inline-block px-4 py-2 rounded-2xl border-2 shadow-md text-xs sm:text-sm font-bold ${
              isFainted
                ? 'bg-rose-100 border-rose-700 text-rose-950'
                : 'bg-amber-50/90 border-amber-900/50 text-amber-950'
            }`}
          >
            {isFainted
              ? 'Yah! Kelaparan 0% — Karakter pingsan! Permainan berakhir...'
              : isCelebrating
              ? 'NILAI SEMPURNA! Semua jawaban benar!'
              : isDancing
              ? 'Asyik! Petualang sedang menari gembira!'
              : isSadResult
              ? 'Yah, makanan yang terkumpul masih sedikit...'
              : openedCount < chests.length
              ? 'Cari dan ketuk kotak harta karun, atau ketuk tanah untuk berjalan!'
              : 'Semua kotak sudah dibuka! Menghitung hasil petualangan...'}
          </div>
        </div>
      </main>

      {/* Flying Food Animation into Basket */}
      <AnimatePresence>
        {flyingFood && (
          <motion.div
            key={flyingFood.id}
            initial={{
              position: 'fixed',
              left: flyingFood.startX - 32,
              top: flyingFood.startY - 32,
              scale: 1.35,
              opacity: 1,
              zIndex: 60,
            }}
            animate={{
              left: flyingFood.endX - 24,
              top: flyingFood.endY - 24,
              scale: 0.65,
              opacity: 0.95,
            }}
            exit={{ opacity: 0, scale: 0.3 }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none flex items-center -space-x-4 drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)]"
          >
            {Array.from({ length: flyingFood.count }).map((_, i) => (
              <FoodIllustration key={i} type={flyingFood.food} className="w-14 h-14" />
            ))}
          </motion.div>
        )}

        {flyingBerries.map((berry) => (
          <motion.div
            key={berry.id}
            initial={{
              position: 'fixed',
              left: berry.startX - 18,
              top: berry.startY - 18,
              scale: 1.15,
              opacity: 1,
              zIndex: 55,
            }}
            animate={{
              left: berry.endX - 18,
              top: berry.endY - 18,
              scale: 0.6,
              opacity: 0.9,
            }}
            exit={{ opacity: 0, scale: 0.25 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
          >
            <FoodIllustration type="beri" className="w-9 h-9" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Question Pop-up Modal */}
      {activeModalChest && (
        <QuestionModal
          chest={activeModalChest}
          timeLimitSeconds={levelConfig.timeLimitSeconds}
          paused={isPaused || showConfirmExit || showSquirrelTutor}
          onResolve={handleResolveQuestion}
        />
      )}

      {/* Wise Squirrel Tutor Modal on 3 Consecutive Wrong Answers */}
      {showSquirrelTutor && (
        <SquirrelTutorModal
          level={level}
          onClose={() => {
            setShowSquirrelTutor(false);
            const pending = pendingTutorCompletionRef.current;
            if (pending) {
              pendingTutorCompletionRef.current = null;
              checkAllCompleted(
                pending.updatedChests,
                pending.nextFoods,
                pending.nextCorrect,
                pending.nextWrong,
                350
              );
            } else if (hunger < 60) {
              soundFX.playStomachGrowl(hunger < 35);
            }
          }}
        />
      )}

      {/* Pause Modal */}
      {isPaused && (
        <PauseModal
          suspendedByConfirm={showConfirmExit}
          onResume={() => setIsPaused(false)}
          onRestart={() => {
            setIsPaused(false);
            soundFX.setTimerUrgent(false);
            soundFX.setMusicMode('forest');
            onRestartGame();
          }}
          onRequestExitMenu={() => setShowConfirmExit(true)}
        />
      )}

      {/* Confirmation Modal Before Returning to Main Menu */}
      {showConfirmExit && (
        <ConfirmExitMenuModal
          onConfirm={() => {
            setShowConfirmExit(false);
            setIsPaused(false);
            onExitToMenu();
          }}
          onCancel={() => setShowConfirmExit(false)}
        />
      )}
    </div>
  );
};
