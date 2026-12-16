import React from 'react';
import { ArrowLeft, Award, CheckCircle2, RotateCcw, Star, XCircle } from 'lucide-react';
import { REWARD_BADGES, getAchievementLevel } from '../data/foods';
import { useGame } from '../context/GameContext';

export const ReportsPage: React.FC = () => {
  const {
    setScreen,
    playerName,
    totalPoints,
    totalCorrect,
    totalWrong,
    completedGames,
    unlockedBadges,
    sessionLogs,
    resetAllProgress,
  } = useGame();

  const level = getAchievementLevel(totalPoints);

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
          Laporan Hasil Bermain
        </h2>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-5">
          <p className="text-xs font-bold text-slate-500">Nama Anak / Pemain Aktif</p>
          <p className="font-display text-2xl font-bold text-slate-900 mt-1">{playerName}</p>
          <p className="text-sm font-bold text-emerald-700 mt-1">{level.title}</p>
        </div>

        <div className="bg-white border-2 border-emerald-200 rounded-3xl p-5">
          <p className="text-xs font-bold text-emerald-700">Permainan Selesai</p>
          <p className="font-display text-3xl font-bold text-emerald-900 tabular-nums mt-1">
            {completedGames.length} / 7
          </p>
          <p className="text-xs font-bold text-slate-500 mt-1">
            Total sesi tercatat: {sessionLogs.length}
          </p>
        </div>

        <div className="bg-white border-2 border-sky-200 rounded-3xl p-5">
          <p className="text-xs font-bold text-sky-700">Ketepatan Jawaban</p>
          <div className="flex items-center gap-4 mt-2">
            <span className="inline-flex items-center gap-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
              <CheckCircle2 className="w-5 h-5" /> {totalCorrect}
            </span>
            <span className="inline-flex items-center gap-1 font-display text-2xl font-bold text-rose-600 tabular-nums">
              <XCircle className="w-5 h-5" /> {totalWrong}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-500 mt-1">Benar vs Perlu Latihan</p>
        </div>

        <div className="bg-white border-2 border-amber-200 rounded-3xl p-5">
          <p className="text-xs font-bold text-amber-800">Total Poin & Penghargaan</p>
          <p className="font-display text-3xl font-bold text-amber-900 tabular-nums mt-1 flex items-center gap-1.5">
            <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
            <span>{totalPoints}</span>
          </p>
          <p className="text-xs font-bold text-slate-500 mt-1">
            {unlockedBadges.length} Lencana Diperoleh
          </p>
        </div>
      </div>

      {/* Earned Badges List */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-600" />
          <h3 className="font-display text-xl font-bold text-slate-800">
            Penghargaan yang Diperoleh
          </h3>
        </div>
        {unlockedBadges.length === 0 ? (
          <p className="text-sm text-slate-500 font-medium">
            Belum ada penghargaan. Ayo bermain bersama Chef Cici untuk mendapatkan bintang dan lencana!
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {unlockedBadges.map((id) => {
              const b = REWARD_BADGES.find((item) => item.id === id);
              if (!b) return null;
              return (
                <div
                  key={id}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 font-bold text-sm text-amber-950"
                >
                  <span className="text-xl">{b.emoji}</span>
                  <span>{b.title}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Session History Table */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-slate-800">
            Riwayat Aktivitas Bermain (Tersimpan Lokal)
          </h3>
          <button
            type="button"
            onClick={resetAllProgress}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Semua Data</span>
          </button>
        </div>

        {sessionLogs.length === 0 ? (
          <div className="py-8 text-center text-slate-500 font-medium">
            Belum ada sesi permainan yang selesai. Data akan otomatis tercatat setelah anak atau kelompok menyelesaikan permainan.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 text-xs font-bold text-slate-500">
                  <th className="py-3 pr-4">Anak / Kelompok</th>
                  <th className="py-3 pr-4">Mode</th>
                  <th className="py-3 pr-4">Jenis Permainan</th>
                  <th className="py-3 pr-4">Benar</th>
                  <th className="py-3 pr-4">Salah</th>
                  <th className="py-3 pr-4">Poin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-semibold text-slate-700">
                {sessionLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 pr-4 font-bold text-slate-900">{log.playerOrGroupName}</td>
                    <td className="py-3 pr-4 capitalize">{log.mode}</td>
                    <td className="py-3 pr-4">{log.gameTitle}</td>
                    <td className="py-3 pr-4 text-emerald-700 tabular-nums">{log.correctCount}</td>
                    <td className="py-3 pr-4 text-rose-600 tabular-nums">{log.wrongCount}</td>
                    <td className="py-3 pr-4 text-amber-800 font-bold tabular-nums">
                      +{log.pointsEarned}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
