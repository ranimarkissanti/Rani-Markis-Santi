import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AppScreen,
  Difficulty,
  GroupGameId,
  IndividualGameId,
  PlaySessionLog,
  TeacherConfig,
} from '../types/game';
import { REWARD_BADGES, SURPRISE_STICKERS } from '../data/foods';
import { soundEngine } from '../utils/audio';

const STORAGE_KEY = 'petualangan_makanan_sehat_v1';

interface StoredData {
  playerName: string;
  totalPoints: number;
  totalCorrect: number;
  totalWrong: number;
  awardedKeys: string[];
  completedGames: IndividualGameId[];
  unlockedBadges: string[];
  unlockedStickers: string[];
  sessionLogs: PlaySessionLog[];
  teacherConfig: TeacherConfig;
}

const DEFAULT_TEACHER_CONFIG: TeacherConfig = {
  mode: 'individu',
  selectedIndividualGame: 'tebak_gambar',
  selectedGroupGame: 'lomba_keranjang',
  groupCount: 2,
  groupNames: ['Kelompok Apel', 'Kelompok Wortel', 'Kelompok Pisang', 'Kelompok Brokoli'],
  durationMinutes: 0,
  difficulty: 'mudah',
};

const DEFAULT_DATA: StoredData = {
  playerName: 'Adik Sehat',
  totalPoints: 0,
  totalCorrect: 0,
  totalWrong: 0,
  awardedKeys: [],
  completedGames: [],
  unlockedBadges: [],
  unlockedStickers: [],
  sessionLogs: [],
  teacherConfig: DEFAULT_TEACHER_CONFIG,
};

interface CelebrationPopup {
  title: string;
  subtitle: string;
  emoji: string;
}

