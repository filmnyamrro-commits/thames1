import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Keyboard,
  MousePointerClick,
  PackageOpen,
  Pause,
  Users,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_FOODS, LEVEL_CONFIGS, shuffleArray } from '../data/questions';
import { DifficultyLevel, FoodType, ForestChest, PlayerProfile, Question } from '../types/game';
import { soundFX } from '../utils/sound';
import { AdventurerSprite } from './AdventurerSprite';
import { AvatarIllustration } from './AvatarIllustrations';
import { BerryBushes } from './BerryBushes';
import { ConfirmExitMenuModal } from './ConfirmExitMenuModal';
import { DualProfileModal } from './DualProfileModal';
import { BasketIllustration, FoodIllustration } from './FoodIllustrations';
import { ForestFrog } from './ForestFrog';
import { HollowTree } from './HollowTree';
import { MusicalMushrooms } from './MusicalMushrooms';
import { PauseModal } from './PauseModal';
import { QuestionModal } from './QuestionModal';
import { TreasureChest } from './TreasureChest';

interface PlayerRunResult {
  foods: FoodType[];
  correct: number;
  wrong: number;
  cheated: boolean;
}

interface MultiplayerForestGameProps {
  profile1: PlayerProfile;
  profile2: PlayerProfile;
  level: DifficultyLevel;
  questions1: Question[];
  questions2: Question[];
  isMuted: boolean;
  onToggleMute: () => void;
  onUpdateDualProfiles: (updated1: PlayerProfile, updated2: PlayerProfile) => void;
  onExitToMenu: () => void;
  onGameComplete: (p1: PlayerRunResult, p2: PlayerRunResult) => void;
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

const CHEST_COORDINATES: Array<{ x: number; y: number }> = [
  { x: 13, y: 27 },
  { x: 33, y: 20 },
  { x: 67, y: 21 },
  { x: 87, y: 28 },
  { x: 19, y: 55 },
  { x: 48, y: 39 },
  { x: 80, y: 51 },
  { x: 14, y: 79 },
  { x: 54, y: 76 },
  { x: 86, y: 80 },
];

function createInitialChests(questions: Question[]): ForestChest[] {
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
}

export const MultiplayerForestGame: React.FC<MultiplayerForestGameProps> = ({
  profile1,
  profile2,
  level,
  questions1,
  questions2,
  isMuted,
  onToggleMute,
  onUpdateDualProfiles,
  onExitToMenu,
  onGameComplete,
}) => {
  const levelConfig = LEVEL_CONFIGS[level];

  // Shared pause / modal controls
  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmExit, setShowConfirmExit] = useState(false);
  const [showDualAvatarModal, setShowDualAvatarModal] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  // Player 1 (Left - Keyboard WASD + Space)
  const [p1Chests, setP1Chests] = useState<ForestChest[]>(() => createInitialChests(questions1));
  const [p1Pos, setP1Pos] = useState<{ x: number; y: number }>({ x: 50, y: 62 });
  const [p1FacingLeft, setP1FacingLeft] = useState(false);
  const [p1IsMoving, setP1IsMoving] = useState(false);
  const [p1ActiveChestIdx, setP1ActiveChestIdx] = useState<number | null>(null);
  const [p1ModalChestIdx, setP1ModalChestIdx] = useState<number | null>(null);
  const [p1Foods, setP1Foods] = useState<FoodType[]>([]);
  const [p1Correct, setP1Correct] = useState(0);
  const [p1Wrong, setP1Wrong] = useState(0);
  const [p1Hunger, setP1Hunger] = useState(70);
  const [p1BasketBounce, setP1BasketBounce] = useState(false);
  const [p1FlyingFood, setP1FlyingFood] = useState<FlyingFoodState | null>(null);
  const [p1PromptMsg, setP1PromptMsg] = useState<string | null>(null);
  const [p1Done, setP1Done] = useState(false);

  // Player 2 (Right - Mouse)
  const [p2Chests, setP2Chests] = useState<ForestChest[]>(() => createInitialChests(questions2));
  const [p2Pos, setP2Pos] = useState<{ x: number; y: number }>({ x: 50, y: 62 });
  const [p2FacingLeft, setP2FacingLeft] = useState(false);
  const [p2IsMoving, setP2IsMoving] = useState(false);
  const [p2ActiveChestIdx, setP2ActiveChestIdx] = useState<number | null>(null);
  const [p2ModalChestIdx, setP2ModalChestIdx] = useState<number | null>(null);
  const [p2Foods, setP2Foods] = useState<FoodType[]>([]);
  const [p2Correct, setP2Correct] = useState(0);
  const [p2Wrong, setP2Wrong] = useState(0);
  const [p2Hunger, setP2Hunger] = useState(70);
  const [p2BasketBounce, setP2BasketBounce] = useState(false);
  const [p2FlyingFood, setP2FlyingFood] = useState<FlyingFoodState | null>(null);
  const [p2FlyingBerries, setP2FlyingBerries] = useState<FlyingFoodState[]>([]);
  const [p2Done, setP2Done] = useState(false);

