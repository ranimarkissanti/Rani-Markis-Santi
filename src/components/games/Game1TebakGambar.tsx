import React, { useMemo, useState } from 'react';
import { FOOD_ITEMS, shuffleArray } from '../../data/foods';
import { FoodItem } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

interface QuizRound {
  target: FoodItem;
  options: FoodItem[];
}

function buildRounds(count: number): QuizRound[] {
  const pool = shuffleArray(FOOD_ITEMS).slice(0, count);
  return pool.map((target) => {
    const distractors = shuffleArray(FOOD_ITEMS.filter((f) => f.id !== target.id)).slice(0, 2);
    return {
      target,
      options: shuffleArray([target, ...distractors]),
    };
  });
}

export const Game1TebakGambar: React.FC = () => {
  const { difficulty, awardPointsOnce, recordWrongAnswer, completeIndividualGame } = useGame();
  const totalQuestions = difficulty === 'mudah' ? 5 : difficulty === 'sedang' ? 6 : 8;

  const [runId, setRunId] = useState(1);
  const rounds = useMemo(() => buildRounds(totalQuestions), [totalQuestions, runId]);

  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [runCorrect, setRunCorrect] = useState(0);
  const [runWrong, setRunWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  const current = rounds[index];

  const handleChoose = (choice: FoodItem) => {
    if (answeredCorrectly || !current) return;

    if (choice.id === current.target.id) {
      soundEngine.playCorrect();
      const praise = randomPraise();
      const msg = `${praise} Itu adalah ${current.target.name}. ${current.target.benefit}`;
      setStatus('correct');
      setFeedbackTitle(praise);
      setFeedbackDesc(`Itu adalah ${current.target.name}. ${current.target.benefit}`);
      setAnsweredCorrectly(true);
      setRunCorrect((c) => c + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1600);
      soundEngine.speak(msg);

      awardPointsOnce(`g1_${current.target.id}`, 10, true);
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setStatus('wrong');
      setFeedbackTitle(enc);
      setFeedbackDesc(`Yang kamu pilih adalah ${choice.name}. Yuk, lihat gambarnya baik-baik!`);
      setRunWrong((w) => w + 1);
      recordWrongAnswer();
      soundEngine.speak(`${enc} Yang kamu pilih ${choice.name}.`);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (index + 1 >= rounds.length) {
      const granted = completeIndividualGame(
        'tebak_gambar',
        'Tebak Gambar Makanan',
        runCorrect,
        runWrong,
        20
      );
      setBonusEarned(granted || 20);
      soundEngine.playCelebration();
      setIsFinished(true);
    } else {
      setIndex((i) => i + 1);
      setStatus(null);
      setAnsweredCorrectly(false);
    }
  };

  const handleRestart = () => {
    setRunId((r) => r + 1);
    setIndex(0);
    setStatus(null);
    setAnsweredCorrectly(false);
    setRunCorrect(0);
    setRunWrong(0);
    setIsFinished(false);
  };

  return (
    <GameFrame
      gameId="tebak_gambar"
      title="Tebak Gambar Makanan"
      progressText={`Soal ${Math.min(index + 1, rounds.length)} / ${rounds.length}`}
      isFinished={isFinished}
      runCorrect={runCorrect}
      runWrong={runWrong}
      runBonus={bonusEarned}
      finishMessage="Yeay! Kamu Hebat Menebak Semua Makanan!"
      onRestart={handleRestart}
      showDifficultySelector
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-6">
        <ChefCiciBanner
          message="Adik, gambar apakah ini?"
          subtext="Sentuh kartu nama makanan yang sesuai dengan gambar!"
          compact
        />

        {current && (
          <div className="bg-white border-2 border-amber-200 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-sm">
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center shadow-inner">
              <FoodIllustration foodId={current.target.id} size={152} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
              {current.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={answeredCorrectly}
                  onClick={() => handleChoose(opt)}
                  className={`p-5 rounded-3xl border-3 font-display text-2xl font-bold transition-all cursor-pointer active:scale-95 ${
                    answeredCorrectly && opt.id === current.target.id
                      ? 'bg-emerald-500 text-white border-emerald-700 shadow-md'
                      : 'bg-sky-50 hover:bg-sky-100 text-slate-800 border-sky-200 hover:border-sky-400'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <FeedbackBanner
          status={status}
          title={feedbackTitle}
          explanation={feedbackDesc}
          onNext={answeredCorrectly ? handleNext : undefined}
          nextLabel={index + 1 >= rounds.length ? 'Lihat Hasil' : 'Soal Berikutnya'}
        />
      </div>
    </GameFrame>
  );
};
