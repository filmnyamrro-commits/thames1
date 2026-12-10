import { getAvatarsForGrade } from '../components/AvatarIllustrations';
import { LeaderboardEntry, PlayerProfile } from '../types/game';

const PROFILE_STORAGE_KEY = 'mencari_makanan_y4_thames_profile_v1';
const PROFILE_P2_STORAGE_KEY = 'mencari_makanan_y4_thames_profile_p2_v1';
const PROFILE_P3_STORAGE_KEY = 'mencari_makanan_y4_thames_profile_p3_v1';
const PROFILE_P4_STORAGE_KEY = 'mencari_makanan_y4_thames_profile_p4_v1';
const LEADERBOARD_STORAGE_KEY = 'mencari_makanan_y4_thames_leaderboard_v1';

export const DEFAULT_PROFILE: PlayerProfile = {
  name: 'Petualang',
  avatarId: 'explorer_sari',
  grade: 4,
};

export const DEFAULT_PROFILE_P2: PlayerProfile = {
  name: 'Pemain 2',
  avatarId: 'explorer_bima',
  grade: 4,
};

export const DEFAULT_PROFILE_P3: PlayerProfile = {
  name: 'Pemain 3',
  avatarId: 'explorer_lani',
  grade: 4,
};

export const DEFAULT_PROFILE_P4: PlayerProfile = {
  name: 'Pemain 4',
  avatarId: 'explorer_dimas',
  grade: 4,
};

function parseStoredProfile(raw: string | null, fallback: PlayerProfile): PlayerProfile {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    const validGrade =
      parsed.grade && [1, 2, 3, 4, 5, 6].includes(parsed.grade)
        ? parsed.grade
        : fallback.grade;
    const gradeAvatars = getAvatarsForGrade(validGrade);
    const validAvatarId =
      parsed.avatarId && gradeAvatars.some((a) => a.id === parsed.avatarId)
        ? parsed.avatarId
        : gradeAvatars[0].id;
    return {
      name:
        typeof parsed.name === 'string' && parsed.name.trim().length > 0
          ? parsed.name.trim().slice(0, 24)
          : fallback.name,
      avatarId: validAvatarId,
      grade: validGrade,
    };
  } catch {
    return fallback;
  }
}

export function loadPlayerProfile(): PlayerProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  try {
    return parseStoredProfile(window.localStorage.getItem(PROFILE_STORAGE_KEY), DEFAULT_PROFILE);
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function savePlayerProfile(profile: PlayerProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadPlayer2Profile(): PlayerProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE_P2;
  try {
    return parseStoredProfile(
      window.localStorage.getItem(PROFILE_P2_STORAGE_KEY),
      DEFAULT_PROFILE_P2
    );
  } catch {
    return DEFAULT_PROFILE_P2;
  }
}

export function savePlayer2Profile(profile: PlayerProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILE_P2_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadPlayer3Profile(): PlayerProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE_P3;
  try {
    return parseStoredProfile(
      window.localStorage.getItem(PROFILE_P3_STORAGE_KEY),
      DEFAULT_PROFILE_P3
    );
  } catch {
    return DEFAULT_PROFILE_P3;
  }
}

export function savePlayer3Profile(profile: PlayerProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILE_P3_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadPlayer4Profile(): PlayerProfile {
  if (typeof window === 'undefined') return DEFAULT_PROFILE_P4;
  try {
    return parseStoredProfile(
      window.localStorage.getItem(PROFILE_P4_STORAGE_KEY),
      DEFAULT_PROFILE_P4
    );
  } catch {
    return DEFAULT_PROFILE_P4;
  }
}

export function savePlayer4Profile(profile: PlayerProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILE_P4_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadAllPlayerProfiles(): [
  PlayerProfile,
  PlayerProfile,
  PlayerProfile,
  PlayerProfile,
] {
  return [
    loadPlayerProfile(),
    loadPlayer2Profile(),
    loadPlayer3Profile(),
    loadPlayer4Profile(),
  ];
}

export function saveAllPlayerProfiles(
  profiles: [PlayerProfile, PlayerProfile, PlayerProfile, PlayerProfile]
): void {
  savePlayerProfile(profiles[0]);
  savePlayer2Profile(profiles[1]);
  savePlayer3Profile(profiles[2]);
  savePlayer4Profile(profiles[3]);
}

export function loadLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LEADERBOARD_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sortLeaderboardEntries(parsed as LeaderboardEntry[]);
  } catch {
    return [];
  }
}

export function sortLeaderboardEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return b.createdAt - a.createdAt;
  });
}

export function addLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const existing = loadLeaderboard();
  if (existing.some((item) => item.id === entry.id)) {
    return existing;
  }
  const updated = sortLeaderboardEntries([entry, ...existing]).slice(0, 100);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues safely
    }
  }
  return updated;
}

export function clearLeaderboard(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LEADERBOARD_STORAGE_KEY);
  } catch {
    // Ignore storage quota issues safely
  }
}
