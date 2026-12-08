import React from 'react';
import { AvatarId, GradeLevel } from '../types/game';

export interface AvatarMeta {
  id: AvatarId;
  label: string;
  grade: GradeLevel;
  tunicColor: string;
  hatColor: string;
  bgClass: string;
}

export const AVATAR_LIST: AvatarMeta[] = [
  // Kelas 1 (8 avatars)
  {
    id: 'animal_pipo',
    label: 'Pipo Katak',
    grade: 1,
    tunicColor: '#059669',
    hatColor: '#FACC15',
    bgClass: 'bg-lime-100',
  },
  {
    id: 'animal_milo',
    label: 'Milo Kelinci',
    grade: 1,
    tunicColor: '#DB2777',
    hatColor: '#FDBA74',
    bgClass: 'bg-pink-100',
  },
  {
    id: 'k1_tina',
    label: 'Tina Tunas',
    grade: 1,
    tunicColor: '#F43F5E',
    hatColor: '#FDE047',
    bgClass: 'bg-rose-100',
  },
  {
    id: 'k1_mimi',
    label: 'Mimi Itik',
    grade: 1,
    tunicColor: '#0284C7',
    hatColor: '#FACC15',
    bgClass: 'bg-sky-100',
  },
  {
    id: 'k1_pipit',
    label: 'Pipit Burung',
    grade: 1,
    tunicColor: '#2563EB',
    hatColor: '#60A5FA',
    bgClass: 'bg-blue-100',
  },
  {
    id: 'k1_beni',
    label: 'Beni Lebah',
    grade: 1,
    tunicColor: '#D97706',
    hatColor: '#FACC15',
    bgClass: 'bg-yellow-100',
  },
  {
    id: 'k1_sisi',
    label: 'Sisi Domba',
    grade: 1,
    tunicColor: '#EC4899',
    hatColor: '#F9A8D4',
    bgClass: 'bg-pink-100',
  },
  {
    id: 'k1_koko',
    label: 'Koko Ayam',
    grade: 1,
    tunicColor: '#EA580C',
    hatColor: '#FEF08A',
    bgClass: 'bg-amber-100',
  },

  // Kelas 2 (8 avatars)
  {
    id: 'animal_cici',
    label: 'Cici Kucing',
    grade: 2,
    tunicColor: '#7C3AED',
    hatColor: '#FB7185',
    bgClass: 'bg-violet-100',
  },
  {
    id: 'animal_bobi',
    label: 'Bobi Beruang',
    grade: 2,
    tunicColor: '#B45309',
    hatColor: '#16A34A',
    bgClass: 'bg-amber-100',
  },
  {
    id: 'k2_dodo',
    label: 'Dodo Tupai',
    grade: 2,
    tunicColor: '#D97706',
    hatColor: '#15803D',
    bgClass: 'bg-orange-100',
  },
  {
    id: 'k2_lulu',
    label: 'Lulu Kepik',
    grade: 2,
    tunicColor: '#E11D48',
    hatColor: '#DC2626',
    bgClass: 'bg-red-100',
  },
  {
    id: 'k2_bubu',
    label: 'Bubu Koala',
    grade: 2,
    tunicColor: '#0D9488',
    hatColor: '#64748B',
    bgClass: 'bg-teal-100',
  },
  {
    id: 'k2_piko',
    label: 'Piko Pinguin',
    grade: 2,
    tunicColor: '#1E40AF',
    hatColor: '#EF4444',
    bgClass: 'bg-sky-100',
  },
  {
    id: 'k2_nana',
    label: 'Nana Kupu',
    grade: 2,
    tunicColor: '#A855F7',
    hatColor: '#F472B6',
    bgClass: 'bg-purple-100',
  },
  {
    id: 'k2_toto',
    label: 'Toto Kura',
    grade: 2,
    tunicColor: '#15803D',
    hatColor: '#84CC16',
    bgClass: 'bg-lime-100',
  },

  // Kelas 3 (8 avatars)
  {
    id: 'explorer_raka',
    label: 'Raka Rimba',
    grade: 3,
    tunicColor: '#0284C7',
    hatColor: '#A16207',
    bgClass: 'bg-sky-100',
  },
  {
    id: 'explorer_lani',
    label: 'Lani Ceria',
    grade: 3,
    tunicColor: '#9333EA',
    hatColor: '#FACC15',
    bgClass: 'bg-purple-100',
  },
  {
    id: 'k3_coco',
    label: 'Coco Panda',
    grade: 3,
    tunicColor: '#16A34A',
    hatColor: '#1C1917',
    bgClass: 'bg-emerald-100',
  },
  {
    id: 'k3_zizi',
    label: 'Zizi Rusa',
    grade: 3,
    tunicColor: '#0D9488',
    hatColor: '#B45309',
    bgClass: 'bg-teal-100',
  },
  {
    id: 'k3_momo',
    label: 'Momo Monyet',
    grade: 3,
    tunicColor: '#DC2626',
    hatColor: '#B45309',
    bgClass: 'bg-orange-100',
  },
  {
    id: 'k3_fifi',
    label: 'Fifi Flamingo',
    grade: 3,
    tunicColor: '#E11D48',
    hatColor: '#FDA4AF',
    bgClass: 'bg-rose-100',
  },
  {
    id: 'k3_jaja',
    label: 'Jaja Rakun',
    grade: 3,
    tunicColor: '#475569',
    hatColor: '#16A34A',
    bgClass: 'bg-slate-100',
  },
  {
    id: 'k3_dina',
    label: 'Dina Daun',
    grade: 3,
    tunicColor: '#059669',
    hatColor: '#34D399',
    bgClass: 'bg-emerald-100',
  },

  // Kelas 4 (8 avatars)
  {
    id: 'explorer_sari',
    label: 'Sari Penjelajah',
    grade: 4,
    tunicColor: '#16A34A',
    hatColor: '#D6B484',
    bgClass: 'bg-emerald-100',
  },
  {
    id: 'explorer_bima',
    label: 'Bima Tangguh',
    grade: 4,
    tunicColor: '#EA580C',
    hatColor: '#CA8A04',
    bgClass: 'bg-orange-100',
  },
  {
    id: 'animal_kiko',
    label: 'Kiko Rubah',
    grade: 4,
    tunicColor: '#15803D',
    hatColor: '#D97706',
    bgClass: 'bg-amber-100',
  },
  {
    id: 'k4_nino',
    label: 'Nino Landak',
    grade: 4,
    tunicColor: '#0891B2',
    hatColor: '#78350F',
    bgClass: 'bg-cyan-100',
  },
  {
    id: 'k4_tara',
    label: 'Tara Jelajah',
    grade: 4,
    tunicColor: '#0284C7',
    hatColor: '#38BDF8',
    bgClass: 'bg-sky-100',
  },
  {
    id: 'k4_gino',
    label: 'Gino Badak',
    grade: 4,
    tunicColor: '#4D7C0F',
    hatColor: '#94A3B8',
    bgClass: 'bg-lime-100',
  },
  {
    id: 'k4_wawa',
    label: 'Wawa Walabi',
    grade: 4,
    tunicColor: '#B45309',
    hatColor: '#F59E0B',
    bgClass: 'bg-amber-100',
  },
  {
    id: 'k4_yuna',
    label: 'Yuna Bintang',
    grade: 4,
    tunicColor: '#0F766E',
    hatColor: '#FACC15',
    bgClass: 'bg-teal-100',
  },

  // Kelas 5 (8 avatars)
  {
    id: 'explorer_nina',
    label: 'Nina Pemandu',
    grade: 5,
    tunicColor: '#E11D48',
    hatColor: '#FDE047',
    bgClass: 'bg-rose-100',
  },
  {
    id: 'explorer_dimas',
    label: 'Dimas Rimba',
    grade: 5,
    tunicColor: '#4F46E5',
    hatColor: '#92400E',
    bgClass: 'bg-indigo-100',
  },
  {
    id: 'animal_tama',
    label: 'Tama Hantu',
    grade: 5,
    tunicColor: '#0F766E',
    hatColor: '#78350F',
    bgClass: 'bg-teal-100',
  },
  {
    id: 'k5_leo',
    label: 'Leo Singa',
    grade: 5,
    tunicColor: '#CA8A04',
    hatColor: '#B45309',
    bgClass: 'bg-yellow-100',
  },
  {
    id: 'k5_arka',
    label: 'Arka Pelacak',
    grade: 5,
    tunicColor: '#1E293B',
    hatColor: '#EF4444',
    bgClass: 'bg-slate-100',
  },
  {
    id: 'k5_sasa',
    label: 'Sasa Harimau',
    grade: 5,
    tunicColor: '#047857',
    hatColor: '#F97316',
    bgClass: 'bg-orange-100',
  },
  {
    id: 'k5_bagas',
    label: 'Bagas Penjaga',
    grade: 5,
    tunicColor: '#15803D',
    hatColor: '#78350F',
    bgClass: 'bg-emerald-100',
  },
  {
    id: 'k5_vera',
    label: 'Vera Merak',
    grade: 5,
    tunicColor: '#0891B2',
    hatColor: '#2DD4BF',
    bgClass: 'bg-cyan-100',
  },

  // Kelas 6 (8 avatars)
  {
    id: 'k6_arya',
    label: 'Arya Kapten',
    grade: 6,
    tunicColor: '#1D4ED8',
    hatColor: '#1E3A8A',
    bgClass: 'bg-blue-100',
  },
  {
    id: 'k6_maya',
    label: 'Maya Peneliti',
    grade: 6,
    tunicColor: '#047857',
    hatColor: '#D97706',
    bgClass: 'bg-emerald-100',
  },
  {
    id: 'k6_sero',
    label: 'Sero Serigala',
    grade: 6,
    tunicColor: '#334155',
    hatColor: '#64748B',
    bgClass: 'bg-slate-100',
  },
  {
    id: 'k6_garu',
    label: 'Garu Elang',
    grade: 6,
    tunicColor: '#7C2D12',
    hatColor: '#F59E0B',
    bgClass: 'bg-amber-100',
  },
  {
    id: 'k6_kiran',
    label: 'Kiran Naga',
    grade: 6,
    tunicColor: '#059669',
    hatColor: '#FBBF24',
    bgClass: 'bg-emerald-100',
  },
  {
    id: 'k6_ratu',
    label: 'Ratu Kestrel',
    grade: 6,
    tunicColor: '#6D28D9',
    hatColor: '#FACC15',
    bgClass: 'bg-violet-100',
  },
  {
    id: 'k6_damar',
    label: 'Damar Macan',
    grade: 6,
    tunicColor: '#312E81',
    hatColor: '#DC2626',
    bgClass: 'bg-indigo-100',
  },
  {
    id: 'k6_candra',
    label: 'Candra Rembulan',
    grade: 6,
    tunicColor: '#1E3A8A',
    hatColor: '#FDE047',
    bgClass: 'bg-blue-100',
  },
];

