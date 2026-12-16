import {
  CookingRecipe,
  FoodCategory,
  FoodItem,
  GroupGameId,
  IndividualGameId,
  PuzzleTemplate,
  RewardBadge,
  TrueFalseQuestion,
} from '../types/game';

export const CHEF_CICI_IMAGE = '/src/assets/images/chef_cici_mascot_1797406698004.jpg';
export const HERO_BANNER_IMAGE = '/src/assets/images/hero_kitchen_banner_1797406699427.jpg';
export const REWARD_TROPHY_IMAGE = '/src/assets/images/reward_trophy_badge_1797406699494.jpg';

export const CATEGORY_INFO: Record<
  FoodCategory,
  {
    label: string;
    shortLabel: string;
    description: string;
    bgClass: string;
    borderClass: string;
    textClass: string;
  }
> = {
  buah: {
    label: 'Buah-buahan',
    shortLabel: 'Buah',
    description: 'Kaya vitamin dan serat agar tubuh segar dan tidak mudah sakit.',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-300',
    textClass: 'text-rose-700',
  },
  sayur: {
    label: 'Sayur-sayuran',
    shortLabel: 'Sayur',
    description: 'Membantu mata cerah, pencernaan lancar, dan tubuh kuat.',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300',
    textClass: 'text-emerald-700',
  },
  protein: {
    label: 'Sumber Protein',
    shortLabel: 'Protein',
    description: 'Membantu otot kuat dan anak tumbuh tinggi serta cerdas.',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300',
    textClass: 'text-amber-800',
  },
  karbohidrat: {
    label: 'Sumber Karbohidrat',
    shortLabel: 'Karbohidrat',
    description: 'Memberi energi agar anak semangat bermain dan belajar.',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-300',
    textClass: 'text-orange-800',
  },
  susu_air: {
    label: 'Susu & Air Putih',
    shortLabel: 'Minuman Sehat',
    description: 'Menjaga tubuh tetap segar dan membuat tulang serta gigi kuat.',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-300',
    textClass: 'text-sky-700',
  },
  batasi: {
    label: 'Sebaiknya Dibatasi',
    shortLabel: 'Dibatasi',
    description: 'Mengandung banyak gula atau garam, boleh sesekali saja ya.',
    bgClass: 'bg-purple-50',
    borderClass: 'border-purple-300',
    textClass: 'text-purple-800',
  },
};

