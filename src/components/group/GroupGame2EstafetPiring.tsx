import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { FOOD_MAP } from '../../data/foods';
import { GroupTeam } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst } from '../FeedbackOverlay';
import { createInitialTeams, GroupLeaderboardView, GroupScoreboard } from './GroupScoreboard';
import { soundEngine } from '../../utils/audio';

const ESTAFET_OPTIONS = [
  'nasi',
  'roti',
  'ikan',
  'telur',
  'tempe',
  'wortel',
  'bayam',
  'brokoli',
  'apel',
  'pisang',
  'air_putih',
  'susu',
  'permen',
  'keripik',
];

export const GroupGame2EstafetPiring: React.FC = () => {
  const { teacherConfig, setScreen, recordGroupSession } = useGame();

  const [teams, setTeams] = useState<GroupTeam[]>(() =>
    createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames)
  );
  const [teamPlates, setTeamPlates] = useState<Record<string, string[]>>({});
  const [turnIndex, setTurnIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const roundsPerTeam = 5;
  const totalTurns = teams.length * roundsPerTeam;
  const activeTeamIdx = turnIndex % teams.length;
  const activeTeam = teams[activeTeamIdx];

  const handlePickForPlate = (foodId: string) => {
    const food = FOOD_MAP[foodId];
    if (!food || isFinished) return;

    const currentPlate = teamPlates[activeTeam.id] || [];
    if (currentPlate.includes(foodId)) return;

    const existingCats = new Set(
      currentPlate.map((id) => FOOD_MAP[id]?.category).filter(Boolean)
    );
    const isNewHealthyCategory = food.isHealthy && !existingCats.has(food.category);
    const earned = food.isHealthy ? (isNewHealthyCategory ? 15 : 10) : 0;

    if (food.isHealthy) {
      soundEngine.playCorrect();
      soundEngine.speak(
        isNewHealthyCategory
          ? `Bagus ${activeTeam.name}! ${food.name} menambah variasi gizi!`
          : `Hebat! ${food.name} masuk ke piring ${activeTeam.name}!`
      );
    } else {
      soundEngine.playWrong();
      soundEngine.speak(`${food.name} sebaiknya dibatasi ya!`);
    }

    const nextPlates = {
      ...teamPlates,
      [activeTeam.id]: [...currentPlate, foodId],
    };
    setTeamPlates(nextPlates);

    const nextTeams = teams.map((t, idx) =>
      idx === activeTeamIdx
        ? {
            ...t,
            score: t.score + earned,
            correctCount: food.isHealthy ? t.correctCount + 1 : t.correctCount,
            wrongCount: food.isHealthy ? t.wrongCount : t.wrongCount + 1,
          }
        : t
    );
    setTeams(nextTeams);

    if (turnIndex + 1 >= totalTurns) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1800);
      soundEngine.playCelebration();
      recordGroupSession(
        'estafet_piring',
        'Estafet Susun Piring Sehat',
        nextTeams.map((t) => ({
          name: t.name,
          score: t.score,
          correct: t.correctCount,
          wrong: t.wrongCount,
        }))
      );
      setIsFinished(true);
    } else {
      setTurnIndex((t) => t + 1);
    }
  };

  const handleRestart = () => {
    setTeams(createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames));
    setTeamPlates({});
    setTurnIndex(0);
    setIsFinished(false);
  };

  return (
    <div className="space-y-5">
      <ConfettiBurst active={showConfetti} />

      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-slate-200 rounded-3xl px-4 py-3">
        <button
          type="button"
          onClick={() => setScreen('menu_kelompok')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Mode Kelompok</span>
        </button>
        <h2 className="font-display text-xl font-bold text-slate-800">
          Estafet Susun Piring Sehat
        </h2>
        <span className="text-sm font-bold text-slate-600 tabular-nums">
          Langkah {Math.min(turnIndex + 1, totalTurns)} / {totalTurns}
        </span>
      </div>

      {isFinished ? (
        <GroupLeaderboardView
          teams={teams}
          title="Hasil Estafet Susun Piring Sehat"
          onReplay={handleRestart}
          onBackMenu={() => setScreen('menu_kelompok')}
        />
      ) : (
        <div className="space-y-5">
          <GroupScoreboard teams={teams} activeTeamIndex={activeTeamIdx} />

          <ChefCiciBanner
            message={`Giliran ${activeTeam.name}! Pilih 1 makanan sehat beragam untuk piring kelompokmu!`}
            subtext="Pilihan beragam (Karbohidrat, Protein, Sayur, Buah, Air/Susu) mendapat bonus +15 poin!"
            compact
          />

          {/* Team Plates Preview */}
          <div
            className={`grid gap-3 ${
              teams.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : teams.length === 3
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {teams.map((t, idx) => {
              const plate = teamPlates[t.id] || [];
              return (
                <div
                  key={t.id}
                  className={`rounded-3xl p-4 bg-white border-2 ${
                    idx === activeTeamIdx ? 'border-sky-500 ring-2 ring-sky-200' : 'border-slate-200'
                  }`}
                >
                  <p className="font-display font-bold text-base text-slate-800 mb-2">
                    Piring {t.name} ({plate.length}/{roundsPerTeam})
                  </p>
                  <div className="flex flex-wrap gap-1.5 min-h-[58px] bg-slate-50 rounded-2xl p-2 items-center">
                    {plate.map((id) => (
                      <div key={id} className="animate-pop-in bg-white rounded-xl p-1 border border-slate-200">
                        <FoodIllustration foodId={id} size={40} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Food Picker */}
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
              {ESTAFET_OPTIONS.map((id) => {
                const food = FOOD_MAP[id];
                if (!food) return null;
                const alreadyInActive = (teamPlates[activeTeam.id] || []).includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={alreadyInActive}
                    onClick={() => handlePickForPlate(id)}
                    className={`rounded-2xl p-3 border-2 flex flex-col items-center gap-1 transition-all cursor-pointer active:scale-95 ${
                      alreadyInActive
                        ? 'bg-emerald-50 border-emerald-300 opacity-50'
                        : 'bg-slate-50 border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <FoodIllustration foodId={id} size={56} />
                    <span className="font-display font-bold text-xs sm:text-sm text-slate-800">
                      {food.name}
                    </span>
                    {alreadyInActive && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
