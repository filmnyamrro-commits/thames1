import { KeyboardScheme, MultiplayerPlayerCount } from '../types/game';

export interface PlayerControlMeta {
  scheme: KeyboardScheme | null;
  positionLabel: string;
  shortControlLabel: string;
  chestPromptBadge: string;
  walkHint: string;
  hudBgClass: string;
  cardBorderClass: string;
  titleTextClass: string;
  activeGradeClass: string;
  activeAvatarClass: string;
  checkBadgeClass: string;
}

export function getPlayerControlMeta(
  playerIndex: number,
  playerCount: MultiplayerPlayerCount
): PlayerControlMeta {
  const isLastMousePlayer = playerIndex === playerCount - 1;

  if (playerIndex === 0) {
    return {
      scheme: 'wasd',
      positionLabel: playerCount === 4 ? 'Kiri Atas' : 'Kiri',
      shortControlLabel: 'SENTUH / ASWD',
      chestPromptBadge: 'SPACE!',
      walkHint: 'Ketuk kotak langsung atau pakai W A S D + SPACE!',
      hudBgClass: 'bg-emerald-950/90 border-emerald-700/60',
      cardBorderClass: 'border-emerald-700/40',
      titleTextClass: 'text-emerald-900',
      activeGradeClass: 'bg-emerald-700 text-white border-emerald-950',
      activeAvatarClass: 'bg-emerald-50 border-emerald-700 ring-2 ring-emerald-500/35',
      checkBadgeClass: 'bg-emerald-700 text-white',
    };
  }

  if (isLastMousePlayer) {
    const pos =
      playerCount === 2 ? 'Kanan' : playerCount === 3 ? 'Kanan' : 'Kanan Bawah';
    return {
      scheme: null,
      positionLabel: pos,
      shortControlLabel: 'SENTUH / MOUSE',
      chestPromptBadge: 'KETUK!',
      walkHint: 'Ketuk atau klik kotak harta karun untuk membukanya!',
      hudBgClass: 'bg-amber-950/90 border-amber-700/60',
      cardBorderClass: 'border-amber-700/45',
      titleTextClass: 'text-amber-950',
      activeGradeClass: 'bg-amber-500 text-amber-950 border-amber-900',
      activeAvatarClass: 'bg-amber-50 border-amber-700 ring-2 ring-amber-500/40',
      checkBadgeClass: 'bg-amber-600 text-white',
    };
  }

  if (playerIndex === 1) {
    return {
      scheme: 'arrows',
      positionLabel: playerCount === 3 ? 'Tengah' : 'Kanan Atas',
      shortControlLabel: 'SENTUH / PANAH',
      chestPromptBadge: 'ENTER!',
      walkHint: 'Ketuk kotak langsung atau pakai ↑ ↓ ← → + ENTER!',
      hudBgClass: 'bg-sky-950/90 border-sky-700/60',
      cardBorderClass: 'border-sky-700/40',
      titleTextClass: 'text-sky-950',
      activeGradeClass: 'bg-sky-700 text-white border-sky-950',
      activeAvatarClass: 'bg-sky-50 border-sky-700 ring-2 ring-sky-500/35',
      checkBadgeClass: 'bg-sky-700 text-white',
    };
  }

  return {
    scheme: 'ijkl',
    positionLabel: 'Kiri Bawah',
    shortControlLabel: 'SENTUH / IJKL',
    chestPromptBadge: 'TEKAN O!',
    walkHint: 'Ketuk kotak langsung atau pakai I J K L + O!',
    hudBgClass: 'bg-purple-950/90 border-purple-700/60',
    cardBorderClass: 'border-purple-700/40',
    titleTextClass: 'text-purple-950',
    activeGradeClass: 'bg-purple-700 text-white border-purple-950',
    activeAvatarClass: 'bg-purple-50 border-purple-700 ring-2 ring-purple-500/35',
    checkBadgeClass: 'bg-purple-700 text-white',
  };
}
