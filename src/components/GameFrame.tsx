import React, { useEffect, useState } from 'react';
import { ArrowLeft, RotateCcw, Star, Timer, Trophy, ArrowRight } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { Difficulty, IndividualGameId } from '../types/game';
import { INDIVIDUAL_GAME_CARDS, REWARD_TROPHY_IMAGE, getAchievementLevel } from '../data/foods';
import { soundEngine } from '../utils/audio';

interface GameFrameProps {
  gameId: IndividualGameId;
  title: string;
  progressText?: string;
  children: React.ReactNode;
  isFinished?: boolean;
  runCorrect?: number;
  runWrong?: number;
  runBonus?: number;
  finishMessage?: string;
  onRestart: () => void;
  showDifficultySelector?: boolean;
}

export const GameFrame: React.FC<GameFrameProps> = ({
  gameId,
  title,
  progressText,
  children,
  isFinished = false,
  runCorrect = 0,
  runWrong = 0,
  runBonus = 20,
  finishMessage,
  onRestart,
  showDifficultySelector = false,
}) => {
  const {
    setScreen,
    setActiveIndividualGame,
    totalPoints,
    difficulty,
    setDifficulty,
    teacherConfig,
  } = useGame();

  const [secondsLeft, setSecondsLeft] = useState<number | null>(() =>
    teacherConfig.durationMinutes > 0 ? teacherConfig.durationMinutes * 60 : null
  );

  useEffect(() => {
    setSecondsLeft(teacherConfig.durationMinutes > 0 ? teacherConfig.durationMinutes * 60 : null);
  }, [teacherConfig.durationMinutes, gameId]);

  useEffect(() => {
    if (secondsLeft === null || isFinished) return;
    if (secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [secondsLeft, isFinished]);

  const currentIdx = INDIVIDUAL_GAME_CARDS.findIndex((g) => g.id === gameId);
  const nextGame =
    INDIVIDUAL_GAME_CARDS[(currentIdx + 1) % INDIVIDUAL_GAME_CARDS.length];

  const level = getAchievementLevel(totalPoints);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-5">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-slate-200 rounded-3xl px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setScreen('menu_individu')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 text-sm cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Pilih Game</span>
          </button>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-800">{title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {showDifficultySelector && !isFinished && (
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl">
              {(['mudah', 'sedang', 'menantang'] as Difficulty[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setDifficulty(lvl);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                    difficulty === lvl
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          )}

          {progressText && (
            <span className="text-sm font-bold text-slate-600 tabular-nums">{progressText}</span>
          )}

          {secondsLeft !== null && (
            <span
              className={`inline-flex items-center gap-1.5 text-sm font-bold tabular-nums ${
                secondsLeft === 0 ? 'text-rose-600' : 'text-sky-700'
              }`}
            >
              <Timer className="w-4 h-4" />
              {secondsLeft === 0 ? 'Waktu Habis' : formatTime(secondsLeft)}
            </span>
          )}

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-amber-100 text-amber-900 font-extrabold text-sm tabular-nums">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>{totalPoints} Poin</span>
          </div>
        </div>
      </div>

      {/* Main Content or Finish Card */}
      {isFinished ? (
        <div className="animate-pop-in bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-10 text-center space-y-6 shadow-sm">
          <div className="w-36 h-36 mx-auto rounded-3xl overflow-hidden border-4 border-amber-200 shadow-sm">
            <img
              src={REWARD_TROPHY_IMAGE}
              alt="Piala Kemenangan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <p className="text-sm font-bold text-emerald-700">Misi Selesai</p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {finishMessage || 'Hebat Sekali! Kamu Berhasil!'}
            </h3>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              Tingkatanmu saat ini: <strong className="text-emerald-700">{level.title}</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-xs font-bold text-emerald-700">Jawaban Benar</p>
              <p className="font-display text-3xl font-bold text-emerald-900 tabular-nums mt-1">
                {runCorrect}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <p className="text-xs font-bold text-rose-700">Perlu Latihan</p>
              <p className="font-display text-3xl font-bold text-rose-900 tabular-nums mt-1">
                {runWrong}
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-xs font-bold text-amber-800">Bonus Selesai</p>
              <p className="font-display text-3xl font-bold text-amber-900 tabular-nums mt-1">
                +{runBonus} Poin
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRestart();
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-lg shadow-sm cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Bermain Lagi</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveIndividualGame(nextGame.id);
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-sm cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <span>Lanjut: {nextGame.title.replace(/^\d+\.\s*/, '')}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setScreen('penghargaan')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-base cursor-pointer whitespace-nowrap"
            >
              <Trophy className="w-5 h-5" />
              <span>Koleksi Bintang</span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('home')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-base cursor-pointer whitespace-nowrap"
            >
              <span>Menu Utama</span>
            </button>
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
};