export const FOOD_ITEMS: FoodItem[] = [
  {
    id: 'apel',
    name: 'Apel',
    category: 'buah',
    categoryLabel: 'Buah-buahan',
    isHealthy: true,
    benefit: 'Apel mengandung vitamin dan serat yang baik untuk pencernaan!',
    clue: 'Aku berwarna merah cerah, rasanya manis renyah, dan aku termasuk buah-buahan.',
    colorBg: 'bg-rose-50',
    accentColor: '#EF4444',
  },
  {
    id: 'pisang',
    name: 'Pisang',
    category: 'buah',
    categoryLabel: 'Buah-buahan',
    isHealthy: true,
    benefit: 'Pisang memberi energi cepat agar kamu semangat bermain!',
    clue: 'Aku berwarna kuning melengkung seperti bulan sabit dan kulitku mudah dikupas.',
    colorBg: 'bg-yellow-50',
    accentColor: '#EAB308',
  },
  {
    id: 'jeruk',
    name: 'Jeruk',
    category: 'buah',
    categoryLabel: 'Buah-buahan',
    isHealthy: true,
    benefit: 'Jeruk kaya vitamin C untuk menjaga daya tahan tubuhmu!',
    clue: 'Aku berbentuk bulat berwarna oranye dan rasaku manis segar penuh vitamin C.',
    colorBg: 'bg-orange-50',
    accentColor: '#F97316',
  },
  {
    id: 'stroberi',
    name: 'Stroberi',
    category: 'buah',
    categoryLabel: 'Buah-buahan',
    isHealthy: true,
    benefit: 'Stroberi kaya vitamin yang membuat kulit dan tubuh sehat!',
    clue: 'Aku kecil berwarna merah berbintik-bintik lucu dengan daun hijau di atas kepalaku.',
    colorBg: 'bg-pink-50',
    accentColor: '#F43F5E',
  },
  {
    id: 'semangka',
    name: 'Semangka',
    category: 'buah',
    categoryLabel: 'Buah-buahan',
    isHealthy: true,
    benefit: 'Semangka mengandung banyak air sehingga tubuh terasa segar!',
    clue: 'Kulitku hijau bergaris, dagingku merah berair manis dan menyegarkan.',
    colorBg: 'bg-rose-50',
    accentColor: '#E11D48',
  },
  {
    id: 'anggur',
    name: 'Anggur',
    category: 'buah',
    categoryLabel: 'Buah-buahan',
    isHealthy: true,
    benefit: 'Anggur mengandung vitamin untuk melindungi tubuh tetap bugar!',
    clue: 'Aku bulat kecil berwarna ungu yang bergerombol manis dalam satu tangkai.',
    colorBg: 'bg-violet-50',
    accentColor: '#8B5CF6',
  },
  {
    id: 'wortel',
    name: 'Wortel',
    category: 'sayur',
    categoryLabel: 'Sayur-sayuran',
    isHealthy: true,
    benefit: 'Wortel mengandung vitamin A yang membuat mata sehat dan jernih!',
    clue: 'Aku berwarna oranye, bentukku panjang, dan aku termasuk sayuran kesukaan kelinci.',
    colorBg: 'bg-orange-50',
    accentColor: '#EA580C',
  },
  {
    id: 'bayam',
    name: 'Bayam',
    category: 'sayur',
    categoryLabel: 'Sayur-sayuran',
    isHealthy: true,
    benefit: 'Bayam kaya zat besi agar tubuh kuat dan tidak mudah lelah!',
    clue: 'Aku berdaun hijau segar dan membuat tubuhmu kuat seperti pahlawan!',
    colorBg: 'bg-emerald-50',
    accentColor: '#16A34A',
  },
  {
    id: 'brokoli',
    name: 'Brokoli',
    category: 'sayur',
    categoryLabel: 'Sayur-sayuran',
    isHealthy: true,
    benefit: 'Brokoli mengandung banyak vitamin dan serat untuk tulang sehat!',
    clue: 'Aku berwarna hijau dan bentukku mirip pohon mini yang lucu!',
    colorBg: 'bg-green-50',
    accentColor: '#15803D',
  },
  {
    id: 'tomat',
    name: 'Tomat',
    category: 'sayur',
    categoryLabel: 'Sayur-sayuran',
    isHealthy: true,
    benefit: 'Tomat kaya vitamin C dan baik untuk kesehatan kulit serta mata!',
    clue: 'Aku bulat merah mengilap dan sering dipakai di sup sayur atau salad.',
    colorBg: 'bg-red-50',
    accentColor: '#DC2626',
  },
  {
    id: 'telur',
    name: 'Telur',
    category: 'protein',
    categoryLabel: 'Sumber Protein',
    isHealthy: true,
    benefit: 'Telur kaya protein untuk membangun otot kuat dan otak cerdas!',
    clue: 'Kulitku oval putih kecokelatan, di dalamku ada bagian kuning yang lezat.',
    colorBg: 'bg-amber-50',
    accentColor: '#D97706',
  },
  {
    id: 'ikan',
    name: 'Ikan',
    category: 'protein',
    categoryLabel: 'Sumber Protein',
    isHealthy: true,
    benefit: 'Ikan mengandung protein dan omega-3 yang bagus untuk kecerdasan otak!',
    clue: 'Aku hidup di air, punya sirip dan ekor, dan sangat bagus untuk otak pintar.',
    colorBg: 'bg-sky-50',
    accentColor: '#0284C7',
  },
  {
    id: 'ayam',
    name: 'Daging Ayam',
    category: 'protein',
    categoryLabel: 'Sumber Protein',
    isHealthy: true,
    benefit: 'Daging ayam memberi protein agar tubuh tumbuh tinggi dan kuat!',
    clue: 'Aku lauk sumber protein yang lezat dimakan bersama nasi hangat.',
    colorBg: 'bg-amber-50',
    accentColor: '#B45309',
  },
  {
    id: 'tempe',
    name: 'Tahu & Tempe',
    category: 'protein',
    categoryLabel: 'Sumber Protein',
    isHealthy: true,
    benefit: 'Tahu dan tempe terbuat dari kacang kedelai yang kaya protein nabati!',
    clue: 'Aku terbuat dari kacang kedelai, bentukku kotak, dan asli makanan sehat Indonesia.',
    colorBg: 'bg-yellow-50',
    accentColor: '#CA8A04',
  },
  {
    id: 'nasi',
    name: 'Nasi',
    category: 'karbohidrat',
    categoryLabel: 'Sumber Karbohidrat',
    isHealthy: true,
    benefit: 'Nasi memberi energi utama agar anak kuat berlari dan bermain!',
    clue: 'Aku berwarna putih pulen dari beras dan memberi tenaga setiap hari.',
    colorBg: 'bg-stone-50',
    accentColor: '#78716C',
  },
  {
    id: 'roti',
    name: 'Roti Gandum',
    category: 'karbohidrat',
    categoryLabel: 'Sumber Karbohidrat',
    isHealthy: true,
    benefit: 'Roti gandum kaya serat dan energi untuk sarapan sehat!',
    clue: 'Aku berbentuk lembaran empuk kecokelatan yang enak dibuat sandwich.',
    colorBg: 'bg-amber-50',
    accentColor: '#92400E',
  },
  {
    id: 'air_putih',
    name: 'Air Putih',
    category: 'susu_air',
    categoryLabel: 'Susu & Air Putih',
    isHealthy: true,
    benefit: 'Air putih menjaga tubuh tidak haus dan membantu tubuh tetap segar!',
    clue: 'Aku bening, tidak manis, dan sangat dibutuhkan tubuh setiap hari.',
    colorBg: 'bg-sky-50',
    accentColor: '#0EA5E9',
  },
  {
    id: 'susu',
    name: 'Susu & Yoghurt',
    category: 'susu_air',
    categoryLabel: 'Susu & Air Putih',
    isHealthy: true,
    benefit: 'Susu mengandung kalsium untuk membuat tulang dan gigi kuat!',
    clue: 'Aku berwarna putih segar dan membuat gigi serta tulangmu tumbuh kuat.',
    colorBg: 'bg-blue-50',
    accentColor: '#3B82F6',
  },
  {
    id: 'permen',
    name: 'Permen',
    category: 'batasi',
    categoryLabel: 'Sebaiknya Dibatasi',
    isHealthy: false,
    benefit: 'Permen terasa sangat manis karena tinggi gula.',
    limitReason: 'Terlalu banyak makan permen bisa membuat gigi sakit. Boleh sedikit saja lalu sikat gigi!',
    clue: 'Aku sangat manis dan berwarna-warni, tetapi jangan dimakan terlalu banyak ya.',
    colorBg: 'bg-pink-50',
    accentColor: '#EC4899',
  },
  {
    id: 'minuman_manis',
    name: 'Minuman Manis',
    category: 'batasi',
    categoryLabel: 'Sebaiknya Dibatasi',
    isHealthy: false,
    benefit: 'Minuman bersoda atau sirup manis mengandung banyak gula.',
    limitReason: 'Minuman terlalu manis kurang baik jika sering diminum. Lebih baik pilih air putih!',
    clue: 'Aku minuman kemasan warna-warni yang tinggi gula. Air putih jauh lebih menyehatkan!',
    colorBg: 'bg-purple-50',
    accentColor: '#9333EA',
  },
  {
    id: 'keripik',
    name: 'Keripik Asin',
    category: 'batasi',
    categoryLabel: 'Sebaiknya Dibatasi',
    isHealthy: false,
    benefit: 'Keripik kemasan mengandung banyak garam dan minyak.',
    limitReason: 'Keripik terlalu asin dan berminyak, sebaiknya dibatasi dan pilih buah segar!',
    clue: 'Aku renyah dan sangat asin dalam kantong kemasan, sebaiknya tidak dimakan setiap hari.',
    colorBg: 'bg-orange-50',
    accentColor: '#F59E0B',
  },
  {
    id: 'donat',
    name: 'Donat Gula',
    category: 'batasi',
    categoryLabel: 'Sebaiknya Dibatasi',
    isHealthy: false,
    benefit: 'Donat manis mengandung banyak gula dan lemak.',
    limitReason: 'Donat manis boleh dimakan sesekali saja, jangan menggantikan makanan bergizi ya!',
    clue: 'Aku bulat berlubang di tengah dengan taburan gula manis yang sebaiknya dibatasi.',
    colorBg: 'bg-rose-50',
    accentColor: '#F43F5E',
  },
];

