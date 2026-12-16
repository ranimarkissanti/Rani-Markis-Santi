import React, { useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { CHEF_CICI_IMAGE } from '../data/foods';
import { soundEngine } from '../utils/audio';

interface ChefCiciBannerProps {
  message: string;
  subtext?: string;
  autoSpeak?: boolean;
  compact?: boolean;
}

export const ChefCiciBanner: React.FC<ChefCiciBannerProps> = ({
  message,
  subtext,
  autoSpeak = true,
  compact = false,
}) => {
  useEffect(() => {
    if (autoSpeak && message) {
      soundEngine.speak(message);
    }
  }, [message, autoSpeak]);

  return (
    <div
      className={`flex flex-col sm:flex-row items-center gap-4 rounded-3xl bg-white border-2 border-amber-200 shadow-sm ${
        compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-6'
      }`}
    >
      <div className="shrink-0 relative">
        <div
          className={`${
            compact ? 'w-16 h-16' : 'w-20 h-20 sm:w-24 sm:h-24'
          } rounded-full overflow-hidden border-3 border-emerald-400 bg-amber-50 shadow-sm animate-float-slow`}
        >
          <img
            src={CHEF_CICI_IMAGE}
            alt="Chef Cici"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <p className="text-xs font-bold text-emerald-700 tracking-wide">Chef Cici berkata:</p>
        <p
          className={`font-display font-semibold text-slate-800 leading-snug mt-0.5 ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {message}
        </p>
        {subtext && <p className="text-sm sm:text-base text-slate-600 mt-1">{subtext}</p>}
      </div>

      <button
        type="button"
        onClick={() => soundEngine.speak(subtext ? `${message} ${subtext}` : message)}
        className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-100 hover:bg-sky-200 active:scale-95 text-sky-900 font-bold text-sm transition-all cursor-pointer whitespace-nowrap"
        aria-label="Ulangi Suara Chef Cici"
      >
        <Volume2 className="w-5 h-5" />
        <span>Ulangi Suara</span>
      </button>
    </div>
  );
};