export function getAvatarsForGrade(grade: GradeLevel): AvatarMeta[] {
  return AVATAR_LIST.filter((a) => a.grade === grade);
}

export function getAvatarMeta(id: AvatarId): AvatarMeta {
  return AVATAR_LIST.find((a) => a.id === id) ?? AVATAR_LIST[0];
}

interface AvatarIllustrationProps {
  avatarId: AvatarId;
  className?: string;
}

export const AvatarIllustration: React.FC<AvatarIllustrationProps> = ({
  avatarId,
  className = 'w-14 h-14',
}) => {
  switch (avatarId) {
    case 'explorer_sari':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Sari Penjelajah">
          <rect width="80" height="80" rx="20" fill="#D1FAE5" />
          {/* Hair back */}
          <path d="M22 34 C19 48 21 60 27 64 H53 C59 60 61 48 58 34 Z" fill="#5C3A21" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          {/* Head */}
          <circle cx="40" cy="40" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          {/* Bangs */}
          <path d="M25 36 C28 26 52 26 55 36 C49 32 31 32 25 36 Z" fill="#5C3A21" />
          {/* Eyes & Smile */}
          <circle cx="34" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="29.5" cy="44" r="2.5" fill="#FB7185" opacity="0.6" />
          <circle cx="50.5" cy="44" r="2.5" fill="#FB7185" opacity="0.6" />
          <path d="M35 47 C37.5 50 42.5 50 45 47" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Hat */}
          <path d="M21 29 C21 15 30 10 40 10 C50 10 59 15 59 29 Z" fill="#D6B484" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="40" cy="29" rx="24" ry="5" fill="#B89361" stroke="#451A03" strokeWidth="2.5" />
          <path d="M47 16 C54 9 60 13 57 20 C52 21 48 19 47 16 Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
        </svg>
      );

    case 'explorer_raka':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Raka Rimba">
          <rect width="80" height="80" rx="20" fill="#E0F2FE" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          {/* Scarf */}
          <path d="M28 57 L40 65 L52 57 Z" fill="#FACC15" stroke="#713F12" strokeWidth="2" />
          {/* Head */}
          <circle cx="40" cy="40" r="16" fill="#FDBA74" stroke="#451A03" strokeWidth="2.5" />
          {/* Short spiky hair */}
          <path d="M24 35 C25 24 55 24 56 35 L52 31 L45 33 L40 29 L34 33 L28 31 Z" fill="#1C1917" />
          {/* Eyes & Smile */}
          <circle cx="34" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.2" fill="#1C1917" />
          <path d="M34.5 47 C37.5 50.5 42.5 50.5 45.5 47" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Explorer Cap */}
          <path d="M22 28 C22 14 31 11 40 11 C49 11 58 14 58 28 Z" fill="#A16207" stroke="#451A03" strokeWidth="2.5" />
          <path d="M18 28 H62 C64 28 65 32 58 32 H22 C15 32 16 28 18 28 Z" fill="#CA8A04" stroke="#451A03" strokeWidth="2.3" />
        </svg>
      );

    case 'explorer_bima':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Bima Tangguh">
          <rect width="80" height="80" rx="20" fill="#FFEDD5" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#E6A972" stroke="#451A03" strokeWidth="2.5" />
          {/* Curly top hair */}
          <circle cx="29" cy="27" r="6" fill="#292524" />
          <circle cx="40" cy="24" r="7" fill="#292524" />
          <circle cx="51" cy="27" r="6" fill="#292524" />
          {/* Bandana */}
          <path d="M23 30 Q40 24 57 30 L56 35 Q40 30 24 35 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          {/* Eyes & Smile */}
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M34 48 C37 51.5 43 51.5 46 48" stroke="#451A03" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'explorer_lani':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Lani Ceria">
          <rect width="80" height="80" rx="20" fill="#F3E8FF" />
          {/* Twin buns */}
          <circle cx="20" cy="34" r="8" fill="#3F2312" stroke="#1C1917" strokeWidth="2" />
          <circle cx="60" cy="34" r="8" fill="#3F2312" stroke="#1C1917" strokeWidth="2" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#9333EA" stroke="#3B0764" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 36 C28 24 52 24 55 36 C48 31 32 31 25 36 Z" fill="#3F2312" />
          {/* Glasses */}
          <circle cx="33.5" cy="42" r="5" fill="rgba(255,255,255,0.45)" stroke="#1C1917" strokeWidth="2" />
          <circle cx="46.5" cy="42" r="5" fill="rgba(255,255,255,0.45)" stroke="#1C1917" strokeWidth="2" />
          <path d="M38.5 42 H41.5" stroke="#1C1917" strokeWidth="2" />
          <circle cx="33.5" cy="42" r="1.8" fill="#1C1917" />
          <circle cx="46.5" cy="42" r="1.8" fill="#1C1917" />
          <path d="M36 49 C38 51.5 42 51.5 44 49" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Yellow Beret */}
          <ellipse cx="40" cy="23" rx="18" ry="7" fill="#FACC15" stroke="#713F12" strokeWidth="2.4" />
        </svg>
      );

    case 'animal_kiko':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Kiko Rubah">
          <rect width="80" height="80" rx="20" fill="#FEF3C7" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#15803D" stroke="#14532D" strokeWidth="2.5" />
          {/* Fox ears */}
          <path d="M22 33 L18 14 L34 24 Z" fill="#EA580C" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M58 33 L62 14 L46 24 Z" fill="#EA580C" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Fox face */}
          <path d="M20 39 C20 26 60 26 60 39 C60 51 48 58 40 58 C32 58 20 51 20 39 Z" fill="#F97316" stroke="#431407" strokeWidth="2.5" />
          <path d="M21 42 C27 40 34 45 40 57 C46 45 53 40 59 42 C57 52 47 58 40 58 C33 58 23 52 21 42 Z" fill="#FFFBEB" />
          <circle cx="33" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="40" cy="48" r="3" fill="#1C1917" />
          <path d="M36 52 Q40 55 44 52" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'animal_tama':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Tama Burung Hantu">
          <rect width="80" height="80" rx="20" fill="#CCFBF1" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0F766E" stroke="#134E4A" strokeWidth="2.5" />
          {/* Owl body/head */}
          <circle cx="40" cy="41" r="19" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          {/* Ear tufts */}
          <path d="M22 27 L19 17 L30 23 Z" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <path d="M58 27 L61 17 L50 23 Z" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          {/* Eye rings */}
          <circle cx="32.5" cy="40" r="8" fill="#FEF3C7" stroke="#451A03" strokeWidth="2" />
          <circle cx="47.5" cy="40" r="8" fill="#FEF3C7" stroke="#451A03" strokeWidth="2" />
          <circle cx="32.5" cy="40" r="3.2" fill="#1C1917" />
          <circle cx="47.5" cy="40" r="3.2" fill="#1C1917" />
          {/* Beak */}
          <path d="M37 45 L43 45 L40 51 Z" fill="#FACC15" stroke="#713F12" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'explorer_nina':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Nina Pemandu">
          <rect width="80" height="80" rx="20" fill="#FFE4E6" />
          {/* Braided pigtails */}
          <circle cx="20" cy="48" r="6" fill="#451A03" />
          <circle cx="19" cy="56" r="5" fill="#451A03" />
          <circle cx="60" cy="48" r="6" fill="#451A03" />
          <circle cx="61" cy="56" r="5" fill="#451A03" />
          <circle cx="21" cy="43" r="2.5" fill="#FB7185" />
          <circle cx="59" cy="43" r="2.5" fill="#FB7185" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.5" />
          {/* Head */}
          <circle cx="40" cy="40" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 36 C28 24 52 24 56 36 C49 31 31 31 24 36 Z" fill="#451A03" />
          <circle cx="34" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="29.5" cy="44.5" r="2.4" fill="#FB7185" opacity="0.65" />
          <circle cx="50.5" cy="44.5" r="2.4" fill="#FB7185" opacity="0.65" />
          <path d="M35 47.5 Q40 51.5 45 47.5" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Yellow Sun Hat */}
          <path d="M23 27 C23 14 31 10 40 10 C49 10 57 14 57 27 Z" fill="#FDE047" stroke="#713F12" strokeWidth="2.4" />
          <ellipse cx="40" cy="27" rx="23" ry="5" fill="#FACC15" stroke="#713F12" strokeWidth="2.4" />
          <circle cx="51" cy="21" r="3" fill="#FB7185" />
        </svg>
      );

    case 'explorer_dimas':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Dimas Rimba">
          <rect width="80" height="80" rx="20" fill="#E0E7FF" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#4F46E5" stroke="#312E81" strokeWidth="2.5" />
          {/* Head */}
          <circle cx="40" cy="41" r="16" fill="#FDBA74" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 36 C25 26 55 26 56 36 Z" fill="#1E1B4B" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M34.5 48 Q40 52 45.5 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Beanie + Adventure Goggles */}
          <path d="M23 29 C23 14 31 11 40 11 C49 11 57 14 57 29 Z" fill="#92400E" stroke="#451A03" strokeWidth="2.4" />
          <rect x="23" y="25" width="34" height="6" rx="3" fill="#78350F" stroke="#451A03" strokeWidth="2" />
          <circle cx="32" cy="25" r="5" fill="#7DD3FC" stroke="#1E293B" strokeWidth="2" />
          <circle cx="48" cy="25" r="5" fill="#7DD3FC" stroke="#1E293B" strokeWidth="2" />
          <path d="M37 25 H43" stroke="#1E293B" strokeWidth="2.2" />
        </svg>
      );

    case 'animal_milo':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Milo Kelinci">
          <rect width="80" height="80" rx="20" fill="#FCE7F3" />
          {/* Rabbit Ears */}
          <ellipse cx="30" cy="20" rx="5.5" ry="14" transform="rotate(-10 30 20)" fill="#FFFBEB" stroke="#78350F" strokeWidth="2.3" />
          <ellipse cx="30" cy="21" rx="2.7" ry="9" transform="rotate(-10 30 21)" fill="#FDA4AF" />
          <ellipse cx="50" cy="20" rx="5.5" ry="14" transform="rotate(10 50 20)" fill="#FFFBEB" stroke="#78350F" strokeWidth="2.3" />
          <ellipse cx="50" cy="21" rx="2.7" ry="9" transform="rotate(10 50 21)" fill="#FDA4AF" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#DB2777" stroke="#831843" strokeWidth="2.5" />
          {/* Face */}
          <ellipse cx="40" cy="43" rx="18" ry="15.5" fill="#FFFBEB" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="33" cy="41" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="41" r="2.4" fill="#1C1917" />
          <circle cx="28" cy="45" r="2.5" fill="#FDA4AF" opacity="0.8" />
          <circle cx="52" cy="45" r="2.5" fill="#FDA4AF" opacity="0.8" />
          <ellipse cx="40" cy="45" rx="2.8" ry="2" fill="#F43F5E" />
          <path d="M36 49 Q40 52 44 49" stroke="#78350F" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'animal_bobi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Bobi Beruang">
          <rect width="80" height="80" rx="20" fill="#FEF3C7" />
          {/* Bear Ears */}
          <circle cx="24" cy="26" r="7" fill="#92400E" stroke="#451A03" strokeWidth="2.4" />
          <circle cx="24" cy="26" r="3.5" fill="#FDE68A" />
          <circle cx="56" cy="26" r="7" fill="#92400E" stroke="#451A03" strokeWidth="2.4" />
          <circle cx="56" cy="26" r="3.5" fill="#FDE68A" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          {/* Face */}
          <circle cx="40" cy="41" r="18" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="40" cy="46" rx="9" ry="7" fill="#FDE68A" />
          <circle cx="33" cy="38" r="2.3" fill="#1C1917" />
          <circle cx="47" cy="38" r="2.3" fill="#1C1917" />
          <ellipse cx="40" cy="43.5" rx="3.5" ry="2.5" fill="#1C1917" />
          <path d="M36 48 Q40 51 44 48" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'animal_pipo':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Pipo Katak">
          <rect width="80" height="80" rx="20" fill="#ECFCCB" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#059669" stroke="#064E3B" strokeWidth="2.5" />
          {/* Frog Eye Bumps */}
          <circle cx="29" cy="27" r="7.5" fill="#22C55E" stroke="#052E16" strokeWidth="2.4" />
          <circle cx="51" cy="27" r="7.5" fill="#22C55E" stroke="#052E16" strokeWidth="2.4" />
          {/* Head */}
          <ellipse cx="40" cy="42" rx="20" ry="15.5" fill="#22C55E" stroke="#052E16" strokeWidth="2.5" />
          <ellipse cx="40" cy="47" rx="14" ry="8" fill="#DCFCE7" />
          {/* Eyes */}
          <circle cx="29" cy="27" r="4.5" fill="#FFFFFF" />
          <circle cx="51" cy="27" r="4.5" fill="#FFFFFF" />
          <circle cx="29.5" cy="27" r="2.3" fill="#0F172A" />
          <circle cx="50.5" cy="27" r="2.3" fill="#0F172A" />
          {/* Blush & Big Smile */}
          <circle cx="24" cy="42" r="2.8" fill="#FDA4AF" opacity="0.8" />
          <circle cx="56" cy="42" r="2.8" fill="#FDA4AF" opacity="0.8" />
          <path d="M29 44 Q40 53 51 44" stroke="#052E16" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'animal_cici':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Cici Kucing">
          <rect width="80" height="80" rx="20" fill="#EDE9FE" />
          {/* Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.5" />
          {/* Cat Ears */}
          <path d="M22 35 L19 16 L34 25 Z" fill="#FDBA74" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M58 35 L61 16 L46 25 Z" fill="#FDBA74" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M23 31 L21 20 L31 26 Z" fill="#FB7185" />
          <path d="M57 31 L59 20 L49 26 Z" fill="#FB7185" />
          {/* Cat Face */}
          <ellipse cx="40" cy="42" rx="19" ry="16" fill="#FED7AA" stroke="#431407" strokeWidth="2.5" />
          {/* Forehead stripes */}
          <path d="M36 28 V33 M40 27 V33 M44 28 V33" stroke="#C2410C" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="33" cy="41" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="41" r="2.4" fill="#1C1917" />
          {/* Whiskers */}
          <path d="M18 43 L27 44 M18 48 L27 47 M62 43 L53 44 M62 48 L53 47" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M38 45 L42 45 L40 48 Z" fill="#FB7185" />
          <path d="M35 50 Q37.5 52.5 40 49.5 Q42.5 52.5 45 50" stroke="#431407" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k1_tina':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Tina Tunas">
          <rect width="80" height="80" rx="20" fill="#FFE4E6" />
          <circle cx="24" cy="36" r="8" fill="#5C3A21" />
          <circle cx="56" cy="36" r="8" fill="#5C3A21" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#F43F5E" stroke="#881337" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 36 C28 24 52 24 55 36 C48 31 32 31 25 36 Z" fill="#5C3A21" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="29" cy="45" r="2.4" fill="#FB7185" opacity="0.7" />
          <circle cx="51" cy="45" r="2.4" fill="#FB7185" opacity="0.7" />
          <path d="M35 48 Q40 52 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Flower Clip */}
          <circle cx="52" cy="27" r="4.5" fill="#FDE047" stroke="#854D0E" strokeWidth="1.8" />
          <circle cx="52" cy="27" r="1.8" fill="#F97316" />
        </svg>
      );

    case 'k1_mimi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Mimi Itik">
          <rect width="80" height="80" rx="20" fill="#E0F2FE" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          {/* Little Duckling Tuft */}
          <path d="M36 22 Q40 12 44 21 Q48 14 48 24" fill="#FACC15" stroke="#713F12" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="40" cy="41" r="18.5" fill="#FDE047" stroke="#713F12" strokeWidth="2.5" />
          <circle cx="33" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="27" cy="43" r="2.6" fill="#FB7185" opacity="0.65" />
          <circle cx="53" cy="43" r="2.6" fill="#FB7185" opacity="0.65" />
          {/* Orange Duck Bill */}
          <ellipse cx="40" cy="46.5" rx="6.5" ry="3.8" fill="#F97316" stroke="#7C2D12" strokeWidth="2" />
          {/* Blue Bow */}
          <path d="M32 58 L40 61 L32 64 Z M48 58 L40 61 L48 64 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
        </svg>
      );

    case 'k2_dodo':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Dodo Tupai">
          <rect width="80" height="80" rx="20" fill="#FFEDD5" />
          {/* Fluffy Squirrel Tail peeking */}
          <path d="M55 58 C69 52 72 28 58 24 C50 22 49 34 54 44" fill="#C2410C" stroke="#431407" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          {/* Squirrel Ears */}
          <path d="M24 29 L21 15 L33 23 Z" fill="#C2410C" stroke="#431407" strokeWidth="2.2" />
          <path d="M56 29 L59 15 L47 23 Z" fill="#C2410C" stroke="#431407" strokeWidth="2.2" />
          {/* Face */}
          <ellipse cx="40" cy="42" rx="18" ry="15.5" fill="#EA580C" stroke="#431407" strokeWidth="2.5" />
          <ellipse cx="40" cy="47" rx="12" ry="8" fill="#FEF3C7" />
          <circle cx="33" cy="39" r="2.3" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.3" fill="#1C1917" />
          <ellipse cx="40" cy="44" rx="2.8" ry="2" fill="#431407" />
          <path d="M36 48 Q40 51 44 48" stroke="#431407" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k2_lulu':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Lulu Kepik">
          <rect width="80" height="80" rx="20" fill="#FEE2E2" />
          {/* Ladybug Antennae */}
          <path d="M32 16 Q28 8 24 10 M48 16 Q52 8 56 10" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="10" r="2.3" fill="#1C1917" />
          <circle cx="56" cy="10" r="2.3" fill="#1C1917" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.5" />
          <circle cx="40" cy="42" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 49 Q40 52.5 45 49" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Ladybug Spotted Cap */}
          <path d="M22 31 C22 16 31 12 40 12 C49 12 58 16 58 31 Z" fill="#DC2626" stroke="#450A0A" strokeWidth="2.4" />
          <circle cx="32" cy="22" r="3" fill="#1C1917" />
          <circle cx="47" cy="21" r="2.8" fill="#1C1917" />
          <circle cx="40" cy="27" r="2.4" fill="#1C1917" />
        </svg>
      );

    case 'k3_coco':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Coco Panda">
          <rect width="80" height="80" rx="20" fill="#D1FAE5" />
          <circle cx="23" cy="24" r="7" fill="#1C1917" />
          <circle cx="57" cy="24" r="7" fill="#1C1917" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="18.5" fill="#FFFFFF" stroke="#1C1917" strokeWidth="2.5" />
          <ellipse cx="32.5" cy="40" rx="5.5" ry="6.5" transform="rotate(-15 32.5 40)" fill="#1C1917" />
          <ellipse cx="47.5" cy="40" rx="5.5" ry="6.5" transform="rotate(15 47.5 40)" fill="#1C1917" />
          <circle cx="33" cy="39.5" r="2" fill="#FFFFFF" />
          <circle cx="47" cy="39.5" r="2" fill="#FFFFFF" />
          <ellipse cx="40" cy="46.5" rx="3" ry="2" fill="#1C1917" />
          <path d="M36 50.5 Q40 53 44 50.5" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k3_zizi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Zizi Rusa">
          <rect width="80" height="80" rx="20" fill="#CCFBF1" />
          {/* Little Antlers */}
          <path d="M30 22 L25 11 M27 16 L22 15 M50 22 L55 11 M53 16 L58 15" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="22" cy="29" rx="6" ry="3.5" transform="rotate(-25 22 29)" fill="#D97706" stroke="#451A03" strokeWidth="2" />
          <ellipse cx="58" cy="29" rx="6" ry="3.5" transform="rotate(25 58 29)" fill="#D97706" stroke="#451A03" strokeWidth="2" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0D9488" stroke="#134E4A" strokeWidth="2.5" />
          <ellipse cx="40" cy="41" rx="17" ry="16" fill="#D97706" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="31" cy="31" r="1.8" fill="#FEF3C7" />
          <circle cx="49" cy="31" r="1.8" fill="#FEF3C7" />
          <ellipse cx="40" cy="47" rx="9" ry="6.5" fill="#FEF3C7" />
          <circle cx="33" cy="39" r="2.3" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.3" fill="#1C1917" />
          <ellipse cx="40" cy="44" rx="2.8" ry="2" fill="#451A03" />
          <path d="M36 48 Q40 51 44 48" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k4_nino':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Nino Landak">
          <rect width="80" height="80" rx="20" fill="#CFFAFE" />
          {/* Spiky Hedgehog Quills */}
          <path
            d="M17 42 L15 30 L24 27 L25 16 L35 20 L40 12 L45 20 L55 16 L56 27 L65 30 L63 42 Z"
            fill="#78350F"
            stroke="#451A03"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0891B2" stroke="#164E63" strokeWidth="2.5" />
          <ellipse cx="40" cy="43" rx="16.5" ry="14" fill="#FDE68A" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="34" cy="41" r="2.3" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.3" fill="#1C1917" />
          <circle cx="40" cy="45" r="2.5" fill="#451A03" />
          <path d="M36 49 Q40 52 44 49" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k5_leo':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Leo Singa">
          <rect width="80" height="80" rx="20" fill="#FEF9C3" />
          {/* Fluffy Lion Mane */}
          <circle cx="40" cy="39" r="23" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="5.5" fill="#F59E0B" stroke="#451A03" strokeWidth="2" />
          <circle cx="56" cy="24" r="5.5" fill="#F59E0B" stroke="#451A03" strokeWidth="2" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#CA8A04" stroke="#713F12" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="15.5" fill="#FCD34D" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="34" cy="39" r="2.3" fill="#1C1917" />
          <circle cx="46" cy="39" r="2.3" fill="#1C1917" />
          <path d="M37 44 L43 44 L40 47.5 Z" fill="#78350F" />
          <path d="M35 49 Q37.5 52 40 48.5 Q42.5 52 45 49" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k6_arya':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Arya Kapten">
          <rect width="80" height="80" rx="20" fill="#DBEAFE" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FDBA74" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 35 C25 25 55 25 56 35 Z" fill="#1E293B" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 51.5 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Captain Cap with Gold Star */}
          <path d="M21 29 C21 15 30 11 40 11 C50 11 59 15 59 29 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.4" />
          <rect x="20" y="26" width="40" height="5" rx="2.5" fill="#FACC15" stroke="#713F12" strokeWidth="2" />
          <circle cx="40" cy="19" r="3" fill="#FACC15" />
        </svg>
      );

    case 'k6_maya':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Maya Peneliti">
          <rect width="80" height="80" rx="20" fill="#D1FAE5" />
          <path d="M22 33 C18 46 21 58 26 62 H54 C59 58 62 46 58 33 Z" fill="#292524" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#047857" stroke="#064E3B" strokeWidth="2.5" />
          <circle cx="40" cy="40" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 35 C28 24 52 24 55 35 C49 30 31 30 25 35 Z" fill="#292524" />
          <rect x="28" y="37" width="10" height="8" rx="3" fill="rgba(255,255,255,0.45)" stroke="#1E293B" strokeWidth="2" />
          <rect x="42" y="37" width="10" height="8" rx="3" fill="rgba(255,255,255,0.45)" stroke="#1E293B" strokeWidth="2" />
          <path d="M38 41 H42" stroke="#1E293B" strokeWidth="2" />
          <circle cx="33" cy="41" r="1.8" fill="#1C1917" />
          <circle cx="47" cy="41" r="1.8" fill="#1C1917" />
          <path d="M36 49 Q40 52 44 49" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M24 27 Q40 21 56 27 L55 31 Q40 26 25 31 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
        </svg>
      );

    case 'k6_sero':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Sero Serigala">
          <rect width="80" height="80" rx="20" fill="#E2E8F0" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          {/* Wolf Ears */}
          <path d="M22 33 L18 14 L34 24 Z" fill="#64748B" stroke="#0F172A" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M58 33 L62 14 L46 24 Z" fill="#64748B" stroke="#0F172A" strokeWidth="2.3" strokeLinejoin="round" />
          {/* Wolf Face */}
          <path d="M21 39 C21 25 59 25 59 39 C59 51 48 58 40 58 C32 58 21 51 21 39 Z" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M22 42 C28 40 34 45 40 57 C46 45 52 40 58 42 C56 52 47 58 40 58 C33 58 24 52 22 42 Z" fill="#F8FAFC" />
          <circle cx="33" cy="39" r="2.4" fill="#FACC15" />
          <circle cx="47" cy="39" r="2.4" fill="#FACC15" />
          <circle cx="33" cy="39" r="1.2" fill="#0F172A" />
          <circle cx="47" cy="39" r="1.2" fill="#0F172A" />
          <circle cx="40" cy="48" r="2.8" fill="#0F172A" />
          <path d="M36 52 Q40 55 44 52" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k6_garu':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Garu Elang">
          <rect width="80" height="80" rx="20" fill="#FEF3C7" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#7C2D12" stroke="#431407" strokeWidth="2.5" />
          {/* Eagle Crest Feathers */}
          <path d="M30 22 L34 11 L39 19 L43 10 L47 19 L52 13 L50 23 Z" fill="#78350F" stroke="#451A03" strokeWidth="2" strokeLinejoin="round" />
          {/* Eagle Head */}
          <circle cx="40" cy="40" r="18" fill="#FFFFFF" stroke="#451A03" strokeWidth="2.5" />
          {/* Brow */}
          <path d="M27 34 L36 37 M53 34 L44 37" stroke="#451A03" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="33" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.4" fill="#1C1917" />
          {/* Golden Hooked Beak */}
          <path d="M35 43 L45 43 L40 52 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );

    case 'k1_pipit':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Pipit Burung">
          <rect width="80" height="80" rx="20" fill="#DBEAFE" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.5" />
          {/* Crest Feathers */}
          <path d="M36 22 Q39 11 43 20 Q47 13 46 23" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
          {/* Bluebird Head */}
          <circle cx="40" cy="41" r="18" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.5" />
          <ellipse cx="40" cy="47" rx="11.5" ry="8" fill="#EFF6FF" />
          <circle cx="33" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="27" cy="43" r="2.5" fill="#FDA4AF" opacity="0.7" />
          <circle cx="53" cy="43" r="2.5" fill="#FDA4AF" opacity="0.7" />
          <path d="M36 44 L44 44 L40 49 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case 'k1_beni':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Beni Lebah">
          <rect width="80" height="80" rx="20" fill="#FEF9C3" />
          {/* Wings */}
          <ellipse cx="20" cy="48" rx="8" ry="11" transform="rotate(-25 20 48)" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          <ellipse cx="60" cy="48" rx="8" ry="11" transform="rotate(25 60 48)" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
          {/* Antennae */}
          <path d="M33 21 Q29 10 24 13 M47 21 Q51 10 56 13" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="13" r="2.5" fill="#451A03" />
          <circle cx="56" cy="13" r="2.5" fill="#451A03" />
          {/* Striped Tunic */}
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#FACC15" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 66 H56 M22 72 H58" stroke="#451A03" strokeWidth="3.2" />
          {/* Face */}
          <circle cx="40" cy="40" r="17" fill="#FDE047" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="33" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="28" cy="43" r="2.5" fill="#FB7185" opacity="0.7" />
          <circle cx="52" cy="43" r="2.5" fill="#FB7185" opacity="0.7" />
          <path d="M35 46 Q40 50 45 46" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k1_sisi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Sisi Domba">
          <rect width="80" height="80" rx="20" fill="#FCE7F3" />
          {/* Floppy Ears */}
          <ellipse cx="20" cy="41" rx="7" ry="4" transform="rotate(-20 20 41)" fill="#FED7AA" stroke="#78350F" strokeWidth="2" />
          <ellipse cx="60" cy="41" rx="7" ry="4" transform="rotate(20 60 41)" fill="#FED7AA" stroke="#78350F" strokeWidth="2" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#EC4899" stroke="#831843" strokeWidth="2.5" />
          {/* Face */}
          <circle cx="40" cy="42" r="16" fill="#FED7AA" stroke="#78350F" strokeWidth="2.5" />
          {/* Fluffy Wool Crown */}
          <circle cx="29" cy="27" r="6.5" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.8" />
          <circle cx="40" cy="24" r="7.5" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.8" />
          <circle cx="51" cy="27" r="6.5" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.8" />
          <circle cx="34" cy="42" r="2.3" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.3" fill="#1C1917" />
          <circle cx="29" cy="45.5" r="2.4" fill="#FB7185" opacity="0.7" />
          <circle cx="51" cy="45.5" r="2.4" fill="#FB7185" opacity="0.7" />
          <path d="M36 48 Q40 51.5 44 48" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Pink Bow */}
          <circle cx="51" cy="29" r="3.5" fill="#F472B6" stroke="#9D174D" strokeWidth="1.6" />
        </svg>
      );

    case 'k1_koko':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Koko Ayam">
          <rect width="80" height="80" rx="20" fill="#FEF3C7" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
          <circle cx="40" cy="42" r="17.5" fill="#FEF08A" stroke="#854D0E" strokeWidth="2.5" />
          {/* Cracked Eggshell Hat */}
          <path d="M23 32 C23 16 32 12 40 12 C48 12 57 16 57 32 L51 27 L45 33 L40 26 L34 33 L29 27 Z" fill="#FFFBEB" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="33" cy="41" r="2.3" fill="#1C1917" />
          <circle cx="47" cy="41" r="2.3" fill="#1C1917" />
          <path d="M36 45 L44 45 L40 50 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case 'k2_bubu':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Bubu Koala">
          <rect width="80" height="80" rx="20" fill="#CCFBF1" />
          {/* Big Round Koala Ears */}
          <circle cx="20" cy="35" r="9.5" fill="#94A3B8" stroke="#334155" strokeWidth="2.4" />
          <circle cx="20" cy="35" r="5" fill="#F8FAFC" />
          <circle cx="60" cy="35" r="9.5" fill="#94A3B8" stroke="#334155" strokeWidth="2.4" />
          <circle cx="60" cy="35" r="5" fill="#F8FAFC" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0D9488" stroke="#134E4A" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="17" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" />
          <circle cx="32.5" cy="39" r="2.4" fill="#0F172A" />
          <circle cx="47.5" cy="39" r="2.4" fill="#0F172A" />
          {/* Big Oval Koala Nose */}
          <ellipse cx="40" cy="43" rx="4.2" ry="5.5" fill="#1E293B" />
          <path d="M36 51 Q40 54 44 51" stroke="#334155" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k2_piko':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Piko Pinguin">
          <rect width="80" height="80" rx="20" fill="#E0F2FE" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="2.5" />
          {/* Red Scarf */}
          <path d="M26 57 Q40 64 54 57 L52 63 Q40 69 28 63 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
          {/* Penguin Head */}
          <circle cx="40" cy="41" r="18" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          {/* White Face Patch */}
          <path d="M26 42 C26 32 35 32 40 37 C45 32 54 32 54 42 C54 52 47 56 40 56 C33 56 26 52 26 42 Z" fill="#FFFFFF" />
          <circle cx="33" cy="40" r="2.3" fill="#0F172A" />
          <circle cx="47" cy="40" r="2.3" fill="#0F172A" />
          <path d="M36 44 L44 44 L40 49 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Pom-pom Beanie */}
          <path d="M24 29 C26 17 54 17 56 29 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.2" />
          <circle cx="40" cy="14" r="4" fill="#FFFFFF" stroke="#7F1D1D" strokeWidth="1.8" />
        </svg>
      );

    case 'k2_nana':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Nana Kupu">
          <rect width="80" height="80" rx="20" fill="#F3E8FF" />
          <path d="M22 33 C18 46 21 58 26 62 H54 C59 58 62 46 58 33 Z" fill="#451A03" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#A855F7" stroke="#581C87" strokeWidth="2.5" />
          <circle cx="40" cy="40" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 35 C28 24 52 24 55 35 C49 30 31 30 25 35 Z" fill="#451A03" />
          <circle cx="34" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="29" cy="44" r="2.4" fill="#FB7185" opacity="0.65" />
          <circle cx="51" cy="44" r="2.4" fill="#FB7185" opacity="0.65" />
          <path d="M35 48 Q40 51.5 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Butterfly Clip */}
          <ellipse cx="49" cy="24" rx="4" ry="3" transform="rotate(-20 49 24)" fill="#F472B6" stroke="#831843" strokeWidth="1.5" />
          <ellipse cx="55" cy="24" rx="4" ry="3" transform="rotate(20 55 24)" fill="#F472B6" stroke="#831843" strokeWidth="1.5" />
          <circle cx="52" cy="25" r="1.5" fill="#FACC15" />
        </svg>
      );

    case 'k2_toto':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Toto Kura">
          <rect width="80" height="80" rx="20" fill="#ECFCCB" />
          {/* Turtle Shell Peeking */}
          <path d="M18 76 C18 55 28 49 40 49 C52 49 62 55 62 76 Z" fill="#15803D" stroke="#052E16" strokeWidth="2.5" />
          <path d="M27 65 L34 57 H46 L53 65" stroke="#84CC16" strokeWidth="2.2" fill="none" />
          {/* Cute Turtle Head */}
          <circle cx="40" cy="40" r="17.5" fill="#84CC16" stroke="#14532D" strokeWidth="2.5" />
          <ellipse cx="40" cy="46" rx="11" ry="7" fill="#ECFCCB" />
          <circle cx="33" cy="38" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="38" r="2.4" fill="#1C1917" />
          <circle cx="27" cy="42" r="2.4" fill="#FDA4AF" opacity="0.7" />
          <circle cx="53" cy="42" r="2.4" fill="#FDA4AF" opacity="0.7" />
          <path d="M35 46 Q40 50 45 46" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k3_momo':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Momo Monyet">
          <rect width="80" height="80" rx="20" fill="#FFEDD5" />
          {/* Monkey Ears */}
          <circle cx="20" cy="40" r="7" fill="#92400E" stroke="#451A03" strokeWidth="2.3" />
          <circle cx="20" cy="40" r="3.8" fill="#FDE68A" />
          <circle cx="60" cy="40" r="7" fill="#92400E" stroke="#451A03" strokeWidth="2.3" />
          <circle cx="60" cy="40" r="3.8" fill="#FDE68A" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          {/* Monkey Head */}
          <circle cx="40" cy="41" r="17" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <path d="M26 42 C26 33 34 32 40 36 C46 32 54 33 54 42 C54 51 47 56 40 56 C33 56 26 51 26 42 Z" fill="#FDE68A" />
          <circle cx="34" cy="40" r="2.3" fill="#1C1917" />
          <circle cx="46" cy="40" r="2.3" fill="#1C1917" />
          <path d="M35 48 Q40 52 45 48" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Explorer Cap */}
          <path d="M24 27 C24 16 31 13 40 13 C49 13 56 16 56 27 Z" fill="#B45309" stroke="#451A03" strokeWidth="2.2" />
          <rect x="23" y="25" width="38" height="4" rx="2" fill="#D97706" stroke="#451A03" strokeWidth="2" />
        </svg>
      );

    case 'k3_fifi':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Fifi Flamingo">
          <rect width="80" height="80" rx="20" fill="#FFE4E6" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.5" />
          {/* Plume Crest */}
          <path d="M35 22 Q40 10 46 21" fill="#FB7185" stroke="#881337" strokeWidth="2" />
          <circle cx="40" cy="40" r="17.5" fill="#FDA4AF" stroke="#9F1239" strokeWidth="2.5" />
          <circle cx="33" cy="39" r="2.4" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.4" fill="#1C1917" />
          {/* Two-tone Flamingo Beak */}
          <path d="M35 44 L45 44 L43 52 L37 52 Z" fill="#1C1917" stroke="#450A0A" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="35" y="43" width="10" height="4" rx="1.5" fill="#FFFBEB" stroke="#9F1239" strokeWidth="1.5" />
        </svg>
      );

    case 'k3_jaja':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Jaja Rakun">
          <rect width="80" height="80" rx="20" fill="#E2E8F0" />
          {/* Raccoon Ears */}
          <path d="M22 33 L19 16 L34 24 Z" fill="#64748B" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M58 33 L61 16 L46 24 Z" fill="#64748B" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
          {/* Face */}
          <ellipse cx="40" cy="41" rx="19" ry="16" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.5" />
          {/* Raccoon Bandit Mask */}
          <ellipse cx="32.5" cy="40" rx="6.5" ry="5" fill="#1E293B" />
          <ellipse cx="47.5" cy="40" rx="6.5" ry="5" fill="#1E293B" />
          <circle cx="33" cy="40" r="2" fill="#FFFFFF" />
          <circle cx="47" cy="40" r="2" fill="#FFFFFF" />
          <ellipse cx="40" cy="48" rx="8" ry="6" fill="#F8FAFC" />
          <circle cx="40" cy="46" r="2.6" fill="#0F172A" />
          <path d="M36 50 Q40 52.5 44 50" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k3_dina':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Dina Daun">
          <rect width="80" height="80" rx="20" fill="#D1FAE5" />
          <path d="M22 34 C19 46 21 57 26 61 H54 C59 57 61 46 58 34 Z" fill="#3F2312" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#059669" stroke="#064E3B" strokeWidth="2.5" />
          <circle cx="40" cy="40" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 36 C28 25 52 25 55 36 C49 31 31 31 25 36 Z" fill="#3F2312" />
          <circle cx="34" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 51.5 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Green Beret with Leaf */}
          <ellipse cx="40" cy="23" rx="18" ry="7" fill="#34D399" stroke="#065F46" strokeWidth="2.3" />
          <path d="M48 16 Q56 10 58 18 Q51 20 48 16 Z" fill="#16A34A" stroke="#064E3B" strokeWidth="1.6" />
        </svg>
      );

    case 'k4_tara':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Tara Jelajah">
          <rect width="80" height="80" rx="20" fill="#E0F2FE" />
          {/* Ponytail */}
          <path d="M53 26 C64 26 66 44 57 52 C54 44 53 35 53 26 Z" fill="#451A03" stroke="#1C1917" strokeWidth="2" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FDBA74" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 36 C28 25 52 25 56 36 C49 31 31 31 24 36 Z" fill="#451A03" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 52 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Sporty Visor Cap */}
          <path d="M22 29 C23 16 31 12 40 12 C49 12 57 16 58 29 Z" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.3" />
          <path d="M17 29 H57 C62 29 62 33 56 33 H22 C16 33 15 29 17 29 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
        </svg>
      );

    case 'k4_gino':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Gino Badak">
          <rect width="80" height="80" rx="20" fill="#ECFCCB" />
          {/* Small Rhino Ears */}
          <ellipse cx="25" cy="24" rx="4.5" ry="7" transform="rotate(-20 25 24)" fill="#94A3B8" stroke="#334155" strokeWidth="2.2" />
          <ellipse cx="55" cy="24" rx="4.5" ry="7" transform="rotate(20 55 24)" fill="#94A3B8" stroke="#334155" strokeWidth="2.2" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#4D7C0F" stroke="#365314" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="18" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
          <circle cx="32" cy="39" r="2.3" fill="#0F172A" />
          <circle cx="48" cy="39" r="2.3" fill="#0F172A" />
          {/* Friendly Rhino Horn */}
          <path d="M35 45 L40 32 L45 45 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M34 51 Q40 54 46 51" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k4_wawa':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Wawa Walabi">
          <rect width="80" height="80" rx="20" fill="#FEF3C7" />
          {/* Tall Kangaroo Ears */}
          <ellipse cx="29" cy="19" rx="5" ry="12" transform="rotate(-12 29 19)" fill="#D97706" stroke="#451A03" strokeWidth="2.3" />
          <ellipse cx="29" cy="20" rx="2.3" ry="7" transform="rotate(-12 29 20)" fill="#FDE68A" />
          <ellipse cx="51" cy="19" rx="5" ry="12" transform="rotate(12 51 19)" fill="#D97706" stroke="#451A03" strokeWidth="2.3" />
          <ellipse cx="51" cy="20" rx="2.3" ry="7" transform="rotate(12 51 20)" fill="#FDE68A" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="40" cy="42" rx="17" ry="16" fill="#F59E0B" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="40" cy="48" rx="9" ry="6.5" fill="#FEF3C7" />
          <circle cx="33" cy="39" r="2.3" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.3" fill="#1C1917" />
          <ellipse cx="40" cy="45" rx="3" ry="2" fill="#451A03" />
          <path d="M36 49 Q40 52 44 49" stroke="#451A03" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k4_yuna':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Yuna Bintang">
          <rect width="80" height="80" rx="20" fill="#CCFBF1" />
          <path d="M21 34 C18 48 21 59 26 63 H54 C59 59 62 48 59 34 Z" fill="#1E293B" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0F766E" stroke="#134E4A" strokeWidth="2.5" />
          <circle cx="40" cy="40" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 36 C28 24 52 24 55 36 C49 31 31 31 25 36 Z" fill="#1E293B" />
          <circle cx="34" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="41" r="2.2" fill="#1C1917" />
          <circle cx="29" cy="44" r="2.3" fill="#FB7185" opacity="0.6" />
          <circle cx="51" cy="44" r="2.3" fill="#FB7185" opacity="0.6" />
          <path d="M35 48 Q40 51.5 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Star Headband */}
          <path d="M24 29 Q40 22 56 29" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M51 17 L53 22 L58 22 L54 25 L55 30 L51 27 L47 30 L48 25 L44 22 L49 22 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />
        </svg>
      );

    case 'k5_arka':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Arka Pelacak">
          <rect width="80" height="80" rx="20" fill="#E2E8F0" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FDBA74" stroke="#451A03" strokeWidth="2.5" />
          {/* Spiky Hair */}
          <path d="M23 34 L27 21 L35 26 L41 18 L48 26 L56 22 L57 34 Z" fill="#0F172A" />
          {/* Red Tracker Headband */}
          <path d="M24 31 Q40 27 56 31 L56 36 Q40 32 24 36 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.8" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 51.5 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k5_sasa':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Sasa Harimau">
          <rect width="80" height="80" rx="20" fill="#FFEDD5" />
          {/* Tiger Ears */}
          <circle cx="24" cy="26" r="6.5" fill="#F97316" stroke="#431407" strokeWidth="2.3" />
          <circle cx="56" cy="26" r="6.5" fill="#F97316" stroke="#431407" strokeWidth="2.3" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#047857" stroke="#064E3B" strokeWidth="2.5" />
          <ellipse cx="40" cy="41" rx="18.5" ry="16.5" fill="#FB923C" stroke="#431407" strokeWidth="2.5" />
          {/* Tiger Stripes */}
          <path d="M36 26 V32 M40 25 V32 M44 26 V32" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M23 39 L28 40 M23 44 L28 44 M57 39 L52 40 M57 44 L52 44" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="40" cy="48" rx="9.5" ry="7" fill="#FFFBEB" />
          <circle cx="33" cy="39" r="2.3" fill="#1C1917" />
          <circle cx="47" cy="39" r="2.3" fill="#1C1917" />
          <path d="M38 45 L42 45 L40 48 Z" fill="#1C1917" />
          <path d="M36 50 Q40 53 44 50" stroke="#431407" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k5_bagas':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Bagas Penjaga">
          <rect width="80" height="80" rx="20" fill="#D1FAE5" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#15803D" stroke="#14532D" strokeWidth="2.5" />
          <path d="M32 57 L40 64 L48 57" fill="none" stroke="#FACC15" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#E6A972" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 36 C26 26 54 26 56 36 Z" fill="#292524" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 52 45 48" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Forest Ranger Wide Hat */}
          <path d="M22 28 L30 14 L40 17 L50 14 L58 28 Z" fill="#78350F" stroke="#451A03" strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="40" cy="28" rx="24" ry="4.5" fill="#92400E" stroke="#451A03" strokeWidth="2.3" />
        </svg>
      );

    case 'k5_vera':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Vera Merak">
          <rect width="80" height="80" rx="20" fill="#CFFAFE" />
          {/* Peacock Crest */}
          <path d="M34 24 L31 13 M40 22 L40 10 M46 24 L49 13" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" />
          <circle cx="31" cy="12" r="2.8" fill="#2DD4BF" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="40" cy="9" r="3" fill="#FACC15" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="49" cy="12" r="2.8" fill="#2DD4BF" stroke="#0F766E" strokeWidth="1.5" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#0891B2" stroke="#164E63" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="17" fill="#06B6D4" stroke="#164E63" strokeWidth="2.5" />
          <circle cx="33" cy="39" r="2.3" fill="#0F172A" />
          <circle cx="47" cy="39" r="2.3" fill="#0F172A" />
          <path d="M36 44 L44 44 L40 50 Z" fill="#FACC15" stroke="#713F12" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case 'k6_kiran':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Kiran Naga">
          <rect width="80" height="80" rx="20" fill="#D1FAE5" />
          {/* Golden Dragon Horns */}
          <path d="M26 26 L20 12 L33 21 Z" fill="#FBBF24" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
          <path d="M54 26 L60 12 L47 21 Z" fill="#FBBF24" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#059669" stroke="#064E3B" strokeWidth="2.5" />
          <ellipse cx="40" cy="41" rx="18.5" ry="16.5" fill="#10B981" stroke="#064E3B" strokeWidth="2.5" />
          <ellipse cx="40" cy="48" rx="11" ry="7" fill="#A7F3D0" />
          <circle cx="33" cy="38" r="2.5" fill="#FEF08A" />
          <circle cx="47" cy="38" r="2.5" fill="#FEF08A" />
          <circle cx="33" cy="38" r="1.3" fill="#052E16" />
          <circle cx="47" cy="38" r="1.3" fill="#052E16" />
          <path d="M34 48 Q40 52 46 48" stroke="#064E3B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k6_ratu':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Ratu Kestrel">
          <rect width="80" height="80" rx="20" fill="#EDE9FE" />
          <path d="M21 34 C18 47 21 59 26 63 H54 C59 59 62 47 59 34 Z" fill="#3B0764" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#6D28D9" stroke="#3B0764" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FED7AA" stroke="#451A03" strokeWidth="2.5" />
          <path d="M25 36 C28 25 52 25 55 36 C49 31 31 31 25 36 Z" fill="#3B0764" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 52 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Golden Crown Tiara */}
          <path d="M26 28 L30 16 L36 23 L40 13 L44 23 L50 16 L54 28 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case 'k6_damar':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Damar Macan">
          <rect width="80" height="80" rx="20" fill="#E0E7FF" />
          {/* Panther Ears */}
          <path d="M22 33 L19 16 L34 24 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M58 33 L61 16 L46 24 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#312E81" stroke="#1E1B4B" strokeWidth="2.5" />
          {/* Red Scout Scarf */}
          <path d="M29 57 L40 65 L51 57 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.8" />
          <ellipse cx="40" cy="41" rx="18.5" ry="16" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="33" cy="39" r="2.6" fill="#FBBF24" />
          <circle cx="47" cy="39" r="2.6" fill="#FBBF24" />
          <circle cx="33" cy="39" r="1.2" fill="#0F172A" />
          <circle cx="47" cy="39" r="1.2" fill="#0F172A" />
          <path d="M37 45 L43 45 L40 48 Z" fill="#FB7185" />
          <path d="M35 50 Q40 53 45 50" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'k6_candra':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="Avatar Candra Rembulan">
          <rect width="80" height="80" rx="20" fill="#DBEAFE" />
          <path d="M21 76 C22 61 30 56 40 56 C50 56 58 61 59 76 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="40" cy="41" r="16" fill="#FDBA74" stroke="#451A03" strokeWidth="2.5" />
          <path d="M24 36 C26 26 54 26 56 36 Z" fill="#1E1B4B" />
          <circle cx="34" cy="42" r="2.2" fill="#1C1917" />
          <circle cx="46" cy="42" r="2.2" fill="#1C1917" />
          <path d="M35 48 Q40 51.5 45 48" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Night Wizard/Explorer Hat with Crescent */}
          <path d="M22 29 L40 8 L58 29 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2.3" strokeLinejoin="round" />
          <ellipse cx="40" cy="29" rx="23" ry="4.5" fill="#1D4ED8" stroke="#0F172A" strokeWidth="2.3" />
          <path d="M41 16 A4 4 0 1 0 41 24 A3 3 0 1 1 41 16 Z" fill="#FDE047" />
        </svg>
      );
  }
};
