import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Keyboard,
  Maximize2,
  Minimize2,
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
import {
  DifficultyLevel,
  FoodType,
  ForestChest,
  KeyboardScheme,
  MultiplayerPlayerCount,
  PlayerProfile,
  Question,
} from '../types/game';
import { getPlayerControlMeta } from '../utils/multiplayer';
import { soundFX } from '../utils/sound';
import { createInstantTapHandlers } from '../utils/touch';
import { AdventurerSprite } from './AdventurerSprite';
import { AvatarIllustration } from './AvatarIllustrations';
import { BerryBushes } from './BerryBushes';
import { ConfirmExitMenuModal } from './ConfirmExitMenuModal';
import { DualProfileModal } from './DualProfileModal';
import { BasketIllustration, FoodIllustration } from './FoodIllustrations';
import { ALL_FOREST_ANIMALS, ForestFrog } from './ForestFrog';
import { HollowTree } from './HollowTree';
import { LevelParticles } from './LevelParticles';
import { MusicalMushrooms } from './MusicalMushrooms';
import { PauseModal } from './PauseModal';
import { QuestionModal } from './QuestionModal';
import { SquirrelTutorModal } from './SquirrelTutorModal';
import { TreasureChest } from './TreasureChest';

export interface PlayerRunResult {
  foods: FoodType[];
  correct: number;
  wrong: number;
  cheated: boolean;
  fainted?: boolean;
}

interface MultiplayerForestGameProps {
  playerCount: MultiplayerPlayerCount;
  profiles: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile];
  level: DifficultyLevel;
  questionSets: [Question[], Question[], Question[], Question[]];
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onUpdateAllProfiles: (
    updated: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
  ) => void;
  onExitToMenu: () => void;
  onRestartGame: () => void;
  onGameComplete: (results: PlayerRunResult[]) => void;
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

function getMovementInputForScheme(
  pressed: Set<string>,
  scheme: KeyboardScheme
): { dx: number; dy: number } {
  let dx = 0;
  let dy = 0;

  if (scheme === 'wasd') {
    if (pressed.has('w')) dy -= 1;
    if (pressed.has('s')) dy += 1;
    if (pressed.has('a')) dx -= 1;
    if (pressed.has('d')) dx += 1;
  } else if (scheme === 'arrows') {
    if (pressed.has('arrowup')) dy -= 1;
    if (pressed.has('arrowdown')) dy += 1;
    if (pressed.has('arrowleft')) dx -= 1;
    if (pressed.has('arrowright')) dx += 1;
  } else if (scheme === 'ijkl') {
    if (pressed.has('i')) dy -= 1;
    if (pressed.has('k')) dy += 1;
    if (pressed.has('j')) dx -= 1;
    if (pressed.has('l')) dx += 1;
  }

  return { dx, dy };
}

function isActionKeyForScheme(e: KeyboardEvent, scheme: KeyboardScheme): boolean {
  if (scheme === 'wasd') return e.code === 'Space';
  if (scheme === 'arrows') return e.key === 'Enter';
  return e.key.toLowerCase() === 'o';
}

function isMovementKeyForScheme(keyLower: string, scheme: KeyboardScheme): boolean {
  if (scheme === 'wasd') {
    return keyLower === 'w' || keyLower === 'a' || keyLower === 's' || keyLower === 'd';
  }
  if (scheme === 'arrows') {
    return (
      keyLower === 'arrowup' ||
      keyLower === 'arrowdown' ||
      keyLower === 'arrowleft' ||
      keyLower === 'arrowright'
    );
  }
  return keyLower === 'i' || keyLower === 'j' || keyLower === 'k' || keyLower === 'l';
}

const CLASSIC_KONAMI_ARROWS = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
];

const FULL_CLASSIC_KONAMI = [...CLASSIC_KONAMI_ARROWS, 'b', 'a'];

function getKonamiSequenceForScheme(scheme: KeyboardScheme | null): string[] | null {
  if (scheme === 'wasd') return ['w', 'w', 's', 's', 'a', 'd', 'a', 'd'];
  if (scheme === 'arrows') return CLASSIC_KONAMI_ARROWS;
  if (scheme === 'ijkl') return ['i', 'i', 'k', 'k', 'j', 'l', 'j', 'l'];
  return null;
}

interface MischiefAlertState {
  seq: number;
  targetName: string;
}

interface MultiplayerPaneProps {
  playerIndex: number;
  playerCount: MultiplayerPlayerCount;
  profile: PlayerProfile;
  level: DifficultyLevel;
  questions: Question[];
  globalPaused: boolean;
  bgFailed: boolean;
  onBgError: () => void;
  finishedCount: number;
  mischiefAlert?: MischiefAlertState | null;
  onLastPlayerMischief?: (targetPlayerName: string) => void;
  onModalStateChange: (playerIndex: number, isOpen: boolean) => void;
  onFinish: (playerIndex: number, result: PlayerRunResult) => void;
}

