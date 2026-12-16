import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { FOOD_MAP } from '../../data/foods';
import { FoodItem } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst, FeedbackBanner } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { soundEngine } from '../../utils/audio';

const PLATE_FOOD_IDS = [
  'nasi',
  'roti',
  'ikan',
  'telur',
  'ayam',
  'tempe',
  'wortel',
  'bayam',
  'brokoli',
  'apel',
  'pisang',
  'air_putih',
  'susu',
  'permen',
];

export const Game4SusunPiring: React.FC = () => {
  const { awardPointsOnce, completeIndividualGame } = useGame();

  const [plateIds, setPlateIds] = useState<string[]>([]);
  const [evaluation, setEvaluation] = useState<{
    status: 'correct' | 'wrong';
    title: string;
    desc: string;
  } | null>(null);
  const [runCorrect, setRunCorrect] = useState(0);
  const [runWrong, setRunWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(20);
  const [showConfetti, setShowConfetti] = useState(false);

  const selectedFoods: FoodItem[] = plateIds.map((id) => FOOD_MAP[id]).filter(Boolean);

  const hasKarbo = selectedFoods.some((f) => f.category === 'karbohidrat');
  const hasProtein = selectedFoods.some((f) => f.category === 'protein');
  const hasSayur = selectedFoods.some((f) => f.category === 'sayur');
  const hasBuah = selectedFoods.some((f) => f.category === 'buah');
  const hasMinum = selectedFoods.some((f) => f.category === 'susu_air');
  const hasBatasi = selectedFoods.some((f) => !f.isHealthy);

  const toggleFood = (id: string) => {
    soundEngine.playClick();
    setEvaluation(null);
    setPlateIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 6) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleCheckPlate = () => {
    const groupsCount = [hasKarbo, hasProtein, hasSayur, hasBuah, hasMinum].filter(Boolean).length;

    if (plateIds.length === 0) {
      soundEngine.playWrong();
      setEvaluation({
        status: 'wrong',
        title: 'Piringnya masih kosong!',
        desc: 'Ayo pilih nasi, lauk protein, sayur, buah, dan air putih untuk piring sehatmu.',
      });
      return;
    }

    if (hasBatasi) {
      soundEngine.playWrong();
      setRunWrong((w) => w + 1);
      const msg =
        'Wah, ada makanan manis yang sebaiknya dibatasi di piringmu. Ganti dengan buah atau sayur ya!';
      setEvaluation({
        status: 'wrong',
        title: 'Yuk ganti makanan manisnya!',
        desc: msg,
      });
      soundEngine.speak(msg);
      return;
    }

    if (groupsCount >= 4) {
      soundEngine.playCorrect();
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1600);
      setRunCorrect((c) => c + 1);
      awardPointsOnce('g4_piring_seimbang', 20, true);

      const parts = [
        hasKarbo ? 'karbohidrat (energi)' : '',
        hasProtein ? 'protein (otot kuat)' : '',
        hasSayur ? 'sayur (vitamin)' : '',
        hasBuah ? 'buah (serat segar)' : '',
        hasMinum ? 'minuman sehat' : '',
      ].filter(Boolean);

      const desc = `Piring makanmu seimbang sekali! Isinya lengkap ada ${parts.join(', ')}.`;
      setEvaluation({
        status: 'correct',
        title: 'Hebat! Piring Makan Sehatmu Lengkap!',
        desc,
      });
      soundEngine.speak(`Hebat! ${desc}`);
    } else {
      soundEngine.playWrong();
      setRunWrong((w) => w + 1);
      const missing: string[] = [];
      if (!hasKarbo) missing.push('Nasi/Roti');
      if (!hasProtein) missing.push('Ikan/Telur/Ayam');
      if (!hasSayur) missing.push('Sayuran');
      if (!hasBuah) missing.push('Buah');
      if (!hasMinum) missing.push('Air Putih/Susu');

      const desc = `Piringmu sudah bagus, yuk lengkapi dengan ${missing.slice(0, 2).join(' dan ')} agar gizinya makin seimbang!`;
      setEvaluation({
        status: 'wrong',
        title: 'Hampir seimbang! Yuk tambah lagi',
        desc,
      });
      soundEngine.speak(desc);
    }
  };

  const handleFinish = () => {
    const granted = completeIndividualGame(
      'susun_piring',
      'Susun Piring Makan Sehat',
      Math.max(1, runCorrect),
      runWrong,
      20
    );
    setBonusEarned(granted || 20);
    soundEngine.playCelebration();
    setIsFinished(true);
  };

  const handleRestart = () => {
    setPlateIds([]);
    setEvaluation(null);
    setRunCorrect(0);
    setRunWrong(0);
    setIsFinished(false);
  };

  return (
    <GameFrame
      gameId="susun_piring"
      title="Susun Piring Makan Sehat"
      progressText={`Di piring: ${plateIds.length} / 6`}
      isFinished={isFinished}
      runCorrect={runCorrect}
      runWrong={runWrong}
      runBonus={bonusEarned}
      finishMessage="Chef Cici Bangga! Kamu Pandai Menyusun Menu Sehat Seimbang!"
      onRestart={handleRestart}
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-6">
        <ChefCiciBanner
          message="Ayo susun piring makan sehatmu dengan memilih nasi, lauk, sayur, buah, dan air putih!"
          subtext="Sentuh makanan untuk menaruh atau mengambilnya dari piring."
          compact
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Visual Plate */}
          <div className="lg:col-span-5 bg-white border-2 border-sky-200 rounded-3xl p-5 flex flex-col items-center gap-4 shadow-sm">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-slate-50 border-8 border-sky-300 shadow-inner flex flex-wrap items-center justify-center p-6 gap-2">
              {selectedFoods.length === 0 ? (
                <p className="font-display text-lg text-slate-400 text-center px-6">
                  Piring masih kosong. Pilih makanan di sebelah!
                </p>
              ) : (
                selectedFoods.map((food) => (
                  <button
                    key={food.id}
                    type="button"
                    onClick={() => toggleFood(food.id)}
                    title={`Keluarkan ${food.name}`}
                    className="animate-pop-in flex flex-col items-center bg-white rounded-2xl p-1.5 border border-slate-200 shadow-xs hover:scale-105 transition-transform cursor-pointer"
                  >
                    <FoodIllustration foodId={food.id} size={52} />
                    <span className="text-[11px] font-bold text-slate-700">{food.name}</span>
                  </button>
                ))
              )}
            </div>

            {/* Balance Checklist */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold">
              {[
                { ok: hasKarbo, label: 'Karbohidrat' },
                { ok: hasProtein, label: 'Protein' },
                { ok: hasSayur, label: 'Sayuran' },
                { ok: hasBuah, label: 'Buah' },
                { ok: hasMinum, label: 'Air / Susu' },
              ].map((g) => (
                <div
                  key={g.label}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border ${
                    g.ok
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 ${g.ok ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span>{g.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 w-full justify-center pt-1">
              <button
                type="button"
                onClick={handleCheckPlate}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-sm cursor-pointer active:scale-95"
              >
                Periksa Piringku!
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setPlateIds([]);
                  setEvaluation(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Kosongkan</span>
              </button>
            </div>
          </div>

          {/* Right: Food Choices */}
          <div className="lg:col-span-7 bg-white border-2 border-slate-200 rounded-3xl p-5">
            <h3 className="font-display text-xl font-bold text-slate-800 mb-4">
              Pilih Bahan Makanan Sehat (maksimal 6):
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {PLATE_FOOD_IDS.map((id) => {
                const food = FOOD_MAP[id];
                if (!food) return null;
                const onPlate = plateIds.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleFood(id)}
                    className={`rounded-2xl p-3 border-2 flex flex-col items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                      onPlate
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                        : 'bg-slate-50 border-slate-200 hover:border-amber-300'
                    }`}
                  >
                    <FoodIllustration foodId={id} size={62} />
                    <span className="font-display font-bold text-sm text-slate-800">
                      {food.name}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {food.categoryLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <FeedbackBanner
          status={evaluation?.status || null}
          title={evaluation?.title || ''}
          explanation={evaluation?.desc || ''}
          onNext={evaluation?.status === 'correct' ? handleFinish : undefined}
          nextLabel="Selesai & Ambil Bintang!"
        />
      </div>
    </GameFrame>
  );
};
