import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { FOOD_ITEMS, FOOD_MAP } from '../../data/foods';
import { FoodCategory, GroupTeam } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst } from '../FeedbackOverlay';
import { createInitialTeams, GroupLeaderboardView, GroupScoreboard } from './GroupScoreboard';
import { soundEngine } from '../../utils/audio';

const MENU_SLOTS: { category: FoodCategory; label: string }[] = [
  { category: 'karbohidrat', label: '1. Sumber Karbohidrat' },
  { category: 'protein', label: '2. Lauk / Sumber Protein' },
  { category: 'sayur', label: '3. Sayuran' },
  { category: 'buah', label: '4. Buah' },
  { category: 'susu_air', label: '5. Air Putih / Susu' },
];

export const GroupGame4TantanganChef: React.FC = () => {
  const { teacherConfig, setScreen, recordGroupSession } = useGame();

  const [teams, setTeams] = useState<GroupTeam[]>(() =>
    createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames)
  );
  const [teamIdx, setTeamIdx] = useState(0);
  const [menus, setMenus] = useState<Record<string, Record<string, string>>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeTeam = teams[teamIdx];
  const currentMenu = menus[activeTeam.id] || {};
  const filledCount = Object.keys(currentMenu).length;

  const handleSelectSlotFood = (cat: FoodCategory, foodId: string) => {
    soundEngine.playCookPop();
    setMenus((prev) => ({
      ...prev,
      [activeTeam.id]: {
        ...(prev[activeTeam.id] || {}),
        [cat]: foodId,
      },
    }));
  };

  const handleSubmitTeamMenu = () => {
    const scoreEarned = filledCount * 10 + (filledCount === 5 ? 10 : 0);
    soundEngine.playCorrect();
    const updated = teams.map((t, idx) =>
      idx === teamIdx
        ? {
            ...t,
            score: t.score + scoreEarned,
            correctCount: t.correctCount + filledCount,
          }
        : t
    );
    setTeams(updated);

    if (teamIdx + 1 >= teams.length) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1800);
      soundEngine.playCelebration();
      recordGroupSession(
        'tantangan_chef',
        'Tantangan Chef Cilik (Kelompok)',
        updated.map((t) => ({
          name: t.name,
          score: t.score,
          correct: t.correctCount,
          wrong: t.wrongCount,
        }))
      );
      setIsFinished(true);
    } else {
      const nextTeam = updated[teamIdx + 1];
      setTeamIdx((i) => i + 1);
      soundEngine.speak(`Hebat! Sekarang giliran ${nextTeam.name} menyusun menu sehatnya!`);
    }
  };

  const handleRestart = () => {
    setTeams(createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames));
    setTeamIdx(0);
    setMenus({});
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
          Tantangan Chef Cilik (Kelompok)
        </h2>
        <span className="text-sm font-bold text-slate-600 tabular-nums">
          Kelompok {teamIdx + 1} / {teams.length}
        </span>
      </div>

      {isFinished ? (
        <div className="space-y-6">
          <GroupLeaderboardView
            teams={teams}
            title="Hasil Kreasi Menu Tantangan Chef Cilik"
            onReplay={handleRestart}
            onBackMenu={() => setScreen('menu_kelompok')}
          />

          {/* Show each group's completed menu */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teams.map((t) => {
              const teamMenu = menus[t.id] || {};
              return (
                <div key={t.id} className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-3">
                  <h4 className="font-display text-xl font-bold text-slate-900">
                    Kreasi Menu {t.name}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {MENU_SLOTS.map((slot) => {
                      const fid = teamMenu[slot.category];
                      const food = fid ? FOOD_MAP[fid] : null;
                      return (
                        <div
                          key={slot.category}
                          className="flex flex-col items-center bg-slate-50 rounded-2xl p-2 border border-slate-200 min-w-[78px]"
                        >
                          {food ? (
                            <>
                              <FoodIllustration foodId={food.id} size={46} />
                              <span className="text-xs font-bold text-slate-800 mt-1">
                                {food.name}
                              </span>
                            </>
                          ) : (
                            <span className="text-xs text-slate-400">Kosong</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <GroupScoreboard teams={teams} activeTeamIndex={teamIdx} />

          <ChefCiciBanner
            message={`${activeTeam.name}, ayo buat menu makanan sehat lengkap dari 5 kelompok gizi!`}
            subtext="Pilih 1 Karbohidrat, 1 Protein, 1 Sayuran, 1 Buah, dan 1 Air Putih atau Susu."
            compact
          />

          <div className="space-y-4">
            {MENU_SLOTS.map((slot) => {
              const options = FOOD_ITEMS.filter((f) => f.category === slot.category);
              const pickedId = currentMenu[slot.category];
              return (
                <div
                  key={slot.category}
                  className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-800">
                      {slot.label}
                    </h3>
                    {pickedId && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        {FOOD_MAP[pickedId]?.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {options.map((food) => {
                      const selected = pickedId === food.id;
                      return (
                        <button
                          key={food.id}
                          type="button"
                          onClick={() => handleSelectSlotFood(slot.category, food.id)}
                          className={`rounded-2xl p-3 border-2 flex items-center gap-2.5 transition-all cursor-pointer active:scale-95 ${
                            selected
                              ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                              : 'bg-slate-50 border-slate-200 hover:border-amber-300'
                          }`}
                        >
                          <FoodIllustration foodId={food.id} size={48} />
                          <span className="font-display font-bold text-sm sm:text-base text-slate-800">
                            {food.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              disabled={filledCount < 5}
              onClick={handleSubmitTeamMenu}
              className="px-8 py-4 rounded-3xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-display font-bold text-xl shadow-sm cursor-pointer active:scale-95 transition-all"
            >
              {filledCount < 5
                ? `Pilih Semua 5 Kategori (${filledCount}/5)`
                : `Sajikan Menu ${activeTeam.name}!`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
