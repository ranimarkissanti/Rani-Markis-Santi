import React from 'react';
import { ArrowLeft, Play, RotateCcw, Users, User, Clock, BarChart3 } from 'lucide-react';
import {
  GROUP_GAME_CARDS,
  INDIVIDUAL_GAME_CARDS,
} from '../data/foods';
import { Difficulty, GroupGameId, IndividualGameId } from '../types/game';
import { useGame } from '../context/GameContext';
import { soundEngine } from '../utils/audio';

export const TeacherDashboard: React.FC = () => {
  const {
    setScreen,
    playerName,
    setPlayerName,
    teacherConfig,
    updateTeacherConfig,
    setActiveIndividualGame,
    setActiveGroupGame,
    totalPoints,
    totalCorrect,
    totalWrong,
    completedGames,
    sessionLogs,
    resetAllProgress,
  } = useGame();

  const handleStartConfiguredGame = () => {
    soundEngine.playClick();
    if (teacherConfig.mode === 'individu') {
      setActiveIndividualGame(teacherConfig.selectedIndividualGame);
      setScreen('play_individu');
    } else {
      setActiveGroupGame(teacherConfig.selectedGroupGame);
      setScreen('play_kelompok');
    }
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
          <span>Kembali ke Mode Anak</span>
        </button>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
          Panel Guru & Pengaturan Kelas
        </h2>
      </div>

      {/* Quick Progress Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-slate-500">Total Poin Anak</p>
          <p className="font-display text-3xl font-bold text-amber-700 tabular-nums mt-1">
            {totalPoints}
          </p>
        </div>
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-slate-500">Jawaban Benar</p>
          <p className="font-display text-3xl font-bold text-emerald-700 tabular-nums mt-1">
            {totalCorrect}
          </p>
        </div>
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-slate-500">Jawaban Salah</p>
          <p className="font-display text-3xl font-bold text-rose-600 tabular-nums mt-1">
            {totalWrong}
          </p>
        </div>
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-4">
          <p className="text-xs font-bold text-slate-500">Game Diselesaikan</p>
          <p className="font-display text-3xl font-bold text-sky-700 tabular-nums mt-1">
            {completedGames.length} / 7
          </p>
        </div>
      </div>

      {/* Main Teacher Control Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-5">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Atur Sesi Bermain Kelas
          </h3>

          {/* Mode Selector */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">1. Pilih Mode Permainan</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => updateTeacherConfig({ mode: 'individu' })}
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-center gap-2 font-bold cursor-pointer ${
                  teacherConfig.mode === 'individu'
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <User className="w-5 h-5" />
                <span>Mode Individu</span>
              </button>
              <button
                type="button"
                onClick={() => updateTeacherConfig({ mode: 'kelompok' })}
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-center gap-2 font-bold cursor-pointer ${
                  teacherConfig.mode === 'kelompok'
                    ? 'bg-sky-600 text-white border-sky-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Mode Kelompok</span>
              </button>
            </div>
          </div>

          {/* Player / Group Settings */}
          {teacherConfig.mode === 'individu' ? (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="playerNameInput"
                  className="block text-sm font-bold text-slate-700 mb-1.5"
                >
                  2. Nama Anak / Murid
                </label>
                <input
                  id="playerNameInput"
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Contoh: Aisyah atau Bima"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none font-bold text-slate-800"
                />
              </div>

              <div>
                <label
                  htmlFor="selectIndivGame"
                  className="block text-sm font-bold text-slate-700 mb-1.5"
                >
                  3. Pilih Jenis Permainan Individu
                </label>
                <select
                  id="selectIndivGame"
                  value={teacherConfig.selectedIndividualGame}
                  onChange={(e) =>
                    updateTeacherConfig({
                      selectedIndividualGame: e.target.value as IndividualGameId,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none font-bold text-slate-800 bg-white"
                >
                  {INDIVIDUAL_GAME_CARDS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  2. Jumlah Kelompok di Kelas
                </label>
                <div className="flex gap-2">
                  {[2, 3, 4].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => updateTeacherConfig({ groupCount: cnt })}
                      className={`flex-1 py-2.5 rounded-2xl border-2 font-bold cursor-pointer ${
                        teacherConfig.groupCount === cnt
                          ? 'bg-sky-600 text-white border-sky-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {cnt} Kelompok
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Array.from({ length: teacherConfig.groupCount }).map((_, idx) => (
                  <div key={idx}>
                    <label className="block text-xs font-bold text-slate-500 mb-1">
                      Nama Kelompok {idx + 1}
                    </label>
                    <input
                      type="text"
                      value={teacherConfig.groupNames[idx] || ''}
                      onChange={(e) => {
                        const next = [...teacherConfig.groupNames];
                        next[idx] = e.target.value;
                        updateTeacherConfig({ groupNames: next });
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 focus:border-sky-500 outline-none font-bold text-sm text-slate-800"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label
                  htmlFor="selectGroupGame"
                  className="block text-sm font-bold text-slate-700 mb-1.5"
                >
                  3. Pilih Permainan Kelompok
                </label>
                <select
                  id="selectGroupGame"
                  value={teacherConfig.selectedGroupGame}
                  onChange={(e) =>
                    updateTeacherConfig({ selectedGroupGame: e.target.value as GroupGameId })
                  }
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-sky-500 outline-none font-bold text-slate-800 bg-white"
                >
                  {GROUP_GAME_CARDS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Difficulty & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Tingkat Kesulitan
              </label>
              <div className="flex gap-1.5">
                {(['mudah', 'sedang', 'menantang'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => updateTeacherConfig({ difficulty: d })}
                    className={`flex-1 py-2 rounded-xl border-2 text-xs font-bold capitalize cursor-pointer ${
                      teacherConfig.difficulty === d
                        ? 'bg-amber-500 text-white border-amber-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-500" />
                <span>Durasi Permainan</span>
              </label>
              <select
                value={teacherConfig.durationMinutes}
                onChange={(e) =>
                  updateTeacherConfig({ durationMinutes: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2 rounded-xl border-2 border-slate-200 font-bold text-sm text-slate-800 bg-white"
              >
                <option value={0}>Tanpa Batas Waktu</option>
                <option value={3}>3 Menit</option>
                <option value={5}>5 Menit</option>
                <option value={10}>10 Menit</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleStartConfiguredGame}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg shadow-sm cursor-pointer active:scale-95"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Mulai Permainan Sekarang</span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('laporan')}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm cursor-pointer"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Lihat Laporan Lengkap</span>
            </button>

            <button
              type="button"
              onClick={resetAllProgress}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi / Reset Skor</span>
            </button>
          </div>
        </div>

        {/* Right: Learning Progression Summary */}
        <div className="lg:col-span-5 bg-white border-2 border-slate-200 rounded-3xl p-6 space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Perkembangan Belajar Anak
          </h3>
          <div className="space-y-2.5">
            {INDIVIDUAL_GAME_CARDS.map((game) => {
              const done = completedGames.includes(game.id);
              return (
                <div
                  key={game.id}
                  className={`flex items-center justify-between p-3 rounded-2xl border ${
                    done
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <span className="font-bold text-sm">{game.title}</span>
                  <span className="text-xs font-extrabold">
                    {done ? 'Selesai ✓' : 'Belum dimainkan'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-200">
            <p className="text-xs font-bold text-slate-500">
              Catatan Tersimpan ({sessionLogs.length} aktivitas): Semua skor dan laporan tersimpan otomatis di perangkat ini.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
