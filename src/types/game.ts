export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'extreme' | 'impossible';

export type GameMode = 'solo' | 'multiplayer';

export type MultiplayerPlayerCount = 2 | 3 | 4;

export type KeyboardScheme = 'wasd' | 'arrows' | 'ijkl';

export type GameScreen = 'menu' | 'levelSelect' | 'playing' | 'summary' | 'leaderboard';

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type AvatarId =
  | 'explorer_sari'
  | 'explorer_raka'
  | 'explorer_bima'
  | 'explorer_lani'
  | 'explorer_nina'
  | 'explorer_dimas'
  | 'animal_kiko'
  | 'animal_tama'
  | 'animal_milo'
  | 'animal_bobi'
  | 'animal_pipo'
  | 'animal_cici'
  | 'k1_tina'
  | 'k1_mimi'
  | 'k1_pipit'
  | 'k1_beni'
  | 'k1_sisi'
  | 'k1_koko'
  | 'k2_dodo'
  | 'k2_lulu'
  | 'k2_bubu'
  | 'k2_piko'
  | 'k2_nana'
  | 'k2_toto'
  | 'k3_coco'
  | 'k3_zizi'
  | 'k3_momo'
  | 'k3_fifi'
  | 'k3_jaja'
  | 'k3_dina'
  | 'k4_nino'
  | 'k4_tara'
  | 'k4_gino'
  | 'k4_wawa'
  | 'k4_yuna'
  | 'k5_leo'
  | 'k5_arka'
  | 'k5_sasa'
  | 'k5_bagas'
  | 'k5_vera'
  | 'k6_arya'
  | 'k6_maya'
  | 'k6_sero'
  | 'k6_garu'
  | 'k6_kiran'
  | 'k6_ratu'
  | 'k6_damar'
  | 'k6_candra';

export interface PlayerProfile {
  name: string;
  avatarId: AvatarId;
  grade: GradeLevel;
}

export interface PlayerResultSummary {
  profile: PlayerProfile;
  foods: FoodType[];
  correctCount: number;
  wrongCount: number;
  cheated: boolean;
  fainted?: boolean;
  entryId: string;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  avatarId: AvatarId;
  grade: GradeLevel;
  level: DifficultyLevel;
  points: number;
  fruitsCount: number;
  correctCount: number;
  wrongCount: number;
  rewardBadge: string;
  createdAt: number;
  cheated?: boolean;
}

export type FoodType =
  | 'apel'
  | 'pisang'
  | 'roti'
  | 'wortel'
  | 'anggur'
  | 'semangka'
  | 'jeruk'
  | 'mangga'
  | 'jagung'
  | 'stroberi'
  | 'beri';

export interface Question {
  id: string;
  level: DifficultyLevel;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type ChestStatus = 'closed' | 'won' | 'missed';

export interface ForestChest {
  index: number;
  xPercent: number;
  yPercent: number;
  food: FoodType;
  earnedCount: number;
  question: Question;
  status: ChestStatus;
}

export interface RewardTier {
  id: 'gold' | 'silver' | 'bronze' | 'sprout' | 'seed';
  title: string;
  badgeTitle: string;
  description: string;
  minPoints: number;
  maxPoints: number;
}

export interface LevelConfig {
  id: DifficultyLevel;
  label: string;
  subtitle: string;
  timeLimitSeconds: number;
  totalChests: number;
  description: string;
  backdropUrl: string;
  themeTint: string;
  accentColor: string;
}
