import { DifficultyLevel, FoodType, LevelConfig, Question } from '../types/game';

export const FOOD_INFO: Record<FoodType, { name: string; colorClass: string }> = {
  apel: { name: 'Apel Merah', colorClass: 'text-rose-600' },
  pisang: { name: 'Pisang Manis', colorClass: 'text-amber-600' },
  roti: { name: 'Roti Hangat', colorClass: 'text-orange-700' },
  wortel: { name: 'Wortel Segar', colorClass: 'text-orange-600' },
  anggur: { name: 'Anggur Ungu', colorClass: 'text-purple-600' },
  semangka: { name: 'Semangka Segar', colorClass: 'text-emerald-600' },
  jeruk: { name: 'Jeruk Manis', colorClass: 'text-amber-600' },
  mangga: { name: 'Mangga Matang', colorClass: 'text-yellow-600' },
  jagung: { name: 'Jagung Rebus', colorClass: 'text-amber-700' },
  stroberi: { name: 'Stroberi Merah', colorClass: 'text-red-600' },
  beri: { name: 'Beri Hutan', colorClass: 'text-rose-600' },
};

export const ALL_FOODS: FoodType[] = [
  'apel',
  'pisang',
  'roti',
  'wortel',
  'anggur',
  'semangka',
  'jeruk',
  'mangga',
  'jagung',
  'stroberi',
];

export const LEVEL_CONFIGS: Record<DifficultyLevel, LevelConfig> = {
  easy: {
    id: 'easy',
    label: 'EASY (Mudah)',
    subtitle: 'Hutan Cerah Pagi Hari',
    timeLimitSeconds: 20,
    totalChests: 10,
    description:
      'Waktu menjawab 20 detik per kotak. Soal dasar mengenal perbedaan kalimat transitif dan intransitif.',
    backdropUrl: '/src/assets/images/forest_backdrop_easy_1795760997629.jpg',
    themeTint: 'from-emerald-900/20 via-transparent to-emerald-950/35',
    accentColor: 'emerald',
  },
  medium: {
    id: 'medium',
    label: 'MEDIUM (Sedang)',
    subtitle: 'Lembah Sungai Zamrud',
    timeLimitSeconds: 15,
    totalChests: 10,
    description:
      'Waktu menjawab 15 detik per kotak. Melatih membedakan objek dengan keterangan tempat atau waktu.',
    backdropUrl: '/src/assets/images/forest_backdrop_medium_1795760998925.jpg',
    themeTint: 'from-teal-950/25 via-transparent to-emerald-950/45',
    accentColor: 'amber',
  },
  hard: {
    id: 'hard',
    label: 'HARD (Sulit)',
    subtitle: 'Rimba Senja Kunang-Kunang',
    timeLimitSeconds: 10,
    totalChests: 10,
    description:
      'Waktu menjawab 10 detik per kotak. Soal menantang seputar analisis objek, pelengkap, dan kalimat kompleks.',
    backdropUrl: '/src/assets/images/forest_backdrop_hard_1795760998638.jpg',
    themeTint: 'from-indigo-950/30 via-transparent to-stone-950/50',
    accentColor: 'rose',
  },
  extreme: {
    id: 'extreme',
    label: 'EXTREME (Ekstrem)',
    subtitle: 'Rimba Badai Petir Purba',
    timeLimitSeconds: 7,
    totalChests: 10,
    description:
      'Waktu super cepat 7 detik per kotak! Soal tingkat tinggi tentang objek vs pelengkap, bentuk pasif, dan struktur SPOK.',
    backdropUrl: '/src/assets/images/forest_backdrop_extreme_1796864085873.jpg',
    themeTint: 'from-purple-950/35 via-transparent to-stone-950/55',
    accentColor: 'purple',
  },
  impossible: {
    id: 'impossible',
    label: 'IMPOSSIBLE (Mustahil)',
    subtitle: 'Hutan Gerhana Kristal',
    timeLimitSeconds: 5,
    totalChests: 10,
    description:
      'Tantangan kilat 5 detik per kotak! Soal jebakan super teliti tentang imbuhan me- intransitif, inversi, pasif ter-/di-, dan pelengkap.',
    backdropUrl: '/src/assets/images/forest_backdrop_impossible_1796866147931.jpg',
    themeTint: 'from-rose-950/40 via-transparent to-stone-950/60',
    accentColor: 'red',
  },
};