interface GameContextValue {
  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  activeIndividualGame: IndividualGameId;
  setActiveIndividualGame: (id: IndividualGameId) => void;
  activeGroupGame: GroupGameId;
  setActiveGroupGame: (id: GroupGameId) => void;
  playerName: string;
  setPlayerName: (name: string) => void;
  totalPoints: number;
  totalCorrect: number;
  totalWrong: number;
  awardedKeys: string[];
  completedGames: IndividualGameId[];
  unlockedBadges: string[];
  unlockedStickers: string[];
  sessionLogs: PlaySessionLog[];
  teacherConfig: TeacherConfig;
  updateTeacherConfig: (patch: Partial<TeacherConfig>) => void;
  difficulty: Difficulty;
  setDifficulty: (diff: Difficulty) => void;
  isMuted: boolean;
  toggleMute: () => void;
  celebration: CelebrationPopup | null;
  dismissCelebration: () => void;
  /**
   * Awards points at most once per uniqueKey so re-answering never double-counts.
   * Returns true if points were actually awarded, false if already awarded.
   */
  awardPointsOnce: (uniqueKey: string, points: number, countAsCorrect?: boolean) => boolean;
  recordWrongAnswer: () => void;
  completeIndividualGame: (
    gameId: IndividualGameId,
    gameTitle: string,
    correctInRun: number,
    wrongInRun: number,
    bonusPoints?: number
  ) => number;
  recordGroupSession: (
    groupGameId: GroupGameId,
    gameTitle: string,
    teamResults: { name: string; score: number; correct: number; wrong: number }[]
  ) => void;
  resetAllProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<StoredData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredData>;
        return {
          ...DEFAULT_DATA,
          ...parsed,
          teacherConfig: {
            ...DEFAULT_TEACHER_CONFIG,
            ...(parsed.teacherConfig || {}),
          },
        };
      }
    } catch {
      // ignore corrupted storage
    }
    return DEFAULT_DATA;
  });

  const [screen, setScreenState] = useState<AppScreen>('home');
  const [activeIndividualGame, setActiveIndividualGame] =
    useState<IndividualGameId>('tebak_gambar');
  const [activeGroupGame, setActiveGroupGame] = useState<GroupGameId>('lomba_keranjang');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [celebration, setCelebration] = useState<CelebrationPopup | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
  }, [data]);

  const setScreen = useCallback((next: AppScreen) => {
    soundEngine.playClick();
    soundEngine.stopSpeech();
    setScreenState(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) {
        soundEngine.startBgm();
      }
      return next;
    });
  }, []);

  const evaluateUnlocks = useCallback((state: StoredData): { updated: StoredData; newlyUnlocked: CelebrationPopup | null } => {
    const badges = new Set(state.unlockedBadges);
    const stickers = new Set(state.unlockedStickers);
    let newlyUnlocked: CelebrationPopup | null = null;

    const addBadge = (id: string) => {
      if (!badges.has(id)) {
        badges.add(id);
        const found = REWARD_BADGES.find((b) => b.id === id);
        if (found && !newlyUnlocked) {
          newlyUnlocked = {
            title: `Penghargaan Baru: ${found.title}!`,
            subtitle: found.description,
            emoji: found.emoji,
          };
        }
      }
    };

    if (state.totalPoints >= 10) addBadge('bintang_sehat');
    if (
      state.completedGames.includes('tebak_gambar') ||
      state.completedGames.includes('pilih_sehat')
    ) {
      addBadge('pecinta_buah');
    }
    if (
      state.completedGames.includes('kelompok_makanan') ||
      state.completedGames.includes('puzzle')
    ) {
      addBadge('sahabat_sayur');
    }
    if (
      state.completedGames.includes('memasak') ||
      state.completedGames.includes('susun_piring')
    ) {
      addBadge('medali_chef_cilik');
    }
    if (state.totalPoints >= 71) addBadge('piala_sahabat');
    if (state.totalPoints >= 121 || state.completedGames.length >= 7) {
      addBadge('master_chef_cilik');
    }

    // Unlock surprise stickers every completed game
    state.completedGames.forEach((_, idx) => {
      const sticker = SURPRISE_STICKERS[idx % SURPRISE_STICKERS.length];
      if (sticker && !stickers.has(sticker.id)) {
        stickers.add(sticker.id);
      }
    });

    return {
      updated: {
        ...state,
        unlockedBadges: Array.from(badges),
        unlockedStickers: Array.from(stickers),
      },
      newlyUnlocked,
    };
  }, []);

  const awardPointsOnce = useCallback(
    (uniqueKey: string, points: number, countAsCorrect = true): boolean => {
      let awarded = false;
      setData((prev) => {
        if (prev.awardedKeys.includes(uniqueKey)) {
          return prev;
        }
        awarded = true;
        const nextRaw: StoredData = {
          ...prev,
          totalPoints: prev.totalPoints + points,
          totalCorrect: countAsCorrect ? prev.totalCorrect + 1 : prev.totalCorrect,
          awardedKeys: [...prev.awardedKeys, uniqueKey],
        };
        const { updated, newlyUnlocked } = evaluateUnlocks(nextRaw);
        if (newlyUnlocked) {
          setTimeout(() => setCelebration(newlyUnlocked), 400);
        }
        return updated;
      });
      return awarded;
    },
    [evaluateUnlocks]
  );

  const recordWrongAnswer = useCallback(() => {
    setData((prev) => ({
      ...prev,
      totalWrong: prev.totalWrong + 1,
    }));
  }, []);

  const completeIndividualGame = useCallback(
    (
      gameId: IndividualGameId,
      gameTitle: string,
      correctInRun: number,
      wrongInRun: number,
      bonusPoints = 20
    ): number => {
      let grantedBonus = 0;
      setData((prev) => {
        const bonusKey = `complete_game_${gameId}`;
        const allMissionsKey = 'complete_all_7_missions';
        const keys = [...prev.awardedKeys];
        let extraPoints = 0;

        if (!keys.includes(bonusKey)) {
          keys.push(bonusKey);
          extraPoints += bonusPoints;
          grantedBonus += bonusPoints;
        }

        const nextCompleted = prev.completedGames.includes(gameId)
          ? prev.completedGames
          : [...prev.completedGames, gameId];

        if (nextCompleted.length >= 7 && !keys.includes(allMissionsKey)) {
          keys.push(allMissionsKey);
          extraPoints += 50;
          grantedBonus += 50;
        }

        const newLog: PlaySessionLog = {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          playerOrGroupName: prev.playerName || 'Adik Sehat',
          mode: 'individu',
          gameId,
          gameTitle,
          correctCount: correctInRun,
          wrongCount: wrongInRun,
          pointsEarned: correctInRun * 10 + extraPoints,
          completed: true,
          timestamp: new Date().toISOString(),
        };

        const nextRaw: StoredData = {
          ...prev,
          totalPoints: prev.totalPoints + extraPoints,
          awardedKeys: keys,
          completedGames: nextCompleted,
          sessionLogs: [newLog, ...prev.sessionLogs].slice(0, 50),
        };

        const { updated, newlyUnlocked } = evaluateUnlocks(nextRaw);
        if (newlyUnlocked) {
          setTimeout(() => setCelebration(newlyUnlocked), 350);
        }
        return updated;
      });

      return grantedBonus;
    },
    [evaluateUnlocks]
  );

  const recordGroupSession = useCallback(
    (
      groupGameId: GroupGameId,
      gameTitle: string,
      teamResults: { name: string; score: number; correct: number; wrong: number }[]
    ) => {
      const logs: PlaySessionLog[] = teamResults.map((team, idx) => ({
        id: `${Date.now()}_${idx}`,
        playerOrGroupName: team.name,
        mode: 'kelompok',
        gameId: groupGameId,
        gameTitle,
        correctCount: team.correct,
        wrongCount: team.wrong,
        pointsEarned: team.score,
        completed: true,
        timestamp: new Date().toISOString(),
      }));

      setData((prev) => ({
        ...prev,
        sessionLogs: [...logs, ...prev.sessionLogs].slice(0, 50),
      }));
    },
    []
  );

  const setPlayerName = useCallback((name: string) => {
    setData((prev) => ({ ...prev, playerName: name || 'Adik Sehat' }));
  }, []);

  const updateTeacherConfig = useCallback((patch: Partial<TeacherConfig>) => {
    setData((prev) => ({
      ...prev,
      teacherConfig: {
        ...prev.teacherConfig,
        ...patch,
      },
    }));
  }, []);

  const setDifficulty = useCallback(
    (difficulty: Difficulty) => {
      updateTeacherConfig({ difficulty });
    },
    [updateTeacherConfig]
  );

  const resetAllProgress = useCallback(() => {
    setData(DEFAULT_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const dismissCelebration = useCallback(() => setCelebration(null), []);

  return (
    <GameContext.Provider
      value={{
        screen,
        setScreen,
        activeIndividualGame,
        setActiveIndividualGame,
        activeGroupGame,
        setActiveGroupGame,
        playerName: data.playerName,
        setPlayerName,
        totalPoints: data.totalPoints,
        totalCorrect: data.totalCorrect,
        totalWrong: data.totalWrong,
        awardedKeys: data.awardedKeys,
        completedGames: data.completedGames,
        unlockedBadges: data.unlockedBadges,
        unlockedStickers: data.unlockedStickers,
        sessionLogs: data.sessionLogs,
        teacherConfig: data.teacherConfig,
        updateTeacherConfig,
        difficulty: data.teacherConfig.difficulty,
        setDifficulty,
        isMuted,
        toggleMute,
        celebration,
        dismissCelebration,
        awardPointsOnce,
        recordWrongAnswer,
        completeIndividualGame,
        recordGroupSession,
        resetAllProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
