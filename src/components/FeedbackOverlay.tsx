import React from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';

interface FeedbackBannerProps {
  status: 'correct' | 'wrong' | null;
  title: string;
  explanation: string;
  onNext?: () => void;
  nextLabel?: string;
}

export const FeedbackBanner: React.FC<FeedbackBannerProps> = ({
  status,
  title,
  explanation,
  onNext,
  nextLabel = 'Lanjut',
}) => {
  if (!status) return null;

  const isCorrect = status === 'correct';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-pop-in rounded-3xl p-4 sm:p-5 border-2 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm ${
        isCorrect
          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
          : 'bg-rose-50 border-rose-300 text-rose-950'
      }`}
    >
      <div className="flex items-center gap-4 text-center sm:text-left">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
            isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
          }`}
        >
          {isCorrect ? <CheckCircle2 className="w-9 h-9" /> : <XCircle className="w-9 h-9" />}
        </div>
        <div>
          <p className="font-display text-xl sm:text-2xl font-bold flex items-center justify-center sm:justify-start gap-2">
            <span>{title}</span>
            {isCorrect && <Sparkles className="w-5 h-5 text-amber-500" />}
          </p>
          <p className="text-base sm:text-lg font-medium mt-0.5">{explanation}</p>
        </div>
      </div>

      {onNext && (
        <button
          type="button"
          onClick={onNext}
          className={`shrink-0 px-6 py-3 rounded-2xl font-display font-bold text-lg text-white shadow-sm active:scale-95 transition-all cursor-pointer whitespace-nowrap ${
            isCorrect
              ? 'bg-emerald-600 hover:bg-emerald-700'
              : 'bg-amber-500 hover:bg-amber-600'
          }`}
        >
          {nextLabel}
        </button>
      )}
    </div>
  );
};

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  const colors = ['#16A34A', '#F59E0B', '#0EA5E9', '#F43F5E', '#A855F7', '#FACC15'];
  const pieces = Array.from({ length: 24 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-50 flex justify-around"
    >
      {pieces.map((_, idx) => (
        <span
          key={idx}
          className="animate-confetti inline-block w-3.5 h-3.5 rounded-sm mt-2"
          style={{
            backgroundColor: colors[idx % colors.length],
            animationDelay: `${(idx % 6) * 80}ms`,
          }}
        />
      ))}
    </div>
  );
};
