import React, { useMemo, useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { FOOD_ITEMS, shuffleArray } from '../../data/foods';
import { FoodCategory, FoodItem } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { randomEncouragement, randomPraise, soundEngine } from '../../utils/audio';

type BasketCategory = 'buah' | 'sayur' | 'protein';

const BASKETS: {
  id: BasketCategory;
  title: string;
  emoji: string;
  bgClass: string;
  activeBorder: string;
  textClass: string;
}[] = [
  {
    id: 'buah',
    title: 'Buah-buahan',
    emoji: '🍎',
    bgClass: 'bg-rose-50 border-rose-300',
    activeBorder: 'border-rose-500 ring-4 ring-rose-200 scale-[1.02]',
    textClass: 'text-rose-800',
  },
  {
    id: 'sayur',
    title: 'Sayur-sayuran',
    emoji: '🥦',
    bgClass: 'bg-emerald-50 border-emerald-300',
    activeBorder: 'border-emerald-500 ring-4 ring-emerald-200 scale-[1.02]',
    textClass: 'text-emerald-800',
  },
  {
    id: 'protein',
    title: 'Makanan Sumber Protein',
    emoji: '🥚',
    bgClass: 'bg-amber-50 border-amber-300',
    activeBorder: 'border-amber-500 ring-4 ring-amber-200 scale-[1.02]',
    textClass: 'text-amber-900',
  },
];

function buildSortingDeck(perCategory: number): FoodItem[] {
  const buah = shuffleArray(FOOD_ITEMS.filter((f) => f.category === 'buah')).slice(0, perCategory);
  const sayur = shuffleArray(FOOD_ITEMS.filter((f) => f.category === 'sayur')).slice(0, perCategory);
  const protein = shuffleArray(FOOD_ITEMS.filter((f) => f.category === 'protein')).slice(0, perCategory);
  return shuffleArray([...buah, ...sayur, ...protein]);
}

export const Game3Kelompokkan: React.FC = () => {
  const { difficulty, awardPointsOnce, recordWrongAnswer, completeIndividualGame } = useGame();
  const perCategory = difficulty === 'mudah' ? 2 : difficulty === 'sedang' ? 3 : 4;

  const [runId, setRunId] = useState(1);
  const items = useMemo(() => buildSortingDeck(perCategory), [perCategory, runId]);

  const [placed, setPlaced] = useState<Record<BasketCategory, FoodItem[]>>({
    buah: [],
    sayur: [],
    protein: [],
  });
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverBasket, setDragOverBasket] = useState<BasketCategory | null>(null);
  const [glowBasket, setGlowBasket] = useState<BasketCategory | null>(null);
  const [wiggleId, setWiggleId] = useState<string | null>(null);

  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [feedbackTitle, setFeedbackTitle] = useState('');
  const [feedbackDesc, setFeedbackDesc] = useState('');
  const [runCorrect, setRunCorrect] = useState(0);
  const [runWrong, setRunWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  const placedIds = new Set(
    [...placed.buah, ...placed.sayur, ...placed.protein].map((item) => item.id)
  );
  const remainingItems = items.filter((item) => !placedIds.has(item.id));

  const tryPlaceItem = (itemId: string, basketId: BasketCategory) => {
    const item = items.find((f) => f.id === itemId);
    if (!item || placedIds.has(item.id)) return;

    if ((item.category as FoodCategory) === basketId) {
      soundEngine.playCorrect();
      const praise = randomPraise();
      setPlaced((prev) => ({
        ...prev,
        [basketId]: [...prev[basketId], item],
      }));
      setSelectedItemId(null);
      setGlowBasket(basketId);
      setTimeout(() => setGlowBasket(null), 900);
      setStatus('correct');
      setFeedbackTitle(`${praise} ${item.name} masuk ke keranjang ${BASKETS.find((b) => b.id === basketId)?.title}!`);
      setFeedbackDesc(item.benefit);
      setRunCorrect((c) => c + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1200);
      soundEngine.speak(`${praise} ${item.name} adalah ${item.categoryLabel}.`);

      awardPointsOnce(`g3_${item.id}`, 10, true);
    } else {
      soundEngine.playWrong();
      const enc = randomEncouragement();
      setWiggleId(item.id);
      setTimeout(() => setWiggleId(null), 500);
      setStatus('wrong');
      setFeedbackTitle(enc);
      setFeedbackDesc(
        `${item.name} bukan di keranjang itu, tapi termasuk ${item.categoryLabel}. Yuk coba masukkan ke keranjang yang tepat!`
      );
      setRunWrong((w) => w + 1);
      recordWrongAnswer();
      soundEngine.speak(`${enc} ${item.name} termasuk ${item.categoryLabel}.`);
    }
  };

  const handleFinish = () => {
    const granted = completeIndividualGame(
      'kelompok_makanan',
      'Kelompokkan Makanan',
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
    setPlaced({ buah: [], sayur: [], protein: [] });
    setSelectedItemId(null);
    setStatus(null);
    setRunCorrect(0);
    setRunWrong(0);
    setIsFinished(false);
  };

  return (
    <GameFrame
      gameId="kelompok_makanan"
      title="Kelompokkan Makanan"
      progressText={`Tersusun: ${placedIds.size} / ${items.length}`}
      isFinished={isFinished}
      runCorrect={runCorrect}
      runWrong={runWrong}
      runBonus={bonusEarned}
      finishMessage="Luar Biasa! Semua Makanan Sudah Masuk Keranjang yang Tepat!"
      onRestart={handleRestart}
      showDifficultySelector
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-6">
        <ChefCiciBanner
          message="Tarik makanan ke keranjang yang tepat, atau sentuh makanan lalu sentuh keranjangnya!"
          subtext="Ada 3 keranjang: Buah-buahan, Sayur-sayuran, dan Sumber Protein."
          compact
        />

        {/* Available Food Tray */}
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4 sm:p-6">
          <p className="font-display text-lg font-bold text-slate-700 mb-3">
            Makanan yang perlu dikelompokkan ({remainingItems.length}):
          </p>

          {remainingItems.length === 0 ? (
            <div className="text-center py-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-emerald-700 font-display text-2xl font-bold">
                <CheckCircle2 className="w-8 h-8" />
                <span>Semua makanan sudah masuk ke keranjang!</span>
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xl shadow-sm cursor-pointer active:scale-95"
                >
                  Selesai & Ambil Bintang!
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
              {remainingItems.map((item) => {
                const isSelected = selectedItemId === item.id;
                const isWiggling = wiggleId === item.id;
                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => {
                      setDraggingId(item.id);
                      setSelectedItemId(item.id);
                      e.dataTransfer.setData('text/plain', item.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragEnd={() => {
                      setDraggingId(null);
                      setDragOverBasket(null);
                    }}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedItemId((prev) => (prev === item.id ? null : item.id));
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedItemId((prev) => (prev === item.id ? null : item.id));
                      }
                    }}
                    className={`select-none rounded-3xl p-3 sm:p-4 border-3 transition-all flex flex-col items-center gap-1.5 cursor-grab active:cursor-grabbing ${
                      isWiggling ? 'animate-gentle-wiggle border-rose-400 bg-rose-50' : ''
                    } ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50 ring-4 ring-sky-200 scale-105'
                        : 'border-slate-200 bg-white hover:border-amber-300'
                    } ${draggingId === item.id ? 'opacity-60' : ''}`}
                  >
                    <FoodIllustration foodId={item.id} size={74} />
                    <span className="font-display font-bold text-base text-slate-800">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 3 Target Baskets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BASKETS.map((basket) => {
            const isOver = dragOverBasket === basket.id;
            const isGlowing = glowBasket === basket.id;
            const inside = placed[basket.id];

            return (
              <div
                key={basket.id}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverBasket(basket.id);
                }}
                onDragLeave={() => setDragOverBasket(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverBasket(null);
                  const droppedId = e.dataTransfer.getData('text/plain') || draggingId;
                  if (droppedId) {
                    tryPlaceItem(droppedId, basket.id);
                  }
                }}
                onClick={() => {
                  if (selectedItemId) {
                    tryPlaceItem(selectedItemId, basket.id);
                  }
                }}
                className={`rounded-3xl p-5 border-3 transition-all min-h-[210px] flex flex-col justify-between cursor-pointer ${
                  basket.bgClass
                } ${isOver || isGlowing ? basket.activeBorder : ''} ${
                  selectedItemId ? 'hover:scale-[1.01]' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl">{basket.emoji}</span>
                    <h3 className={`font-display text-xl font-bold ${basket.textClass}`}>
                      {basket.title}
                    </h3>
                  </div>
                  {isGlowing && <Sparkles className="w-7 h-7 text-amber-500 animate-pop-in" />}
                </div>

                {/* Basket Visual Rim & Placed Items */}
                <div className="mt-4 bg-white/85 rounded-2xl p-3 border-2 border-dashed border-slate-300 min-h-[110px] flex flex-wrap gap-2 items-center justify-center">
                  {inside.length === 0 ? (
                    <p className="text-sm font-bold text-slate-400 text-center">
                      {selectedItemId ? 'Sentuh di sini untuk masukkan!' : 'Tarik makanan ke sini'}
                    </p>
                  ) : (
                    inside.map((f) => (
                      <div
                        key={f.id}
                        className="animate-pop-in flex flex-col items-center bg-white rounded-xl p-1.5 border border-slate-200 shadow-xs"
                      >
                        <FoodIllustration foodId={f.id} size={46} />
                        <span className="text-xs font-bold text-slate-700">{f.name}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <FeedbackBanner status={status} title={feedbackTitle} explanation={feedbackDesc} />
      </div>
    </GameFrame>
  );
};