export const FOOD_MAP: Record<string, FoodItem> = Object.fromEntries(
  FOOD_ITEMS.map((item) => [item.id, item])
);

export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 'tf1',
    statement: 'Wortel termasuk sayuran.',
    answer: true,
    explanation: 'Benar! Wortel adalah sayuran berwarna oranye yang baik untuk mata.',
  },
  {
    id: 'tf2',
    statement: 'Apel termasuk sayuran.',
    answer: false,
    explanation: 'Apel termasuk buah-buahan yang manis dan kaya serat, bukan sayuran.',
  },
  {
    id: 'tf3',
    statement: 'Air putih baik untuk tubuh.',
    answer: true,
    explanation: 'Benar sekali! Minum air putih membuat tubuh segar dan sehat.',
  },
  {
    id: 'tf4',
    statement: 'Kita perlu makan beragam makanan sehat.',
    answer: true,
    explanation: 'Benar! Makan nasi, sayur, lauk, dan buah membuat gizi seimbang.',
  },
  {
    id: 'tf5',
    statement: 'Bayam berwarna hijau dan kaya vitamin.',
    answer: true,
    explanation: 'Betul! Bayam adalah sayuran hijau yang bikin tubuh kuat.',
  },
  {
    id: 'tf6',
    statement: 'Makan permen sepanjang hari baik untuk gigi.',
    answer: false,
    explanation: 'Terlalu banyak permen bisa membuat gigi sakit. Sebaiknya dibatasi ya!',
  },
  {
    id: 'tf7',
    statement: 'Ikan dan telur mengandung protein.',
    answer: true,
    explanation: 'Benar! Protein dari ikan dan telur membantu kita tumbuh tinggi dan cerdas.',
  },
  {
    id: 'tf8',
    statement: 'Susu membantu tulang dan gigi menjadi kuat.',
    answer: true,
    explanation: 'Hebat! Susu mengandung kalsium untuk tulang dan gigi kuat.',
  },
  {
    id: 'tf9',
    statement: 'Pisang termasuk buah-buahan yang memberi energi.',
    answer: true,
    explanation: 'Benar! Pisang manis alami dan bikin semangat bermain.',
  },
  {
    id: 'tf10',
    statement: 'Minuman bersoda lebih sehat daripada air putih.',
    answer: false,
    explanation: 'Air putih jauh lebih sehat karena tidak mengandung gula berlebih.',
  },
];