export const QUESTION_BANK: Question[] = [
  // ========================
  // LEVEL EASY (18 Questions)
  // ========================
  {
    id: 'easy-1',
    level: 'easy',
    prompt: 'Manakah yang termasuk kalimat transitif?',
    options: ['Adik tidur.', 'Burung terbang.', 'Ibu memasak nasi.', 'Ayah tersenyum.'],
    correctIndex: 2,
    explanation: 'Kata "memasak" membutuhkan objek yaitu "nasi", sehingga kalimat ini termasuk kalimat transitif.',
  },
  {
    id: 'easy-2',
    level: 'easy',
    prompt: 'Kalimat "Kakak sedang membaca buku" termasuk jenis kalimat apa?',
    options: ['Transitif', 'Intransitif', 'Kalimat tanya', 'Kalimat perintah'],
    correctIndex: 0,
    explanation: 'Kata kerja "membaca" memerlukan objek ("buku"), sehingga merupakan kalimat transitif.',
  },
  {
    id: 'easy-3',
    level: 'easy',
    prompt: 'Manakah yang merupakan kalimat intransitif?',
    options: [
      'Ibu membeli sayur.',
      'Adik menulis surat.',
      'Kucing berlari.',
      'Ayah memperbaiki sepeda.',
    ],
    correctIndex: 2,
    explanation: 'Kalimat "Kucing berlari" sudah lengkap tanpa objek, sehingga termasuk kalimat intransitif.',
  },
  {
    id: 'easy-4',
    level: 'easy',
    prompt: 'Kalimat "Adik tidur" adalah contoh kalimat intransitif karena ...',
    options: [
      'Memiliki dua subjek',
      'Tidak membutuhkan objek',
      'Menggunakan tanda seru',
      'Memiliki objek di depan',
    ],
    correctIndex: 1,
    explanation: 'Kalimat intransitif adalah kalimat yang kata kerjanya tidak membutuhkan objek.',
  },
  {
    id: 'easy-5',
    level: 'easy',
    prompt: 'Manakah kalimat transitif di bawah ini?',
    options: [
      'Adik menangis.',
      'Ayah mencuci mobil.',
      'Nenek duduk.',
      'Kupu-kupu terbang.',
    ],
    correctIndex: 1,
    explanation: 'Predikat "mencuci" membutuhkan objek "mobil" agar maknanya lengkap.',
  },
  {
    id: 'easy-6',
    level: 'easy',
    prompt: 'Kalimat "Ibu tersenyum" termasuk jenis kalimat ...',
    options: ['Kalimat perintah', 'Kalimat tanya', 'Kalimat transitif', 'Kalimat intransitif'],
    correctIndex: 3,
    explanation: 'Kata kerja "tersenyum" tidak membutuhkan objek, jadi termasuk kalimat intransitif.',
  },
  {
    id: 'easy-7',
    level: 'easy',
    prompt: 'Apa yang dibutuhkan oleh kalimat transitif agar maknanya lengkap?',
    options: ['Objek', 'Tanda tanya', 'Kata seru', 'Angka'],
    correctIndex: 0,
    explanation: 'Kalimat transitif membutuhkan objek (sasaran dari tindakan kata kerja).',
  },
  {
    id: 'easy-8',
    level: 'easy',
    prompt: 'Pilihlah kalimat yang TIDAK membutuhkan objek!',
    options: [
      'Budi menendang bola.',
      'Siti menyiram bunga.',
      'Ikan berenang.',
      'Rina mengupas apel.',
    ],
    correctIndex: 2,
    explanation: '"Ikan berenang" adalah kalimat intransitif karena "berenang" tidak membutuhkan objek.',
  },
  {
    id: 'easy-9',
    level: 'easy',
    prompt: 'Dalam kalimat "Adik makan roti", kata "roti" berperan sebagai ...',
    options: ['Subjek', 'Predikat', 'Objek', 'Kata sambung'],
    correctIndex: 2,
    explanation: '"Adik" adalah subjek, "makan" adalah predikat, dan "roti" adalah objeknya.',
  },
  {
    id: 'easy-10',
    level: 'easy',
    prompt: 'Manakah kalimat berikut yang merupakan kalimat transitif?',
    options: [
      'Bayi itu tertawa.',
      'Petani menanam padi.',
      'Matahari terbit.',
      'Air mengalir.',
    ],
    correctIndex: 1,
    explanation: '"Petani menanam padi" memiliki objek "padi", sehingga termasuk kalimat transitif.',
  },
  {
    id: 'easy-11',
    level: 'easy',
    prompt: 'Kalimat "Burung berkicau" termasuk kalimat intransitif karena ...',
    options: [
      'Kata kerjanya tidak memerlukan objek',
      'Subjeknya berupa hewan',
      'Kalimatnya sangat panjang',
      'Memiliki objek "berkicau"',
    ],
    correctIndex: 0,
    explanation: 'Kata kerja "berkicau" tidak membutuhkan objek, sehingga kalimat ini intransitif.',
  },
  {
    id: 'easy-12',
    level: 'easy',
    prompt: 'Manakah pasangan yang keduanya adalah kalimat intransitif?',
    options: [
      'Ibu memasak nasi & Adik membaca buku',
      'Adik tidur & Ibu tersenyum',
      'Ayah mencuci mobil & Kakak menulis surat',
      'Budi menendang bola & Kucing melompat',
    ],
    correctIndex: 1,
    explanation: 'Baik "Adik tidur" maupun "Ibu tersenyum" tidak memiliki dan tidak membutuhkan objek.',
  },
  {
    id: 'easy-13',
    level: 'easy',
    prompt: 'Kata kerja manakah yang biasanya membutuhkan objek?',
    options: ['Tidur', 'Tersenyum', 'Membaca', 'Terbang'],
    correctIndex: 2,
    explanation: 'Kata "membaca" memerlukan objek (misalnya: membaca buku, membaca koran).',
  },
  {
    id: 'easy-14',
    level: 'easy',
    prompt: 'Pilihlah kalimat intransitif yang benar!',
    options: [
      'Kakak menggambar pemandangan.',
      'Nenek merajut syal.',
      'Daun-daun berguguran.',
      'Paman memetik mangga.',
    ],
    correctIndex: 2,
    explanation: '"Daun-daun berguguran" tidak membutuhkan objek, sehingga merupakan kalimat intransitif.',
  },
  {
    id: 'easy-15',
    level: 'easy',
    prompt: 'Kalimat "Dina menyapu halaman" termasuk kalimat ...',
    options: ['Transitif', 'Intransitif', 'Ajakan', 'Larangan'],
    correctIndex: 0,
    explanation: 'Kata kerja "menyapu" membutuhkan objek "halaman", sehingga kalimat ini transitif.',
  },
  {
    id: 'easy-16',
    level: 'easy',
    prompt: 'Lengkapilah kalimat transitif ini: "Ayah minum ..."',
    options: ['tidur', 'kopi', 'berlari', 'terbang'],
    correctIndex: 1,
    explanation: 'Kata kerja "minum" membutuhkan objek benda yang bisa diminum, yaitu "kopi".',
  },
  {
    id: 'easy-17',
    level: 'easy',
    prompt: 'Manakah kata kerja intransitif?',
    options: ['Menulis', 'Memasak', 'Mencuci', 'Berjalan'],
    correctIndex: 3,
    explanation: 'Kata "berjalan" tidak memerlukan objek, berbeda dengan menulis, memasak, dan mencuci.',
  },
  {
    id: 'easy-18',
    level: 'easy',
    prompt: 'Kalimat "Kakek bangun pagi" tidak memiliki objek. Jadi kalimat ini termasuk ...',
    options: ['Transitif', 'Intransitif', 'Majemuk', 'Pasif'],
    correctIndex: 1,
    explanation: '"Bangun" adalah verba intransitif dan "pagi" adalah keterangan waktu, bukan objek.',
  },

  // ==========================
  // LEVEL MEDIUM (18 Questions)
  // ==========================
  {
    id: 'med-1',
    level: 'medium',
    prompt: 'Manakah yang termasuk kalimat intransitif meskipun kalimatnya panjang?',
    options: [
      'Ibu membeli buah di pasar.',
      'Adik tidur nyenyak di kamarnya.',
      'Ayah mengecat pagar rumah.',
      'Kakak membawa tas sekolah.',
    ],
    correctIndex: 1,
    explanation: '"Di kamarnya" adalah keterangan tempat dan "nyenyak" adalah keterangan cara, bukan objek. Jadi "Adik tidur nyenyak di kamarnya" adalah kalimat intransitif.',
  },
  {
    id: 'med-2',
    level: 'medium',
    prompt: 'Pada kalimat "Ani bersepeda di taman", mengapa kalimat ini termasuk intransitif?',
    options: [
      'Karena "di taman" adalah objek',
      'Karena "bersepeda" tidak membutuhkan objek',
      'Karena Ani tidak membawa tas',
      'Karena menggunakan kata depan "di"',
    ],
    correctIndex: 1,
    explanation: 'Kata kerja berawalan ber- ("bersepeda") tidak memerlukan objek; "di taman" hanyalah keterangan tempat.',
  },
  {
    id: 'med-3',
    level: 'medium',
    prompt: 'Pilihlah kalimat transitif yang tepat!',
    options: [
      'Adik menangis dengan keras.',
      'Siswa-siswa berbaris di lapangan.',
      'Rudi meminjam penggaris milik Budi.',
      'Burung elang terbang tinggi di angkasa.',
    ],
    correctIndex: 2,
    explanation: '"Meminjam" adalah verba transitif yang membutuhkan objek "penggaris milik Budi".',
  },
  {
    id: 'med-4',
    level: 'medium',
    prompt: 'Kalimat "Sinta menyiram tanaman setiap sore" termasuk kalimat transitif. Manakah objeknya?',
    options: ['Sinta', 'Menyiram', 'Tanaman', 'Setiap sore'],
    correctIndex: 2,
    explanation: '"Tanaman" adalah objek yang dikenai tindakan menyiram, sedangkan "setiap sore" adalah keterangan waktu.',
  },
  {
    id: 'med-5',
    level: 'medium',
    prompt: 'Manakah kalimat berikut yang TIDAK memiliki objek?',
    options: [
      'Paman memanen jagung di kebun.',
      'Keluarga kami berlibur ke pantai.',
      'Ibu menjahit baju baru adik.',
      'Koki membuat sup ayam hangat.',
    ],
    correctIndex: 1,
    explanation: '"Berlibur" tidak memiliki objek; "ke pantai" adalah keterangan tempat tujuan.',
  },
  {
    id: 'med-6',
    level: 'medium',
    prompt: 'Ubahlah kalimat intransitif "Adik membaca" agar menjadi kalimat transitif yang lengkap!',
    options: [
      'Adik membaca di kamar.',
      'Adik membaca dengan cepat.',
      'Adik membaca buku cerita.',
      'Adik membaca sejak pagi.',
    ],
    correctIndex: 2,
    explanation: 'Dengan menambahkan objek "buku cerita", makna kata kerja "membaca" menjadi lengkap sebagai kalimat transitif.',
  },
  {
    id: 'med-7',
    level: 'medium',
    prompt: 'Kalimat "Hujan turun dengan deras sejak tadi malam" termasuk jenis kalimat ...',
    options: ['Transitif', 'Intransitif', 'Perintah', 'Tanya'],
    correctIndex: 1,
    explanation: 'Kata kerja "turun" tidak membutuhkan objek; frasa lainnya adalah keterangan cara dan waktu.',
  },
  {
    id: 'med-8',
    level: 'medium',
    prompt: 'Manakah kalimat transitif yang berpola Subjek - Predikat - Objek - Keterangan?',
    options: [
      'Ayah berangkat ke kantor pagi ini.',
      'Ibu menggoreng ikan di dapur.',
      'Adik bermain layang-layang.',
      'Nenek tersenyum bahagia di teras.',
    ],
    correctIndex: 1,
    explanation: 'Ibu (S) - menggoreng (P) - ikan (O) - di dapur (Keterangan tempat).',
  },
  {
    id: 'med-9',
    level: 'medium',
    prompt: 'Perhatikan kalimat: "Lani mencuci piring di dapur." Kata "di dapur" berfungsi sebagai ...',
    options: ['Subjek', 'Predikat', 'Objek', 'Keterangan tempat'],
    correctIndex: 3,
    explanation: 'Objeknya adalah "piring", sedangkan "di dapur" adalah keterangan tempat.',
  },
  {
    id: 'med-10',
    level: 'medium',
    prompt: 'Manakah kata kerja yang membentuk kalimat intransitif?',
    options: ['Mengambil', 'Melempar', 'Terjatuh', 'Menutup'],
    correctIndex: 2,
    explanation: 'Kata kerja berimbuhan ter- seperti "terjatuh" bersifat intransitif karena tidak membutuhkan objek.',
  },
  {
    id: 'med-11',
    level: 'medium',
    prompt: 'Kalimat manakah yang masih terasa belum lengkap karena kehilangan objek?',
    options: [
      'Tono mengantuk di kelas.',
      'Dewi menaruh di atas meja.',
      'Beni pulang dari sekolah.',
      'Rani duduk di kursi kayu.',
    ],
    correctIndex: 1,
    explanation: '"Dewi menaruh di atas meja" terasa menggantung karena verba transitif "menaruh" membutuhkan objek (misal: menaruh buku).',
  },
  {
    id: 'med-12',
    level: 'medium',
    prompt: 'Manakah kelompok kalimat yang semuanya adalah kalimat transitif?',
    options: [
      'Adik tidur & Kakak belajar',
      'Ibu membuat kue & Ayah membaca koran',
      'Burung terbang & Ikan berenang',
      'Dina berjalan & Siska melompat',
    ],
    correctIndex: 1,
    explanation: '"Membuat kue" dan "membaca koran" sama-sama memiliki objek yang jelas.',
  },
  {
    id: 'med-13',
    level: 'medium',
    prompt: 'Dalam kalimat "Kucing itu mengejar tikus kecil", kata kerja transitifnya adalah ...',
    options: ['Kucing itu', 'Mengejar', 'Tikus', 'Kecil'],
    correctIndex: 1,
    explanation: '"Mengejar" adalah predikat berupa kata kerja transitif yang membutuhkan objek "tikus kecil".',
  },
  {
    id: 'med-14',
    level: 'medium',
    prompt: 'Kalimat "Semua murid berdiri saat guru masuk" termasuk kalimat ...',
    options: ['Transitif berobjek', 'Intransitif', 'Pasif', 'Majemuk bertingkat berobjek'],
    correctIndex: 1,
    explanation: 'Kata kerja "berdiri" dan "masuk" tidak membutuhkan objek, jadi kalimat tersebut intransitif.',
  },
  {
    id: 'med-15',
    level: 'medium',
    prompt: 'Manakah kalimat intransitif yang memiliki keterangan waktu?',
    options: [
      'Bima menyapu lantai pagi ini.',
      'Sari menanam bunga tadi sore.',
      'Kakek berolahraga setiap pagi.',
      'Tia memotong kertas kemarin.',
    ],
    correctIndex: 2,
    explanation: '"Kakek berolahraga setiap pagi" tidak memiliki objek; "setiap pagi" adalah keterangan waktu.',
  },
  {
    id: 'med-16',
    level: 'medium',
    prompt: 'Mengapa kalimat "Ayah menulis surat untuk nenek" disebut kalimat transitif?',
    options: [
      'Karena ada kata "untuk nenek"',
      'Karena memiliki subjek Ayah',
      'Karena kata "menulis" memerlukan objek "surat"',
      'Karena kalimatnya diakhiri tanda titik',
    ],
    correctIndex: 2,
    explanation: 'Kata kerja "menulis" memiliki objek "surat", sehingga kalimat ini transitif.',
  },
  {
    id: 'med-17',
    level: 'medium',
    prompt: 'Pilih kalimat yang predikatnya merupakan verba intransitif!',
    options: [
      'Rama mengantar adiknya.',
      'Susi meniup lilin ulang tahun.',
      'Angin bertiup sepoi-sepoi.',
      'Pak Tani memikul keranjang.',
    ],
    correctIndex: 2,
    explanation: '"Bertiup" adalah verba intransitif; "sepoi-sepoi" menjelaskan cara angin bertiup, bukan objek.',
  },
  {
    id: 'med-18',
    level: 'medium',
    prompt: 'Lengkapilah kalimat berikut dengan objek yang tepat: "Petualang hutan menemukan ..."',
    options: ['di bawah pohon', 'kotak harta karun', 'dengan sangat cepat', 'pada siang hari'],
    correctIndex: 1,
    explanation: '"Kotak harta karun" adalah frasa benda yang tepat mengisi posisi objek bagi kata "menemukan".',
  },

  // ========================
  // LEVEL HARD (18 Questions)
  // ========================
  {
    id: 'hard-1',
    level: 'hard',
    prompt: 'Dalam kalimat "Rina memetik buah mangga matang di kebun belakang", manakah yang merupakan OBJEK?',
    options: ['Rina', 'Memetik buah', 'Buah mangga matang', 'Di kebun belakang'],
    correctIndex: 2,
    explanation: 'Keseluruhan frasa benda "buah mangga matang" menjadi objek yang dikenai tindakan memetik.',
  },
  {
    id: 'hard-2',
    level: 'hard',
    prompt: 'Manakah perbedaan utama antara "Ayah menjual buah" dan "Ayah berjualan buah"?',
    options: [
      'Keduanya kalimat intransitif',
      '"Menjual buah" transitif berobjek, sedangkan "berjualan buah" intransitif berpelengkap',
      '"Berjualan buah" bisa diubah menjadi pasif "buah diberjualkan"',
      'Keduanya tidak membutuhkan kata benda',
    ],
    correctIndex: 1,
    explanation: '"Menjual" (transitif) memiliki objek yang bisa dipasifkan ("Buah dijual ayah"), sedangkan "berjualan" (intransitif) diikuti pelengkap yang tidak dapat dipasifkan.',
  },
  {
    id: 'hard-3',
    level: 'hard',
    prompt: 'Salah satu ciri kalimat transitif adalah dapat diubah menjadi kalimat pasif. Manakah yang BISA dipasifkan?',
    options: [
      'Adik menangis semalaman.',
      'Ibu menyeduh teh hangat.',
      'Burung merpati terbang rendah.',
      'Paman berkunjung ke rumah.',
    ],
    correctIndex: 1,
    explanation: '"Ibu menyeduh teh hangat" bisa dipasifkan menjadi "Teh hangat diseduh ibu", bukti bahwa kalimat ini transitif.',
  },
  {
    id: 'hard-4',
    level: 'hard',
    prompt: 'Perhatikan kalimat: "Di tepi sungai, seekor rusa minum air jernih." Manakah objek dalam kalimat tersebut?',
    options: ['Di tepi sungai', 'Seekor rusa', 'Air jernih', 'Minum air'],
    correctIndex: 2,
    explanation: 'Meskipun keterangan tempat diletakkan di awal, subjeknya tetap "seekor rusa", predikat "minum", dan objeknya "air jernih".',
  },
  {
    id: 'hard-5',
    level: 'hard',
    prompt: 'Manakah kalimat berikut yang merupakan kalimat INTRANSITIF?',
    options: [
      'Koki menaburkan garam ke dalam sup.',
      'Para siswa menyanyikan lagu wajib.',
      'Pesawat itu mendarat dengan mulus di landasan.',
      'Adik merapikan mainannya sendiri.',
    ],
    correctIndex: 2,
    explanation: '"Mendarat" tidak membutuhkan objek; "dengan mulus" dan "di landasan" adalah keterangan cara dan tempat.',
  },
  {
    id: 'hard-6',
    level: 'hard',
    prompt: 'Pada kalimat "Nenek membacakan dongeng untuk cucunya", kata apakah yang langsung menjadi objek?',
    options: ['Nenek', 'Membacakan', 'Dongeng', 'Untuk cucunya'],
    correctIndex: 2,
    explanation: '"Dongeng" adalah objek kalimat, sedangkan "untuk cucunya" berperan sebagai keterangan tujuan/penerima.',
  },
  {
    id: 'hard-7',
    level: 'hard',
    prompt: 'Manakah kalimat yang mengandung verba transitif TETAPI salah karena objeknya dihilangkan?',
    options: [
      'Kakak berenang di kolam renang.',
      'Ayah meletakkan di atas meja ruang tamu.',
      'Adik tertidur pulas di sofa.',
      'Ibu tersenyum manis kepada tamu.',
    ],
    correctIndex: 1,
    explanation: 'Verba transitif "meletakkan" wajib memiliki objek sebelum keterangan tempat "di atas meja ruang tamu".',
  },
  {
    id: 'hard-8',
    level: 'hard',
    prompt: 'Kalimat "Pemburu itu kehilangan jejak di tengah hutan" memiliki unsur "jejak" setelah predikat. Apa fungsi "jejak"?',
    options: [
      'Objek kalimat transitif aktif',
      'Pelengkap kalimat intransitif',
      'Subjek kedua',
      'Keterangan tempat',
    ],
    correctIndex: 1,
    explanation: 'Verba berimbuhan ke-an seperti "kehilangan" bersifat intransitif; kata "jejak" berfungsi sebagai pelengkap karena tidak dapat dipasifkan (*Jejak dikehilangan).',
  },
  {
    id: 'hard-9',
    level: 'hard',
    prompt: 'Pilihlah kalimat transitif yang memiliki DUA keterangan sekaligus!',
    options: [
      'Adik tidur nyenyak di kamar pada malam hari.',
      'Ibu memotong sayuran segar di dapur dengan hati-hati.',
      'Burung berkicau merdu di dahan pohon setiap pagi.',
      'Ayah berjalan santai di taman kota.',
    ],
    correctIndex: 1,
    explanation: 'Ibu (S) - memotong (P) - sayuran segar (O) - di dapur (K. tempat) - dengan hati-hati (K. cara).',
  },
  {
    id: 'hard-10',
    level: 'hard',
    prompt: 'Manakah kalimat yang pola strukturnya adalah Keterangan - Subjek - Predikat - Objek?',
    options: [
      'Setiap pagi ibu menyapu halaman rumah.',
      'Ibu menyapu halaman rumah setiap pagi.',
      'Setiap pagi adik berlari di lapangan.',
      'Halaman rumah disapu oleh ibu setiap pagi.',
    ],
    correctIndex: 0,
    explanation: '"Setiap pagi" (K) - "ibu" (S) - "menyapu" (P) - "halaman rumah" (O).',
  },
  {
    id: 'hard-11',
    level: 'hard',
    prompt: 'Jika kalimat "Kakak menulis puisi indah" diubah ke bentuk pasif untuk menguji objeknya, bentuk yang tepat adalah ...',
    options: [
      'Puisi indah ditulis oleh kakak.',
      'Kakak ditulis oleh puisi indah.',
      'Puisi indah menulis kakak.',
      'Menulis puisi indah oleh kakak.',
    ],
    correctIndex: 0,
    explanation: 'Objek "puisi indah" berpindah menjadi subjek pada kalimat pasif "Puisi indah ditulis oleh kakak".',
  },
  {
    id: 'hard-12',
    level: 'hard',
    prompt: 'Manakah verba yang dapat berfungsi sebagai transitif jika diberi imbuhan me-kan, tetapi intransitif pada bentuk ber-?',
    options: ['Tidur', 'Bicara (berbicara / membicarakan)', 'Jatuh', 'Duduk'],
    correctIndex: 1,
    explanation: '"Berbicara" bersifat intransitif ("Ia berbicara lantang"), sedangkan "membicarakan" bersifat transitif ("Mereka membicarakan rencana liburan").',
  },
  {
    id: 'hard-13',
    level: 'hard',
    prompt: 'Analisislah kalimat: "Meskipun hujan lebat, nelayan tetap mendayung perahu." Jenis klausa kedua adalah ...',
    options: [
      'Klausa intransitif karena ada kata "tetap"',
      'Klausa transitif dengan objek "perahu"',
      'Klausa pasif tanpa subjek',
      'Klausa tanya tidak langsung',
    ],
    correctIndex: 1,
    explanation: 'Pada klausa "nelayan tetap mendayung perahu", kata kerja "mendayung" memerlukan objek "perahu".',
  },
  {
    id: 'hard-14',
    level: 'hard',
    prompt: 'Manakah kalimat yang BUKAN merupakan kalimat transitif?',
    options: [
      'Tukang kayu menggergaji papan jati.',
      'Anak-anak bermain kejar-kejaran di halaman.',
      'Dokter memeriksa pasien dengan teliti.',
      'Penjaga hutan menutup pintu gerbang.',
    ],
    correctIndex: 1,
    explanation: '"Bermain kejar-kejaran" adalah predikat intransitif berpelengkap, tidak dapat dipasifkan.',
  },
  {
    id: 'hard-15',
    level: 'hard',
    prompt: 'Pada kalimat "Pak Budi membelikan putrinya sepeda baru", manakah yang menjadi objek langsung (penderita)?',
    options: ['Pak Budi', 'Putrinya', 'Sepeda baru', 'Membelikan'],
    correctIndex: 1,
    explanation: 'Dalam kalimat dwitransitif berimbuhan -kan ("membelikan"), unsur tepat di belakang predikat ("putrinya") adalah objek, sedangkan "sepeda baru" adalah pelengkap.',
  },
  {
    id: 'hard-16',
    level: 'hard',
    prompt: 'Manakah pasangan kalimat yang terdiri dari 1 kalimat transitif dan 1 kalimat intransitif?',
    options: [
      'Sita menyiram mawar & Beni menendang bola',
      'Sita tertawa riang & Beni menangis sedih',
      'Sita menyapu lantai & Beni beristirahat di bangku',
      'Sita makan pisang & Beni minum susu',
    ],
    correctIndex: 2,
    explanation: '"Sita menyapu lantai" adalah transitif (objek: lantai), sedangkan "Beni beristirahat di bangku" adalah intransitif.',
  },
  {
    id: 'hard-17',
    level: 'hard',
    prompt: 'Kalimat "Air sungai meluap setelah hujan deras mengguyur desa" terdiri atas ...',
    options: [
      'Dua klausa intransitif',
      'Klausa pertama intransitif, klausa kedua transitif',
      'Klausa pertama transitif, klausa kedua intransitif',
      'Dua klausa transitif',
    ],
    correctIndex: 1,
    explanation: '"Air sungai meluap" adalah intransitif (tanpa objek), sedangkan "hujan deras mengguyur desa" adalah transitif (objek: desa).',
  },
  {
    id: 'hard-18',
    level: 'hard',
    prompt: 'Manakah kalimat transitif yang objeknya berupa frasa panjang?',
    options: [
      'Kancil berlari secepat kilat di hutan belantara.',
      'Petualang itu menemukan buah apel merah yang sangat segar.',
      'Bunga anggrek mekar dengan indah pada pagi hari.',
      'Semua kelinci melompat masuk ke dalam lubang tanah.',
    ],
    correctIndex: 1,
    explanation: 'Objek yang ditemukan oleh petualang adalah frasa benda panjang: "buah apel merah yang sangat segar".',
  },

  // ========================
  // LEVEL EXTREME (18 Questions)
  // ========================
  {
    id: 'extreme-1',
    level: 'extreme',
    prompt: 'Kalimat mana yang TIDAK dapat diubah menjadi kalimat pasif berawalan di-?',
    options: [
      'Ibu menyiram bunga mawar di taman.',
      'Adik bermain layang-layang di lapangan.',
      'Petani menanam jagung di ladang.',
      'Koki menggoreng tahu di dapur.',
    ],
    correctIndex: 1,
    explanation: '"Bermain" berimbuhan ber- (intransitif berpelengkap), sehingga kalimatnya tidak dapat dipasifkan dengan awalan di-.',
  },
  {
    id: 'extreme-2',
    level: 'extreme',
    prompt: 'Pada kalimat "Paman membawakan nenek oleh-oleh khas daerah", unsur yang berperan sebagai objek adalah ...',
    options: ['Paman', 'membawakan', 'nenek', 'khas daerah'],
    correctIndex: 2,
    explanation: 'Pada kata kerja dwitransitif berimbuhan -kan ("membawakan"), unsur tepat di belakang kata kerja ("nenek") adalah objek.',
  },
  {
    id: 'extreme-3',
    level: 'extreme',
    prompt: 'Mengapa kata "topi merah" dalam kalimat "Rudi bertopi merah setiap hari Senin" BUKAN merupakan objek?',
    options: [
      'Karena terletak di awal kalimat',
      'Karena "bertopi" adalah kata kerja intransitif sehingga "topi merah" berstatus pelengkap',
      'Karena kata "merah" adalah kata kerja transitif',
      'Karena kalimat tersebut tidak memiliki subjek',
    ],
    correctIndex: 1,
    explanation: 'Verba berimbuhan ber- bersifat intransitif; kata benda yang mengikutinya berfungsi sebagai pelengkap, bukan objek.',
  },
  {
    id: 'extreme-4',
    level: 'extreme',
    prompt: 'Manakah kalimat transitif dengan kata kerja berimbuhan me-i yang memiliki objek tepat?',
    options: [
      'Adik bernyanyi riang di teras.',
      'Air sungai mengalir deras menuju laut.',
      'Siswa kelas empat mengunjungi museum sejarah.',
      'Daun-daun kering berguguran tertiup angin.',
    ],
    correctIndex: 2,
    explanation: 'Kata kerja "mengunjungi" adalah verba transitif berimbuhan me-i yang membutuhkan objek yaitu "museum sejarah".',
  },
  {
    id: 'extreme-5',
    level: 'extreme',
    prompt: 'Kalimat "Anak-anak berseragam pramuka itu berbaris dengan rapi di halaman" termasuk intransitif karena ...',
    options: [
      'Kata kerja "berbaris" tidak memerlukan objek, hanya diikuti keterangan cara dan tempat',
      'Memiliki subjek yang terlalu panjang',
      'Kata "halaman" merupakan objek tempat',
      'Frasa "dengan rapi" menjadi objek',
    ],
    correctIndex: 0,
    explanation: 'Predikat "berbaris" tidak membutuhkan objek; "dengan rapi" adalah keterangan cara dan "di halaman" adalah keterangan tempat.',
  },
  {
    id: 'extreme-6',
    level: 'extreme',
    prompt: 'Pasangan kalimat mana yang memakai kata dasar sama, tetapi kalimat pertama intransitif dan kalimat kedua transitif?',
    options: [
      'Beni tidur di kamar. / Beni mengantuk di kelas.',
      'Ibu memotong roti. / Ibu memasak sayur.',
      'Rani bernyanyi merdu di panggung. / Rani menyanyikan lagu daerah.',
      'Kakak membaca koran. / Kakak menulis puisi.',
    ],
    correctIndex: 2,
    explanation: '"Bernyanyi" bersifat intransitif tanpa objek, sedangkan "menyanyikan" bersifat transitif dengan objek "lagu daerah".',
  },
  {
    id: 'extreme-7',
    level: 'extreme',
    prompt: 'Kalimat "Petani itu kehujanan di tengah sawah tadi sore" termasuk jenis kalimat ...',
    options: [
      'Transitif karena memiliki objek "tengah sawah"',
      'Transitif karena dilengkapi keterangan "tadi sore"',
      'Intransitif karena kata kerja "kehujanan" tidak memerlukan objek',
      'Aktif transitif berobjek ganda',
    ],
    correctIndex: 2,
    explanation: 'Verba berimbuhan ke-an ("kehujanan") menyatakan keadaan yang dialami subjek dan tidak memerlukan objek (intransitif).',
  },
  {
    id: 'extreme-8',
    level: 'extreme',
    prompt: 'Kalimat majemuk "Ibu menanak nasi di dapur, sedangkan adik tertidur pulas di ruang tamu" tersusun atas ...',
    options: [
      'Klausa pertama transitif, klausa kedua intransitif',
      'Klausa pertama intransitif, klausa kedua transitif',
      'Kedua klausa bersifat transitif',
      'Kedua klausa bersifat intransitif',
    ],
    correctIndex: 0,
    explanation: '"Ibu menanak nasi" memiliki objek ("nasi") sehingga transitif, sedangkan "adik tertidur pulas" tidak berobjek (intransitif).',
  },
  {
    id: 'extreme-9',
    level: 'extreme',
    prompt: 'Manakah kalimat yang berpola lengkap S - P (Transitif) - O - Keterangan Alat?',
    options: [
      'Ayah duduk santai dengan secangkir teh.',
      'Ayah memotong dahan pohon di kebun belakang.',
      'Ayah berangkat bekerja pada pagi hari.',
      'Ayah memotong dahan pohon dengan gergaji.',
    ],
    correctIndex: 3,
    explanation: 'S = Ayah, P = memotong (transitif), O = dahan pohon, dan Keterangan Alat = dengan gergaji.',
  },
  {
    id: 'extreme-10',
    level: 'extreme',
    prompt: 'Manakah kalimat intransitif yang predikatnya menyatakan kejadian tidak sengaja?',
    options: [
      'Dina menutup jendela kamar sebelum tidur.',
      'Gelas kaca itu terjatuh dari meja makan.',
      'Raka mengangkat kotak kayu ke gudang.',
      'Kucing hitam mengejar tikus di dapur.',
    ],
    correctIndex: 1,
    explanation: '"Gelas kaca itu terjatuh dari meja makan" memakai verba berimbuhan ter- ("terjatuh") tanpa objek dan bermakna tidak sengaja.',
  },
  {
    id: 'extreme-11',
    level: 'extreme',
    prompt: 'Kalimat pasif "Surat izin itu ditulis oleh ayah tadi malam" berasal dari kalimat aktif transitif dengan objek ...',
    options: ['ayah', 'tadi malam', 'surat izin itu', 'ditulis'],
    correctIndex: 2,
    explanation: 'Subjek pada kalimat pasif ("surat izin itu") berasal dari unsur objek pada kalimat aktifnya ("Ayah menulis surat izin itu tadi malam").',
  },
  {
    id: 'extreme-12',
    level: 'extreme',
    prompt: 'Kalimat "Kupu-kupu berwarna-warni beterbangan di atas bunga melati" tergolong kalimat ...',
    options: [
      'Transitif karena menyebutkan "bunga melati"',
      'Intransitif karena "beterbangan" tidak berobjek dan hanya diikuti keterangan tempat',
      'Transitif karena subjeknya "kupu-kupu"',
      'Pasif karena predikatnya berimbuhan ber-',
    ],
    correctIndex: 1,
    explanation: '"Beterbangan" adalah verba intransitif, dan "di atas bunga melati" berfungsi sebagai keterangan tempat, bukan objek.',
  },
  {
    id: 'extreme-13',
    level: 'extreme',
    prompt: 'Manakah kalimat yang TIDAK lengkap karena kata kerja transitifnya kehilangan objek?',
    options: [
      'Burung berkicau merdu di puncak cemara.',
      'Ibu menggoreng pisang kepok di dapur.',
      'Adik meletakkan dengan hati-hati di atas meja.',
      'Semua siswa berolahraga di lapangan sekolah.',
    ],
    correctIndex: 2,
    explanation: 'Kata kerja "meletakkan" bersifat transitif dan wajib diikuti objek (benda apa yang diletakkan).',
  },
  {
    id: 'extreme-14',
    level: 'extreme',
    prompt: 'Pada kalimat "Penjaga hutan menemukan jejak kaki harimau sumatra di tepi sungai", unsur objeknya adalah ...',
    options: [
      'Penjaga hutan',
      'jejak kaki harimau sumatra',
      'di tepi sungai',
      'harimau sumatra di tepi sungai',
    ],
    correctIndex: 1,
    explanation: 'Frasa benda "jejak kaki harimau sumatra" menjawab pertanyaan "menemukan apa?", sedangkan "di tepi sungai" adalah keterangan tempat.',
  },
  {
    id: 'extreme-15',
    level: 'extreme',
    prompt: 'Kalimat transitif "Nelayan itu menambatkan perahu kayu di dermaga" jika diubah ke bentuk pasif yang tepat menjadi ...',
    options: [
      'Perahu kayu bertambat nelayan di dermaga.',
      'Di dermaga nelayan menambatkan dengan perahu.',
      'Nelayan ditambatkan perahu kayu di dermaga.',
      'Perahu kayu ditambatkan oleh nelayan itu di dermaga.',
    ],
    correctIndex: 3,
    explanation: 'Objek "perahu kayu" menempati posisi subjek dan predikat "menambatkan" berubah menjadi "ditambatkan".',
  },
  {
    id: 'extreme-16',
    level: 'extreme',
    prompt: 'Perhatikan: "Nenek bercerita dongeng kancil sebelum tidur." Unsur "dongeng kancil" berperan sebagai ...',
    options: [
      'Pelengkap karena predikatnya "bercerita" (intransitif berimbuhan ber-)',
      'Objek langsung karena dapat dipasifkan',
      'Subjek kedua dalam kalimat majemuk',
      'Keterangan waktu sebelum tidur',
    ],
    correctIndex: 0,
    explanation: '"Bercerita" merupakan verba intransitif berimbuhan ber- sehingga "dongeng kancil" berstatus pelengkap, bukan objek.',
  },
  {
    id: 'extreme-17',
    level: 'extreme',
    prompt: 'Pada kalimat "Kakak mengirimi sahabatnya kartu pos bergambar hutan", unsur yang merupakan objek langsung adalah ...',
    options: ['Kakak', 'sahabatnya', 'kartu pos', 'bergambar hutan'],
    correctIndex: 1,
    explanation: 'Pada kata kerja dwitransitif berimbuhan -i ("mengirimi"), unsur yang langsung berada di belakang predikat ("sahabatnya") adalah objek.',
  },
  {
    id: 'extreme-18',
    level: 'extreme',
    prompt: 'Manakah pasangan kalimat yang KEDUANYA merupakan kalimat transitif?',
    options: [
      '1) Hujan turun deras. 2) Petir menyambar pohon.',
      '1) Ibu menyapu teras. 2) Ayah beristirahat di kursi.',
      '1) Siswa membaca buku cerita. 2) Guru memeriksa tugas.',
      '1) Kelinci melompat lincah. 2) Rusa berlari ke semak.',
    ],
    correctIndex: 2,
    explanation: '"Membaca buku cerita" (objek: buku cerita) dan "memeriksa tugas" (objek: tugas) sama-sama merupakan kalimat transitif.',
  },

  // =============================
  // LEVEL IMPOSSIBLE (18 Questions)
  // =============================
  {
    id: 'impossible-1',
    level: 'impossible',
    prompt: 'Hati-hati jebakan imbuhan me-! Manakah kalimat berpredikat me- yang bersifat INTRANSITIF?',
    options: [
      'Petani membajak sawah sejak pagi.',
      'Padi di sawah mulai menguning.',
      'Ibu memotong mangga di dapur.',
      'Kakak menulis puisi untuk ibu.',
    ],
    correctIndex: 1,
    explanation: '"Menguning" adalah verba intransitif berimbuhan me- yang bermakna menjadi kuning dan tidak membutuhkan objek.',
  },
  {
    id: 'impossible-2',
    level: 'impossible',
    prompt: 'Manakah kalimat berikut yang TIDAK dapat diubah menjadi kalimat pasif karena bukan kalimat transitif?',
    options: [
      'Adik memukul beduk masjid.',
      'Air di panci itu mendidih dengan cepat.',
      'Paman memanen kelapa di kebun.',
      'Rani menggambar pemandangan laut.',
    ],
    correctIndex: 1,
    explanation: '"Mendidih" tidak memiliki objek (intransitif), sehingga tidak dapat dipasifkan dengan awalan di-.',
  },
  {
    id: 'impossible-3',
    level: 'impossible',
    prompt: 'Perhatikan kalimat inversi: "Diambil oleh petugas kotak berharga itu." Unsur manakah yang sebenarnya berasal dari OBJEK kalimat aktifnya?',
    options: ['oleh petugas', 'Diambil', 'kotak berharga itu', 'petugas'],
    correctIndex: 2,
    explanation: 'Dalam kalimat aktifnya ("Petugas mengambil kotak berharga itu"), frasa "kotak berharga itu" adalah objeknya.',
  },
  {
    id: 'impossible-4',
    level: 'impossible',
    prompt: 'Manakah kalimat yang kata bendanya di belakang predikat BUKAN objek, melainkan PELENGKAP?',
    options: [
      'Bima memainkan gitar di beranda.',
      'Bima bermain gitar di beranda.',
      'Bima memetik gitar milik ayah.',
      'Bima membeli gitar baru kemarin.',
    ],
    correctIndex: 1,
    explanation: '"Bermain" adalah verba intransitif berimbuhan ber- sehingga "gitar" berfungsi sebagai pelengkap, tidak bisa dipasifkan (*Gitar diberlain Bima).',
  },
  {
    id: 'impossible-5',
    level: 'impossible',
    prompt: 'Pada kalimat "Guru menugasi para siswa membuat laporan pengamatan", manakah yang merupakan OBJEK?',
    options: ['membuat laporan', 'para siswa', 'pengamatan', 'Guru'],
    correctIndex: 1,
    explanation: 'Pada verba dwitransitif "menugasi", unsur tepat di belakang predikat ("para siswa") adalah objek, sedangkan "membuat laporan pengamatan" adalah pelengkap.',
  },
  {
    id: 'impossible-6',
    level: 'impossible',
    prompt: 'Kalimat mana yang menggunakan verba transitif aktif berobjek KLAUSA?',
    options: [
      'Adik menangis tersedu-sedu di sudut kamar.',
      'Ayah mengetahui bahwa gerhana akan terjadi sore ini.',
      'Rusa berlari sangat kencang melintasi hutan.',
      'Bunga matahari bermekaran menghadap cahaya pagi.',
    ],
    correctIndex: 1,
    explanation: 'Kata kerja transitif "mengetahui" diikuti objek berupa klausa "bahwa gerhana akan terjadi sore ini".',
  },
  {
    id: 'impossible-7',
    level: 'impossible',
    prompt: 'Pilihlah kalimat yang KATA KERJA berimbuhan me- nya tetap INTRANSITIF!',
    options: [
      'Adik melempar batu ke sungai.',
      'Sungai itu meluap setelah hujan deras.',
      'Ibu menjemur pakaian di halaman.',
      'Kakek memperbaiki jam dinding.',
    ],
    correctIndex: 1,
    explanation: 'Kata "meluap" menyatakan proses alam dan tidak memerlukan objek, sehingga termasuk kalimat intransitif.',
  },
  {
    id: 'impossible-8',
    level: 'impossible',
    prompt: 'Manakah pasangan kalimat yang menggunakan imbuhan sama, tetapi hanya SALAH SATU yang transitif?',
    options: [
      'Ibu memasak sup. / Adik makan roti.',
      'Kaki adik membatu karena dingin. / Pahat itu membentuk patung batu.',
      'Burung berkicau. / Kucing tidur.',
      'Sita menyapu lantai. / Dani mencuci piring.',
    ],
    correctIndex: 1,
    explanation: '"Membatu" bermakna seperti batu (intransitif tanpa objek), sedangkan "membentuk" berobjek "patung batu" (transitif).',
  },
  {
    id: 'impossible-9',
    level: 'impossible',
    prompt: 'Dalam kalimat "Prajurit itu bersenjata tombak panjang", status frasa "tombak panjang" adalah ...',
    options: [
      'Objek penderita yang bisa dipasifkan',
      'Pelengkap karena predikatnya berimbuhan ber-',
      'Keterangan alat kalimat transitif',
      'Subjek kedua',
    ],
    correctIndex: 1,
    explanation: 'Predikat "bersenjata" adalah verba intransitif berimbuhan ber-, sehingga "tombak panjang" merupakan pelengkap.',
  },
  {
    id: 'impossible-10',
    level: 'impossible',
    prompt: 'Manakah kalimat pasif yang berasal dari kalimat aktif INTRANSITIF sehingga strukturnya SALAH (tidak baku)?',
    options: [
      'Pintu kayu itu dibuka oleh penjaga.',
      'Buku cerita itu dibaca oleh Lani.',
      'Hutan rimba itu diberjalani oleh petualang.',
      'Buah mangga itu dipetik oleh paman.',
    ],
    correctIndex: 2,
    explanation: '"Berjalan" adalah verba intransitif dan tidak bisa dipasifkan menjadi *"diberjalani".',
  },
  {
    id: 'impossible-11',
    level: 'impossible',
    prompt: 'Perhatikan kalimat: "Setiap sore adik makan dengan lahap di meja makan." Mengapa kalimat ini dikategorikan tak berobjek?',
    options: [
      'Karena "makan" pada kalimat ini dipakai tanpa objek eksplisit dan hanya diikuti keterangan',
      'Karena "dengan lahap" adalah objek cara',
      'Karena "di meja makan" adalah objek tempat',
      'Karena subjeknya "adik"',
    ],
    correctIndex: 0,
    explanation: 'Meskipun "makan" bisa transitif (makan roti), dalam kalimat ini objeknya tidak dihadirkan dan hanya ada keterangan cara ("dengan lahap") serta tempat ("di meja makan").',
  },
  {
    id: 'impossible-12',
    level: 'impossible',
    prompt: 'Manakah kalimat yang pola strukturnya TEPAT berupa: Keterangan - Subjek - Predikat (Transitif) - Objek - Keterangan?',
    options: [
      'Tadi pagi hujan turun deras di desa kami.',
      'Kemarin kakak menanam bibit pinus di bukit.',
      'Setiap malam bintang bersinar terang di langit.',
      'Di halaman adik bermain kelereng dengan teman.',
    ],
    correctIndex: 1,
    explanation: 'Kemarin (K) - kakak (S) - menanam (P transitif) - bibit pinus (O) - di bukit (K).',
  },
  {
    id: 'impossible-13',
    level: 'impossible',
    prompt: 'Dalam kalimat "Ibu menghadiahi adik tas sekolah baru", manakah pernyataan yang PALING BENAR?',
    options: [
      '"Tas sekolah baru" adalah objek yang langsung dapat menjadi subjek pasif *"Tas sekolah baru dihadiahi ibu".',
      '"Adik" adalah objek kalimat dan "tas sekolah baru" adalah pelengkapnya.',
      '"Menghadiahi" adalah kata kerja intransitif.',
      'Kalimat ini tidak memiliki objek sama sekali.',
    ],
    correctIndex: 1,
    explanation: 'Pada kata kerja dwitransitif berimbuhan -i ("menghadiahi"), unsur di belakang predikat ("adik") menjadi objek ("Adik dihadiahi tas sekolah baru oleh ibu").',
  },
  {
    id: 'impossible-14',
    level: 'impossible',
    prompt: 'Manakah kalimat dengan kata kerja berimbuhan ter- yang menyatakan MAKNA PASIF (bukan intransitif tak sengaja)?',
    options: [
      'Daun-daun kering terinjak oleh sepatu petualang.',
      'Adik tertidur pulas di dalam tenda.',
      'Kakek terjatuh saat berjalan di jalan licin.',
      'Bima tersenyum lebar mendengar kabar itu.',
    ],
    correctIndex: 0,
    explanation: '"Terinjak oleh sepatu petualang" bermakna pasif (dapat diuji dari aktif transitif "Sepatu petualang menginjak daun-daun kering").',
  },
  {
    id: 'impossible-15',
    level: 'impossible',
    prompt: 'Ubah kalimat aktif dwitransitif "Ayah membuatkan adik layang-layang kertas" menjadi kalimat pasif yang tepat!',
    options: [
      'Layang-layang kertas dibuatkan ayah adik.',
      'Adik dibuatkan layang-layang kertas oleh ayah.',
      'Ayah dibuatkan layang-layang kertas oleh adik.',
      'Layang-layang kertas terbuat ayah untuk adik.',
    ],
    correctIndex: 1,
    explanation: 'Objek tepat di belakang "membuatkan" adalah "adik", sehingga saat dipasifkan "Adik" menempati posisi subjek.',
  },
  {
    id: 'impossible-16',
    level: 'impossible',
    prompt: 'Kalimat manakah yang SEKALIGUS memiliki klausa intransitif dan klausa transitif dalam satu kalimat majemuk?',
    options: [
      'Angin bertiup kencang dan dedaunan berguguran.',
      'Rani mengupas jeruk, sedangkan Dodi mencuci apel.',
      'Petir menyambar pohon saat para penjelajah berteduh di gua.',
      'Kelinci melompat dan rusa berlari di padang rumput.',
    ],
    correctIndex: 2,
    explanation: '"Petir menyambar pohon" adalah klausa transitif (objek: pohon), sedangkan "para penjelajah berteduh di gua" adalah klausa intransitif.',
  },
  {
    id: 'impossible-17',
    level: 'impossible',
    prompt: 'Analisislah kalimat: "Kucing kesayanganku itu tidur di atas bantal empuk." Mengapa "bantal empuk" bukan objek?',
    options: [
      'Karena didahului kata depan "di atas" sehingga seluruh frasa adalah keterangan tempat, dan "tidur" adalah verba intransitif',
      'Karena "bantal empuk" adalah kata sifat',
      'Karena predikatnya seharusnya "meniduri"',
      'Karena subjeknya berupa hewan',
    ],
    correctIndex: 0,
    explanation: 'Frasa berpreposisi ("di atas ...") selalu menjadi keterangan tempat, bukan objek, dan "tidur" tidak membutuhkan objek.',
  },
  {
    id: 'impossible-18',
    level: 'impossible',
    prompt: 'Manakah kalimat berikut yang merupakan kalimat TRANSITIF yang utuh dan baku?',
    options: [
      'Para siswa mendiskusikan tentang rencana kemah besok.',
      'Para siswa berdiskusi tentang rencana kemah besok.',
      'Para siswa mendiskusikan rencana kemah besok.',
      'Para siswa membicarakan mengenai rencana kemah besok.',
    ],
    correctIndex: 2,
    explanation: 'Verba transitif "mendiskusikan" harus langsung diikuti objek tanpa kata depan "tentang" atau "mengenai".',
  },
];

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getQuestionsForLevel(level: DifficultyLevel, count = 10): Question[] {
  const pool = QUESTION_BANK.filter((q) => q.level === level);
  return shuffleArray(pool).slice(0, count);
}

