import React from 'react';
import { Trophy, Users, RotateCcw, ArrowLeft } from 'lucide-react';
import { GroupTeam } from '../../types/game';
import { REWARD_TROPHY_IMAGE } from '../../data/foods';

const TEAM_STYLES: Record<
  GroupTeam['colorKey'],
  { bg: string; border: string; activeRing: string; badge: string }
> = {
  merah: {
    bg: 'bg-rose-50',
    border: 'border-rose-300',
    activeRing: 'ring-4 ring-rose-300 border-rose-500 scale-[1.02]',
    badge: 'bg-rose-500 text-white',
  },
  biru: {
    bg: 'bg-sky-50',
    border: 'border-sky-300',
    activeRing: 'ring-4 ring-sky-300 border-sky-500 scale-[1.02]',
    badge: 'bg-sky-500 text-white',
  },
  hijau: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    activeRing: 'ring-4 ring-emerald-300 border-emerald-500 scale-[1.02]',
    badge: 'bg-emerald-600 text-white',
  },
  kuning: {
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    activeRing: 'ring-4 ring-amber-300 border-amber-500 scale-[1.02]',
    badge: 'bg-amber-500 text-white',
  },
};

export function createInitialTeams(count: number, customNames?: string[]): GroupTeam[] {
  const keys: GroupTeam['colorKey'][] = ['merah', 'biru', 'hijau', 'kuning'];
  const defaults = ['Kelompok Merah', 'Kelompok Biru', 'Kelompok Hijau', 'Kelompok Kuning'];
  const clamped = Math.max(2, Math.min(4, count));
  return Array.from({ length: clamped }, (_, i) => ({
    id: `team_${i}`,
    name: customNames?.[i]?.trim() ? customNames[i] : defaults[i],
    colorKey: keys[i],
    score: 0,
    correctCount: 0,
    wrongCount: 0,
  }));
}

interface GroupScoreboardProps {
  teams: GroupTeam[];
  activeTeamIndex?: number;
}

export const GroupScoreboard: React.FC<GroupScoreboardProps> = ({
  teams,
  activeTeamIndex,
}) => {
  return (
    <div
      className={`grid gap-3 ${
        teams.length === 2
          ? 'grid-cols-2'
          : teams.length === 3
            ? 'grid-cols-1 sm:grid-cols-3'
            : 'grid-cols-2 lg:grid-cols-4'
      }`}
    >
      {teams.map((team, idx) => {
        const style = TEAM_STYLES[team.colorKey];
        const isTurn = activeTeamIndex === idx;
        return (
          <div
            key={team.id}
            className={`rounded-3xl p-4 border-2 transition-all ${style.bg} ${
              isTurn ? style.activeRing : style.border
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${style.badge}`}>
                  <Users className="w-4 h-4" />
                </span>
                <span className="font-display font-bold text-base sm:text-lg text-slate-900 truncate">
                  {team.name}
                </span>
              </div>
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums shrink-0">
                {team.score}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{isTurn ? 'Giliran Bermain Sekarang' : `Benar: ${team.correctCount}`}</span>
              <span>Poin</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

interface GroupLeaderboardModalProps {
  teams: GroupTeam[];
  title: string;
  onReplay: () => void;
  onBackMenu: () => void;
}

export const GroupLeaderboardView: React.FC<GroupLeaderboardModalProps> = ({
  teams,
  title,
  onReplay,
  onBackMenu,
}) => {
  const sorted = [...teams].sort((a, b) => b.score - a.score);

  return (
    <div className="animate-pop-in bg-white border-2 border-amber-300 rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-sm">
      <div className="w-28 h-28 mx-auto rounded-3xl overflow-hidden border-4 border-amber-200">
        <img
          src={REWARD_TROPHY_IMAGE}
          alt="Piala Kelompok"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div>
        <p className="text-sm font-bold text-emerald-700">Papan Peringkat Kelompok</p>
        <h3 className="font-display text-3xl font-bold text-slate-900 mt-1">{title}</h3>
      </div>

      <div className="max-w-xl mx-auto space-y-3 text-left">
        {sorted.map((team, idx) => {
          const style = TEAM_STYLES[team.colorKey];
          return (
            <div
              key={team.id}
              className={`rounded-2xl p-4 border-2 flex items-center justify-between gap-4 ${style.bg} ${style.border}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-display font-bold text-xl text-slate-800 tabular-nums">
                  {idx === 0 ? <Trophy className="w-6 h-6 text-amber-500" /> : `#${idx + 1}`}
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-slate-900">{team.name}</p>
                  <p className="text-xs font-bold text-slate-600 tabular-nums">
                    Benar: {team.correctCount} · Latihan: {team.wrongCount}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                  {team.score}
                </p>
                <p className="text-xs font-bold text-slate-500">Poin</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-display font-bold text-lg cursor-pointer active:scale-95"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Main Kelompok Lagi</span>
        </button>
        <button
          type="button"
          onClick={onBackMenu}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali ke Mode Kelompok</span>
        </button>
      </div>
    </div>
  );
};