export const COOKING_RECIPES: CookingRecipe[] = [
  {
    id: 'salad_buah',
    title: 'Salad Buah Segar',
    subtitle: 'Campurkan buah warna-warni dengan yoghurt lembut!',
    bowlColor: 'from-rose-100 to-amber-50',
    ingredients: ['apel', 'pisang', 'stroberi', 'anggur'],
    requiredIds: ['apel', 'pisang', 'stroberi'],
    hasYogurtStep: true,
    finishTitle: 'Salad Buah Pelangi',
    chefPraise: 'Wow! Hebat! Kamu berhasil membuat salad buah yang lezat dan bergizi!',
  },
  {
    id: 'sandwich_sehat',
    title: 'Sandwich Sayur & Telur',
    subtitle: 'Susun roti gandum, telur, dan sayuran segar!',
    bowlColor: 'from-amber-100 to-emerald-50',
    ingredients: ['roti', 'telur', 'tomat', 'bayam'],
    requiredIds: ['roti', 'telur', 'tomat'],
    hasYogurtStep: false,
    finishTitle: 'Sandwich Juara Chef Cici',
    chefPraise: 'Keren sekali! Sandwich sayur dan telurmu penuh protein dan vitamin!',
  },
  {
    id: 'sup_sayuran',
    title: 'Sup Sayuran Hangat',
    subtitle: 'Masukkan wortel, brokoli, tomat, dan bayam ke panci sup!',
    bowlColor: 'from-emerald-100 to-orange-50',
    ingredients: ['wortel', 'brokoli', 'tomat', 'bayam'],
    requiredIds: ['wortel', 'brokoli', 'tomat'],
    hasYogurtStep: false,
    finishTitle: 'Sup Sayur Warna-Warni',
    chefPraise: 'Harum dan lezat! Sup sayuran hangat membuat tubuhmu sehat dan kuat!',
  },
  {
    id: 'sate_buah',
    title: 'Sate Buah Pelangi',
    subtitle: 'Susun potongan apel, semangka, pisang, dan anggur!',
    bowlColor: 'from-pink-100 to-yellow-50',
    ingredients: ['apel', 'semangka', 'pisang', 'anggur'],
    requiredIds: ['apel', 'semangka', 'pisang'],
    hasYogurtStep: true,
    finishTitle: 'Sate Buah Ceria',
    chefPraise: 'Cantik sekali! Sate buah pelangimu manis alami dan penuh vitamin!',
  },
  {
    id: 'nasi_seimbang',
    title: 'Nasi dengan Lauk & Sayuran',
    subtitle: 'Siapkan nasi hangat bersama ikan, telur, dan bayam!',
    bowlColor: 'from-sky-100 to-amber-50',
    ingredients: ['nasi', 'ikan', 'bayam', 'wortel'],
    requiredIds: ['nasi', 'ikan', 'bayam'],
    hasYogurtStep: false,
    finishTitle: 'Menu Nasi Sehat Lengkap',
    chefPraise: 'Sempurna! Kamu sudah pandai menyiapkan makanan lengkap bergizi seimbang!',
  },
];

