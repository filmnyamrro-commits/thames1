import React from 'react';
import { FoodType } from '../types/game';

interface FoodIllustrationProps {
  type: FoodType;
  className?: string;
}

export const FoodIllustration: React.FC<FoodIllustrationProps> = ({ type, className = 'w-12 h-12' }) => {
  switch (type) {
    case 'apel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Apel Merah">
          <path d="M32 14 C32 8 36 6 38 6" stroke="#5C3A21" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M33 12 C40 6 48 9 47 16 C42 18 35 16 33 12 Z" fill="#4ADE80" stroke="#1E3A2F" strokeWidth="2.4" strokeLinejoin="round" />
          <path
            d="M32 18 C22 14 11 21 12 34 C13 48 22 57 29 56 C31 55.8 33 55.8 35 56 C42 57 51 48 52 34 C53 21 42 14 32 18 Z"
            fill="#EF4444"
            stroke="#450A0A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <ellipse cx="22" cy="28" rx="4" ry="7" transform="rotate(-20 22 28)" fill="#FCA5A5" opacity="0.65" />
        </svg>
      );

    case 'pisang':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Pisang Manis">
          <path
            d="M14 44 C26 52 44 45 51 22 C52 17 50 13 48 11 L44 13 C42 28 30 38 15 39 C12 40 11 43 14 44 Z"
            fill="#FACC15"
            stroke="#422006"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M18 49 C32 56 49 48 54 25 C55 21 53 16 50 14"
            fill="none"
            stroke="#EAB308"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path d="M47 10 L51 13" stroke="#713F12" strokeWidth="4" strokeLinecap="round" />
          <path d="M24 41 C33 41 41 34 45 25" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'roti':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Roti Hangat">
          <path
            d="M10 38 C10 24 20 18 32 18 C44 18 54 24 54 38 L52 47 C52 50 49 51 46 51 L18 51 C15 51 12 50 12 47 Z"
            fill="#D97706"
            stroke="#451A03"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M15 36 C15 25 22 21 32 21 C42 21 49 25 49 36 Z"
            fill="#F59E0B"
          />
          <path d="M22 25 L26 32" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32 23 L35 31" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M42 25 L44 32" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'wortel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Wortel Segar">
          <path d="M38 18 C41 10 47 8 49 11 C46 15 43 18 40 20" fill="#22C55E" stroke="#14532D" strokeWidth="2.2" />
          <path d="M41 21 C48 16 54 18 53 22 C49 24 44 24 41 23" fill="#4ADE80" stroke="#14532D" strokeWidth="2.2" />
          <path d="M36 17 C35 9 40 5 42 8 C42 12 39 16 37 18" fill="#16A34A" stroke="#14532D" strokeWidth="2.2" />
          <path
            d="M35 19 C41 19 45 23 44 29 L22 52 C19 55 15 54 14 50 C13 46 15 42 19 37 Z"
            fill="#F97316"
            stroke="#431407"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M30 27 L35 31 M24 35 L29 39 M19 43 L23 46" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'anggur':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Anggur Ungu">
          <path d="M32 14 C32 9 35 7 38 7" stroke="#5C3A21" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M23 13 C27 9 32 11 32 15 C28 17 24 16 23 13 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          {[
            [24, 24],
            [32, 23],
            [40, 24],
            [20, 32],
            [28, 32],
            [36, 32],
            [44, 32],
            [24, 41],
            [32, 41],
            [40, 41],
            [28, 49],
            [36, 49],
            [32, 55],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="6.2" fill="#9333EA" stroke="#3B0764" strokeWidth="2.4" />
              <circle cx={cx - 2} cy={cy - 2} r="1.6" fill="#E9D5FF" opacity="0.8" />
            </g>
          ))}
        </svg>
      );

    case 'semangka':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Semangka Segar">
          <path
            d="M8 24 C10 44 20 53 32 53 C44 53 54 44 56 24 Z"
            fill="#16A34A"
            stroke="#052E16"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M12 24 C14 40 22 48 32 48 C42 48 50 40 52 24 Z" fill="#DCFCE7" />
          <path d="M14 24 C16 37 23 44 32 44 C41 44 48 37 50 24 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
          <circle cx="24" cy="31" r="1.8" fill="#1C1917" />
          <circle cx="32" cy="34" r="1.8" fill="#1C1917" />
          <circle cx="40" cy="31" r="1.8" fill="#1C1917" />
          <circle cx="28" cy="39" r="1.6" fill="#1C1917" />
          <circle cx="36" cy="39" r="1.6" fill="#1C1917" />
        </svg>
      );

    case 'jeruk':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Jeruk Manis">
          <path d="M32 14 L32 10" stroke="#5C3A21" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M33 13 C40 8 47 11 45 17 C40 18 35 16 33 13 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.2" />
          <circle cx="32" cy="35" r="20" fill="#FB923C" stroke="#431407" strokeWidth="2.8" />
          <circle cx="24" cy="27" r="4.5" fill="#FED7AA" opacity="0.65" />
          <circle cx="38" cy="40" r="1.3" fill="#C2410C" />
          <circle cx="42" cy="33" r="1.3" fill="#C2410C" />
          <circle cx="32" cy="45" r="1.3" fill="#C2410C" />
        </svg>
      );

    case 'mangga':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Mangga Matang">
          <path d="M35 12 C37 8 40 7 42 8" stroke="#5C3A21" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M36 13 C43 10 49 14 47 19 C42 19 38 17 36 13 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
          <path
            d="M35 15 C46 15 52 25 48 39 C44 51 31 56 21 53 C14 50 13 43 17 37 C21 31 20 23 26 18 C29 15 32 15 35 15 Z"
            fill="#FBBF24"
            stroke="#451A03"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M24 27 C28 21 35 20 39 22" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'jagung':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Jagung Rebus">
          <path
            d="M24 14 C24 9 40 9 40 14 L42 44 C42 48 22 48 22 44 Z"
            fill="#FACC15"
            stroke="#422006"
            strokeWidth="2.6"
          />
          <path d="M23 21 H41 M22 28 H42 M22 35 H42 M32 11 V44 M27 13 V42 M37 13 V42" stroke="#CA8A04" strokeWidth="1.6" />
          <path d="M18 32 C16 44 23 55 32 55 C28 48 25 40 22 31 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M46 32 C48 44 41 55 32 55 C36 48 39 40 42 31 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );

    case 'stroberi':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Stroberi Merah">
          <path
            d="M17 22 C17 16 47 16 47 22 C47 36 38 54 32 54 C26 54 17 36 17 22 Z"
            fill="#E11D48"
            stroke="#4C0519"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M21 20 L27 14 L32 19 L37 14 L43 20 L37 23 L32 20 L27 23 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="29" r="1.4" fill="#FDE047" />
          <circle cx="38" cy="29" r="1.4" fill="#FDE047" />
          <circle cx="32" cy="35" r="1.4" fill="#FDE047" />
          <circle cx="27" cy="41" r="1.4" fill="#FDE047" />
          <circle cx="37" cy="41" r="1.4" fill="#FDE047" />
          <circle cx="32" cy="47" r="1.4" fill="#FDE047" />
        </svg>
      );

    case 'beri':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-label="Beri Hutan">
          <path
            d="M32 15 C26 9 18 11 19 17 C24 19 29 18 32 15 Z"
            fill="#4ADE80"
            stroke="#14532D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 15 C38 9 46 11 45 17 C40 19 35 18 32 15 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="31" r="10.5" fill="#E11D48" stroke="#4C0519" strokeWidth="2.6" />
          <circle cx="40" cy="31" r="10.5" fill="#F43F5E" stroke="#4C0519" strokeWidth="2.6" />
          <circle cx="32" cy="43" r="11" fill="#BE123C" stroke="#4C0519" strokeWidth="2.6" />
          <circle cx="20.5" cy="27.5" r="2.6" fill="#FDA4AF" opacity="0.85" />
          <circle cx="36.5" cy="27.5" r="2.6" fill="#FECDD3" opacity="0.85" />
          <circle cx="28.5" cy="39.5" r="2.8" fill="#FDA4AF" opacity="0.8" />
        </svg>
      );
  }
};