export function calculateFruitBonus(timeLeft: number, timeLimitSeconds: number): 1 | 2 | 3 {
  if (timeLeft <= 0) return 1;
  const ratio = timeLeft / timeLimitSeconds;
  if (ratio > 0.66) return 3;
  if (ratio > 0.33) return 2;
  return 1;
}

export const REWARD_TIERS = [
  {
    id: 'gold' as const,
    title: 'Piala Emas Penjelajah Legendaris',
    badgeTitle: 'Raja Hutan Y4 Thames',
    description:
      'Luar biasa! Kamu sangat cepat dan menguasai kalimat transitif serta intransitif dengan sempurna.',
    minPoints: 24,
    maxPoints: 30,
  },
  {
    id: 'silver' as const,
    title: 'Medali Perak Penjaga Hutan',
    badgeTitle: 'Juara Rimba Y4 Thames',
    description:
      'Hebat sekali! Kecepatan dan ketelitianmu membawamu pulang dengan keranjang penuh buah.',
    minPoints: 16,
    maxPoints: 23,
  },
  {
    id: 'bronze' as const,
    title: 'Lencana Kompas Perunggu',
    badgeTitle: 'Petualang Tangguh Y4 Thames',
    description:
      'Bagus! Kamu berhasil mengumpulkan banyak buah. Jawab lebih cepat lagi untuk meraih medali perak atau emas!',
    minPoints: 9,
    maxPoints: 15,
  },
  {
    id: 'sprout' as const,
    title: 'Piagam Tunas Penjelajah Muda',
    badgeTitle: 'Penjelajah Pemula Y4 Thames',
    description:
      'Usaha yang baik! Terus berlatih membedakan objek dalam kalimat agar poinmu semakin tinggi.',
    minPoints: 1,
    maxPoints: 8,
  },
  {
    id: 'seed' as const,
    title: 'Bibit Pohon Harapan',
    badgeTitle: 'Semangat Belajar Y4 Thames',
    description:
      'Jangan menyerah! Ayo baca lagi perbedaan kalimat transitif dan intransitif lalu coba petualangan baru.',
    minPoints: 0,
    maxPoints: 0,
  },
];

