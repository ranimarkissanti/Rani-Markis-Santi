import React from 'react';
import { ArrowLeft, Lock, Star, CheckCircle2 } from 'lucide-react';
import {
  REWARD_BADGES,
  REWARD_TROPHY_IMAGE,
  SURPRISE_STICKERS,
  getAchievementLevel,
} from '../data/foods';
import { useGame } from '../context/GameContext';
import { ChefCiciBanner } from './ChefCiciBanner';

const LEVELS = [
  { range: '0 – 30 Poin', title: 'Pemula Sehat', min: 0 },
  { range: '31 – 70 Poin', title: 'Sahabat Makanan Sehat', min: 31 },
  { range: '71 – 120 Poin', title: 'Jagoan Makanan Sehat', min: 71 },
  { range: '121+ Poin', title: 'Master Chef Cilik', min: 121 },
];

export const RewardsGallery: React.FC = () => {
  const {
    setScreen,
    totalPoints,
    unlockedBadges,
    unlockedStickers,
    completedGames,
  } = useGame();

  const currentLevel = getAchievementLevel(totalPoints);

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
          Koleksi Bintang dan Penghargaan
        </h2>
      </div>

      <ChefCiciBanner
        message={`Wah, kamu sudah mengumpulkan ${totalPoints} poin dan berada di tingkat ${currentLevel.title}!`}
        subtext="Ayo selesaikan semua 7 permainan untuk membuka seluruh lencana dan stiker kejutan!"
        compact
      />

      {/* Level Summary Card */}
      <div className="bg-white border-2 border-amber-200 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-3 flex justify-center">
          <div className="w-36 h-36 rounded-3xl overflow-hidden border-4 border-amber-200 shadow-sm">
            <img
              src={REWARD_TROPHY_IMAGE}
              alt="Piala Penghargaan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-9 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-emerald-700">Tingkatan Pencapaianmu</p>
              <h3 className="font-display text-3xl font-bold text-slate-900">
                {currentLevel.title}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-100 text-amber-900 font-display font-bold text-xl tabular-nums">
              <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
              <span>{totalPoints} Poin</span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {LEVELS.map((lvl) => {
              const reached = totalPoints >= lvl.min;
              return (
                <div
                  key={lvl.title}
                  className={`rounded-2xl p-3 border-2 ${
                    reached
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <p className="text-xs font-bold tabular-nums">{lvl.range}</p>
                  <p className="font-display font-bold text-base mt-0.5">{lvl.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Medals & Badges */}
      <div className="space-y-3">
        <h3 className="font-display text-2xl font-bold text-slate-800">
          Lencana & Piala ({unlockedBadges.length} / {REWARD_BADGES.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REWARD_BADGES.map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-3xl p-5 border-2 flex items-start gap-4 transition-all ${
                  isUnlocked
                    ? 'bg-white border-amber-300 shadow-sm'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shrink-0 ${
                    isUnlocked ? 'bg-amber-100' : 'bg-slate-200 grayscale'
                  }`}
                >
                  {isUnlocked ? badge.emoji : <Lock className="w-7 h-7 text-slate-400" />}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-display font-bold text-lg text-slate-900">{badge.title}</h4>
                    {isUnlocked && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  </div>
                  <p className="text-sm text-slate-600">{badge.description}</p>
                  <p className="text-xs font-bold text-sky-700">{badge.requirementText}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Surprise Stickers */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-slate-800">
            Hadiah Kejutan: Stiker Chef Cici ({unlockedStickers.length} / {SURPRISE_STICKERS.length})
          </h3>
          <span className="text-sm font-bold text-slate-500 tabular-nums">
            Misi selesai: {completedGames.length} / 7 game
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {SURPRISE_STICKERS.map((sticker) => {
            const unlocked = unlockedStickers.includes(sticker.id);
            return (
              <div
                key={sticker.id}
                className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center gap-2 ${
                  unlocked
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-slate-50 border-dashed border-slate-300'
                }`}
              >
                <span className={`text-4xl ${unlocked ? '' : 'opacity-25 grayscale'}`}>
                  {sticker.emoji}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  {unlocked ? sticker.label : 'Terkunci'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