const MultiplayerPane: React.FC<MultiplayerPaneProps> = ({
  playerIndex,
  playerCount,
  profile,
  level,
  questions,
  globalPaused,
  bgFailed,
  onBgError,
  finishedCount,
  mischiefAlert = null,
  onLastPlayerMischief,
  onModalStateChange,
  onFinish,
}) => {
  const levelConfig = LEVEL_CONFIGS[level];
  const control = getPlayerControlMeta(playerIndex, playerCount);
  const scheme = control.scheme;
  const isKbControlled = scheme !== null;
  const isCompactQuadrant = playerCount >= 3;

  const [chests, setChests] = useState<ForestChest[]>(() => createInitialChests(questions));
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 50, y: 62 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [activeChestIdx, setActiveChestIdx] = useState<number | null>(null);
  const [modalChestIdx, setModalChestIdx] = useState<number | null>(null);
  const [foods, setFoods] = useState<FoodType[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [hunger, setHunger] = useState(70);
  const [basketBounce, setBasketBounce] = useState(false);
  const [flyingFood, setFlyingFood] = useState<FlyingFoodState | null>(null);
  const [flyingBerries, setFlyingBerries] = useState<FlyingFoodState[]>([]);
  const [tapRipples, setTapRipples] = useState<Array<{ id: number; xPercent: number; yPercent: number }>>([]);
  const [promptMsg, setPromptMsg] = useState<string | null>(null);
  const [isDancing, setIsDancing] = useState(false);
  const [isFainted, setIsFainted] = useState(false);
  const [done, setDone] = useState(false);
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);
  const [showSquirrelTutor, setShowSquirrelTutor] = useState(false);

  const paneRef = useRef<HTMLDivElement | null>(null);
  const stageBoxRef = useRef<HTMLDivElement | null>(null);
  const basketRef = useRef<HTMLDivElement | null>(null);
  const lastTapMapRef = useRef<Record<string, number>>({});
  const blockedMouseClickRef = useRef<number>(0);
  const foodsRef = useRef<FoodType[]>([]);
  const cheatedRef = useRef(false);
  const pressedKeysRef = useRef<Set<string>>(new Set());
  const posRef = useRef<{ x: number; y: number }>({ x: 50, y: 62 });
  const timersRef = useRef<number[]>([]);
  const danceTimerRef = useRef<number | null>(null);
  const schemeKonamiRef = useRef<string[]>([]);
  const globalKonamiRef = useRef<string[]>([]);
  const pendingTutorFinishRef = useRef<PlayerRunResult | null>(null);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const triggerDance = useCallback((playSound: boolean) => {
    setIsDancing(true);
    if (playSound) {
      soundFX.playDanceParty();
    }
    if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
    danceTimerRef.current = window.setTimeout(() => {
      setIsDancing(false);
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
      if (danceTimerRef.current) window.clearTimeout(danceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    onModalStateChange(playerIndex, modalChestIdx !== null);
  }, [modalChestIdx, onModalStateChange, playerIndex]);

  const isHungry = hunger < 60;
  const isVeryHungry = hunger < 35;

  // Periodic stomach growl audio while this player's character is hungry
  useEffect(() => {
    if (
      !isHungry ||
      isFainted ||
      globalPaused ||
      showSquirrelTutor ||
      modalChestIdx !== null ||
      activeChestIdx !== null ||
      done
    ) {
      return;
    }
    const intervalMs = isVeryHungry ? 8500 : 13000;
    const growlId = window.setInterval(() => {
      soundFX.playStomachGrowl(isVeryHungry);
    }, intervalMs);
    return () => window.clearInterval(growlId);
  }, [
    isHungry,
    isVeryHungry,
    isFainted,
    globalPaused,
    showSquirrelTutor,
    modalChestIdx,
    activeChestIdx,
    done,
  ]);

  const openedCount = chests.filter((c) => c.status !== 'closed').length;

  // Nearest closed chest for keyboard players
  const nearestChestIndex = useMemo(() => {
    if (!isKbControlled) return null;
    let bestIdx: number | null = null;
    let bestDistSq = 17 * 17;
    for (const c of chests) {
      if (c.status !== 'closed') continue;
      const dx = c.xPercent - pos.x;
      const dy = c.yPercent - pos.y;
      const dSq = dx * dx + dy * dy;
      if (dSq <= bestDistSq) {
        bestDistSq = dSq;
        bestIdx = c.index;
      }
    }
    return bestIdx;
  }, [chests, pos, isKbControlled]);

  const openKeyboardChest = useCallback(
    (chest: ForestChest) => {
      if (
        chest.status !== 'closed' ||
        activeChestIdx !== null ||
        modalChestIdx !== null ||
        globalPaused ||
        showSquirrelTutor ||
        flyingFood !== null ||
        isFainted ||
        done
      ) {
        return;
      }
      soundFX.playChestOpen();
      setActiveChestIdx(chest.index);
      setFacingLeft(chest.xPercent < posRef.current.x);
      const offsetX = chest.xPercent > 50 ? chest.xPercent - 7 : chest.xPercent + 7;
      const targetPos = {
        x: Math.max(8, Math.min(92, offsetX)),
        y: Math.min(88, chest.yPercent + 5),
      };
      posRef.current = targetPos;
      setPos(targetPos);
      setIsMoving(false);

      scheduleTimeout(() => {
        setModalChestIdx(chest.index);
      }, 220);
    },
    [
      activeChestIdx,
      modalChestIdx,
      globalPaused,
      showSquirrelTutor,
      flyingFood,
      isFainted,
      done,
      scheduleTimeout,
    ]
  );

  // Smooth 60fps keyboard walking & chest activation for assigned scheme
  useEffect(() => {
    if (!scheme) return;

    const canWalk =
      !globalPaused &&
      !showSquirrelTutor &&
      modalChestIdx === null &&
      activeChestIdx === null &&
      flyingFood === null &&
      !isFainted &&
      !done;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const keyLower = e.key.toLowerCase();

      if (isMovementKeyForScheme(keyLower, scheme)) {
        if (canWalk) {
          e.preventDefault();
          pressedKeysRef.current.add(keyLower);

          if (!e.repeat) {
            const seq = getKonamiSequenceForScheme(scheme);
            if (seq) {
              const nextBuf = [...schemeKonamiRef.current, keyLower].slice(-seq.length);
              schemeKonamiRef.current = nextBuf;
              if (nextBuf.length === seq.length && nextBuf.every((k, i) => k === seq[i])) {
                schemeKonamiRef.current = [];
                triggerDance(true);
              }
            }
          }
        }
        return;
      }

      if (isActionKeyForScheme(e, scheme) && !e.repeat && canWalk) {
        e.preventDefault();
        if (nearestChestIndex !== null) {
          openKeyboardChest(chests[nearestChestIndex]);
        } else {
          soundFX.playButtonClick();
          const btnName = control.chestPromptBadge.replace('!', '');
          setPromptMsg(`Dekati kotak harta karun dulu, lalu tekan ${btnName}!`);
          scheduleTimeout(() => setPromptMsg(null), 1600);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keyLower = e.key.toLowerCase();
      pressedKeysRef.current.delete(keyLower);
    };

    const handleBlur = () => {
      pressedKeysRef.current.clear();
      setIsMoving(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    let rafId = 0;
    let lastTime = performance.now();
    const SPEED = 38;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (canWalk && pressedKeysRef.current.size > 0) {
        const { dx, dy } = getMovementInputForScheme(pressedKeysRef.current, scheme);
        if (dx !== 0 || dy !== 0) {
          const len = Math.hypot(dx, dy);
          const nx = dx / len;
          const ny = dy / len;
          const nextX = Math.max(7, Math.min(93, posRef.current.x + nx * SPEED * dt));
          const nextY = Math.max(18, Math.min(89, posRef.current.y + ny * SPEED * dt));
          posRef.current = { x: nextX, y: nextY };
          setPos({ x: nextX, y: nextY });
          if (dx < 0) setFacingLeft(true);
          if (dx > 0) setFacingLeft(false);
          setIsMoving(true);
        } else {
          setIsMoving(false);
        }
      } else {
        setIsMoving(false);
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
    scheme,
    globalPaused,
    showSquirrelTutor,
    modalChestIdx,
    activeChestIdx,
    flyingFood,
    isFainted,
    done,
    nearestChestIndex,
    chests,
    openKeyboardChest,
    control.chestPromptBadge,
    scheduleTimeout,
    triggerDance,
  ]);

  // Global/Mouse Konami listener:
  // - In 2P mode, classic 8-arrow Konami (↑↑↓↓←→←→) also makes Mouse/Touch P2 dance
  // - In 2P/3P/4P mode, full 10-key Konami (↑↑↓↓←→←→ B A) makes every player party-dance together
  useEffect(() => {
    const canDanceNow =
      !globalPaused &&
      !showSquirrelTutor &&
      modalChestIdx === null &&
      activeChestIdx === null &&
      flyingFood === null &&
      !isFainted &&
      !done;
    if (!canDanceNow) return;

    const handleKonamiKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.repeat) return;

      const keyLower = e.key.toLowerCase();
      const nextBuf = [...globalKonamiRef.current, keyLower].slice(-FULL_CLASSIC_KONAMI.length);
      globalKonamiRef.current = nextBuf;

      if (
        scheme === null &&
        playerCount === 2 &&
        nextBuf.length >= CLASSIC_KONAMI_ARROWS.length
      ) {
        const lastEight = nextBuf.slice(-CLASSIC_KONAMI_ARROWS.length);
        if (lastEight.every((k, i) => k === CLASSIC_KONAMI_ARROWS[i])) {
          triggerDance(true);
          return;
        }
      }

      if (
        nextBuf.length === FULL_CLASSIC_KONAMI.length &&
        nextBuf.every((k, i) => k === FULL_CLASSIC_KONAMI[i])
      ) {
        globalKonamiRef.current = [];
        triggerDance(playerIndex === 0);
      }
    };

    window.addEventListener('keydown', handleKonamiKey);
    return () => window.removeEventListener('keydown', handleKonamiKey);
  }, [
    globalPaused,
    modalChestIdx,
    activeChestIdx,
    flyingFood,
    done,
    scheme,
    playerCount,
    playerIndex,
    triggerDance,
  ]);

  // Direct tap/click on any chest (works on touch screens for every player)
  const handleTapChest = (chest: ForestChest) => {
    if (
      chest.status !== 'closed' ||
      activeChestIdx !== null ||
      modalChestIdx !== null ||
      globalPaused ||
      showSquirrelTutor ||
      flyingFood !== null ||
      isFainted ||
      done
    ) {
      return;
    }

    soundFX.playChestOpen();
    setActiveChestIdx(chest.index);
    setFacingLeft(chest.xPercent < posRef.current.x);
    setIsMoving(true);

    const offsetX = chest.xPercent > 50 ? chest.xPercent - 7 : chest.xPercent + 7;
    const nextPos = {
      x: Math.max(8, Math.min(92, offsetX)),
      y: Math.min(88, chest.yPercent + 5),
    };
    posRef.current = nextPos;
    setPos(nextPos);

    scheduleTimeout(() => {
      setIsMoving(false);
      setModalChestIdx(chest.index);
    }, 300);
  };

  // Tap/click on empty forest floor inside this player's pane to walk
  const handlePaneGroundTap = (
    e: React.PointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>
  ) => {
    if (
      modalChestIdx !== null ||
      activeChestIdx !== null ||
      globalPaused ||
      showSquirrelTutor ||
      flyingFood !== null ||
      isFainted ||
      done
    ) {
      return;
    }

    const box = stageBoxRef.current?.getBoundingClientRect();
    if (!box || box.width === 0 || box.height === 0) return;

    const rawX = ((e.clientX - box.left) / box.width) * 100;
    const rawY = ((e.clientY - box.top) / box.height) * 100;
    const nextX = Math.max(7, Math.min(93, rawX));
    const nextY = Math.max(18, Math.min(89, rawY));

    const rippleId = Date.now() + Math.random();
    setTapRipples((prev) => [...prev.slice(-3), { id: rippleId, xPercent: nextX, yPercent: nextY }]);
    scheduleTimeout(() => {
      setTapRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 440);

    soundFX.playFootstep();
    setFacingLeft(nextX < posRef.current.x);
    posRef.current = { x: nextX, y: nextY };
    setPos({ x: nextX, y: nextY });
    setIsMoving(true);
    scheduleTimeout(() => {
      setIsMoving(false);
    }, 260);
  };

  const paneGroundTapHandlers = createInstantTapHandlers<HTMLDivElement>(
    lastTapMapRef.current,
    `pane-ground-${playerIndex}`,
    handlePaneGroundTap,
    { stopPropagation: false }
  );

  // Picking berries via touch/click inside pane
  const handlePickBerry = (originRect: DOMRect | null) => {
    if (
      done ||
      isFainted ||
      globalPaused ||
      showSquirrelTutor ||
      modalChestIdx !== null ||
      activeChestIdx !== null
    ) {
      return;
    }
    cheatedRef.current = true;
    const updatedFoods: FoodType[] = [...foodsRef.current, 'beri'];
    foodsRef.current = updatedFoods;
    setFoods(updatedFoods);
    setHunger((prev) => Math.min(100, prev + 10));

    const basketRect = basketRef.current?.getBoundingClientRect();
    if (originRect && basketRect) {
      const id = Date.now() + Math.random();
      setFlyingBerries((prev) => [
        ...prev,
        {
          id,
          food: 'beri',
          count: 1,
          startX: originRect.left + originRect.width / 2,
          startY: originRect.top + originRect.height / 2,
          endX: basketRect.left + basketRect.width / 2,
          endY: basketRect.top + basketRect.height / 2,
        },
      ]);
      scheduleTimeout(() => {
        setFlyingBerries((prev) => prev.filter((b) => b.id !== id));
        setBasketBounce(true);
        scheduleTimeout(() => setBasketBounce(false), 380);
      }, 460);
    }
  };

  const handleResolveQuestion = (
    won: boolean,
    earnedCount: number,
    originRect: DOMRect | null
  ) => {
    if (modalChestIdx === null) return;
    const chestIndex = modalChestIdx;
    const chest = chests[chestIndex];
    setModalChestIdx(null);
    setActiveChestIdx(null);

    const nextChests = chests.map((c) =>
      c.index === chestIndex
        ? {
            ...c,
            status: (won ? 'won' : 'missed') as 'won' | 'missed',
            earnedCount: won ? earnedCount : 0,
          }
        : c
    );
    setChests(nextChests);
    const remaining = nextChests.filter((c) => c.status === 'closed').length;

    if (won && earnedCount > 0) {
      const nextCorrect = correctCount + 1;
      setConsecutiveWrong(0);
      setCorrectCount(nextCorrect);
      setHunger((prev) => Math.min(100, prev + 15));

      const added: FoodType[] = Array.from({ length: earnedCount }, () => chest.food);
      const updatedFoods = [...foodsRef.current, ...added];

      const basketRect = basketRef.current?.getBoundingClientRect();
      const paneRect = paneRef.current?.getBoundingClientRect();
      const startX = originRect
        ? originRect.left + originRect.width / 2
        : paneRect
        ? paneRect.left + paneRect.width / 2
        : window.innerWidth / 2;
      const startY = originRect
        ? originRect.top + originRect.height / 2
        : paneRect
        ? paneRect.top + paneRect.height / 2
        : window.innerHeight / 2;

      if (basketRect) {
        setFlyingFood({
          id: Date.now() + playerIndex,
          food: chest.food,
          count: earnedCount,
          startX,
          startY,
          endX: basketRect.left + basketRect.width / 2,
          endY: basketRect.top + basketRect.height / 2,
        });

        scheduleTimeout(() => {
          soundFX.playBasketDrop();
          foodsRef.current = updatedFoods;
          setFoods(updatedFoods);
          setFlyingFood(null);
          setBasketBounce(true);
          scheduleTimeout(() => setBasketBounce(false), 380);

          if (remaining === 0) {
            setDone(true);
            onFinish(playerIndex, {
              foods: updatedFoods,
              correct: nextCorrect,
              wrong: wrongCount,
              cheated: cheatedRef.current,
            });
          }
        }, 560);
      } else {
        foodsRef.current = updatedFoods;
        setFoods(updatedFoods);
        if (remaining === 0) {
          setDone(true);
          onFinish(playerIndex, {
            foods: updatedFoods,
            correct: nextCorrect,
            wrong: wrongCount,
            cheated: cheatedRef.current,
          });
        }
      }
    } else {
      const nextWrong = wrongCount + 1;
      const nextHunger = Math.max(0, hunger - 15);
      setWrongCount(nextWrong);
      setHunger(nextHunger);

      if (nextHunger <= 0) {
        setConsecutiveWrong(0);
        setIsFainted(true);
        soundFX.playFaint();
        scheduleTimeout(() => {
          setDone(true);
          onFinish(playerIndex, {
            foods: foodsRef.current,
            correct: correctCount,
            wrong: nextWrong,
            cheated: cheatedRef.current,
            fainted: true,
          });
        }, 1500);
        return;
      }

      const nextStreak = consecutiveWrong + 1;
      if (nextStreak >= 3) {
        setConsecutiveWrong(0);
        setShowSquirrelTutor(true);
        if (remaining === 0) {
          pendingTutorFinishRef.current = {
            foods: foodsRef.current,
            correct: correctCount,
            wrong: nextWrong,
            cheated: cheatedRef.current,
          };
        }
        return;
      }

      setConsecutiveWrong(nextStreak);
      if (remaining > 0 && nextHunger < 60) {
        soundFX.playStomachGrowl(nextHunger < 35);
      }
      if (remaining === 0) {
        setDone(true);
        onFinish(playerIndex, {
          foods: foodsRef.current,
          correct: correctCount,
          wrong: nextWrong,
          cheated: cheatedRef.current,
        });
      }
    }
  };

  const modalChest = modalChestIdx !== null ? chests[modalChestIdx] : null;

  return (
    <section
      ref={paneRef}
      aria-label={`Arena ${profile.name} (${control.shortControlLabel})`}
      onPointerDownCapture={(e) => {
        if (globalPaused || !onLastPlayerMischief) return;
        if (e.pointerType === 'mouse') {
          blockedMouseClickRef.current = Date.now();
          e.stopPropagation();
          e.preventDefault();
          onLastPlayerMischief(profile.name);
        }
      }}
      onPointerUpCapture={(e) => {
        if (globalPaused || !onLastPlayerMischief) return;
        if (e.pointerType === 'mouse') {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
      onClickCapture={(e) => {
        if (globalPaused || !onLastPlayerMischief) return;
        const nativePtrType = (e.nativeEvent as { pointerType?: string }).pointerType;
        if (
          nativePtrType === 'mouse' ||
          (e.detail > 0 && Date.now() - blockedMouseClickRef.current < 800)
        ) {
          e.stopPropagation();
          e.preventDefault();
          if (Date.now() - blockedMouseClickRef.current >= 800) {
            blockedMouseClickRef.current = Date.now();
            onLastPlayerMischief(profile.name);
          }
        }
      }}
      className="relative flex flex-col h-full min-h-0 overflow-hidden bg-emerald-950"
    >
      {/* Player Mini HUD */}
      <div
        className={`relative z-20 ${control.hudBgClass} backdrop-blur-sm border-b-2 ${
          isCompactQuadrant ? 'px-2 py-1.5' : 'px-2.5 sm:px-3.5 py-2'
        } flex flex-wrap items-center justify-between gap-1.5 text-white shrink-0`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <AvatarIllustration
            avatarId={profile.avatarId}
            className={`${isCompactQuadrant ? 'w-7 h-7' : 'w-8 h-8'} shrink-0`}
          />
          <div className="min-w-0 leading-tight">
            <p className="font-display text-xs sm:text-sm font-bold text-amber-200 truncate max-w-[120px]">
              {profile.name} (P{playerIndex + 1})
            </p>
            <p className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-100 whitespace-nowrap">
              {isKbControlled ? (
                <Keyboard className="w-3 h-3 text-amber-300" />
              ) : (
                <MousePointerClick className="w-3 h-3 text-amber-300" />
              )}
              <span>
                {control.shortControlLabel} · Kls {profile.grade}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 tabular-nums">
          <div className="flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-lg bg-black/30 border border-white/15 text-[10px] sm:text-xs font-bold">
            <Utensils
              className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                hunger < 35
                  ? 'text-rose-400'
                  : hunger < 60
                  ? 'text-amber-300'
                  : 'text-emerald-300'
              }`}
            />
            <span>{hunger}%</span>
          </div>

          <div className="flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-lg bg-black/30 border border-white/15 text-[10px] sm:text-xs font-mono font-bold">
            <PackageOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300" />
            <span>
              {openedCount}/{chests.length}
            </span>
          </div>

          <div
            ref={basketRef}
            className={`flex items-center gap-1 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-lg bg-amber-400 text-amber-950 font-mono text-xs font-bold border border-amber-700 ${
              basketBounce ? 'animate-basket-bounce' : ''
            }`}
          >
            <BasketIllustration foodCount={foods.length} className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span>{foods.length}</span>
          </div>
        </div>
      </div>

      {/* Forest Stage */}
      <div className="relative flex-1 min-h-0 overflow-hidden touch-none">
        {!bgFailed ? (
          <img
            src={levelConfig.backdropUrl}
            alt={`Latar hutan pemain ${playerIndex + 1} ${levelConfig.subtitle}`}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={onBgError}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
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

        {/* Ambient Particles per Difficulty Level */}
        <LevelParticles level={level} compact={true} />

        {/* Props & Chests */}
        <div
          ref={stageBoxRef}
          onPointerDown={paneGroundTapHandlers.onPointerDown}
          onClick={paneGroundTapHandlers.onClick}
          className="relative z-10 w-full h-full touch-none"
        >
          {/* Visual Touch Tap Ripples */}
          {tapRipples.map((r) => (
            <span
              key={r.id}
              aria-hidden="true"
              className="pointer-events-none absolute z-25 w-10 h-10 rounded-full border-3 border-amber-300 bg-amber-300/25 animate-tap-ripple"
              style={{ left: `${r.xPercent}%`, top: `${r.yPercent}%` }}
            />
          ))}
          <MusicalMushrooms level={level} compact={true} />
          <BerryBushes
            level={level}
            compact={true}
            disabled={
              modalChestIdx !== null ||
              activeChestIdx !== null ||
              globalPaused ||
              showSquirrelTutor ||
              isFainted ||
              done ||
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
                isActive={activeChestIdx === chest.index}
                isKeyboardTarget={
                  isKbControlled && modalChestIdx === null && nearestChestIndex === chest.index
                }
                keyboardTargetLabel={control.chestPromptBadge}
                disableMouse={false}
                compact={true}
                onClick={() => handleTapChest(chest)}
              />
            </div>
          ))}

          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ left: '68%', top: '61%' }}
          >
            <HollowTree level={level} />
          </div>

          {(() => {
            const levelAnimalOffset: Record<DifficultyLevel, number> = {
              easy: 0,
              medium: 2,
              hard: 1,
              extreme: 3,
              impossible: 4,
            };
            const paneAnimal =
              ALL_FOREST_ANIMALS[
                (playerIndex + levelAnimalOffset[level]) % ALL_FOREST_ANIMALS.length
              ];
            return (
              <ForestFrog
                key={`${level}-${playerIndex}-${paneAnimal}`}
                animal={paneAnimal}
                instanceId={`mp-${playerIndex}-${level}`}
                paused={globalPaused || showSquirrelTutor || modalChestIdx !== null || isFainted}
              />
            );
          })()}

          <AdventurerSprite
            xPercent={pos.x}
            yPercent={pos.y}
            facingLeft={facingLeft}
            isMoving={isMoving}
            isCelebrating={done && !isFainted}
            isDancing={isDancing}
            isHungry={hunger < 60}
            isVeryHungry={hunger < 35}
            isFainted={isFainted}
            avatarId={profile.avatarId}
          />
        </div>

        {/* Bottom Control Prompt */}
        {!modalChest && !done && (
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 px-2 w-full max-w-sm text-center">
            <div
              className={`inline-block px-2.5 py-1 rounded-xl border-2 shadow text-[10px] sm:text-xs font-bold truncate max-w-full ${
                isFainted
                  ? 'bg-rose-100 border-rose-700 text-rose-950'
                  : 'bg-amber-50/95 border-amber-900/50 text-amber-950'
              }`}
            >
              {isFainted
                ? 'Yah! Kelaparan 0% — Karakter pingsan!'
                : promptMsg
                ? promptMsg
                : isDancing
                ? 'Asyik! Petualang sedang menari gembira!'
                : isKbControlled && nearestChestIndex !== null
                ? `Dekat Kotak #${nearestChestIndex + 1} · Tekan ${control.chestPromptBadge}`
                : control.walkHint}
            </div>
          </div>
        )}

        {/* Contained Question Overlay */}
        {modalChest && (
          <QuestionModal
            chest={modalChest}
            timeLimitSeconds={levelConfig.timeLimitSeconds}
            paused={globalPaused || showSquirrelTutor}
            contained={true}
            keyboardScheme={scheme}
            manageAudioMode={false}
            playerLabel={`${profile.name} (${control.positionLabel})`}
            onResolve={handleResolveQuestion}
          />
        )}

        {/* Contained Wise Squirrel Tutor Overlay on 3 Consecutive Wrong Answers */}
        {showSquirrelTutor && !done && (
          <SquirrelTutorModal
            level={level}
            contained={true}
            playerLabel={`${profile.name} (${control.positionLabel})`}
            keyboardScheme={scheme}
            onClose={() => {
              setShowSquirrelTutor(false);
              const pending = pendingTutorFinishRef.current;
              if (pending) {
                pendingTutorFinishRef.current = null;
                setDone(true);
                onFinish(playerIndex, pending);
              } else if (hunger < 60) {
                soundFX.playStomachGrowl(hunger < 35);
              }
            }}
          />
        )}

        {/* Finished / Fainted Waiting Overlay */}
        {done && (
          <div className="absolute inset-0 z-[45] flex items-center justify-center p-3 bg-emerald-950/75 backdrop-blur-sm">
            <div
              className={`rounded-3xl border-4 p-4 text-center max-w-xs shadow-xl ${
                isFainted ? 'bg-rose-50 border-rose-800' : 'bg-amber-50 border-amber-900'
              }`}
            >
              {isFainted ? (
                <AlertTriangle className="w-9 h-9 text-rose-600 mx-auto mb-1.5" />
              ) : (
                <CheckCircle2 className="w-9 h-9 text-emerald-700 mx-auto mb-1.5" />
              )}
              <h3 className="font-display text-lg font-bold text-amber-950 mb-1">
                {isFainted ? `${profile.name} Pingsan!` : `${profile.name} Selesai!`}
              </h3>
              {isFainted && (
                <p className="text-xs font-bold text-rose-700 mb-1">
                  Kelaparan mencapai 0% · Permainan berakhir!
                </p>
              )}
              <p className="font-mono text-base font-bold text-emerald-800 mb-1.5 tabular-nums">
                {foods.length} Buah · {foods.length} Poin
              </p>
              <p className="text-xs text-stone-600 font-semibold">
                {finishedCount >= playerCount
                  ? 'Menghitung hasil pertandingan...'
                  : 'Menunggu pemain lain menyelesaikan kotak...'}
              </p>
            </div>
          </div>
        )}

        {/* Playful Warning Overlay in Last Player's Pane When Poking Friend's Screen */}
        <AnimatePresence>
          {mischiefAlert && (
            <motion.div
              key={mischiefAlert.seq}
              initial={{ opacity: 0, scale: 0.72, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: [0, -2, 2, -1, 0] }}
              exit={{ opacity: 0, scale: 0.85, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute inset-x-3 top-4 z-[55] flex justify-center"
            >
              <div className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-amber-100/95 border-4 border-rose-600 shadow-[0_10px_24px_rgba(0,0,0,0.45)] text-center max-w-[92%]">
                <p className="font-display text-lg sm:text-2xl font-extrabold text-rose-700 leading-tight drop-shadow-xs">
                  Eits! Jangan ya!
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-bold text-amber-950">
                  Jangan pencet layar {mischiefAlert.targetName} — main di bagianmu sendiri!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Flying Food Animations */}
      <AnimatePresence>
        {flyingFood && (
          <motion.div
            key={`ff-${playerIndex}-${flyingFood.id}`}
            initial={{
              position: 'fixed',
              left: flyingFood.startX - 24,
              top: flyingFood.startY - 24,
              scale: 1.25,
              opacity: 1,
              zIndex: 60,
            }}
            animate={{
              left: flyingFood.endX - 18,
              top: flyingFood.endY - 18,
              scale: 0.55,
              opacity: 0.95,
            }}
            exit={{ opacity: 0, scale: 0.25 }}
            transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none flex items-center -space-x-3 drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
          >
            {Array.from({ length: flyingFood.count }).map((_, i) => (
              <FoodIllustration key={i} type={flyingFood.food} className="w-10 h-10" />
            ))}
          </motion.div>
        )}

        {flyingBerries.map((berry) => (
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
    </section>
  );
};

export const MultiplayerForestGame: React.FC<MultiplayerForestGameProps> = ({
  playerCount,
  profiles,
  level,
  questionSets,
  isMuted,
  onToggleMute,
  isFullscreen = false,
  onToggleFullscreen,
  onUpdateAllProfiles,
  onExitToMenu,
  onRestartGame,
  onGameComplete,
}) => {
  const levelConfig = LEVEL_CONFIGS[level];

  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmExit, setShowConfirmExit] = useState(false);
  const [showDualAvatarModal, setShowDualAvatarModal] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [openModalMap, setOpenModalMap] = useState<Record<number, boolean>>({});
  const [finishedCount, setFinishedCount] = useState(0);
  const [mischiefAlert, setMischiefAlert] = useState<MischiefAlertState | null>(null);

  const resultsRef = useRef<Array<PlayerRunResult | null>>([null, null, null, null]);
  const completionTriggeredRef = useRef(false);
  const finishTimerRef = useRef<number | null>(null);
  const mischiefTimerRef = useRef<number | null>(null);
  const mischiefSeqRef = useRef(0);

  const globalPaused = isPaused || showConfirmExit || showDualAvatarModal;

  const triggerLastPlayerMischief = useCallback((targetPlayerName: string) => {
    soundFX.playMischiefWarning();
    mischiefSeqRef.current += 1;
    setMischiefAlert({
      seq: mischiefSeqRef.current,
      targetName: targetPlayerName,
    });
    if (mischiefTimerRef.current) {
      window.clearTimeout(mischiefTimerRef.current);
    }
    mischiefTimerRef.current = window.setTimeout(() => {
      setMischiefAlert(null);
      mischiefTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current) window.clearTimeout(finishTimerRef.current);
      if (mischiefTimerRef.current) window.clearTimeout(mischiefTimerRef.current);
    };
  }, []);

  // Sync music mode when any player has an open question modal
  useEffect(() => {
    const anyModalOpen = Object.values(openModalMap).some(Boolean);
    soundFX.setMusicMode(anyModalOpen && !globalPaused ? 'timer' : 'forest');
    return () => {
      soundFX.setTimerUrgent(false);
      soundFX.setMusicMode('forest');
    };
  }, [openModalMap, globalPaused]);

  // Periodic level-specific ambient atmosphere sound effect for multiplayer exploration
  useEffect(() => {
    const anyModalOpen = Object.values(openModalMap).some(Boolean);
    if (globalPaused || anyModalOpen || finishedCount >= playerCount) return;

    const ambientIntervalMs =
      level === 'impossible' ? 8500 : level === 'extreme' ? 9000 : 10500;
    const ambientId = window.setInterval(() => {
      soundFX.playLevelAmbient(level);
    }, ambientIntervalMs);
    return () => window.clearInterval(ambientId);
  }, [level, globalPaused, openModalMap, finishedCount, playerCount]);

  const handleModalStateChange = useCallback((idx: number, isOpen: boolean) => {
    setOpenModalMap((prev) => {
      if (Boolean(prev[idx]) === isOpen) return prev;
      return { ...prev, [idx]: isOpen };
    });
  }, []);

  const handlePlayerFinish = useCallback(
    (idx: number, result: PlayerRunResult) => {
      resultsRef.current[idx] = result;
      let count = 0;
      for (let i = 0; i < playerCount; i += 1) {
        if (resultsRef.current[i] !== null) count += 1;
      }
      setFinishedCount(count);

      if (count >= playerCount && !completionTriggeredRef.current) {
        completionTriggeredRef.current = true;
        const finalResults: PlayerRunResult[] = [];
        for (let i = 0; i < playerCount; i += 1) {
          finalResults.push(resultsRef.current[i]!);
        }
        finishTimerRef.current = window.setTimeout(() => {
          onGameComplete(finalResults);
        }, 650);
      }
    },
    [onGameComplete, playerCount]
  );

  const gridClasses =
    playerCount === 2
      ? 'grid-cols-1 grid-rows-2 sm:grid-cols-2 sm:grid-rows-1'
      : playerCount === 3
      ? 'grid-cols-1 grid-rows-3 md:grid-cols-3 md:grid-rows-1'
      : 'grid-cols-2 grid-rows-2';

  const playerIndices = Array.from({ length: playerCount }, (_, idx) => idx);

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="relative h-dvh min-h-[540px] w-full flex flex-col bg-emerald-950 overflow-hidden select-none"
    >
      {/* Shared Top Control Bar */}
      <header className="relative z-30 w-full bg-amber-50/95 backdrop-blur-sm border-b-3 border-amber-900/80 shadow-md px-3 sm:px-5 py-2 shrink-0">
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

            {onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh untuk proyektor'}
                title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh Proyektor'}
                className="p-1.5 rounded-xl bg-white hover:bg-amber-100 text-stone-800 border border-amber-900/20 cursor-pointer transition-colors"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 text-amber-800" />
                ) : (
                  <Maximize2 className="w-4 h-4 text-emerald-800" />
                )}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-display font-bold text-amber-950">
            <Users className="w-4 h-4 text-emerald-700 hidden sm:inline" />
            <span>
              Multiplayer {playerCount} Pemain · {levelConfig.id.toUpperCase()}
            </span>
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
            <span>
              {playerCount === 2 ? 'Ganti Avatar Keduanya' : `Ganti Avatar (${playerCount}P)`}
            </span>
          </button>
        </div>
      </header>

      {/* Dynamic Split-Screen Grid for 2, 3, or 4 Players */}
      <div className={`relative flex-1 min-h-0 grid ${gridClasses} gap-1 bg-amber-900 overflow-hidden`}>
        {playerIndices.map((idx) => (
          <MultiplayerPane
            key={idx}
            playerIndex={idx}
            playerCount={playerCount}
            profile={profiles[idx]}
            level={level}
            questions={questionSets[idx]}
            globalPaused={globalPaused}
            bgFailed={bgFailed}
            onBgError={() => setBgFailed(true)}
            finishedCount={finishedCount}
            mischiefAlert={idx === playerCount - 1 ? mischiefAlert : null}
            onLastPlayerMischief={idx < playerCount - 1 ? triggerLastPlayerMischief : undefined}
            onModalStateChange={handleModalStateChange}
            onFinish={handlePlayerFinish}
          />
        ))}
      </div>

      {/* Multi-Player Avatar Switcher Modal */}
      {showDualAvatarModal && (
        <DualProfileModal
          playerCount={playerCount}
          profiles={profiles}
          onSave={(updated) => {
            onUpdateAllProfiles(updated);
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
          onRestart={() => {
            setIsPaused(false);
            soundFX.setTimerUrgent(false);
            soundFX.setMusicMode('forest');
            onRestartGame();
          }}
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