export function getRewardForPoints(points: number) {
  if (points >= REWARD_TIERS[0].minPoints) {
    return REWARD_TIERS[0];
  }
  return (
    REWARD_TIERS.find((tier) => points >= tier.minPoints && points <= tier.maxPoints) ??
    REWARD_TIERS[REWARD_TIERS.length - 1]
  );
}

export function getQuestionHint(question: Question): string {
  const p = question.prompt.toLowerCase();

  if (question.id === 'easy-4' || question.id === 'easy-11') {
    return 'Ingat: ciri utama kalimat intransitif adalah kata kerjanya tidak membutuhkan objek.';
  }
  if (question.id === 'easy-7') {
    return 'Kata kerja transitif selalu memerlukan sasaran tindakan agar kalimatnya lengkap.';
  }
  if (question.id === 'easy-9') {
    return 'Cari tahu siapa pelakunya (Subjek), apa tindakannya (Predikat), dan benda yang dimakan (Objek).';
  }
  if (question.id === 'easy-16') {
    return 'Pilih kata benda yang bisa diminum agar menjadi objek yang tepat!';
  }
  if (question.id === 'med-6' || question.id === 'med-18') {
    return 'Objek harus berupa kata atau frasa benda (apa yang dibaca atau ditemukan), bukan keterangan tempat atau waktu.';
  }
  if (question.id === 'med-11' || question.id === 'hard-7') {
    return 'Cari kalimat yang terasa terpotong karena kata kerjanya langsung disambung tempat tanpa menyebutkan bendanya.';
  }
  if (
    question.id === 'hard-15' ||
    question.id === 'extreme-2' ||
    question.id === 'extreme-17' ||
    question.id === 'impossible-5' ||
    question.id === 'impossible-13' ||
    question.id === 'impossible-15'
  ) {
    return 'Pada kata kerja dwitransitif berimbuhan -kan atau -i, unsur yang berada tepat di belakang kata kerja adalah objek langsungnya.';
  }
  if (
    question.id === 'impossible-1' ||
    question.id === 'impossible-2' ||
    question.id === 'impossible-7' ||
    question.id === 'impossible-8'
  ) {
    return 'Hati-hati! Tidak semua kata berawalan me- butuh objek—periksa apakah kata itu bermakna proses/keadaan (menguning, mendidih, meluap, membatu).';
  }
  if (question.id === 'impossible-4' || question.id === 'impossible-9' || question.id === 'impossible-10') {
    return 'Kata kerja berimbuhan ber- tidak bisa dipasifkan dengan di-, dan kata benda setelahnya berstatus pelengkap, bukan objek!';
  }
  if (question.id === 'impossible-18') {
    return 'Kata kerja transitif berakhiran -kan langsung diikuti objek tanpa kata penghubung seperti "tentang" atau "mengenai".';
  }
  if (p.includes('pasif') || p.includes('dipasifkan')) {
    return 'Kalimat transitif bisa diubah menjadi pasif: objek pindah ke depan dan kata kerjanya memakai awalan di-.';
  }
  if (
    question.id === 'hard-2' ||
    question.id === 'hard-8' ||
    question.id === 'hard-12' ||
    question.id === 'hard-14' ||
    question.id === 'med-10' ||
    question.id === 'extreme-1' ||
    question.id === 'extreme-3' ||
    question.id === 'extreme-7' ||
    question.id === 'extreme-10' ||
    question.id === 'extreme-12' ||
    question.id === 'extreme-16'
  ) {
    return 'Kata kerja berimbuhan ber-, ter-, atau ke-an umumnya bersifat intransitif dan tidak bisa diubah menjadi pasif (di-).';
  }
  if (question.id === 'extreme-13') {
    return 'Perhatikan kata kerja berimbuhan me-kan yang terasa gantung karena langsung disambung kata depan tanpa menyebutkan bendanya.';
  }
  if (p.includes('pola') || p.includes('dua keterangan')) {
    return 'Periksa urutan unsurnya: Subjek (pelaku), Predikat (tindakan), Objek (benda sasaran), dan Keterangan (tempat/waktu/cara).';
  }
  if (
    question.id === 'med-1' ||
    question.id === 'med-2' ||
    question.id === 'med-9' ||
    question.id === 'med-15' ||
    question.id === 'impossible-17'
  ) {
    return 'Kata yang diawali "di", "ke", atau penunjuk waktu ("pagi", "sore") adalah Keterangan, bukan Objek!';
  }
  if (p.includes('intransitif') || p.includes('tidak membutuhkan objek') || p.includes('tidak memiliki objek')) {
    return 'Cari kalimat atau kata kerja yang sudah bermakna utuh tanpa memerlukan objek setelahnya.';
  }
  if (p.includes('objek')) {
    return 'Objek adalah benda atau sesuatu yang langsung dikenai tindakan oleh kata kerja (menjawab pertanyaan "apa" atau "siapa").';
  }
  return 'Kalimat transitif selalu memiliki objek setelah kata kerja, sedangkan kalimat intransitif tidak membutuhkan objek.';
}
