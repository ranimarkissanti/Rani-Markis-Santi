import React, { useEffect, useMemo, useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { PUZZLE_TEMPLATES, shuffleArray } from '../../data/foods';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

export const Game5Puzzle: React.FC = () => {
  const { difficulty, awardPointsOnce, recordWrongAnswer, completeIndividualGame } = useGame();

  const gridConfig = useMemo(() => {
    if (difficulty === 'mudah') return { cols: 2, rows: 2, total: 4 };
    if (difficulty === 'sedang') return { cols: 3, rows: 2, total: 6 };
    return { cols: 3, rows: 3, total: 9 };
  }, [difficulty]);

  const [templateIdx, setTemplateIdx] = useState(0);
  const template = PUZZLE_TEMPLATES[templateIdx];

  const [runId, setRunId] = useState(1);
  const [slots, setSlots] = useState<(number | null)[]>(() =>
    Array(gridConfig.total).fill(null)
  );
  const [trayOrder, setTrayOrder] = useState<number[]>(() =>
    shuffleArray(Array.from({ length: gridConfig.total }, (_, i) => i))
  );
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [runCorrect, setRunCorrect] = useState(0);
  const [runWrong, setRunWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setSlots(Array(gridConfig.total).fill(null));
    setTrayOrder(shuffleArray(Array.from({ length: gridConfig.total }, (_, i) => i)));
    setSelectedPiece(null);
    setStatus(null);
  }, [gridConfig.total, templateIdx, runId]);

  const placedSet = new Set(slots.filter((v): v is number => v !== null));
  const remainingPieces = trayOrder.filter((p) => !placedSet.has(p));
  const isSolved = slots.every((val, idx) => val === idx);

  const tryPlaceInSlot = (pieceIndex: number, slotIndex: number) => {
    if (slots[slotIndex] !== null) return;

    if (pieceIndex === slotIndex) {
      soundEngine.playCorrect();
      const nextSlots = [...slots];
      nextSlots[slotIndex] = pieceIndex;
      setSlots(nextSlots);
      setSelectedPiece(null);
      setRunCorrect((c) => c + 1);
      const praise = randomPraise();
      setStatus('correct');
      setFeedbackTitle(`${praise} Potongan pas!`);
      setFeedbackDesc('Terus susun potongan lainnya sampai gambar menjadi utuh.');

      const nowSolved = nextSlots.every((v, idx) => v === idx);
      if (nowSolved) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 1800);
        awardPointsOnce(`g5_${template.id}_${difficulty}`, 20, true);
        soundEngine.speak(`Yeay! Kamu berhasil menyusun puzzle ${template.title}!`);
      }
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setRunWrong((w) => w + 1);
      recordWrongAnswer();
      setStatus('wrong');
      setFeedbackTitle(enc);
      setFeedbackDesc('Potongan itu bukan di kotak ini. Cocokkan bentuk gambar dan warnanya ya!');
    }
  };

  const getBgStyle = (pieceIndex: number): React.CSSProperties => {
    const col = pieceIndex % gridConfig.cols;
    const row = Math.floor(pieceIndex / gridConfig.cols);
    const posX = gridConfig.cols > 1 ? (col / (gridConfig.cols - 1)) * 100 : 0;
    const posY = gridConfig.rows > 1 ? (row / (gridConfig.rows - 1)) * 100 : 0;
    return {
      backgroundImage: `url(${template.imageUrl})`,
      backgroundSize: `${gridConfig.cols * 100}% ${gridConfig.rows * 100}%`,
      backgroundPosition: `${posX}% ${posY}%`,
    };
  };

  const handleFinish = () => {
    const granted = completeIndividualGame(
      'puzzle',
      'Puzzle Makanan Sehat',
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
    setRunCorrect(0);
    setRunWrong(0);
    setIsFinished(false);
  };

  return (
    <GameFrame
      gameId="puzzle"
      title="Puzzle Makanan Sehat"
      progressText={`Terpasang: ${placedSet.size} / ${gridConfig.total}`}
      isFinished={isFinished}
      runCorrect={runCorrect}
      runWrong={runWrong}
      runBonus={bonusEarned}
      finishMessage={`Luar Biasa! Puzzle ${template.title} Berhasil Disusun!`}
      onRestart={handleRestart}
      showDifficultySelector
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-5">
        <ChefCiciBanner
          message={`Ayo susun puzzle "${template.title}"!`}
          subtext="Pilih potongan gambar lalu sentuh kotak yang cocok, atau tarik langsung ke kotaknya."
          compact
        />

        {/* Template Picker & Preview Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {PUZZLE_TEMPLATES.map((tpl, idx) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTemplateIdx(idx);
                }}
                className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all whitespace-nowrap ${
                  idx === templateIdx
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-violet-300'
                }`}
              >
                {tpl.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-4 h-4" />
            <span>{showHint ? 'Tutup Contoh Gambar' : 'Lihat Contoh Gambar'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Puzzle Board */}
          <div className="lg:col-span-6 bg-white border-2 border-violet-200 rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4">
            <div
              className="w-full max-w-[380px] aspect-square grid gap-1.5 bg-violet-50 p-2 rounded-2xl border-2 border-violet-300"
              style={{
                gridTemplateColumns: `repeat(${gridConfig.cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridConfig.rows}, minmax(0, 1fr))`,
              }}
            >
              {slots.map((placedPiece, slotIdx) => {
                const isPlaced = placedPiece !== null;
                return (
                  <div
                    key={slotIdx}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const data = e.dataTransfer.getData('text/plain');
                      const parsed = Number(data);
                      if (!Number.isNaN(parsed)) {
                        tryPlaceInSlot(parsed, slotIdx);
                      }
                    }}
                    onClick={() => {
                      if (selectedPiece !== null) {
                        tryPlaceInSlot(selectedPiece, slotIdx);
                      }
                    }}
                    className={`rounded-xl border-2 transition-all flex items-center justify-center overflow-hidden cursor-pointer ${
                      isPlaced
                        ? 'border-emerald-400 shadow-xs'
                        : selectedPiece !== null
                          ? 'border-dashed border-violet-400 bg-white hover:bg-violet-100'
                          : 'border-dashed border-slate-300 bg-white/80'
                    }`}
                    style={isPlaced ? getBgStyle(placedPiece) : undefined}
                  >
                    {!isPlaced && (
                      <span className="font-display text-xl font-bold text-slate-300">
                        {slotIdx + 1}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {showHint && (
              <div className="animate-pop-in flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-3">
                <img
                  src={template.imageUrl}
                  alt={template.title}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-xl object-cover border border-amber-300"
                />
                <p className="text-sm font-bold text-amber-900">
                  Contoh gambar utuh: {template.title}
                </p>
              </div>
            )}
          </div>

          {/* Pieces Tray */}
          <div className="lg:col-span-6 bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-4">
            <h3 className="font-display text-xl font-bold text-slate-800">
              Potongan Puzzle ({remainingPieces.length} tersisa):
            </h3>

            {isSolved ? (
              <div className="py-8 text-center space-y-4">
                <div className="inline-flex items-center gap-2 font-display text-2xl font-bold text-emerald-700">
                  <Sparkles className="w-7 h-7 text-amber-500" />
                  <span>Gambar Utuh Sempurna!</span>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xl shadow-sm cursor-pointer active:scale-95"
                  >
                    Ambil Poin Kemenangan!
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {remainingPieces.map((pieceIdx) => {
                  const isSelected = selectedPiece === pieceIdx;
                  return (
                    <button
                      key={pieceIdx}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        setSelectedPiece(pieceIdx);
                        e.dataTransfer.setData('text/plain', String(pieceIdx));
                      }}
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedPiece((prev) => (prev === pieceIdx ? null : pieceIdx));
                      }}
                      className={`aspect-square rounded-2xl border-3 transition-all cursor-grab active:cursor-grabbing ${
                        isSelected
                          ? 'border-violet-600 ring-4 ring-violet-200 scale-105'
                          : 'border-slate-200 hover:border-amber-400'
                      }`}
                      style={getBgStyle(pieceIdx)}
                      aria-label={`Potongan puzzle ${pieceIdx + 1}`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <FeedbackBanner status={status} title={feedbackTitle} explanation={feedbackDesc} />
      </div>
    </GameFrame>
  );
};
