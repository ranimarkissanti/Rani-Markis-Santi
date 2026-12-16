import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { TRUE_FALSE_QUESTIONS, shuffleArray } from '../../data/foods';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

export const Game7BenarSalah: React.FC = () => {
  const { difficulty, awardPointsOnce, recordWrongAnswer, completeIndividualGame } = useGame();
  const count = difficulty === 'mudah' ? 5 : difficulty === 'sedang' ? 7 : 10;

  const [runId, setRunId] = useState(1);
  const questions = useMemo(
    () => shuffleArray(TRUE_FALSE_QUESTIONS).slice(0, count),
    [count, runId]
  );

  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [answered, setAnswered] = useState(false);
  const [runCorrect, setRunCorrect] = useState(0);
  const [runWrong, setRunWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  const current = questions[index];

  const handleAnswer = (choice: boolean) => {
    if (answered || !current) return;

    if (choice === current.answer) {
      soundEngine.playCorrect();
      const praise = randomPraise();
      setStatus('correct');
      setFeedbackTitle(praise);
      setFeedbackDesc(current.explanation);
      setAnswered(true);
      setRunCorrect((c) => c + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1400);
      soundEngine.speak(`${praise} ${current.explanation}`);
      awardPointsOnce(`g7_${current.id}`, 10, true);
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setStatus('wrong');
      setFeedbackTitle(enc);
      setFeedbackDesc(current.explanation);
      setRunWrong((w) => w + 1);
      recordWrongAnswer();
      soundEngine.speak(`${enc} ${current.explanation}`);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (index + 1 >= questions.length) {
      const granted = completeIndividualGame(
        'benar_salah',
        'Benar atau Salah',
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
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setRunId((r) => r + 1);
    setIndex(0);
    setStatus(null);
    setAnswered(false);
    setRunCorrect(0);
    setRunWrong(0);
    setIsFinished(false);
  };

  return (
    <GameFrame
      gameId="benar_salah"
      title="Benar atau Salah"
      progressText={`Pertanyaan ${Math.min(index + 1, questions.length)} / ${questions.length}`}
      isFinished={isFinished}
      runCorrect={runCorrect}
      runWrong={runWrong}
      runBonus={bonusEarned}
      finishMessage="Hebat! Kamu Sudah Mengetahui Banyak Fakta Makanan Sehat!"
      onRestart={handleRestart}
      showDifficultySelector
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-6">
        {current && (
          <>
            <ChefCiciBanner
              message={current.statement}
              subtext="Apakah pernyataan Chef Cici di atas BENAR atau SALAH?"
              compact
            />

            <div className="bg-white border-2 border-teal-200 rounded-3xl p-6 sm:p-10 text-center space-y-8 shadow-sm">
              <p className="font-display text-2xl sm:text-4xl font-bold text-slate-900 max-w-2xl mx-auto leading-snug">
                “{current.statement}”
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl mx-auto">
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => handleAnswer(true)}
                  className="p-6 rounded-3xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-display font-bold text-3xl shadow-sm flex items-center justify-center gap-3 cursor-pointer active:scale-95 transition-all"
                >
                  <CheckCircle2 className="w-9 h-9" />
                  <span>BENAR</span>
                </button>

                <button
                  type="button"
                  disabled={answered}
                  onClick={() => handleAnswer(false)}
                  className="p-6 rounded-3xl bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-display font-bold text-3xl shadow-sm flex items-center justify-center gap-3 cursor-pointer active:scale-95 transition-all"
                >
                  <XCircle className="w-9 h-9" />
                  <span>SALAH</span>
                </button>
              </div>
            </div>
          </>
        )}

        <FeedbackBanner
          status={status}
          title={feedbackTitle}
          explanation={feedbackDesc}
          onNext={answered ? handleNext : undefined}
          nextLabel={index + 1 >= questions.length ? 'Lihat Hasil' : 'Pertanyaan Berikutnya'}
        />
      </div>
    </GameFrame>
  );
};
