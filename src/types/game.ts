export type FoodCategory =
  | 'buah'
  | 'sayur'
  | 'protein'
  | 'karbohidrat'
  | 'susu_air'
  | 'batasi';

export type Difficulty = 'mudah' | 'sedang' | 'menantang';

export type IndividualGameId =
  | 'tebak_gambar'
  | 'pilih_sehat'
  | 'kelompok_makanan'
  | 'susun_piring'
  | 'puzzle'
  | 'memasak'
  | 'benar_salah';

export type GroupGameId =
  | 'lomba_keranjang'
  | 'estafet_piring'
  | 'tebak_bersama'
  | 'tantangan_chef';

export type AppScreen =
  | 'home'
  | 'kenalan'
  | 'menu_individu'
  | 'menu_kelompok'
  | 'tantangan_chef'
  | 'penghargaan'
  | 'laporan'
  | 'guru'
  | 'play_individu'
  | 'play_kelompok';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  categoryLabel: string;
  isHealthy: boolean;
  benefit: string;
  limitReason?: string;
  clue: string;
  colorBg: string;
  accentColor: string;
}

export interface TrueFalseQuestion {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface CookingRecipe {
  id: string;
  title: string;
  subtitle: string;
  bowlColor: string;
  ingredients: string[];
  requiredIds: string[];
  hasYogurtStep?: boolean;
  finishTitle: string;
  chefPraise: string;
}

export interface PuzzleTemplate {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
}

export interface RewardBadge {
  id: string;
  title: string;
  emoji: string;
  description: string;
  requirementText: string;
}

export interface PlaySessionLog {
  id: string;
  playerOrGroupName: string;
  mode: 'individu' | 'kelompok';
  gameId: string;
  gameTitle: string;
  correctCount: number;
  wrongCount: number;
  pointsEarned: number;
  completed: boolean;
  timestamp: string;
}

export interface GroupTeam {
  id: string;
  name: string;
  colorKey: 'merah' | 'biru' | 'hijau' | 'kuning';
  score: number;
  correctCount: number;
  wrongCount: number;
}

export interface TeacherConfig {
  mode: 'individu' | 'kelompok';
  selectedIndividualGame: IndividualGameId;
  selectedGroupGame: GroupGameId;
  groupCount: number;
  groupNames: string[];
  durationMinutes: number; // 0 = tanpa batas waktu
  difficulty: Difficulty;
}
