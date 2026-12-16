import React from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Play,
  Star,
  Users,
  Sparkles,
} from 'lucide-react';
import {
  CHEF_CICI_IMAGE,
  GROUP_GAME_CARDS,
  HERO_BANNER_IMAGE,
  INDIVIDUAL_GAME_CARDS,
  getAchievementLevel,
} from '../data/foods';
import { useGame } from '../context/GameContext';
import { ChefCiciBanner } from './ChefCiciBanner';
import { soundEngine } from '../utils/audio';

export const HomeView: React.FC = () => {
  const {
    setScreen,
    setActiveIndividualGame,
    totalPoints,
    completedGames,
    unlockedBadges,
    playerName,
  } = useGame();

  const level = getAchievementLevel(totalPoints);

  const handleStartNow = () => {
    soundEngine.startBgm();
    soundEngine.playClick();
    soundEngine.speak('Hai teman-teman! Yuk, kita bermain sambil belajar mengenal makanan sehat!');
    setScreen('menu_individu');
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-3xl bg-white border-2 border-amber-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-sm font-extrabold text-emerald-700">
              Petualangan Makanan Sehat · Little Healthy Chef
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-tight text-balance">
              HALO, TEMAN SEHAT! 🥦🍎
            </h1>
            <div className="flex items-start gap-4 bg-amber-50 border-2 border-amber-200 rounded-3xl p-4">
              <img
                src={CHEF_CICI_IMAGE}
                alt="Chef Cici"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-full object-cover border-3 border-emerald-400 shrink-0 animate-float-slow"
              />
              <div>
                <p className="text-xs font-extrabold text-emerald-700">Chef Cici menyapa:</p>
                <p className="font-display text-lg sm:text-xl font-semibold text-slate-800 mt-0.5">
                  “Hai teman-teman! Yuk, kita bermain sambil belajar mengenal makanan sehat!”
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleStartNow}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-3xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-2xl shadow-sm cursor-pointer active:scale-95 transition-all"
            >
              <Play className="w-7 h-7 fill-white" />
              <span>MULAI BERMAIN</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.startBgm();
                soundEngine.speak(
                  'Hai teman-teman! Yuk, kita bermain sambil belajar mengenal makanan sehat!'
                );
              }}
              className="px-5 py-4 rounded-3xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-base cursor-pointer"
            >
              Dengar Sapaan Chef Cici
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] bg-amber-50">
          <img
            src={HERO_BANNER_IMAGE}
            alt="Dapur Ceria Chef Cici"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
        </div>
      </section>

      {/* Player Status Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-slate-500">Pemain</p>
          <p className="font-display text-xl font-bold text-slate-900 mt-1 truncate">{playerName}</p>
        </div>
        <div className="bg-white border-2 border-amber-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-amber-800">Total Bintang & Poin</p>
          <p className="font-display text-2xl font-bold text-amber-900 tabular-nums mt-1 flex items-center gap-1.5">
            <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            <span>{totalPoints}</span>
          </p>
        </div>
        <div className="bg-white border-2 border-emerald-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-emerald-700">Tingkatan</p>
          <p className="font-display text-xl font-bold text-emerald-900 mt-1 truncate">
            {level.title}
          </p>
        </div>
        <div className="bg-white border-2 border-sky-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-sky-700">Misi & Lencana</p>
          <p className="font-display text-xl font-bold text-sky-900 tabular-nums mt-1">
            {completedGames.length}/7 Game · {unlockedBadges.length} Lencana
          </p>
        </div>
      </section>

      {/* 6 Main Menu Cards */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Pilih Petualangan Belajarmu
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <button
            type="button"
            onClick={() => setScreen('kenalan')}
            className="rounded-3xl p-6 bg-emerald-50 border-2 border-emerald-200 hover:border-emerald-400 text-left space-y-3 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
              <BookOpen className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Kenalan dengan Makanan Sehat
            </h3>
            <p className="text-sm font-semibold text-slate-600">
              Kenali buah, sayur, protein, karbohidrat, susu, dan air putih bersama suara Chef Cici.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setScreen('menu_individu')}
            className="rounded-3xl p-6 bg-amber-50 border-2 border-amber-200 hover:border-amber-400 text-left space-y-3 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">Game Individu</h3>
            <p className="text-sm font-semibold text-slate-600">
              7 permainan seru: Tebak gambar, pilih sehat, keranjang, susun piring, puzzle, memasak, benar/salah!
            </p>
          </button>

          <button
            type="button"
            onClick={() => setScreen('menu_kelompok')}
            className="rounded-3xl p-6 bg-sky-50 border-2 border-sky-200 hover:border-sky-400 text-left space-y-3 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-sky-500 text-white flex items-center justify-center">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">Game Kelompok</h3>
            <p className="text-sm font-semibold text-slate-600">
              4 lomba kelas seru untuk 2–4 kelompok dengan papan skor otomatis!
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveIndividualGame('memasak');
              setScreen('play_individu');
            }}
            className="rounded-3xl p-6 bg-orange-50 border-2 border-orange-200 hover:border-orange-400 text-left space-y-3 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center">
              <ChefHat className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Tantangan Chef Cilik
            </h3>
            <p className="text-sm font-semibold text-slate-600">
              Langsung masuk ke dapur digital Chef Cici dan masak 5 resep sehat lezat!
            </p>
          </button>

          <button
            type="button"
            onClick={() => setScreen('penghargaan')}
            className="rounded-3xl p-6 bg-rose-50 border-2 border-rose-200 hover:border-rose-400 text-left space-y-3 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Koleksi Bintang dan Penghargaan
            </h3>
            <p className="text-sm font-semibold text-slate-600">
              Lihat piala, medali Chef Cilik, lencana buah & sayur, serta stiker kejutanmu!
            </p>
          </button>

          <button
            type="button"
            onClick={() => setScreen('laporan')}
            className="rounded-3xl p-6 bg-violet-50 border-2 border-violet-200 hover:border-violet-400 text-left space-y-3 transition-all cursor-pointer active:scale-95"
          >
            <div className="w-14 h-14 rounded-2xl bg-violet-600 text-white flex items-center justify-center">
              <BarChart3 className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Laporan Hasil Bermain
            </h3>
            <p className="text-sm font-semibold text-slate-600">
              Catatan jumlah permainan, jawaban benar/salah, poin, dan pencapaian belajar.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};

