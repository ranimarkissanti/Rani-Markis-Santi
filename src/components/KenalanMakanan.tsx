import React, { useState } from 'react';
import { ArrowLeft, Volume2, CheckCircle2, AlertCircle } from 'lucide-react';
import { CATEGORY_INFO, FOOD_ITEMS } from '../data/foods';
import { FoodCategory, FoodItem } from '../types/game';
import { useGame } from '../context/GameContext';
import { ChefCiciBanner } from './ChefCiciBanner';
import { FoodIllustration } from './FoodIllustration';
import { soundEngine } from '../utils/audio';

const CATEGORY_TABS: { id: FoodCategory | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua Makanan' },
  { id: 'buah', label: 'Buah-buahan' },
  { id: 'sayur', label: 'Sayur-sayuran' },
  { id: 'protein', label: 'Protein' },
  { id: 'karbohidrat', label: 'Karbohidrat' },
  { id: 'susu_air', label: 'Susu & Air' },
  { id: 'batasi', label: 'Perlu Dibatasi' },
];

export const KenalanMakanan: React.FC = () => {
  const { setScreen } = useGame();
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'semua'>('semua');
  const [selectedFood, setSelectedFood] = useState<FoodItem>(FOOD_ITEMS[0]);

  const filteredFoods =
    selectedCategory === 'semua'
      ? FOOD_ITEMS
      : FOOD_ITEMS.filter((item) => item.category === selectedCategory);

  const handleSelectFood = (item: FoodItem) => {
    soundEngine.playClick();
    setSelectedFood(item);
    const msg = item.isHealthy
      ? `${item.name}. Termasuk ${item.categoryLabel}. ${item.benefit}`
      : `${item.name}. ${item.limitReason || item.benefit}`;
    soundEngine.speak(msg);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-300 font-bold text-slate-700 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Menu Utama</span>
        </button>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
          Kenalan dengan Makanan Sehat
        </h2>
      </div>

      <ChefCiciBanner
        message="Sentuh gambar makanan untuk mendengarkan manfaatnya bagi tubuh kita!"
        subtext="Kenali buah, sayur, protein, karbohidrat, susu, air putih, dan makanan yang perlu dibatasi."
        compact
      />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_TABS.map((tab) => {
          const active = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedCategory(tab.id);
              }}
              className={`px-4 py-2.5 rounded-2xl font-bold text-sm sm:text-base transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-emerald-300'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Selected Food Spotlight */}
      <div
        className={`rounded-3xl p-5 sm:p-6 border-2 ${CATEGORY_INFO[selectedFood.category].bgClass} ${CATEGORY_INFO[selectedFood.category].borderClass} flex flex-col md:flex-row items-center gap-6`}
      >
        <div className="w-36 h-36 rounded-3xl bg-white border-2 border-white shadow-sm flex items-center justify-center shrink-0">
          <FoodIllustration foodId={selectedFood.id} size={116} />
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-sm font-bold">
            <span className={CATEGORY_INFO[selectedFood.category].textClass}>
              {selectedFood.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            {selectedFood.isHealthy ? (
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <CheckCircle2 className="w-4 h-4" /> Makanan Sehat
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-purple-800">
                <AlertCircle className="w-4 h-4" /> Sebaiknya Dibatasi
              </span>
            )}
          </div>
          <h3 className="font-display text-3xl font-bold text-slate-900">{selectedFood.name}</h3>
          <p className="text-lg text-slate-700 font-medium">
            {selectedFood.isHealthy ? selectedFood.benefit : selectedFood.limitReason}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleSelectFood(selectedFood)}
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 font-bold text-slate-800 cursor-pointer whitespace-nowrap"
        >
          <Volume2 className="w-5 h-5 text-sky-600" />
          <span>Dengarkan</span>
        </button>
      </div>

      {/* Grid of Foods */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredFoods.map((item) => {
          const isSelected = selectedFood.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectFood(item)}
              className={`rounded-3xl p-4 bg-white border-2 transition-all flex flex-col items-center text-center gap-2 cursor-pointer active:scale-95 ${
                isSelected
                  ? 'border-emerald-500 ring-4 ring-emerald-100 shadow-sm'
                  : 'border-slate-200 hover:border-amber-300'
              }`}
            >
              <div className={`w-24 h-24 rounded-2xl ${item.colorBg} flex items-center justify-center`}>
                <FoodIllustration foodId={item.id} size={76} />
              </div>
              <p className="font-display text-lg font-bold text-slate-800">{item.name}</p>
              <p className="text-xs font-bold text-slate-500">{item.categoryLabel}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
