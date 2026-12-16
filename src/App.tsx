import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { GameProvider, useGame } from './context/GameContext';
import { HomeView, IndividualMenuView, GroupMenuView } from './components/HomeAndMenus';
import { KenalanMakanan } from './components/KenalanMakanan';
import { RewardsGallery } from './components/RewardsGallery';
import { ReportsPage } from './components/ReportsPage';
import { TeacherDashboard } from './components/TeacherDashboard';
import { Game1TebakGambar } from './components/games/Game1TebakGambar';
import { Game2PilihSehat } from './components/games/Game2PilihSehat';
import { Game3Kelompokkan } from './components/games/Game3Kelompokkan';
import { Game4SusunPiring } from './components/games/Game4SusunPiring';
import { Game5Puzzle } from './components/games/Game5Puzzle';
import { Game6Memasak } from './components/games/Game6Memasak';
import { Game7BenarSalah } from './components/games/Game7BenarSalah';
import { GroupGame1LombaKeranjang } from './components/group/GroupGame1LombaKeranjang';
import { GroupGame2EstafetPiring } from './components/group/GroupGame2EstafetPiring';
import { GroupGame3TebakBersama } from './components/group/GroupGame3TebakBersama';
import { GroupGame4TantanganChef } from './components/group/GroupGame4TantanganChef';

const AppShell: React.FC = () => {
  const {
    screen,
    setScreen,
    activeIndividualGame,
    activeGroupGame,
    isMuted,
    toggleMute,
    celebration,
    dismissCelebration,
  } = useGame();

  const renderIndividualGame = () => {
    switch (activeIndividualGame) {
      case 'tebak_gambar':
        return <Game1TebakGambar key="tebak_gambar" />;
      case 'pilih_sehat':
        return <Game2PilihSehat key="pilih_sehat" />;
      case 'kelompok_makanan':
        return <Game3Kelompokkan key="kelompok_makanan" />;
      case 'susun_piring':
        return <Game4SusunPiring key="susun_piring" />;
      case 'puzzle':
        return <Game5Puzzle key="puzzle" />;
      case 'memasak':
        return <Game6Memasak key="memasak" />;
      case 'benar_salah':
        return <Game7BenarSalah key="benar_salah" />;
    }
  };

  const renderGroupGame = () => {
    switch (activeGroupGame) {
      case 'lomba_keranjang':
        return <GroupGame1LombaKeranjang key="lomba_keranjang" />;
      case 'estafet_piring':
        return <GroupGame2EstafetPiring key="estafet_piring" />;
      case 'tebak_bersama':
        return <GroupGame3TebakBersama key="tebak_bersama" />;
      case 'tantangan_chef':
        return <GroupGame4TantanganChef key="tantangan_chef" />;
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeView />;
      case 'kenalan':
        return <KenalanMakanan />;
      case 'menu_individu':
        return <IndividualMenuView />;
      case 'menu_kelompok':
        return <GroupMenuView />;
      case 'penghargaan':
        return <RewardsGallery />;
      case 'laporan':
        return <ReportsPage />;
      case 'guru':
        return <TeacherDashboard />;
      case 'play_individu':
        return renderIndividualGame();
      case 'play_kelompok':
        return renderGroupGame();
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5]">
      {/* Strict 3-Zone Top Bar */}
      <header className="bg-white border-b border-amber-200 px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="font-display text-xl sm:text-2xl font-bold text-emerald-700 whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Little Healthy Chef
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
            <button
              type="button"
              onClick={() => setScreen('home')}
              className={`hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'home' ? 'text-emerald-700 underline underline-offset-4' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => setScreen('kenalan')}
              className={`hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'kenalan' ? 'text-emerald-700 underline underline-offset-4' : ''
              }`}
            >
              Kenalan
            </button>
            <button
              type="button"
              onClick={() => setScreen('menu_individu')}
              className={`hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'menu_individu' || screen === 'play_individu'
                  ? 'text-emerald-700 underline underline-offset-4'
                  : ''
              }`}
            >
              Game Individu
            </button>
            <button
              type="button"
              onClick={() => setScreen('menu_kelompok')}
              className={`hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'menu_kelompok' || screen === 'play_kelompok'
                  ? 'text-emerald-700 underline underline-offset-4'
                  : ''
              }`}
            >
              Game Kelompok
            </button>
            <button
              type="button"
              onClick={() => setScreen('penghargaan')}
              className={`hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'penghargaan' ? 'text-emerald-700 underline underline-offset-4' : ''
              }`}
            >
              Penghargaan
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setScreen('guru')}
              className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mode Guru
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Nav */}
      <div className="md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'home' as const, label: 'Beranda' },
          { id: 'kenalan' as const, label: 'Kenalan' },
          { id: 'menu_individu' as const, label: 'Individu' },
          { id: 'menu_kelompok' as const, label: 'Kelompok' },
          { id: 'penghargaan' as const, label: 'Bintang' },
          { id: 'laporan' as const, label: 'Laporan' },
        ].map((nav) => (
          <button
            key={nav.id}
            type="button"
            onClick={() => setScreen(nav.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
              screen === nav.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {nav.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {renderScreen()}
      </main>

      {/* Clean Footer with Music Mute Control & Quick Links */}
      <footer className="bg-white border-t border-amber-200 px-4 sm:px-8 py-4 mt-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-bold text-slate-500">
            Petualangan Makanan Sehat – Little Healthy Chef · Belajar Gizi Seimbang Sejak Dini
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setScreen('laporan')}
              className="text-xs sm:text-sm font-bold text-sky-700 hover:underline cursor-pointer whitespace-nowrap"
            >
              Laporan Hasil Bermain
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl border-2 text-xs sm:text-sm font-bold cursor-pointer transition-all whitespace-nowrap ${
                isMuted
                  ? 'bg-slate-100 border-slate-300 text-slate-700'
                  : 'bg-sky-50 border-sky-300 text-sky-900'
              }`}
              aria-label={isMuted ? 'Nyalakan Musik dan Suara' : 'Matikan Musik dan Suara'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? 'Suara: Mati' : 'Suara & Musik: Nyala'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Animated Reward Unlock Modal */}
      {celebration && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4"
        >
          <div className="animate-pop-in bg-white border-4 border-amber-300 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center space-y-4 shadow-xl">
            <div className="w-24 h-24 mx-auto rounded-3xl bg-amber-100 flex items-center justify-center text-6xl">
              {celebration.emoji}
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-700">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Kejutan Penghargaan!</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {celebration.title}
            </h3>
            <p className="text-slate-600 font-medium">{celebration.subtitle}</p>
            <button
              type="button"
              onClick={dismissCelebration}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-lg cursor-pointer active:scale-95"
            >
              Yeay! Lanjutkan Bermain
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  );
}
