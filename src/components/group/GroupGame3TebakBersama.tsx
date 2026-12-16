import React, { useMemo, useState } from 'react';
import { ArrowLeft, Eye } from 'lucide-react';
import { FOOD_ITEMS, shuffleArray } from '../../data/foods';
import { FoodItem, GroupTeam } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { createInitialTeams, GroupLeaderboardView, GroupScoreboard } from './GroupScoreboard';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

interface MysteryRound {
  target: FoodItem;
  options: FoodItem[];
}

export const GroupGame3TebakBersama: React.FC = () => {
  const { teacherConfig, setScreen, recordGroupSession } = useGame();
  const [runId, setRunId] = useState(1);

  const rounds: MysteryRound[] = useMemo(() => {
    const healthy = shuffleArray(FOOD_ITEMS.filter((f) => f.isHealthy)).slice(
      0,
      teacherConfig.groupCount * 2
    );
    return healthy.map((target) => {
      const distractors = shuffleArray(FOOD_ITEMS.filter((f) => f.id !== target.id && f.isHealthy)).slice(
        0,
        2
      );
      return {
        target,
        options: shuffleArray([target, ...distractors]),
      };
    });
  }, [teacherConfig.groupCount, runId]);

  const [teams, setTeams] = useState<GroupTeam[]>(() =>
    createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames)
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [revealedTiles, setRevealedTiles] = useState<number[]>([0]);
  const [answered, setAnswered] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [isFinished, setIsFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeTeamIdx = roundIdx % teams.length;
  const activeTeam = teams[activeTeamIdx];
  const current = rounds[roundIdx];

  const handleOpenMore = () => {
    soundEngine.playClick();
    const closed = [0, 1, 2, 3].filter((i) => !revealedTiles.includes(i));
    if (closed.length > 1) {
      setRevealedTiles((prev) => [...prev, closed[0]]);
    }
  };

  const handleGuess = (choice: FoodItem) => {
    if (answered || !current) return;
    setAnswered(true);
    setRevealedTiles([0, 1, 2, 3]);

    const isRight = choice.id === current.target.id;
    const nextTeams = teams.map((t, idx) =>
      idx === activeTeamIdx
        ? {
            ...t,
            score: isRight ? t.score + 10 : t.score,
            correctCount: isRight ? t.correctCount + 1 : t.correctCount,
            wrongCount: isRight ? t.wrongCount : t.wrongCount + 1,
          }
        : t
    );
    setTeams(nextTeams);

    if (isRight) {
      soundEngine.playCorrect();
      const praise = randomPraise();
      setStatus('correct');
      setFeedbackTitle(`${praise} +10 poin untuk ${activeTeam.name}!`);
      setFeedbackDesc(`Jawabannya adalah ${current.target.name}. ${current.target.benefit}`);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1200);
      soundEngine.speak(`${praise} Jawabannya adalah ${current.target.name}!`);
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setStatus('wrong');
      setFeedbackTitle(enc);
      setFeedbackDesc(`Gambar di balik tirai adalah ${current.target.name}. ${current.target.benefit}`);
      soundEngine.speak(`Jawabannya adalah ${current.target.name}.`);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (roundIdx + 1 >= rounds.length) {
      recordGroupSession(
        'tebak_bersama',
        'Tebak Makanan Bersama',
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
      setRoundIdx((i) => i + 1);
      setRevealedTiles([0]);
      setAnswered(false);
      setStatus(null);
    }
  };

  const handleRestart = () => {
    setRunId((r) => r + 1);
    setTeams(createInitialTeams(teacherConfig.groupCount, teacherConfig.groupNames));
    setRoundIdx(0);
    setRevealedTiles([0]);
    setAnswered(false);
    setStatus(null);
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
          Tebak Makanan Bersama
        </h2>
        <span className="text-sm font-bold text-slate-600 tabular-nums">
          Teka-teki {Math.min(roundIdx + 1, rounds.length)} / {rounds.length}
        </span>
      </div>

      {isFinished ? (
        <GroupLeaderboardView
          teams={teams}
          title="Hasil Tebak Makanan Bersama"
          onReplay={handleRestart}
          onBackMenu={() => setScreen('menu_kelompok')}
        />
      ) : (
        <div className="space-y-5">
          <GroupScoreboard teams={teams} activeTeamIndex={activeTeamIdx} />

          {current && (
            <>
              <ChefCiciBanner
                message={`Giliran ${activeTeam.name}! "${current.target.clue} Siapakah aku?"`}
                subtext="Diskusikan bersama teman sekelompokmu lalu pilih jawabannya!"
                compact
              />

              <div className="bg-white border-2 border-amber-200 rounded-3xl p-6 flex flex-col items-center gap-6">
                {/* Partially Covered Food Image */}
                <div className="relative w-48 h-48 rounded-3xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center overflow-hidden">
                  <FoodIllustration foodId={current.target.id} size={150} />
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                    {[0, 1, 2, 3].map((tile) => {
                      const open = revealedTiles.includes(tile);
                      return (
                        <div
                          key={tile}
                          className={`transition-opacity duration-300 flex items-center justify-center font-display text-2xl font-bold text-white ${
                            open
                              ? 'opacity-0 pointer-events-none'
                              : 'bg-sky-500 border border-white/60 opacity-100'
                          }`}
                        >
                          ?
                        </div>
                      );
                    })}
                  </div>
                </div>

                {!answered && revealedTiles.length < 3 && (
                  <button
                    type="button"
                    onClick={handleOpenMore}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Buka Intipan Gambar</span>
                  </button>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
                  {current.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => handleGuess(opt)}
                      className={`p-5 rounded-3xl border-3 font-display text-2xl font-bold transition-all cursor-pointer active:scale-95 ${
                        answered && opt.id === current.target.id
                          ? 'bg-emerald-500 text-white border-emerald-700'
                          : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-slate-900'
                      }`}
                    >
                      {opt.name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <FeedbackBanner
            status={status}
            title={feedbackTitle}
            explanation={feedbackDesc}
            onNext={answered ? handleNext : undefined}
            nextLabel={roundIdx + 1 >= rounds.length ? 'Lihat Peringkat Kelompok' : 'Teka-teki Berikutnya'}
          />
        </div>
      )}
    </div>
  );
};
