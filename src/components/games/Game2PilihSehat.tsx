import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { FOOD_ITEMS, shuffleArray } from '../../data/foods';
import { FoodItem } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

function buildRoundCards(healthyCount: number, unhealthyCount: number): FoodItem[] {
  const healthy = shuffleArray(FOOD_ITEMS.filter((f) => f.isHealthy)).slice(0, healthyCount);
  const unhealthy = shuffleArray(FOOD_ITEMS.filter((f) => !f.isHealthy)).slice(0, unhealthyCount);
  return shuffleArray([...healthy, ...unhealthy]);
}

export const Game2PilihSehat: React.FC = () => {
  const { difficulty, awardPointsOnce, recordWrongAnswer, completeIndividualGame } = useGame();
  const healthyTargetCount = difficulty === 'mudah' ? 3 : difficulty === 'sedang' ? 4 : 5;
  const unhealthyCount = difficulty === 'mudah' ? 2 : 3;

  const [runId, setRunId] = useState(1);
  const cards = useMemo(
    () => buildRoundCards(healthyTargetCount, unhealthyCount),
    [healthyTargetCount, unhealthyCount, runId]
  );

  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [runCorrect, setRunCorrect] = useState(0);
  const [runWrong, setRunWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  const foundHealthyCount = pickedIds.filter(
    (id) => cards.find((c) => c.id === id)?.isHealthy
  ).length;
  const allHealthyFound = foundHealthyCount >= healthyTargetCount;

  const handleCardClick = (item: FoodItem) => {
    if (pickedIds.includes(item.id) || allHealthyFound) return;

    setPickedIds((prev) => [...prev, item.id]);

    if (item.isHealthy) {
      soundEngine.playCorrect();
      const praise = randomPraise();
      setStatus('correct');
      setFeedbackTitle(`${praise} ${item.name} itu sehat!`);
      setFeedbackDesc(item.benefit);
      setRunCorrect((c) => c + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1200);
      soundEngine.speak(`${praise} ${item.name} baik untuk tubuh. ${item.benefit}`);
      awardPointsOnce(`g2_${item.id}`, 10, true);
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setStatus('wrong');
      setFeedbackTitle(`${item.name} sebaiknya dibatasi`);
      setFeedbackDesc(item.limitReason || enc);
      setRunWrong((w) => w + 1);
      recordWrongAnswer();
      soundEngine.speak(`${item.name} sebaiknya dibatasi. ${item.limitReason || ''}`);
    }
  };

  const handleFinish = () => {
    const granted = completeIndividualGame(
      'pilih_sehat',
      'Pilih Makanan Sehat',
      runCorrect,
      runWrong,
      20
    );
    setBonusEarned(granted || 20);
    soundEngine.playCelebration();
    setIsFinished(true);
  };

  const handleRestart = () => {
    setRunId((r) => r + 1);
    setPickedIds([]);
    setStatus(null);
    setRunCorrect(0);
    setRunWrong(0);
    setIsFinished(false);
  };

  return (
    <GameFrame
      gameId="pilih_sehat"
      title="Pilih Makanan Sehat"
      progressText={`Sehat ditemukan: ${foundHealthyCount} / ${healthyTargetCount}`}
      isFinished={isFinished}
      runCorrect={runCorrect}
      runWrong={runWrong}
      runBonus={bonusEarned}
      finishMessage="Pintar Sekali! Kamu Bisa Memilih Makanan yang Baik untuk Tubuh!"
      onRestart={handleRestart}
      showDifficultySelector
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-6">
        <ChefCiciBanner
          message="Ayo pilih makanan yang baik untuk tubuh kita!"
          subtext={`Temukan ${healthyTargetCount} makanan sehat di bawah ini.`}
          compact
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {cards.map((item) => {
            const isPicked = pickedIds.includes(item.id);
            let borderClass = 'border-slate-200 bg-white hover:border-emerald-400';
            if (isPicked && item.isHealthy) {
              borderClass = 'border-emerald-500 bg-emerald-50 ring-4 ring-emerald-100';
            } else if (isPicked && !item.isHealthy) {
              borderClass = 'border-rose-400 bg-rose-50 ring-4 ring-rose-100';
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardClick(item)}
                className={`relative rounded-3xl p-4 border-3 transition-all flex flex-col items-center gap-2 cursor-pointer active:scale-95 ${borderClass}`}
              >
                {isPicked && (
                  <div
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-sm ${
                      item.isHealthy ? 'bg-emerald-500' : 'bg-rose-500'
                    }`}
                  >
                    {item.isHealthy ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <XCircle className="w-6 h-6" />
                    )}
                  </div>
                )}
                <div className={`w-28 h-28 rounded-2xl ${item.colorBg} flex items-center justify-center`}>
                  <FoodIllustration foodId={item.id} size={92} />
                </div>
                <span className="font-display text-xl font-bold text-slate-800">{item.name}</span>
              </button>
            );
          })}
        </div>

        <FeedbackBanner
          status={status}
          title={feedbackTitle}
          explanation={feedbackDesc}
          onNext={allHealthyFound ? handleFinish : undefined}
          nextLabel="Selesai & Lihat Skor"
        />
      </div>
    </GameFrame>
  );
};