interface BasketIllustrationProps {
  foodCount: number;
  className?: string;
}

export const BasketIllustration: React.FC<BasketIllustrationProps> = ({
  foodCount,
  className = 'w-11 h-11',
}) => {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-label="Keranjang Makanan">
      {/* Handle */}
      <path
        d="M16 28 C16 12 48 12 48 28"
        fill="none"
        stroke="#78350F"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M16 28 C16 12 48 12 48 28"
        fill="none"
        stroke="#B45309"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Peeking food rewards as player collects */}
      {foodCount >= 1 && (
        <circle cx="24" cy="25" r="6" fill="#EF4444" stroke="#450A0A" strokeWidth="2" />
      )}
      {foodCount >= 3 && (
        <circle cx="34" cy="23" r="6.5" fill="#FACC15" stroke="#422006" strokeWidth="2" />
      )}
      {foodCount >= 5 && (
        <circle cx="42" cy="25" r="5.8" fill="#FB923C" stroke="#431407" strokeWidth="2" />
      )}
      {foodCount >= 7 && (
        <circle cx="29" cy="21" r="5.5" fill="#9333EA" stroke="#3B0764" strokeWidth="2" />
      )}

      {/* Basket Rim */}
      <rect
        x="9"
        y="26"
        width="46"
        height="8"
        rx="4"
        fill="#D97706"
        stroke="#451A03"
        strokeWidth="2.6"
      />

      {/* Basket Body */}
      <path
        d="M12 34 L52 34 L46 54 C45.2 56.5 43 58 40.5 58 L23.5 58 C21 58 18.8 56.5 18 54 Z"
        fill="#B45309"
        stroke="#451A03"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Woven texture lines */}
      <path d="M15 42 H49 M17 50 H47" stroke="#78350F" strokeWidth="2.4" />
      <path d="M23 34 L25 57 M32 34 V57 M41 34 L39 57" stroke="#78350F" strokeWidth="2.4" />
    </svg>
  );
};