export const PUZZLE_TEMPLATES: PuzzleTemplate[] = [
  {
    id: 'buah_segar',
    title: 'Keranjang Buah Segar',
    imageUrl: '/src/assets/images/puzzle_buah_segar_1797406695026.jpg',
    description: 'Susun potongan gambar keranjang buah yang penuh warna!',
  },
  {
    id: 'kebun_sayur',
    title: 'Kebun Sayur Ceria',
    imageUrl: '/src/assets/images/puzzle_kebun_sayur_1797406698392.jpg',
    description: 'Susun gambar kebun wortel, brokoli, bayam, dan tomat!',
  },
  {
    id: 'sarapan_sehat',
    title: 'Piring Sarapan Sehat',
    imageUrl: '/src/assets/images/puzzle_sarapan_sehat_1797406699417.jpg',
    description: 'Lengkapi gambar piring makan sehat bersama air putih!',
  },
];

export const INDIVIDUAL_GAME_CARDS: {
  id: IndividualGameId;
  title: string;
  shortDesc: string;
  colorClass: string;
  badgeEmoji: string;
}[] = [
  {
    id: 'tebak_gambar',
    title: '1. Tebak Gambar Makanan',
    shortDesc: 'Lihat gambar makanan dan pilih nama yang tepat!',
    colorClass: 'bg-rose-50 border-rose-200 hover:border-rose-400',
    badgeEmoji: '🍎',
  },
  {
    id: 'pilih_sehat',
    title: '2. Pilih Makanan Sehat',
    shortDesc: 'Cari semua makanan yang baik untuk tubuh kita!',
    colorClass: 'bg-emerald-50 border-emerald-200 hover:border-emerald-400',
    badgeEmoji: '🥦',
  },
  {
    id: 'kelompok_makanan',
    title: '3. Kelompokkan Makanan',
    shortDesc: 'Tarik buah, sayur, dan protein ke keranjang yang tepat!',
    colorClass: 'bg-amber-50 border-amber-200 hover:border-amber-400',
    badgeEmoji: '🧺',
  },
  {
    id: 'susun_piring',
    title: '4. Susun Piring Makan Sehat',
    shortDesc: 'Rancang menu makan seimbang lengkap dengan air putih!',
    colorClass: 'bg-sky-50 border-sky-200 hover:border-sky-400',
    badgeEmoji: '🍽️',
  },
  {
    id: 'puzzle',
    title: '5. Puzzle Makanan Sehat',
    shortDesc: 'Susun potongan gambar buah, sayur, dan makanan sehat!',
    colorClass: 'bg-violet-50 border-violet-200 hover:border-violet-400',
    badgeEmoji: '🧩',
  },
  {
    id: 'memasak',
    title: '6. Memasak Bersama Chef Cici',
    shortDesc: 'Buat salad buah, sandwich, sup sayur, dan menu sehat!',
    colorClass: 'bg-orange-50 border-orange-200 hover:border-orange-400',
    badgeEmoji: '👩‍🍳',
  },
  {
    id: 'benar_salah',
    title: '7. Benar atau Salah',
    shortDesc: 'Tebak pernyataan seru tentang makanan sehat!',
    colorClass: 'bg-teal-50 border-teal-200 hover:border-teal-400',
    badgeEmoji: '✅',
  },
];

