import React from 'react';
import { AvatarId } from '../types/game';
import { getAvatarMeta } from './AvatarIllustrations';

interface AdventurerCharacterSvgProps {
  avatarId?: AvatarId;
  isCelebrating?: boolean;
  isImpatient?: boolean;
  isSad?: boolean;
  isDancing?: boolean;
  isHungry?: boolean;
  isFainted?: boolean;
  className?: string;
}

export const AdventurerCharacterSvg: React.FC<AdventurerCharacterSvgProps> = ({
  avatarId = 'explorer_sari',
  isCelebrating = false,
  isImpatient = false,
  isSad = false,
  isDancing = false,
  isHungry = false,
  isFainted = false,
  className = 'w-full h-full',
}) => {
  const avatarMeta = getAvatarMeta(avatarId);
  const showHungry =
    isHungry && !isFainted && !isCelebrating && !isSad && !isDancing && !isImpatient;

  return (
    <svg viewBox="0 0 80 96" className={className}>
      {/* Shadow */}
      <ellipse
        cx="40"
        cy="90"
        rx={isCelebrating || isDancing ? '14' : '18'}
        ry="5"
        fill="rgba(0,0,0,0.25)"
      />

      {/* Boots */}
      <rect
        x={isDancing ? '24' : '27'}
        y={isCelebrating || isDancing ? '71' : '74'}
        width="10"
        height="14"
        rx="4"
        fill="#78350F"
        stroke="#292524"
        strokeWidth="2.5"
      />
      <rect
        x={isDancing ? '46' : '43'}
        y={isCelebrating ? '71' : isDancing ? '73' : isImpatient ? '72' : '74'}
        width="10"
        height="14"
        rx="4"
        fill="#78350F"
        stroke="#292524"
        strokeWidth="2.5"
      />

      {/* Tunic */}
      <path
        d={
          isSad || showHungry
            ? 'M25 46 L55 46 L59 75 C59 77 57 78 54 78 L26 78 C23 78 21 77 21 75 Z'
            : 'M24 44 L56 44 L59 74 C59 76 57 77 54 77 L26 77 C23 77 21 76 21 74 Z'
        }
        fill={avatarMeta.tunicColor}
        stroke="#14532D"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Belt */}
      <rect x="22" y="61" width="36" height="6" rx="2" fill="#92400E" stroke="#451A03" strokeWidth="2" />
      <rect x="36" y="60" width="8" height="8" rx="1.5" fill="#FACC15" stroke="#451A03" strokeWidth="2" />

      {/* Backpack strap & small basket */}
      <path d="M55 48 C63 48 67 55 66 64 L54 64 Z" fill="#D97706" stroke="#451A03" strokeWidth="2.2" />

      {/* Stomach rumble squiggles when hungry */}
      {showHungry && (
        <g stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.95">
          <path d="M13 56 Q10 59 13 62 Q16 65 13 68" />
          <path d="M67 56 Q70 59 67 62 Q64 65 67 68" />
        </g>
      )}

      {/* Arms */}
      {isCelebrating ? (
        <>
          <path d="M24 46 L11 30" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M56 46 L69 30" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
        </>
      ) : isDancing ? (
        <>
          {/* Groovy dance pose: left arm raised high, right arm bent out */}
          <path d="M24 46 L12 27" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M56 47 L69 40 L63 29" stroke="#FDBA74" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      ) : isImpatient ? (
        <>
          <path d="M24 47 L13 55 L23 62" stroke="#FDBA74" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M56 47 L67 55 L57 62" stroke="#FDBA74" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      ) : isSad || isFainted ? (
        <>
          <path d="M24 49 L19 67" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M56 49 L61 67" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
        </>
      ) : showHungry ? (
        <>
          {/* Holding rumbling tummy with both hands */}
          <path d="M24 48 L22 61 L35 64" stroke="#FDBA74" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M56 48 L58 61 L45 64" stroke="#FDBA74" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M24 47 L15 58" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <path d="M24 47 L15 58" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" opacity="0.2" />
          <path d="M55 47 L63 58" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
        </>
      )}

      {/* Head (slightly slumped down when sad, fainted, or hungry) */}
      <g transform={isSad || isFainted ? 'translate(0, 3)' : showHungry ? 'translate(0, 1.5)' : undefined}>
        <circle cx="40" cy="31" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.8" />
        {/* Rosy cheeks */}
        <circle cx="31" cy="34" r="2.6" fill="#FB7185" opacity={isSad || isFainted || showHungry ? '0.25' : '0.75'} />
        <circle cx="49" cy="34" r="2.6" fill="#FB7185" opacity={isSad || isFainted || showHungry ? '0.25' : '0.75'} />

        {/* Eyes & Mouth */}
        {isFainted ? (
          <>
            {/* X_X fainted eyes & dizzy wavy mouth */}
            <path d="M31.5 27 L36.5 32 M36.5 27 L31.5 32" stroke="#1C1917" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M43.5 27 L48.5 32 M48.5 27 L43.5 32" stroke="#1C1917" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M35.5 38 Q38 35.5 40 38 Q42 40.5 44.5 37.5" stroke="#7C2D12" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          </>
        ) : isCelebrating || isDancing ? (
          <>
            <path d="M31.5 30 Q34.5 26 37.5 30" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M42.5 30 Q45.5 26 48.5 30" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M33.5 35 C35.5 42 44.5 42 46.5 35 Z" fill="#7C2D12" stroke="#451A03" strokeWidth="1.8" strokeLinejoin="round" />
          </>
        ) : isImpatient ? (
          <>
            <path d="M31 24.5 L37.5 26" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <path d="M43 25 L49 23.5" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <circle cx="35.5" cy="29.5" r="2.2" fill="#1C1917" />
            <circle cx="46.5" cy="29.5" r="2.2" fill="#1C1917" />
            <path d="M35.5 37 Q38 35.5 40 37 Q42 38.5 44.5 36.5" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        ) : isSad ? (
          <>
            <path d="M30 27 L36.5 24.5" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <path d="M50 27 L43.5 24.5" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <circle cx="34.5" cy="30.5" r="2.2" fill="#1C1917" />
            <circle cx="45.5" cy="30.5" r="2.2" fill="#1C1917" />
            <path d="M31 33 C29.5 35.5 30 37.5 31.5 37.5 C33 37.5 33.5 35.5 31 33 Z" fill="#38BDF8" />
            <path d="M34.5 39.5 Q40 35 45.5 39.5" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        ) : showHungry ? (
          <>
            {/* Pleading hungry eyes & wobbly open mouth + small sweat drop */}
            <path d="M30.5 26.5 L36.5 25" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <path d="M49.5 26.5 L43.5 25" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
            <circle cx="34.5" cy="30.5" r="2.4" fill="#1C1917" />
            <circle cx="45.5" cy="30.5" r="2.4" fill="#1C1917" />
            <path d="M35.5 38 Q40 35 44.5 38 Q40 40.5 35.5 38 Z" fill="#9A3412" stroke="#451A03" strokeWidth="1.5" />
            <path d="M52 24 C53.5 26.5 53 28.5 51.5 28.5 C50 28.5 50 26.5 52 24 Z" fill="#7DD3FC" />
          </>
        ) : (
          <>
            <circle cx="34.5" cy="29.5" r="2.2" fill="#1C1917" />
            <circle cx="45.5" cy="29.5" r="2.2" fill="#1C1917" />
            <path d="M35.5 36 C37.5 39 42.5 39 44.5 36" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        )}

        {/* Explorer Hat */}
        <path
          d="M21 22 C21 10 30 6 40 6 C50 6 59 10 59 22 Z"
          fill={avatarMeta.hatColor}
          stroke="#451A03"
          strokeWidth="2.8"
        />
        {/* Hat Leaf */}
        <path
          d="M46 11 C53 4 59 8 56 15 C51 16 47 14 46 11 Z"
          fill="#4ADE80"
          stroke="#14532D"
          strokeWidth="2"
        />
        {/* Hat Brim */}
        <ellipse cx="40" cy="22" rx="24" ry="5" fill="#B89361" stroke="#451A03" strokeWidth="2.8" />
        <path d="M22 19 H58" stroke="#78350F" strokeWidth="3.5" />
      </g>
    </svg>
  );
};