  const p1BasketRef = useRef<HTMLDivElement | null>(null);
  const p2BasketRef = useRef<HTMLDivElement | null>(null);
  const p1PaneRef = useRef<HTMLDivElement | null>(null);
  const p2PaneRef = useRef<HTMLDivElement | null>(null);

  const p1FoodsRef = useRef<FoodType[]>([]);
  const p2FoodsRef = useRef<FoodType[]>([]);
  const p1ResultRef = useRef<PlayerRunResult | null>(null);
  const p2ResultRef = useRef<PlayerRunResult | null>(null);
  const p2CheatedRef = useRef(false);
  const completionTriggeredRef = useRef(false);

  const pressedKeysRef = useRef<Set<string>>(new Set());
  const p1PosRef = useRef<{ x: number; y: number }>({ x: 50, y: 62 });

  const globalPaused = isPaused || showConfirmExit || showDualAvatarModal;

  const p1OpenedCount = p1Chests.filter((c) => c.status !== 'closed').length;
  const p2OpenedCount = p2Chests.filter((c) => c.status !== 'closed').length;

  // Ambient particles shared lightly
  const ambientParticles = useMemo(
    () =>
      Array.from(
        { length: level === 'extreme' ? 12 : level === 'hard' ? 10 : 6 },
        (_, i) => ({
        id: i,
        left: `${10 + ((i * 15) % 82)}%`,
        top: `${12 + ((i * 19) % 72)}%`,
        delay: `${(i * 0.65).toFixed(2)}s`,
        duration: `${4 + (i % 3) * 1.4}s`,
      })),
    [level]
  );

  // Sync music mode when either player has an open question modal
  useEffect(() => {
    const anyModalOpen = p1ModalChestIdx !== null || p2ModalChestIdx !== null;
    soundFX.setMusicMode(anyModalOpen && !globalPaused ? 'timer' : 'forest');
    return () => {
      soundFX.setTimerUrgent(false);
      soundFX.setMusicMode('forest');
    };
  }, [p1ModalChestIdx, p2ModalChestIdx, globalPaused]);

  // Check if both players are done
  const tryFinalizeMatch = useCallback(() => {
    if (completionTriggeredRef.current) return;
    if (p1ResultRef.current && p2ResultRef.current) {
      completionTriggeredRef.current = true;
      const r1 = p1ResultRef.current;
      const r2 = p2ResultRef.current;
      window.setTimeout(() => {
        onGameComplete(r1, r2);
      }, 650);
    }
  }, [onGameComplete]);

  // Nearest closed chest to Player 1 for Space interaction
  const p1NearestChestIndex = useMemo(() => {
    let bestIdx: number | null = null;
    let bestDistSq = 16 * 16; // Generous 16% proximity radius
    for (const c of p1Chests) {
      if (c.status !== 'closed') continue;
      const dx = c.xPercent - p1Pos.x;
      const dy = c.yPercent - p1Pos.y;
      const dSq = dx * dx + dy * dy;
      if (dSq <= bestDistSq) {
        bestDistSq = dSq;
        bestIdx = c.index;
      }
    }
    return bestIdx;
  }, [p1Chests, p1Pos]);

  const handleOpenP1Chest = useCallback(
    (chest: ForestChest) => {
      if (
        chest.status !== 'closed' ||
        p1ActiveChestIdx !== null ||
        p1ModalChestIdx !== null ||
        globalPaused ||
        p1FlyingFood !== null ||
        p1Done
      ) {
        return;
      }
      soundFX.playChestOpen();
      setP1ActiveChestIdx(chest.index);
      setP1FacingLeft(chest.xPercent < p1PosRef.current.x);
      const offsetX = chest.xPercent > 50 ? chest.xPercent - 7 : chest.xPercent + 7;
      const targetPos = {
        x: Math.max(8, Math.min(92, offsetX)),
        y: Math.min(88, chest.yPercent + 5),
      };
      p1PosRef.current = targetPos;
      setP1Pos(targetPos);
      setP1IsMoving(false);

      window.setTimeout(() => {
        setP1ModalChestIdx(chest.index);
      }, 220);
    },
    [p1ActiveChestIdx, p1ModalChestIdx, globalPaused, p1FlyingFood, p1Done]
  );