export const GROUP_GAME_CARDS: {
  id: GroupGameId;
  title: string;
  shortDesc: string;
  colorClass: string;
  badgeEmoji: string;
}[] = [
  {
    id: 'lomba_keranjang',
    title: '1. Lomba Keranjang Sehat',
    shortDesc: 'Kelompok bergiliran memasukkan makanan ke keranjang yang benar!',
    colorClass: 'bg-emerald-50 border-emerald-200 hover:border-emerald-400',
    badgeEmoji: '🧺',
  },
  {
    id: 'estafet_piring',
    title: '2. Estafet Susun Piring Sehat',
    shortDesc: 'Bekerja sama bergantian memilih makanan untuk piring kelompok!',
    colorClass: 'bg-sky-50 border-sky-200 hover:border-sky-400',
    badgeEmoji: '🍽️',
  },
  {
    id: 'tebak_bersama',
    title: '3. Tebak Makanan Bersama',
    shortDesc: 'Diskusikan petunjuk Chef Cici dan tebak gambar di balik tirai!',
    colorClass: 'bg-amber-50 border-amber-200 hover:border-amber-400',
    badgeEmoji: '🔍',
  },
  {
    id: 'tantangan_chef',
    title: '4. Tantangan Chef Cilik',
    shortDesc: 'Setiap kelompok merancang menu 5 gizi seimbang dan raih peringkat!',
    colorClass: 'bg-rose-50 border-rose-200 hover:border-rose-400',
    badgeEmoji: '👨‍🍳',
  },
];

export const REWARD_BADGES: RewardBadge[] = [
  {
    id: 'bintang_sehat',
    title: 'Bintang Sehat',
    emoji: '⭐',
    description: 'Diperoleh saat mulai bermain dan menjawab benar!',
    requirementText: 'Raih minimal 10 poin',
  },
  {
    id: 'pecinta_buah',
    title: 'Lencana Pecinta Buah',
    emoji: '🍎',
    description: 'Hebat mengenal buah-buahan penuh vitamin!',
    requirementText: 'Selesaikan Tebak Gambar atau Pilih Sehat',
  },
  {
    id: 'sahabat_sayur',
    title: 'Lencana Sahabat Sayur',
    emoji: '🥦',
    description: 'Jago mengelompokkan sayur, buah, dan protein!',
    requirementText: 'Selesaikan Kelompokkan Makanan atau Puzzle',
  },
  {
    id: 'medali_chef_cilik',
    title: 'Medali Chef Cilik',
    emoji: '🥇',
    description: 'Berhasil memasak hidangan sehat bersama Chef Cici!',
    requirementText: 'Selesaikan game Memasak atau Susun Piring',
  },
  {
    id: 'piala_sahabat',
    title: 'Piala Sahabat Makanan Sehat',
    emoji: '🏆',
    description: 'Semangat belajar dan mencapai 71 poin atau lebih!',
    requirementText: 'Capai total 71 poin',
  },
  {
    id: 'master_chef_cilik',
    title: 'Lencana Master Chef Cilik',
    emoji: '👨‍🍳',
    description: 'Penghargaan tertinggi bagi ahli makanan sehat!',
    requirementText: 'Capai 121 poin atau selesaikan semua misi',
  },
];

export const SURPRISE_STICKERS = [
  { id: 'stiker_apel', emoji: '🍎', label: 'Stiker Apel Ceria' },
  { id: 'stiker_brokoli', emoji: '🥦', label: 'Stiker Brokoli Kuat' },
  { id: 'stiker_wortel', emoji: '🥕', label: 'Stiker Wortel Juara' },
  { id: 'stiker_susu', emoji: '🥛', label: 'Stiker Susu Segar' },
  { id: 'stiker_topi', emoji: '👩‍🍳', label: 'Stiker Topi Chef' },
  { id: 'stiker_pelangi', emoji: '🌈', label: 'Stiker Piring Pelangi' },
];

export function getAchievementLevel(points: number): {
  title: string;
  nextTarget: number | null;
  minPoints: number;
} {
  if (points <= 30) {
    return { title: 'Pemula Sehat', nextTarget: 31, minPoints: 0 };
  }
  if (points <= 70) {
    return { title: 'Sahabat Makanan Sehat', nextTarget: 71, minPoints: 31 };
  }
  if (points <= 120) {
    return { title: 'Jagoan Makanan Sehat', nextTarget: 121, minPoints: 71 };
  }
  return { title: 'Master Chef Cilik', nextTarget: null, minPoints: 121 };
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
