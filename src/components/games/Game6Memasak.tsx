import React, { useState } from 'react';
import { CheckCircle2, Sparkles, Utensils } from 'lucide-react';
import { COOKING_RECIPES, FOOD_MAP } from '../../data/foods';
import { CookingRecipe } from '../../types/game';
import { useGame } from '../../context/GameContext';
import { ChefCiciBanner } from '../ChefCiciBanner';
import { FoodIllustration } from '../FoodIllustration';
import { ConfettiBurst } from '../FeedbackOverlay';
import { GameFrame } from '../GameFrame';
import { soundEngine } from '../../utils/audio';

type CookStep = 'choose_recipe' | 'add_ingredients' | 'add_yogurt' | 'stir' | 'serve' | 'done';

export const Game6Memasak: React.FC = () => {
  const { awardPointsOnce, completeIndividualGame } = useGame();

  const [recipe, setRecipe] = useState<CookingRecipe>(COOKING_RECIPES[0]);
  const [step, setStep] = useState<CookStep>('choose_recipe');
  const [bowlItems, setBowlItems] = useState<string[]>([]);
  const [hasYogurt, setHasYogurt] = useState(false);
  const [stirCount, setStirCount] = useState(0);
  const [isStirring, setIsStirring] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [bonusEarned, setBonusEarned] = useState(30);
  const [showConfetti, setShowConfetti] = useState(false);

  const startRecipe = (r: CookingRecipe) => {
    soundEngine.playClick();
    setRecipe(r);
    setBowlItems([]);
    setHasYogurt(false);
    setStirCount(0);
    setStep('add_ingredients');
    soundEngine.speak(`Ayo kita membuat ${r.title}! Pilih bahan-bahannya lalu masukkan ke mangkuk.`);
  };

  const addIngredient = (foodId: string) => {
    if (bowlItems.includes(foodId)) return;
    soundEngine.playCookPop();
    const next = [...bowlItems, foodId];
    setBowlItems(next);

    if (next.length >= 3) {
      setTimeout(() => {
        if (recipe.hasYogurtStep) {
          setStep('add_yogurt');
          soundEngine.speak('Wah segar! Sekarang tambahkan yoghurt sehat ke mangkuk!');
        } else {
          setStep('stir');
          soundEngine.speak('Sekarang ayo aduk bahan bersama Chef Cici!');
        }
      }, 450);
    }
  };

  const handleAddYogurt = () => {
    soundEngine.playCookPop();
    setHasYogurt(true);
    setTimeout(() => {
      setStep('stir');
      soundEngine.speak('Sekarang ayo aduk bahannya sampai tercampur rata!');
    }, 450);
  };

  const handleStir = () => {
    soundEngine.playCookPop();
    setIsStirring(true);
    setTimeout(() => setIsStirring(false), 600);
    const nextCount = stirCount + 1;
    setStirCount(nextCount);

    if (nextCount >= 3) {
      setTimeout(() => {
        setStep('serve');
        soundEngine.speak('Sudah tercampur rata! Ayo sajikan di piring cantik!');
      }, 500);
    }
  };

  const handleServe = () => {
    soundEngine.playCelebration();
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1800);
    setStep('done');
    awardPointsOnce(`g6_cook_${recipe.id}`, 30, true);
    soundEngine.speak(recipe.chefPraise);
  };

  const handleCompleteMission = () => {
    const granted = completeIndividualGame(
      'memasak',
      'Memasak Bersama Chef Cici',
      1,
      0,
      30
    );
    setBonusEarned(granted || 30);
    setIsFinished(true);
  };

  const handleRestart = () => {
    setStep('choose_recipe');
    setBowlItems([]);
    setHasYogurt(false);
    setStirCount(0);
    setIsFinished(false);
  };

  const bannerMessage =
    step === 'choose_recipe'
      ? 'Pilih resep makanan sehat yang ingin kita buat bersama!'
      : step === 'add_ingredients'
        ? `Masukkan minimal 3 bahan ${recipe.title} ke dalam mangkuk!`
        : step === 'add_yogurt'
          ? 'Tambahkan yoghurt lembut agar makin lezat dan sehat!'
          : step === 'stir'
            ? `Ayo aduk bahannya ${3 - stirCount} kali lagi!`
            : step === 'serve'
              ? 'Makanan sehat sudah siap! Tekan tombol Sajikan di Piring!'
              : recipe.chefPraise;

  return (
    <GameFrame
      gameId="memasak"
      title="Memasak Bersama Chef Cici"
      progressText={step === 'choose_recipe' ? 'Pilih Resep' : recipe.title}
      isFinished={isFinished}
      runCorrect={1}
      runWrong={0}
      runBonus={bonusEarned}
      finishMessage={`Selamat! Kamu Mendapat Gelar Chef Cilik (${recipe.finishTitle})!`}
      onRestart={handleRestart}
    >
      <ConfettiBurst active={showConfetti} />

      <div className="space-y-6">
        <ChefCiciBanner
          message={bannerMessage}
          subtext="Simulasi dapur digital yang aman dan menyenangkan bersama Chef Cici."
          compact
        />

        {step === 'choose_recipe' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COOKING_RECIPES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => startRecipe(r)}
                className="rounded-3xl p-5 bg-white border-2 border-orange-200 hover:border-orange-400 text-left space-y-3 transition-all cursor-pointer active:scale-95 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  {r.ingredients.slice(0, 3).map((id) => (
                    <div key={id} className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
                      <FoodIllustration foodId={id} size={42} />
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">{r.title}</h3>
                  <p className="text-sm text-slate-600 font-medium mt-1">{r.subtitle}</p>
                </div>
                <span className="inline-block font-display font-bold text-orange-700 text-sm">
                  Masak Resep Ini →
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Interactive Bowl / Plate Stage */}
            <div
              className={`lg:col-span-6 rounded-3xl p-6 border-2 border-amber-200 bg-gradient-to-b ${recipe.bowlColor} flex flex-col items-center justify-center min-h-[320px] gap-4 relative`}
            >
              {step === 'done' ? (
                <div className="animate-pop-in text-center space-y-4">
                  <div className="w-56 h-56 mx-auto rounded-full bg-white border-8 border-emerald-400 shadow-md flex flex-wrap items-center justify-center p-4 gap-2">
                    {bowlItems.map((id) => (
                      <FoodIllustration key={id} foodId={id} size={58} />
                    ))}
                    {hasYogurt && <FoodIllustration foodId="susu" size={50} />}
                  </div>
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-amber-100 border border-amber-300 text-amber-900 font-display font-bold text-lg">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                    <span>Gelar Khusus: Chef Cilik!</span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Bowl */}
                  <div className="relative w-64 h-44 flex items-center justify-center">
                    {isStirring && (
                      <div className="absolute -top-6 z-20 text-5xl animate-stir">🥄</div>
                    )}
                    <div className="w-60 h-36 rounded-b-full rounded-t-3xl bg-white border-4 border-amber-400 shadow-md flex flex-wrap items-center justify-center p-3 gap-2">
                      {bowlItems.length === 0 ? (
                        <span className="text-sm font-bold text-slate-400">
                          Mangkuk siap diisi!
                        </span>
                      ) : (
                        bowlItems.map((id) => (
                          <div key={id} className="animate-pop-in">
                            <FoodIllustration foodId={id} size={52} />
                          </div>
                        ))
                      )}
                      {hasYogurt && (
                        <div className="animate-pop-in">
                          <FoodIllustration foodId="susu" size={46} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step Indicator */}
                  <div className="flex flex-wrap justify-center gap-2 text-xs font-bold text-slate-700">
                    <span className={bowlItems.length >= 3 ? 'text-emerald-700' : ''}>
                      1. Bahan ({bowlItems.length}/3)
                    </span>
                    <span>·</span>
                    {recipe.hasYogurtStep && (
                      <>
                        <span className={hasYogurt ? 'text-emerald-700' : ''}>2. Yoghurt</span>
                        <span>·</span>
                      </>
                    )}
                    <span className={stirCount >= 3 ? 'text-emerald-700' : ''}>
                      Aduk ({stirCount}/3)
                    </span>
                    <span>·</span>
                    <span>Sajikan</span>
                  </div>
                </>
              )}
            </div>

            {/* Right Action Panel */}
            <div className="lg:col-span-6 bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-5">
              {step === 'add_ingredients' && (
                <>
                  <h3 className="font-display text-2xl font-bold text-slate-800">
                    Sentuh Bahan untuk Dimasukkan:
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {recipe.ingredients.map((id) => {
                      const food = FOOD_MAP[id];
                      if (!food) return null;
                      const added = bowlItems.includes(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          disabled={added}
                          onClick={() => addIngredient(id)}
                          className={`p-4 rounded-2xl border-2 flex items-center gap-3 transition-all cursor-pointer active:scale-95 ${
                            added
                              ? 'bg-emerald-50 border-emerald-400 opacity-75'
                              : 'bg-amber-50 border-amber-200 hover:border-amber-400'
                          }`}
                        >
                          <FoodIllustration foodId={id} size={54} />
                          <div className="text-left">
                            <p className="font-display font-bold text-lg text-slate-900">
                              {food.name}
                            </p>
                            {added && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Masuk
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {step === 'add_yogurt' && (
                <div className="text-center space-y-4 py-4">
                  <div className="w-28 h-28 mx-auto rounded-3xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center">
                    <FoodIllustration foodId="susu" size={86} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-800">
                    Tambahkan Yoghurt Segar!
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddYogurt}
                    className="px-7 py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display font-bold text-xl shadow-sm cursor-pointer active:scale-95"
                  >
                    Tuang Yoghurt ke Mangkuk 🥛
                  </button>
                </div>
              )}

              {step === 'stir' && (
                <div className="text-center space-y-4 py-4">
                  <div className="text-6xl">🥣</div>
                  <h3 className="font-display text-2xl font-bold text-slate-800">
                    Ayo Aduk Bahannya! ({stirCount} / 3)
                  </h3>
                  <button
                    type="button"
                    onClick={handleStir}
                    className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-xl shadow-sm cursor-pointer active:scale-95"
                  >
                    Aduk Bahan! 🥄
                  </button>
                </div>
              )}

              {step === 'serve' && (
                <div className="text-center space-y-4 py-4">
                  <div className="text-6xl">🍽️</div>
                  <h3 className="font-display text-2xl font-bold text-slate-800">
                    Siap Disajikan Cantik!
                  </h3>
                  <button
                    type="button"
                    onClick={handleServe}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xl shadow-sm cursor-pointer active:scale-95"
                  >
                    <Utensils className="w-6 h-6" />
                    <span>Sajikan di Piring!</span>
                  </button>
                </div>
              )}

              {step === 'done' && (
                <div className="text-center space-y-4 py-4">
                  <h3 className="font-display text-2xl font-bold text-emerald-800">
                    {recipe.finishTitle} Siap Dinikmati!
                  </h3>
                  <p className="text-slate-600 font-medium">{recipe.chefPraise}</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCompleteMission}
                      className="px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-sm cursor-pointer active:scale-95"
                    >
                      Klaim Gelar Chef Cilik (+30 Poin)
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('choose_recipe')}
                      className="px-5 py-3.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-base cursor-pointer"
                    >
                      Coba Resep Lain
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </GameFrame>
  );
};