export const IndividualMenuView: React.FC = () => {
  const { setScreen, setActiveIndividualGame, completedGames } = useGame();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-300 font-bold text-slate-700 cursor-pointer"
        >
          ← Menu Utama
        </button>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Pilih Game Individu (7 Permainan)
        </h2>
      </div>

      <ChefCiciBanner
        message="Pilih permainan yang paling kamu sukai! Setiap game punya bintang dan kejutan seru!"
        compact
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {INDIVIDUAL_GAME_CARDS.map((card) => {
          const isDone = completedGames.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActiveIndividualGame(card.id);
                setScreen('play_individu');
              }}
              className={`rounded-3xl p-6 border-2 text-left flex flex-col justify-between gap-4 transition-all cursor-pointer active:scale-95 ${card.colorClass}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{card.badgeEmoji}</span>
                  {isDone && (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Selesai
                    </span>
                  )}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">{card.title}</h3>
                <p className="text-sm font-semibold text-slate-600">{card.shortDesc}</p>
              </div>
              <span className="font-display font-bold text-emerald-700 text-base">
                Mainkan Sekarang →
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const GroupMenuView: React.FC = () => {
  const { setScreen, setActiveGroupGame, teacherConfig, updateTeacherConfig } = useGame();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 hover:border-slate-300 font-bold text-slate-700 cursor-pointer"
        >
          ← Menu Utama
        </button>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Mode Permainan Kelompok (Kelas)
        </h2>
      </div>

      <ChefCiciBanner
        message="Ayo bermain bersama teman-teman sekelas! Pilih jumlah kelompok lalu mulai lombanya!"
        compact
      />

      {/* Quick Group Count Picker */}
      <div className="bg-white border-2 border-sky-200 rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display text-lg font-bold text-slate-900">
            Jumlah Kelompok Bermain:
          </p>
          <p className="text-sm text-slate-600 font-medium">
            Guru dapat mengatur nama kelompok lebih detail di Mode Guru.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[2, 3, 4].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                updateTeacherConfig({ groupCount: count });
              }}
              className={`px-5 py-2.5 rounded-2xl border-2 font-display font-bold text-base cursor-pointer transition-all ${
                teacherConfig.groupCount === count
                  ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              {count} Kelompok
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GROUP_GAME_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveGroupGame(card.id);
              setScreen('play_kelompok');
            }}
            className={`rounded-3xl p-6 border-2 text-left flex flex-col justify-between gap-4 transition-all cursor-pointer active:scale-95 ${card.colorClass}`}
          >
            <div className="space-y-2">
              <span className="text-4xl block">{card.badgeEmoji}</span>
              <h3 className="font-display text-2xl font-bold text-slate-900">{card.title}</h3>
              <p className="text-sm font-semibold text-slate-600">{card.shortDesc}</p>
            </div>
            <span className="font-display font-bold text-sky-700 text-base">
              Mulai Lomba Kelompok →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
