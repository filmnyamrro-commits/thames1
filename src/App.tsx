/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ForestGame } from './components/ForestGame';
import { LevelSelect } from './components/LevelSelect';
import { MultiplayerForestGame } from './components/MultiplayerForestGame';
import { StartMenu } from './components/StartMenu';
import { SummaryScreen } from './components/SummaryScreen';
import { getQuestionsForLevel, getRewardForPoints, LEVEL_CONFIGS } from './data/questions';
import {
  DifficultyLevel,
  FoodType,
  GameMode,
  GameScreen,
  LeaderboardEntry,
  PlayerProfile,
  PlayerResultSummary,
  Question,
} from './types/game';
import {
  addLeaderboardEntry,
  clearLeaderboard,
  loadLeaderboard,
  loadPlayer2Profile,
  loadPlayerProfile,
  savePlayer2Profile,
  savePlayerProfile,
} from './utils/leaderboard';
import { soundFX } from './utils/sound';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [gameMode, setGameMode] = useState<GameMode>('solo');
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>('easy');
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [sessionQuestionsP2, setSessionQuestionsP2] = useState<Question[]>([]);
  const [gameKey, setGameKey] = useState(0);

  const [profile, setProfile] = useState<PlayerProfile>(() => loadPlayerProfile());
  const [profile2, setProfile2] = useState<PlayerProfile>(() => loadPlayer2Profile());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());
  const [lastEntryId, setLastEntryId] = useState<string | null>(null);

  const [finalFoods, setFinalFoods] = useState<FoodType[]>([]);
  const [finalCorrect, setFinalCorrect] = useState(0);
  const [finalWrong, setFinalWrong] = useState(0);
  const [multiplayerResults, setMultiplayerResults] = useState<
    [PlayerResultSummary, PlayerResultSummary] | null
  >(null);
  const [isMuted, setIsMuted] = useState(false);

  // Start ambient forest background music on first user gesture (browser autoplay safe)
  useEffect(() => {
    const unlockAudio = () => {
      if (!soundFX.muted) {
        soundFX.startBackgroundMusic();
      }
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  const handleUpdateProfile = (updated: PlayerProfile) => {
    setProfile(updated);
    savePlayerProfile(updated);
  };

  const handleUpdateDualProfiles = (updated1: PlayerProfile, updated2: PlayerProfile) => {
    setProfile(updated1);
    setProfile2(updated2);
    savePlayerProfile(updated1);
    savePlayer2Profile(updated2);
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
    const drawnQuestions1 = getQuestionsForLevel(level, cfg.totalChests);
    const drawnQuestions2 = getQuestionsForLevel(level, cfg.totalChests);
    setSelectedLevel(level);
    setSessionQuestions(drawnQuestions1);
    setSessionQuestionsP2(drawnQuestions2);
    setMultiplayerResults(null);
    setGameKey((k) => k + 1);
    setScreen('playing');
  };

  const handleGameComplete = (
    collectedFoods: FoodType[],
    correctCount: number,
    wrongCount: number,
    cheated: boolean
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
    setScreen('summary');
  };

  const handleMultiplayerComplete = (
    p1: { foods: FoodType[]; correct: number; wrong: number; cheated: boolean },
    p2: { foods: FoodType[]; correct: number; wrong: number; cheated: boolean }
  ) => {
    const now = Date.now();
    const p1Pts = p1.foods.length;
    const p2Pts = p2.foods.length;
    const entryId1 = `mp1-${selectedLevel}-${gameKey}-${now}`;
    const entryId2 = `mp2-${selectedLevel}-${gameKey}-${now + 1}`;

    const entry1: LeaderboardEntry = {
      id: entryId1,
      playerName: profile.name,
      avatarId: profile.avatarId,
      grade: profile.grade,
      level: selectedLevel,
      points: p1Pts,
      fruitsCount: p1Pts,
      correctCount: p1.correct,
      wrongCount: p1.wrong,
      rewardBadge: getRewardForPoints(p1Pts).badgeTitle,
      createdAt: now,
      cheated: p1.cheated,
    };

    const entry2: LeaderboardEntry = {
      id: entryId2,
      playerName: profile2.name,
      avatarId: profile2.avatarId,
      grade: profile2.grade,
      level: selectedLevel,
      points: p2Pts,
      fruitsCount: p2Pts,
      correctCount: p2.correct,
      wrongCount: p2.wrong,
      rewardBadge: getRewardForPoints(p2Pts).badgeTitle,
      createdAt: now + 1,
      cheated: p2.cheated,
    };

    addLeaderboardEntry(entry1);
    const updatedBoard = addLeaderboardEntry(entry2);
    setLeaderboard(updatedBoard);
    setLastEntryId(p1Pts >= p2Pts ? entryId1 : entryId2);

    const best = p1Pts >= p2Pts ? p1 : p2;
    setFinalFoods(best.foods);
    setFinalCorrect(best.correct);
    setFinalWrong(best.wrong);
    setMultiplayerResults([
      {
        profile,
        foods: p1.foods,
        correctCount: p1.correct,
        wrongCount: p1.wrong,
        cheated: p1.cheated,
        entryId: entryId1,
      },
      {
        profile: profile2,
        foods: p2.foods,
        correctCount: p2.correct,
        wrongCount: p2.wrong,
        cheated: p2.cheated,
        entryId: entryId2,
      },
    ]);
    setScreen('summary');
  };

  if (screen === 'menu') {
    return (
      <StartMenu
        profile={profile}
        profile2={profile2}
        leaderboard={leaderboard}
        onUpdateProfile={handleUpdateProfile}
        onUpdateDualProfiles={handleUpdateDualProfiles}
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
      />
    );
  }

  if (screen === 'levelSelect') {
    return (
      <LevelSelect
        gameMode={gameMode}
        profile1={profile}
        profile2={profile2}
        onUpdateDualProfiles={handleUpdateDualProfiles}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onSelectLevel={startLevelSession}
        onBackToMenu={() => setScreen('menu')}
      />
    );
  }

  if (screen === 'playing') {
    if (gameMode === 'multiplayer') {
      return (
        <MultiplayerForestGame
          key={`mp-${selectedLevel}-${gameKey}`}
          profile1={profile}
          profile2={profile2}
          level={selectedLevel}
          questions1={sessionQuestions}
          questions2={sessionQuestionsP2}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onUpdateDualProfiles={handleUpdateDualProfiles}
          onExitToMenu={() => setScreen('menu')}
          onGameComplete={handleMultiplayerComplete}
        />
      );
    }

    return (
      <ForestGame
        key={`${selectedLevel}-${gameKey}`}
        profile={profile}
        level={selectedLevel}
        questions={sessionQuestions}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onExitToMenu={() => setScreen('menu')}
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
      multiplayerResults={multiplayerResults}
      leaderboard={leaderboard}
      highlightEntryId={lastEntryId}
      isMuted={isMuted}
      onToggleMute={handleToggleMute}
      onClearLeaderboard={handleClearLeaderboard}
      onPlayAgain={() => startLevelSession(selectedLevel)}
      onBackToMenu={() => setScreen('menu')}
    />
  );
}
