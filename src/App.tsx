/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ForestGame } from './components/ForestGame';
import { LevelSelect } from './components/LevelSelect';
import { MultiplayerForestGame, PlayerRunResult } from './components/MultiplayerForestGame';
import { StartMenu } from './components/StartMenu';
import { SummaryScreen } from './components/SummaryScreen';
import { getQuestionsForLevel, getRewardForPoints, LEVEL_CONFIGS } from './data/questions';
import {
  DifficultyLevel,
  FoodType,
  GameMode,
  GameScreen,
  LeaderboardEntry,
  MultiplayerPlayerCount,
  PlayerProfile,
  PlayerResultSummary,
  Question,
} from './types/game';
import {
  addLeaderboardEntry,
  clearLeaderboard,
  loadAllPlayerProfiles,
  loadLeaderboard,
  saveAllPlayerProfiles,
  savePlayerProfile,
} from './utils/leaderboard';
import { soundFX } from './utils/sound';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [gameMode, setGameMode] = useState<GameMode>('solo');
  const [playerCount, setPlayerCount] = useState<MultiplayerPlayerCount>(2);
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>('easy');
  const [questionSets, setQuestionSets] = useState<
    [Question[], Question[], Question[], Question[]]
  >([[], [], [], []]);
  const [gameKey, setGameKey] = useState(0);

  const [profiles, setProfiles] = useState<
    [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
  >(() => loadAllPlayerProfiles());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());
  const [lastEntryId, setLastEntryId] = useState<string | null>(null);

  const [finalFoods, setFinalFoods] = useState<FoodType[]>([]);
  const [finalCorrect, setFinalCorrect] = useState(0);
  const [finalWrong, setFinalWrong] = useState(0);
  const [finalFainted, setFinalFainted] = useState(false);
  const [multiplayerResults, setMultiplayerResults] = useState<PlayerResultSummary[] | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Track browser fullscreen state for projector mode
  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const handleToggleFullscreen = async () => {
    soundFX.playButtonClick();
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted by parent frame policy
    }
  };

  // Start relaxing forest background music immediately if allowed, and unlock reliably on any user gesture
  useEffect(() => {
    let cancelled = false;
    soundFX.startBackgroundMusic();

    const unlockAudio = () => {
      if (cancelled || soundFX.muted) return;
      soundFX.startBackgroundMusic();
      void soundFX.ensureAudioRunning().then((running) => {
        if (running) {
          window.removeEventListener('pointerdown', unlockAudio);
          window.removeEventListener('touchstart', unlockAudio);
          window.removeEventListener('click', unlockAudio);
          window.removeEventListener('keydown', unlockAudio);
        }
      });
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  // Switch between menu soundtrack and level-specific soundtrack & SFX
  useEffect(() => {
    soundFX.setMusicContext(screen === 'playing' ? selectedLevel : 'menu');
  }, [screen, selectedLevel]);

  const profile = profiles[0];

  const handleUpdateProfile = (updated: PlayerProfile) => {
    setProfiles((prev) => {
      const next: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile] = [
        updated,
        prev[1],
        prev[2],
        prev[3],
      ];
      return next;
    });
    savePlayerProfile(updated);
  };

  const handleUpdateAllProfiles = (
    updated: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
  ) => {
    setProfiles(updated);
    saveAllPlayerProfiles(updated);
  };

  const handleClearLeaderboard = () => {
    clearLeaderboard();
    setLeaderboard([]);
    setLastEntryId(null);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    soundFX.setMuted(nextMuted);
    setIsMuted(nextMuted);
    if (!nextMuted) {
      soundFX.startBackgroundMusic();
      soundFX.playButtonClick();
    }
  };

  const startLevelSession = (level: DifficultyLevel) => {
    const cfg = LEVEL_CONFIGS[level];
    const drawnSets: [Question[], Question[], Question[], Question[]] = [
      getQuestionsForLevel(level, cfg.totalChests),
      getQuestionsForLevel(level, cfg.totalChests),
      getQuestionsForLevel(level, cfg.totalChests),
      getQuestionsForLevel(level, cfg.totalChests),
    ];
    soundFX.setMusicContext(level);
    soundFX.setMusicMode('forest');
    soundFX.playLevelStart(level);
    setSelectedLevel(level);
    setQuestionSets(drawnSets);
    setFinalFainted(false);
    setMultiplayerResults(null);
    setGameKey((k) => k + 1);
    setScreen('playing');
  };

  const handleGameComplete = (
    collectedFoods: FoodType[],
    correctCount: number,
    wrongCount: number,
    cheated: boolean,
    fainted = false
  ) => {
    const points = collectedFoods.length;
    const reward = getRewardForPoints(points);
    const entryId = `run-${selectedLevel}-${gameKey}-${Date.now()}`;
    const newEntry: LeaderboardEntry = {
      id: entryId,
      playerName: profile.name,
      avatarId: profile.avatarId,
      grade: profile.grade,
      level: selectedLevel,
      points,
      fruitsCount: points,
      correctCount,
      wrongCount,
      rewardBadge: reward.badgeTitle,
      createdAt: Date.now(),
      cheated,
    };

    const updatedBoard = addLeaderboardEntry(newEntry);
    setLeaderboard(updatedBoard);
    setLastEntryId(entryId);
    setMultiplayerResults(null);

    setFinalFoods(collectedFoods);
    setFinalCorrect(correctCount);
    setFinalWrong(wrongCount);
    setFinalFainted(fainted);
    setScreen('summary');
  };

  const handleMultiplayerComplete = (results: PlayerRunResult[]) => {
    const now = Date.now();
    let updatedBoard = leaderboard;
    const summaries: PlayerResultSummary[] = [];

    results.forEach((run, idx) => {
      const p = profiles[idx];
      const pts = run.foods.length;
      const entryId = `mp${idx + 1}-${selectedLevel}-${gameKey}-${now + idx}`;
      const entry: LeaderboardEntry = {
        id: entryId,
        playerName: p.name,
        avatarId: p.avatarId,
        grade: p.grade,
        level: selectedLevel,
        points: pts,
        fruitsCount: pts,
        correctCount: run.correct,
        wrongCount: run.wrong,
        rewardBadge: getRewardForPoints(pts).badgeTitle,
        createdAt: now + idx,
        cheated: run.cheated,
      };
      updatedBoard = addLeaderboardEntry(entry);
      summaries.push({
        profile: p,
        foods: run.foods,
        correctCount: run.correct,
        wrongCount: run.wrong,
        cheated: run.cheated,
        fainted: Boolean(run.fainted),
        entryId,
      });
    });

    setLeaderboard(updatedBoard);

    const bestSummary = [...summaries].sort((a, b) => {
      if (b.foods.length !== a.foods.length) return b.foods.length - a.foods.length;
      return b.correctCount - a.correctCount;
    })[0];

    setLastEntryId(bestSummary.entryId);
    setFinalFoods(bestSummary.foods);
    setFinalCorrect(bestSummary.correctCount);
    setFinalWrong(bestSummary.wrongCount);
    setFinalFainted(false);
    setMultiplayerResults(summaries);
    setScreen('summary');
  };

  if (screen === 'menu') {
    return (
      <StartMenu
        profile={profile}
        profiles={profiles}
        playerCount={playerCount}
        onChangePlayerCount={setPlayerCount}
        leaderboard={leaderboard}
        onUpdateProfile={handleUpdateProfile}
        onUpdateAllProfiles={handleUpdateAllProfiles}
        onClearLeaderboard={handleClearLeaderboard}
        onStartPlay={() => {
          setGameMode('solo');
          setScreen('levelSelect');
        }}
        onStartMultiplayer={() => {
          setGameMode('multiplayer');
          setScreen('levelSelect');
        }}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />
    );
  }

  if (screen === 'levelSelect') {
    return (
      <LevelSelect
        gameMode={gameMode}
        playerCount={playerCount}
        onChangePlayerCount={setPlayerCount}
        profiles={profiles}
        onUpdateAllProfiles={handleUpdateAllProfiles}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onSelectLevel={startLevelSession}
        onBackToMenu={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'playing') {
    if (gameMode === 'multiplayer') {
      return (
        <MultiplayerForestGame
          key={`mp-${playerCount}-${selectedLevel}-${gameKey}`}
          playerCount={playerCount}
          profiles={profiles}
          level={selectedLevel}
          questionSets={questionSets}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onUpdateAllProfiles={handleUpdateAllProfiles}
          onExitToMenu={() => setScreen('menu')}
          onRestartGame={() => startLevelSession(selectedLevel)}
          onGameComplete={handleMultiplayerComplete}
        />
      );
    }

    return (
      <ForestGame
        key={`${selectedLevel}-${gameKey}`}
        profile={profile}
        level={selectedLevel}
        questions={questionSets[0]}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onExitToMenu={() => setScreen('menu')}
        onRestartGame={() => startLevelSession(selectedLevel)}
        onGameComplete={handleGameComplete}
      />
    );
  }

  return (
    <SummaryScreen
      profile={profile}
      level={selectedLevel}
      collectedFoods={finalFoods}
      correctCount={finalCorrect}
      wrongCount={finalWrong}
      fainted={finalFainted}
      multiplayerResults={multiplayerResults}
      leaderboard={leaderboard}
      highlightEntryId={lastEntryId}
      isMuted={isMuted}
      onToggleMute={handleToggleMute}
      isFullscreen={isFullscreen}
      onToggleFullscreen={handleToggleFullscreen}
      onClearLeaderboard={handleClearLeaderboard}
      onPlayAgain={() => startLevelSession(selectedLevel)}
      onBackToMenu={() => setScreen('menu')}
    />
  );
}