interface AdventurerSpriteProps {
  xPercent: number;
  yPercent: number;
  facingLeft: boolean;
  isMoving: boolean;
  isCelebrating?: boolean;
  isImpatient?: boolean;
  isSad?: boolean;
  isDancing?: boolean;
  isHungry?: boolean;
  isVeryHungry?: boolean;
  isFainted?: boolean;
  onDismissImpatient?: () => void;
  avatarId?: AvatarId;
}

export const AdventurerSprite: React.FC<AdventurerSpriteProps> = ({
  xPercent,
  yPercent,
  facingLeft,
  isMoving,
  isCelebrating = false,
  isImpatient = false,
  isSad = false,
  isDancing = false,
  isHungry = false,
  isVeryHungry = false,
  isFainted = false,
  onDismissImpatient,
  avatarId = 'explorer_sari',
}) => {
  const showImpatientBubble =
    isImpatient && !isFainted && !isCelebrating && !isSad && !isDancing && !isMoving;
  const showHungryBadge =
    isHungry && !isFainted && !showImpatientBubble && !isCelebrating && !isSad && !isDancing;
  const bubbleAlignClass =
    xPercent < 24
      ? 'left-0 translate-x-0'
      : xPercent > 76
      ? 'right-0 translate-x-0'
      : 'left-1/2 -translate-x-1/2';

  return (
    <div
      className="pointer-events-none absolute z-30 transition-all duration-200 ease-out"
      style={{
        left: `${xPercent}%`,
        top: `${yPercent}%`,
        transform: 'translate(-50%, -85%)',
      }}
    >
      {/* Fainted Dizzy Bubble & Stars */}
      {isFainted && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-full mb-1 px-2.5 py-1 rounded-xl border-2 border-rose-700 bg-rose-100 text-rose-950 shadow-md whitespace-nowrap text-[11px] font-display font-bold ${bubbleAlignClass}`}
        >
          ✦ Pingsan! Kelaparan 0% ✦
        </div>
      )}

      {/* Dancing Musical Notes */}
      {isDancing && !isFainted && !isCelebrating && !isSad && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 flex items-center gap-5 font-display text-xl sm:text-2xl font-bold text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]"
        >
          <span className="animate-note-float">♪</span>
          <span className="animate-note-float" style={{ animationDelay: '0.35s' }}>
            ♫
          </span>
        </div>
      )}

      {/* Hungry Thought Bubble */}
      {showHungryBadge && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-full mb-1 px-2.5 py-1 rounded-xl border-2 shadow-md whitespace-nowrap text-[11px] font-display font-bold ${
            isVeryHungry
              ? 'bg-rose-100 border-rose-700 text-rose-900'
              : 'bg-amber-100 border-amber-800 text-amber-950'
          } ${bubbleAlignClass}`}
        >
          {isVeryHungry ? 'Kruyuk... Lapar sekali!' : 'Kruyuk... Mulai lapar!'}
        </div>
      )}

      {/* Impatient Speech Bubble (never mirrored!) */}
      {showImpatientBubble && (
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-auto absolute bottom-full mb-2 w-56 sm:w-64 bg-amber-50 text-stone-900 rounded-2xl border-3 border-amber-900 shadow-xl p-3 text-center ${bubbleAlignClass}`}
        >
          <p className="font-display text-sm sm:text-base font-bold text-amber-950 leading-snug mb-2">
            Hmm... apakah kamu masih di sini? Ayo buka kotak harta karun lagi!
          </p>
          {onDismissImpatient && (
            <button
              type="button"
              onClick={onDismissImpatient}
              className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display text-xs font-bold border-b-2 border-amber-700 cursor-pointer transition-transform active:scale-95"
            >
              Aku masih di sini!
            </button>
          )}
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3.5 h-3.5 rotate-45 bg-amber-50 border-r-3 border-b-3 border-amber-900"
          />
        </div>
      )}

      {/* Character Sprite (flipped only when facing left) */}
      <div
        aria-hidden="true"
        style={{
          transform: facingLeft ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        <div
          className={`w-16 h-20 sm:w-20 sm:h-24 drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)] ${
            isFainted
              ? 'animate-faint-collapse'
              : isCelebrating
              ? 'animate-happy-jump'
              : isDancing
              ? 'animate-character-dance'
              : isSad
              ? 'animate-sad-slump'
              : isMoving
              ? 'animate-bounce'
              : showImpatientBubble
              ? 'animate-impatient-tap'
              : 'animate-float-slow'
          }`}
        >
          <AdventurerCharacterSvg
            avatarId={avatarId}
            isCelebrating={isCelebrating}
            isImpatient={showImpatientBubble}
            isSad={isSad}
            isDancing={isDancing}
            isHungry={isHungry}
            isFainted={isFainted}
          />
        </div>
      </div>
    </div>
  );
};
