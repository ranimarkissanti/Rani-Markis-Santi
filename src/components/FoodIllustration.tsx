import React from 'react';

interface FoodIllustrationProps {
  foodId: string;
  size?: number;
  className?: string;
}

export const FoodIllustration: React.FC<FoodIllustrationProps> = ({
  foodId,
  size = 88,
  className = '',
}) => {
  const s = size;

  switch (foodId) {
    case 'apel':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Apel">
          <path d="M50 24 C50 14, 58 10, 62 12" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M53 18 C64 8, 76 12, 70 24 C63 26, 56 24, 53 18 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path
            d="M50 28 C34 20, 18 32, 20 54 C22 76, 36 88, 48 84 C50 83, 52 83, 54 84 C66 88, 80 76, 82 54 C84 32, 66 20, 50 28 Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="3"
          />
          <ellipse cx="35" cy="44" rx="5" ry="9" transform="rotate(-20 35 44)" fill="#FCA5A5" opacity="0.65" />
          <circle cx="40" cy="54" r="3" fill="#1E293B" />
          <circle cx="60" cy="54" r="3" fill="#1E293B" />
          <path d="M44 62 Q50 68 56 62" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'pisang':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Pisang">
          <path
            d="M24 68 C32 82, 62 84, 78 60 C88 44, 84 22, 74 16 C70 22, 72 34, 62 48 C50 64, 32 66, 20 60 C18 63, 20 66, 24 68 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3"
          />
          <path d="M74 16 L79 12" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M20 60 L15 62" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="52" cy="58" r="2.8" fill="#1E293B" />
          <circle cx="64" cy="48" r="2.8" fill="#1E293B" />
          <path d="M56 58 Q62 60 64 54" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'jeruk':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Jeruk">
          <circle cx="50" cy="54" r="32" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
          <path d="M50 22 C54 12, 68 12, 66 22 C60 25, 53 24, 50 22 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="35" cy="40" r="4" fill="#FED7AA" opacity="0.7" />
          <circle cx="40" cy="54" r="3" fill="#1E293B" />
          <circle cx="60" cy="54" r="3" fill="#1E293B" />
          <path d="M44 63 Q50 69 56 63" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'stroberi':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Stroberi">
          <path
            d="M50 86 C32 82, 20 58, 24 40 C28 28, 72 28, 76 40 C80 58, 68 82, 50 86 Z"
            fill="#F43F5E"
            stroke="#9F1239"
            strokeWidth="3"
          />
          <path d="M32 32 Q50 20 68 32 L58 38 L50 30 L42 38 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="36" cy="48" r="2" fill="#FEF08A" />
          <circle cx="64" cy="48" r="2" fill="#FEF08A" />
          <circle cx="50" cy="70" r="2" fill="#FEF08A" />
          <circle cx="42" cy="53" r="3" fill="#1E293B" />
          <circle cx="58" cy="53" r="3" fill="#1E293B" />
          <path d="M45 60 Q50 65 55 60" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'semangka':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Semangka">
          <path d="M14 48 A36 36 0 0 0 86 48 Z" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <path d="M20 48 A30 30 0 0 0 80 48 Z" fill="#BBF7D0" />
          <path d="M24 48 A26 26 0 0 0 76 48 Z" fill="#F43F5E" />
          <ellipse cx="36" cy="56" rx="2" ry="3.5" fill="#1E293B" />
          <ellipse cx="50" cy="64" rx="2" ry="3.5" fill="#1E293B" />
          <ellipse cx="64" cy="56" rx="2" ry="3.5" fill="#1E293B" />
        </svg>
      );

    case 'anggur':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Anggur">
          <path d="M50 14 L50 28" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 20 C60 12, 70 16, 65 25 C58 26, 53 24, 50 20 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          {[
            [38, 38],
            [50, 38],
            [62, 38],
            [44, 52],
            [56, 52],
            [50, 66],
            [50, 78],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="11" fill="#9333EA" stroke="#581C87" strokeWidth="2.5" />
          ))}
          <circle cx="46" cy="50" r="2.2" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'wortel':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Wortel">
          <path d="M50 26 C44 12, 34 14, 42 28" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path d="M50 26 C50 8, 56 8, 54 28" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path d="M52 28 C60 12, 68 16, 58 30" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path
            d="M34 32 C34 25, 66 25, 66 32 L54 84 C52 90, 48 90, 46 84 Z"
            fill="#F97316"
            stroke="#C2410C"
            strokeWidth="3"
          />
          <line x1="40" y1="42" x2="48" y2="42" stroke="#FED7AA" strokeWidth="3" strokeLinecap="round" />
          <line x1="53" y1="60" x2="60" y2="60" stroke="#FED7AA" strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="48" r="2.8" fill="#1E293B" />
          <circle cx="56" cy="48" r="2.8" fill="#1E293B" />
          <path d="M46 56 Q50 60 54 56" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'bayam':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Bayam">
          <path d="M50 86 L50 56" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
          <path d="M46 66 C26 64, 18 42, 34 26 C46 34, 48 52, 46 66 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.8" />
          <path d="M54 66 C74 64, 82 42, 66 26 C54 34, 52 52, 54 66 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.8" />
          <path d="M50 62 C34 48, 36 22, 50 14 C64 22, 66 48, 50 62 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2.8" />
          <circle cx="45" cy="38" r="2.5" fill="#1E293B" />
          <circle cx="55" cy="38" r="2.5" fill="#1E293B" />
          <path d="M46 44 Q50 48 54 44" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'brokoli':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Brokoli">
          <path d="M40 54 L44 84 C45 88, 55 88, 56 84 L60 54 Z" fill="#86EFAC" stroke="#15803D" strokeWidth="3" />
          <circle cx="34" cy="42" r="16" fill="#22C55E" stroke="#14532D" strokeWidth="3" />
          <circle cx="66" cy="42" r="16" fill="#22C55E" stroke="#14532D" strokeWidth="3" />
          <circle cx="50" cy="30" r="18" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <circle cx="44" cy="34" r="2.6" fill="#1E293B" />
          <circle cx="56" cy="34" r="2.6" fill="#1E293B" />
          <path d="M46 41 Q50 45 54 41" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'tomat':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Tomat">
          <circle cx="50" cy="56" r="30" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
          <path d="M36 28 L46 32 L50 20 L54 32 L64 28 L55 36 L45 36 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <circle cx="42" cy="54" r="2.8" fill="#1E293B" />
          <circle cx="58" cy="54" r="2.8" fill="#1E293B" />
          <path d="M45 62 Q50 67 55 62" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'telur':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Telur">
          <path
            d="M50 18 C32 18, 22 44, 24 64 C26 80, 36 86, 50 86 C64 86, 74 80, 76 64 C78 44, 68 18, 50 18 Z"
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="3"
          />
          <circle cx="50" cy="58" r="14" fill="#FACC15" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="45" cy="56" r="2.4" fill="#1E293B" />
          <circle cx="55" cy="56" r="2.4" fill="#1E293B" />
          <path d="M46 62 Q50 65 54 62" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ikan':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Ikan">
          <path d="M72 50 L88 34 L84 50 L88 66 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
          <ellipse cx="46" cy="50" rx="30" ry="20" fill="#7DD3FC" stroke="#0369A1" strokeWidth="3" />
          <path d="M42 30 Q48 18 56 31" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <circle cx="30" cy="46" r="3.5" fill="#1E293B" />
          <path d="M24 54 Q30 58 36 54" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M46 42 Q50 50 46 58" stroke="#0284C7" strokeWidth="2.5" fill="none" />
        </svg>
      );

    case 'ayam':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Daging Ayam">
          <rect x="62" y="56" width="18" height="10" rx="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="80" cy="56" r="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <circle cx="80" cy="66" r="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <path
            d="M22 48 C18 32, 34 22, 50 28 C64 34, 68 50, 66 64 C56 76, 26 72, 22 48 Z"
            fill="#D97706"
            stroke="#78350F"
            strokeWidth="3"
          />
          <circle cx="36" cy="46" r="4" fill="#FDE68A" opacity="0.6" />
          <circle cx="48" cy="40" r="3" fill="#FDE68A" opacity="0.6" />
        </svg>
      );

    case 'tempe':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Tahu dan Tempe">
          <rect x="16" y="34" width="38" height="38" rx="8" fill="#FEF08A" stroke="#A16207" strokeWidth="3" />
          <rect x="46" y="26" width="38" height="38" rx="8" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
          <circle cx="58" cy="40" r="3" fill="#D97706" />
          <circle cx="72" cy="48" r="3" fill="#D97706" />
          <circle cx="64" cy="54" r="2.5" fill="#D97706" />
          <circle cx="30" cy="52" r="2.5" fill="#1E293B" />
          <circle cx="40" cy="52" r="2.5" fill="#1E293B" />
          <path d="M31 59 Q35 63 39 59" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'nasi':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Nasi">
          <path d="M22 50 C22 24, 78 24, 78 50 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <path d="M16 50 L84 50 C82 76, 68 84, 50 84 C32 84, 18 76, 16 50 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
          <circle cx="42" cy="40" r="2" fill="#CBD5E1" />
          <circle cx="56" cy="36" r="2" fill="#CBD5E1" />
          <circle cx="62" cy="44" r="2" fill="#CBD5E1" />
          <circle cx="43" cy="64" r="2.6" fill="#1E293B" />
          <circle cx="57" cy="64" r="2.6" fill="#1E293B" />
          <path d="M46 71 Q50 75 54 71" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'roti':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Roti Gandum">
          <path
            d="M22 40 C16 24, 34 18, 50 18 C66 18, 84 24, 78 40 L76 76 C76 80, 72 82, 68 82 L32 82 C28 82, 24 80, 24 76 Z"
            fill="#FDE68A"
            stroke="#92400E"
            strokeWidth="3.5"
          />
          <circle cx="42" cy="50" r="2.8" fill="#1E293B" />
          <circle cx="58" cy="50" r="2.8" fill="#1E293B" />
          <path d="M45 58 Q50 63 55 58" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'air_putih':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Air Putih">
          <path d="M30 24 L70 24 L64 82 C64 85, 36 85, 36 82 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <path d="M33 44 L67 44 L63 80 C63 82, 37 82, 37 80 Z" fill="#7DD3FC" />
          <circle cx="44" cy="60" r="2.6" fill="#1E293B" />
          <circle cx="56" cy="60" r="2.6" fill="#1E293B" />
          <path d="M46 67 Q50 71 54 67" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'susu':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Susu dan Yoghurt">
          <rect x="30" y="24" width="40" height="60" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
          <rect x="30" y="38" width="40" height="28" fill="#DBEAFE" />
          <path d="M36 24 L42 14 L58 14 L64 24 Z" fill="#93C5FD" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="44" cy="50" r="2.6" fill="#1E293B" />
          <circle cx="56" cy="50" r="2.6" fill="#1E293B" />
          <path d="M46 57 Q50 61 54 57" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'permen':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Permen">
          <path d="M16 36 L34 46 L34 54 L16 64 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
          <path d="M84 36 L66 46 L66 54 L84 64 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="20" fill="#EC4899" stroke="#9D174D" strokeWidth="3" />
          <path d="M36 42 Q50 34 64 42" stroke="#FBCFE8" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M36 58 Q50 66 64 58" stroke="#FBCFE8" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'minuman_manis':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Minuman Manis">
          <path d="M56 12 L50 32" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" />
          <rect x="32" y="30" width="36" height="54" rx="6" fill="#C084FC" stroke="#6B21A8" strokeWidth="3" />
          <rect x="30" y="28" width="40" height="8" rx="4" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          <circle cx="44" cy="54" r="3" fill="#FFFFFF" opacity="0.7" />
          <circle cx="58" cy="64" r="4" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'keripik':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Keripik Asin">
          <rect x="26" y="22" width="48" height="60" rx="8" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <circle cx="50" cy="52" r="14" fill="#FEF08A" stroke="#B45309" strokeWidth="2.5" />
          <path d="M40 50 Q50 42 60 50" stroke="#B45309" strokeWidth="2.5" fill="none" />
        </svg>
      );

    case 'donat':
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} aria-label="Donat Gula">
          <circle cx="50" cy="52" r="30" fill="#FBBF24" stroke="#92400E" strokeWidth="3" />
          <circle cx="50" cy="49" r="27" fill="#F472B6" />
          <circle cx="50" cy="52" r="10" fill="#FFFDF5" stroke="#92400E" strokeWidth="2.5" />
          <line x1="36" y1="36" x2="42" y2="40" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="36" x2="66" y2="40" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="58" x2="40" y2="62" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};