  // Smooth 60fps WASD walking + Space interaction for Left Player (Player 1)
  useEffect(() => {
    const canWalk =
      !globalPaused &&
      p1ModalChestIdx === null &&
      p1ActiveChestIdx === null &&
      !p1Done &&
      p1FlyingFood === null;

    const handleKeyDown = (e: KeyboardEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === 'INPUT' || targetEl.tagName === 'TEXTAREA')
      ) {
        return;
      }

      if (!canWalk) return;

      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'a' || key === 's' || key === 'd') {
        e.preventDefault();
        pressedKeysRef.current.add(key);
        return;
      }

      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        if (p1NearestChestIndex !== null) {
          const targetChest = p1Chests[p1NearestChestIndex];
          if (targetChest && targetChest.status === 'closed') {
            pressedKeysRef.current.clear();
            handleOpenP1Chest(targetChest);
          }
        } else {
          setP1PromptMsg('Dekati kotak dengan WASD dulu, lalu tekan SPACE!');
          window.setTimeout(() => {
            setP1PromptMsg(null);
          }, 1600);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'a' || key === 's' || key === 'd') {
        pressedKeysRef.current.delete(key);
      }
    };

    const handleBlur = () => {
      pressedKeysRef.current.clear();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    if (!canWalk) {
      pressedKeysRef.current.clear();
      setP1IsMoving(false);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        window.removeEventListener('blur', handleBlur);
      };
    }

    let rafId = 0;
    let lastTime = performance.now();
    const SPEED = 42; // % per second

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const keys = pressedKeysRef.current;
      let dx = 0;
      let dy = 0;
      if (keys.has('a')) dx -= 1;
      if (keys.has('d')) dx += 1;
      if (keys.has('w')) dy -= 1;
      if (keys.has('s')) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        const nx = (dx / len) * SPEED * dt;
        const ny = (dy / len) * SPEED * dt;

        if (dx < 0) setP1FacingLeft(true);
        if (dx > 0) setP1FacingLeft(false);

        const nextPos = {
          x: Math.max(6, Math.min(94, p1PosRef.current.x + nx)),
          y: Math.max(18, Math.min(88, p1PosRef.current.y + ny)),
        };
        p1PosRef.current = nextPos;
        setP1Pos(nextPos);
        setP1IsMoving(true);
      } else {
        setP1IsMoving(false);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [
    globalPaused,
    p1ModalChestIdx,
    p1ActiveChestIdx,
    p1Done,
    p1FlyingFood,
    p1NearestChestIndex,
    p1Chests,
    handleOpenP1Chest,
  ]);

  const handleResolveP1Question = (
    won: boolean,
    earnedCount: number,
    originRect: DOMRect | null
  ) => {
    if (p1ModalChestIdx === null) return;
    const resolvedIdx = p1ModalChestIdx;
    const chestFood = p1Chests[resolvedIdx].food;

    const updatedChests = p1Chests.map((c) =>
      c.index === resolvedIdx
        ? {
            ...c,
            status: won ? ('won' as const) : ('missed' as const),
            earnedCount: won ? earnedCount : 0,
          }
        : c
    );
    setP1Chests(updatedChests);
    setP1ModalChestIdx(null);
    setP1ActiveChestIdx(null);

    const remaining = updatedChests.filter((c) => c.status === 'closed').length;

    if (won && earnedCount > 0) {
      const gainedFruits = Array.from({ length: earnedCount }, () => chestFood);
      const nextCorrect = p1Correct + 1;
      setP1Correct(nextCorrect);
      setP1Hunger((prev) => Math.min(100, prev + 15));

      const basketRect = p1BasketRef.current?.getBoundingClientRect();
      const paneRect = p1PaneRef.current?.getBoundingClientRect();
      if (basketRect) {
        const startX = originRect
          ? originRect.left + originRect.width / 2
          : paneRect
          ? paneRect.left + paneRect.width / 2
          : window.innerWidth * 0.25;
        const startY = originRect
          ? originRect.top + originRect.height / 2
          : window.innerHeight / 2;

        setP1FlyingFood({
          id: Date.now(),
          food: chestFood,
          count: earnedCount,
          startX,
          startY,
          endX: basketRect.left + basketRect.width / 2,
          endY: basketRect.top + basketRect.height / 2,
        });

        window.setTimeout(() => {
          soundFX.playBasketDrop();
          const updatedFoods = [...p1FoodsRef.current, ...gainedFruits];
          p1FoodsRef.current = updatedFoods;
          setP1Foods(updatedFoods);
          setP1FlyingFood(null);
          setP1BasketBounce(true);
          window.setTimeout(() => setP1BasketBounce(false), 500);

          if (remaining === 0) {
            setP1Done(true);
            p1ResultRef.current = {
              foods: updatedFoods,
              correct: nextCorrect,
              wrong: p1Wrong,
              cheated: false,
            };
            tryFinalizeMatch();
          }
        }, 560);
      } else {
        const updatedFoods = [...p1FoodsRef.current, ...gainedFruits];
        p1FoodsRef.current = updatedFoods;
        setP1Foods(updatedFoods);
        if (remaining === 0) {
          setP1Done(true);
          p1ResultRef.current = {
            foods: updatedFoods,
            correct: nextCorrect,
            wrong: p1Wrong,
            cheated: false,
          };
          tryFinalizeMatch();
        }
      }
    } else {
      const nextWrong = p1Wrong + 1;
      setP1Wrong(nextWrong);
      setP1Hunger((prev) => Math.max(0, prev - 15));
      if (remaining === 0) {
        setP1Done(true);
        p1ResultRef.current = {
          foods: p1FoodsRef.current,
          correct: p1Correct,
          wrong: nextWrong,
          cheated: false,
        };
        tryFinalizeMatch();
      }
    }
  };

  // Player 2 (Right - Mouse Controlled)
  const handleP2ChestClick = (chest: ForestChest) => {
    if (
      chest.status !== 'closed' ||
      p2ActiveChestIdx !== null ||
      p2ModalChestIdx !== null ||
      globalPaused ||
      p2FlyingFood !== null ||
      p2Done
    ) {
      return;
    }

    soundFX.playChestOpen();
    setP2ActiveChestIdx(chest.index);
    setP2FacingLeft(chest.xPercent < p2Pos.x);
    setP2IsMoving(true);
    const offsetX = chest.xPercent > 50 ? chest.xPercent - 7 : chest.xPercent + 7;
    setP2Pos({
      x: Math.max(8, Math.min(92, offsetX)),
      y: Math.min(88, chest.yPercent + 5),
    });

    window.setTimeout(() => {
      setP2IsMoving(false);
      setP2ModalChestIdx(chest.index);
    }, 260);
  };

  const handleP2PickBerry = useCallback(
    (originRect: DOMRect | null) => {
      if (
        p2ModalChestIdx !== null ||
        p2ActiveChestIdx !== null ||
        globalPaused ||
        p2Done ||
        p2Chests.every((c) => c.status !== 'closed')
      ) {
        return;
      }

      p2CheatedRef.current = true;
      const nextFoods: FoodType[] = [...p2FoodsRef.current, 'beri'];
      p2FoodsRef.current = nextFoods;
      setP2Foods(nextFoods);

      setP2BasketBounce(true);
      window.setTimeout(() => setP2BasketBounce(false), 450);

      const basketRect = p2BasketRef.current?.getBoundingClientRect();
      if (basketRect && originRect) {
        const berryId = Date.now() + Math.random();
        setP2FlyingBerries((prev) => [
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
          setP2FlyingBerries((prev) => prev.filter((item) => item.id !== berryId));
        }, 460);
      }
    },
    [p2ModalChestIdx, p2ActiveChestIdx, globalPaused, p2Done, p2Chests]
  );

  const handleResolveP2Question = (
    won: boolean,
    earnedCount: number,
    originRect: DOMRect | null
  ) => {
    if (p2ModalChestIdx === null) return;
    const resolvedIdx = p2ModalChestIdx;
    const chestFood = p2Chests[resolvedIdx].food;

    const updatedChests = p2Chests.map((c) =>
      c.index === resolvedIdx
        ? {
            ...c,
            status: won ? ('won' as const) : ('missed' as const),
            earnedCount: won ? earnedCount : 0,
          }
        : c
    );
    setP2Chests(updatedChests);
    setP2ModalChestIdx(null);
    setP2ActiveChestIdx(null);

    const remaining = updatedChests.filter((c) => c.status === 'closed').length;

    if (won && earnedCount > 0) {
      const gainedFruits = Array.from({ length: earnedCount }, () => chestFood);
      const nextCorrect = p2Correct + 1;
      setP2Correct(nextCorrect);
      setP2Hunger((prev) => Math.min(100, prev + 15));

      const basketRect = p2BasketRef.current?.getBoundingClientRect();
      const paneRect = p2PaneRef.current?.getBoundingClientRect();
      if (basketRect) {
        const startX = originRect
          ? originRect.left + originRect.width / 2
          : paneRect
          ? paneRect.left + paneRect.width / 2
          : window.innerWidth * 0.75;
        const startY = originRect
          ? originRect.top + originRect.height / 2
          : window.innerHeight / 2;

        setP2FlyingFood({
          id: Date.now() + 1,
          food: chestFood,
          count: earnedCount,
          startX,
          startY,
          endX: basketRect.left + basketRect.width / 2,
          endY: basketRect.top + basketRect.height / 2,
        });

        window.setTimeout(() => {
          soundFX.playBasketDrop();
          const updatedFoods = [...p2FoodsRef.current, ...gainedFruits];
          p2FoodsRef.current = updatedFoods;
          setP2Foods(updatedFoods);
          setP2FlyingFood(null);
          setP2BasketBounce(true);
          window.setTimeout(() => setP2BasketBounce(false), 500);

          if (remaining === 0) {
            setP2Done(true);
            p2ResultRef.current = {
              foods: updatedFoods,
              correct: nextCorrect,
              wrong: p2Wrong,
              cheated: p2CheatedRef.current,
            };
            tryFinalizeMatch();
          }
        }, 560);
      } else {
        const updatedFoods = [...p2FoodsRef.current, ...gainedFruits];
        p2FoodsRef.current = updatedFoods;
        setP2Foods(updatedFoods);
        if (remaining === 0) {
          setP2Done(true);
          p2ResultRef.current = {
            foods: updatedFoods,
            correct: nextCorrect,
            wrong: p2Wrong,
            cheated: p2CheatedRef.current,
          };
          tryFinalizeMatch();
        }
      }
    } else {
      const nextWrong = p2Wrong + 1;
      setP2Wrong(nextWrong);
      setP2Hunger((prev) => Math.max(0, prev - 15));
      if (remaining === 0) {
        setP2Done(true);
        p2ResultRef.current = {
          foods: p2FoodsRef.current,
          correct: p2Correct,
          wrong: nextWrong,
          cheated: p2CheatedRef.current,
        };
        tryFinalizeMatch();
      }
    }
  };

  const p1ModalChest = p1ModalChestIdx !== null ? p1Chests[p1ModalChestIdx] : null;
  const p2ModalChest = p2ModalChestIdx !== null ? p2Chests[p2ModalChestIdx] : null;

  return (
    <div className="relative h-screen min-h-[600px] w-full flex flex-col bg-emerald-950 overflow-hidden select-none">
      {/* Shared Top Control Bar */}
      <header className="relative z-30 w-full bg-amber-50/95 backdrop-blur-sm border-b-3 border-amber-900/80 shadow-md px-3 sm:px-5 py-2">
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.playButtonClick();
                setShowConfirmExit(true);
              }}
              aria-label="Kembali ke menu utama"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-200 hover:bg-amber-300 text-amber-950 font-bold text-xs sm:text-sm border-b-2 border-amber-700/60 cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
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
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-amber-100 text-amber-950 font-bold text-xs sm:text-sm border border-amber-900/25 border-b-2 border-b-amber-900/35 cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
            >
              <Pause className="w-4 h-4" />
              <span className="hidden sm:inline">Pause</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
              className="p-1.5 rounded-xl bg-white hover:bg-amber-100 text-stone-800 border border-amber-900/20 cursor-pointer transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-600" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-700" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-display font-bold text-amber-950">
            <Users className="w-4 h-4 text-emerald-700 hidden sm:inline" />
            <span>Multiplayer Layar Terbagi · {levelConfig.id.toUpperCase()}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.playButtonClick();
              setShowDualAvatarModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm border-b-2 border-emerald-950 shadow-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            <Users className="w-4 h-4" />
            <span>Ganti Avatar Keduanya</span>
          </button>
        </div>
      </header>

      {/* Split Screen Arena: Left (WASD + Space) | Right (Mouse) */}
      <div className="relative flex-1 grid grid-cols-2 divide-x-4 divide-amber-900 overflow-hidden">
        {/* ======================== */}
        {/* LEFT PANE: PLAYER 1      */}
        {/* ======================== */}
        <section
          ref={p1PaneRef}
          aria-label="Arena Pemain 1 (Kontrol ASWD dan Spasi)"
          className="relative flex flex-col h-full overflow-hidden"
        >
          {/* Left Player Mini HUD */}
          <div className="relative z-20 bg-emerald-950/85 backdrop-blur-sm border-b-2 border-emerald-700/60 px-2.5 sm:px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2 min-w-0">
              <AvatarIllustration avatarId={profile1.avatarId} className="w-8 h-8 shrink-0" />
              <div className="min-w-0 leading-tight">
                <p className="font-display text-xs sm:text-sm font-bold text-amber-200 truncate max-w-[110px]">
                  {profile1.name} (Kiri)
                </p>
                <p className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-200 whitespace-nowrap">
                  <Keyboard className="w-3 h-3 text-amber-300" />
                  <span>ASWD + SPACE · Kls {profile1.grade}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 tabular-nums">
              {/* Hunger */}
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-900/90 border border-emerald-600/50 text-[10px] sm:text-xs font-bold">
                <Utensils
                  className={`w-3.5 h-3.5 ${
                    p1Hunger < 35
                      ? 'text-rose-400'
                      : p1Hunger < 60
                      ? 'text-amber-300'
                      : 'text-emerald-300'
                  }`}
                />
                <span>{p1Hunger}%</span>
              </div>

              {/* Chests */}
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-900/90 border border-emerald-600/50 text-[10px] sm:text-xs font-mono font-bold">
                <PackageOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {p1OpenedCount}/{p1Chests.length}
                </span>
              </div>

              {/* Basket */}
              <div
                ref={p1BasketRef}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-lg bg-amber-400 text-amber-950 font-mono text-xs sm:text-sm font-bold border border-amber-700 ${
                  p1BasketBounce ? 'animate-basket-bounce' : ''
                }`}
              >
                <BasketIllustration foodCount={p1Foods.length} className="w-5 h-5 shrink-0" />
                <span>{p1Foods.length}</span>
              </div>
            </div>
          </div>

          {/* Left Forest Stage (Keyboard Only) */}
          <div className="relative flex-1 overflow-hidden">
            {!bgFailed ? (
              <img
                src={levelConfig.backdropUrl}
                alt={`Latar hutan pemain kiri ${levelConfig.subtitle}`}
                referrerPolicy="no-referrer"
                onError={() => setBgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-emerald-600 via-emerald-800 to-emerald-950"
              />
            )}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-b ${levelConfig.themeTint} pointer-events-none`}
            />

            {/* Particles */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              {ambientParticles.map((p) =>
                level === 'hard' || level === 'extreme' ? (
                  <span
                    key={p.id}
                    className={`absolute w-2 h-2 rounded-full ${
                      level === 'extreme'
                        ? p.id % 2 === 0
                          ? 'bg-fuchsia-300 shadow-[0_0_10px_#E879F9]'
                          : 'bg-amber-300 shadow-[0_0_10px_#F59E0B]'
                        : 'bg-amber-300 shadow-[0_0_8px_#FCD34D]'
                    }`}
                    style={{
                      left: p.left,
                      top: p.top,
                      animation: `fireflyGlow ${p.duration} ease-in-out ${p.delay} infinite`,
                    }}
                  />
                ) : (
                  <span
                    key={p.id}
                    className="absolute w-2.5 h-1.5 rounded-full bg-lime-300/80 border border-emerald-800/30"
                    style={{
                      left: p.left,
                      top: '-5%',
                      animation: `leafDrift ${Number.parseFloat(p.duration) + 3}s linear ${p.delay} infinite`,
                    }}
                  />
                )
              )}
            </div>

            {/* Left Stage Props & Chests (pointer-events-none so Player 2 mouse never steals Left) */}
            <div className="relative z-10 w-full h-full pointer-events-none">
              <MusicalMushrooms />
              <BerryBushes disabled={true} onPickBerry={() => {}} />

              {p1Chests.map((chest) => (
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
                    status={chest.status}
                    food={chest.food}
                    earnedCount={chest.earnedCount}
                    isActive={p1ActiveChestIdx === chest.index}
                    isKeyboardTarget={
                      p1ModalChestIdx === null && p1NearestChestIndex === chest.index
                    }
                    disableMouse={true}
                    compact={true}
                    onClick={() => {}}
                  />
                </div>
              ))}

              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{ left: '68%', top: '61%' }}
              >
                <HollowTree />
              </div>

              <ForestFrog paused={globalPaused || p1ModalChestIdx !== null} />

              <AdventurerSprite
                xPercent={p1Pos.x}
                yPercent={p1Pos.y}
                facingLeft={p1FacingLeft}
                isMoving={p1IsMoving}
                isCelebrating={p1Done}
                isHungry={p1Hunger < 60}
                isVeryHungry={p1Hunger < 35}
                avatarId={profile1.avatarId}
              />
            </div>

            {/* Bottom Control Prompt (Left) */}
            <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 px-2 w-full max-w-sm text-center">
              <div className="inline-block px-3 py-1.5 rounded-xl bg-amber-50/95 border-2 border-amber-900/50 shadow text-[11px] sm:text-xs font-bold text-amber-950">
                {p1PromptMsg
                  ? p1PromptMsg
                  : p1NearestChestIndex !== null
                  ? `Dekat Kotak #${p1NearestChestIndex + 1} · Tekan SPACE untuk membuka!`
                  : 'Gerakkan dengan W A S D ke kotak, lalu tekan SPACE!'}
              </div>
            </div>

            {/* Left Contained Question Overlay */}
            {p1ModalChest && (
              <QuestionModal
                chest={p1ModalChest}
                timeLimitSeconds={levelConfig.timeLimitSeconds}
                paused={globalPaused}
                contained={true}
                keyboardControlled={true}
                manageAudioMode={false}
                playerLabel={`${profile1.name} (Kiri)`}
                onResolve={handleResolveP1Question}
              />
            )}

            {/* Left Finished Waiting Overlay */}
            {p1Done && (
              <div className="absolute inset-0 z-[45] flex items-center justify-center p-4 bg-emerald-950/75 backdrop-blur-sm">
                <div className="bg-amber-50 rounded-3xl border-4 border-amber-900 p-5 text-center max-w-xs shadow-xl">
                  <CheckCircle2 className="w-11 h-11 text-emerald-700 mx-auto mb-2" />
                  <h3 className="font-display text-xl font-bold text-amber-950 mb-1">
                    {profile1.name} Selesai!
                  </h3>
                  <p className="font-mono text-lg font-bold text-emerald-800 mb-2 tabular-nums">
                    {p1Foods.length} Buah · {p1Foods.length} Poin
                  </p>
                  <p className="text-xs text-stone-600 font-semibold">
                    {p2Done
                      ? 'Menghitung hasil pertandingan...'
                      : `Menunggu ${profile2.name} menyelesaikan kotak di layar kanan...`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ======================== */}
        {/* RIGHT PANE: PLAYER 2     */}
        {/* ======================== */}
        <section
          ref={p2PaneRef}
          aria-label="Arena Pemain 2 (Kontrol Mouse)"
          className="relative flex flex-col h-full overflow-hidden"
        >
          {/* Right Player Mini HUD */}
          <div className="relative z-20 bg-amber-950/85 backdrop-blur-sm border-b-2 border-amber-700/60 px-2.5 sm:px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2 min-w-0">
              <AvatarIllustration avatarId={profile2.avatarId} className="w-8 h-8 shrink-0" />
              <div className="min-w-0 leading-tight">
                <p className="font-display text-xs sm:text-sm font-bold text-amber-200 truncate max-w-[110px]">
                  {profile2.name} (Kanan)
                </p>
                <p className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-100 whitespace-nowrap">
                  <MousePointerClick className="w-3 h-3 text-amber-300" />
                  <span>KLIK MOUSE · Kls {profile2.grade}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 tabular-nums">
              {/* Hunger */}
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-900/80 border border-amber-600/50 text-[10px] sm:text-xs font-bold">
                <Utensils
                  className={`w-3.5 h-3.5 ${
                    p2Hunger < 35
                      ? 'text-rose-400'
                      : p2Hunger < 60
                      ? 'text-amber-300'
                      : 'text-emerald-300'
                  }`}
                />
                <span>{p2Hunger}%</span>
              </div>

              {/* Chests */}
              <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-900/80 border border-amber-600/50 text-[10px] sm:text-xs font-mono font-bold">
                <PackageOpen className="w-3.5 h-3.5 text-amber-300" />
                <span>
                  {p2OpenedCount}/{p2Chests.length}
                </span>
              </div>

              {/* Basket */}
              <div
                ref={p2BasketRef}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-lg bg-amber-400 text-amber-950 font-mono text-xs sm:text-sm font-bold border border-amber-700 ${
                  p2BasketBounce ? 'animate-basket-bounce' : ''
                }`}
              >
                <BasketIllustration foodCount={p2Foods.length} className="w-5 h-5 shrink-0" />
                <span>{p2Foods.length}</span>
              </div>
            </div>
          </div>

          {/* Right Forest Stage (Mouse Controlled) */}
          <div className="relative flex-1 overflow-hidden">
            {!bgFailed ? (
              <img
                src={levelConfig.backdropUrl}
                alt={`Latar hutan pemain kanan ${levelConfig.subtitle}`}
                referrerPolicy="no-referrer"
                onError={() => setBgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-emerald-600 via-emerald-800 to-emerald-950"
              />
            )}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-b ${levelConfig.themeTint} pointer-events-none`}
            />

            {/* Particles */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
              {ambientParticles.map((p) =>
                level === 'hard' || level === 'extreme' ? (
                  <span
                    key={p.id}
                    className={`absolute w-2 h-2 rounded-full ${
                      level === 'extreme'
                        ? p.id % 2 === 0
                          ? 'bg-fuchsia-300 shadow-[0_0_10px_#E879F9]'
                          : 'bg-amber-300 shadow-[0_0_10px_#F59E0B]'
                        : 'bg-amber-300 shadow-[0_0_8px_#FCD34D]'
                    }`}
                    style={{
                      left: p.left,
                      top: p.top,
                      animation: `fireflyGlow ${p.duration} ease-in-out ${p.delay} infinite`,
                    }}
                  />
                ) : (
                  <span
                    key={p.id}
                    className="absolute w-2.5 h-1.5 rounded-full bg-lime-300/80 border border-emerald-800/30"
                    style={{
                      left: p.left,
                      top: '-5%',
                      animation: `leafDrift ${Number.parseFloat(p.duration) + 3}s linear ${p.delay} infinite`,
                    }}
                  />
                )
              )}
            </div>

            {/* Right Interactive Props & Chests */}
            <div className="relative z-10 w-full h-full">
              <MusicalMushrooms />
              <BerryBushes
                disabled={
                  p2ModalChestIdx !== null ||
                  p2ActiveChestIdx !== null ||
                  globalPaused ||
                  p2Done ||
                  p2OpenedCount >= p2Chests.length
                }
                onPickBerry={handleP2PickBerry}
              />

              {p2Chests.map((chest) => (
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
                    status={chest.status}
                    food={chest.food}
                    earnedCount={chest.earnedCount}
                    isActive={p2ActiveChestIdx === chest.index}
                    compact={true}
                    onClick={() => handleP2ChestClick(chest)}
                  />
                </div>
              ))}

              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{ left: '68%', top: '61%' }}
              >
                <HollowTree />
              </div>

              <ForestFrog paused={globalPaused || p2ModalChestIdx !== null} />

              <AdventurerSprite
                xPercent={p2Pos.x}
                yPercent={p2Pos.y}
                facingLeft={p2FacingLeft}
                isMoving={p2IsMoving}
                isCelebrating={p2Done}
                isHungry={p2Hunger < 60}
                isVeryHungry={p2Hunger < 35}
                avatarId={profile2.avatarId}
              />
            </div>

            {/* Bottom Control Prompt (Right) */}
            <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 px-2 w-full max-w-sm text-center">
              <div className="inline-block px-3 py-1.5 rounded-xl bg-amber-50/95 border-2 border-amber-900/50 shadow text-[11px] sm:text-xs font-bold text-amber-950">
                Klik kotak harta karun dengan mouse untuk membukanya!
              </div>
            </div>

            {/* Right Contained Question Overlay */}
            {p2ModalChest && (
              <QuestionModal
                chest={p2ModalChest}
                timeLimitSeconds={levelConfig.timeLimitSeconds}
                paused={globalPaused}
                contained={true}
                keyboardControlled={false}
                manageAudioMode={false}
                playerLabel={`${profile2.name} (Kanan)`}
                onResolve={handleResolveP2Question}
              />
            )}

            {/* Right Finished Waiting Overlay */}
            {p2Done && (
              <div className="absolute inset-0 z-[45] flex items-center justify-center p-4 bg-amber-950/75 backdrop-blur-sm">
                <div className="bg-amber-50 rounded-3xl border-4 border-amber-900 p-5 text-center max-w-xs shadow-xl">
                  <CheckCircle2 className="w-11 h-11 text-emerald-700 mx-auto mb-2" />
                  <h3 className="font-display text-xl font-bold text-amber-950 mb-1">
                    {profile2.name} Selesai!
                  </h3>
                  <p className="font-mono text-lg font-bold text-emerald-800 mb-2 tabular-nums">
                    {p2Foods.length} Buah · {p2Foods.length} Poin
                  </p>
                  <p className="text-xs text-stone-600 font-semibold">
                    {p1Done
                      ? 'Menghitung hasil pertandingan...'
                      : `Menunggu ${profile1.name} menyelesaikan kotak di layar kiri...`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Flying Food Animations (Both Players) */}
      <AnimatePresence>
        {p1FlyingFood && (
          <motion.div
            key={`p1-${p1FlyingFood.id}`}
            initial={{
              position: 'fixed',
              left: p1FlyingFood.startX - 24,
              top: p1FlyingFood.startY - 24,
              scale: 1.25,
              opacity: 1,
              zIndex: 60,
            }}
            animate={{
              left: p1FlyingFood.endX - 18,
              top: p1FlyingFood.endY - 18,
              scale: 0.55,
              opacity: 0.95,
            }}
            exit={{ opacity: 0, scale: 0.25 }}
            transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none flex items-center -space-x-3 drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
          >
            {Array.from({ length: p1FlyingFood.count }).map((_, i) => (
              <FoodIllustration key={i} type={p1FlyingFood.food} className="w-11 h-11" />
            ))}
          </motion.div>
        )}

        {p2FlyingFood && (
          <motion.div
            key={`p2-${p2FlyingFood.id}`}
            initial={{
              position: 'fixed',
              left: p2FlyingFood.startX - 24,
              top: p2FlyingFood.startY - 24,
              scale: 1.25,
              opacity: 1,
              zIndex: 60,
            }}
            animate={{
              left: p2FlyingFood.endX - 18,
              top: p2FlyingFood.endY - 18,
              scale: 0.55,
              opacity: 0.95,
            }}
            exit={{ opacity: 0, scale: 0.25 }}
            transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none flex items-center -space-x-3 drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
          >
            {Array.from({ length: p2FlyingFood.count }).map((_, i) => (
              <FoodIllustration key={i} type={p2FlyingFood.food} className="w-11 h-11" />
            ))}
          </motion.div>
        )}

        {p2FlyingBerries.map((berry) => (
          <motion.div
            key={berry.id}
            initial={{
              position: 'fixed',
              left: berry.startX - 16,
              top: berry.startY - 16,
              scale: 1.1,
              opacity: 1,
              zIndex: 55,
            }}
            animate={{
              left: berry.endX - 16,
              top: berry.endY - 16,
              scale: 0.55,
              opacity: 0.9,
            }}
            exit={{ opacity: 0, scale: 0.25 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
          >
            <FoodIllustration type="beri" className="w-8 h-8" />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Dual Avatar Switcher Modal (accessible anytime during multiplayer!) */}
      {showDualAvatarModal && (
        <DualProfileModal
          profile1={profile1}
          profile2={profile2}
          onSave={(u1, u2) => {
            onUpdateDualProfiles(u1, u2);
            setShowDualAvatarModal(false);
          }}
          onClose={() => setShowDualAvatarModal(false)}
        />
      )}

      {/* Pause Modal */}
      {isPaused && (
        <PauseModal
          suspendedByConfirm={showConfirmExit}
          onResume={() => setIsPaused(false)}
          onRequestExitMenu={() => setShowConfirmExit(true)}
        />
      )}

      {/* Confirm Exit Menu Modal */}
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
