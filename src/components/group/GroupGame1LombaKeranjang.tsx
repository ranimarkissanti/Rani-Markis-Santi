import React, { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { FOOD_ITEMS, shuffleArray } from '../../data/foods';
import { FoodCategory, GroupTeam } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { createInitialTeams, GroupLeaderboardView, GroupScoreboard } from './GroupScoreboard';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

const TARGET_BASKETS: { id: FoodCategory; label: string; emoji: string; bg: string }[] = [
  { id: 'buah', label: 'Buah-buahan', emoji: '🍎', bg: 'bg-rose-50 border-rose-300 hover:border-rose-500' },
  { id: 'sayur', label: 'Sayur-sayuran', emoji: '🥦', bg: 'bg-emerald-50 border-emerald-300 hover:border-emerald-500' },
  { id: 'protein', label: 'Sumber Protein', emoji: '🥚', bg: 'bg-amber-50 border-amber-300 hover:border-amber-500' },
  { id: 'karbohidrat', label: 'Karbohidrat', emoji: '🍚', bg: 'bg-orange-50 border-orange-300 hover:border-orange-500' },
];

export const GroupGame1LombaKeranjang: React.FC = () => {
  const { teacherConfig, setScreen, recordGroupSession } = useGame();
  const [runId, setRunId] = useState(1);

  const deck = useMemo(() => {
    const valid = FOOD_ITEMS.filter((f) =>
      ['buah', 'sayur', 'protein', 'karbohidrat'].includes(f.category)
    );
    return shuffleArray(valid).slice(0, teacherConfig.groupCount * 3);
  }, [teacherConfig.groupCount, runId]);

  const [teams, setTeams] = useState<GroupTeam[]>(() =>
    createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames)
  );
  const [turnIndex, setTurnIndex] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [answered, setAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeTeamIdx = turnIndex % teams.length;
  const activeTeam = teams[activeTeamIdx];
  const currentFood = deck[cardIndex];

  const handleChooseBasket = (cat: FoodCategory) => {
    if (answered || !currentFood) return;
    setAnswered(true);

    const isRight = currentFood.category === cat;
    const updatedTeams = teams.map((t, idx) => {
      if (idx !== activeTeamIdx) return t;
      return {
        ...t,
        score: isRight ? t.score + 10 : t.score,
        correctCount: isRight ? t.correctCount + 1 : t.correctCount,
        wrongCount: isRight ? t.wrongCount : t.wrongCount + 1,
      };
    });
    setTeams(updatedTeams);

    if (isRight) {
      soundEngine.playCorrect();
      const praise = randomPraise();
      setStatus('correct');
      setFeedbackTitle(`${praise} +10 poin untuk ${activeTeam.name}!`);
      setFeedbackDesc(`${currentFood.name} termasuk ${currentFood.categoryLabel}. ${currentFood.benefit}`);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1200);
      soundEngine.speak(`${praise} Sepuluh poin untuk ${activeTeam.name}!`);
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setStatus('wrong');
      setFeedbackTitle(`0 poin — ${enc}`);
      setFeedbackDesc(`${currentFood.name} sebenarnya termasuk ${currentFood.categoryLabel}.`);
      soundEngine.speak(`${currentFood.name} termasuk ${currentFood.categoryLabel}.`);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (cardIndex + 1 >= deck.length) {
      recordGroupSession(
        'lomba_keranjang',
        'Lomba Keranjang Sehat',
        teams.map((t) => ({
          name: t.name,
          score: t.score,
          correct: t.correctCount,
          wrong: t.wrongCount,
        }))
      );
      soundEngine.playCelebration();
      setIsFinished(true);
    } else {
      setCardIndex((i) => i + 1);
      setTurnIndex((t) => t + 1);
      setStatus(null);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setRunId((r) => r + 1);
    setTeams(createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames));
    setTurnIndex(0);
    setCardIndex(0);
    setStatus(null);
    setAnswered(false);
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
          Lomba Keranjang Sehat
        </h2>
        <span className="text-sm font-bold text-slate-600 tabular-nums">
          Giliran {Math.min(cardIndex + 1, deck.length)} / {deck.length}
        </span>
      </div>

      {isFinished ? (
        <GroupLeaderboardView
          teams={teams}
          title="Hasil Lomba Keranjang Sehat"
          onReplay={handleRestart}
          onBackMenu={() => setScreen('menu_kelompok')}
        />
      ) : (
        <div className="space-y-5">
          <GroupScoreboard teams={teams} activeTeamIndex={activeTeamIdx} />

          {currentFood && (
            <ChefCiciBanner
              message={`Sekarang giliran ${activeTeam.name}! Masukkan ${currentFood.name} ke keranjang yang tepat!`}
              compact
            />
          )}

          {currentFood && (
            <div className="bg-white border-2 border-emerald-200 rounded-3xl p-6 flex flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-36 h-36 rounded-3xl ${currentFood.colorBg} border-2 border-slate-200 flex items-center justify-center`}>
                  <FoodIllustration foodId={currentFood.id} size={112} />
                </div>
                <p className="font-display text-3xl font-bold text-slate-900">{currentFood.name}</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full">
                {TARGET_BASKETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    disabled={answered}
                    onClick={() => handleChooseBasket(b.id)}
                    className={`p-5 rounded-3xl border-3 flex flex-col items-center gap-2 transition-all cursor-pointer active:scale-95 ${b.bg}`}
                  >
                    <span className="text-4xl">{b.emoji}</span>
                    <span className="font-display text-lg font-bold text-slate-900">
                      {b.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <FeedbackBanner
            status={status}
            title={feedbackTitle}
            explanation={feedbackDesc}
            onNext={answered ? handleNext : undefined}
            nextLabel={cardIndex + 1 >= deck.length ? 'Lihat Papan Skor Akhir' : 'Giliran Berikutnya'}
          />
        </div>
      )}
    </div>
  );
};
