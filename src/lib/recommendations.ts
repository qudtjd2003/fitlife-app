import type { Profile, TargetGoal } from './supabase';

// ── Targets ──────────────────────────────────────────────

export function calcTargets(profile: Profile): {
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
} {
  const bmr = Math.round(10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5);
  const tdee = Math.round(bmr * 1.4);
  let calories = tdee;
  if (profile.target_goal === 'lose') calories = tdee - 400;
  if (profile.target_goal === 'gain') calories = tdee + 300;
  const carbs = Math.round((calories * 0.45) / 4);
  const protein = Math.round((calories * 0.3) / 4);
  const fat = Math.round((calories * 0.25) / 9);
  return { calories, carbs, protein, fat };
}

export const GOAL_LABELS: Record<TargetGoal, string> = {
  lose: '체중 감량',
  maintain: '체중 유지',
  gain: '근육량 증가',
};

// ── Workouts ─────────────────────────────────────────────

export type Difficulty = '초급' | '중급' | '상급';
export type BodyTarget = '전신' | '상체' | '하체' | '복근' | '코어' | '유연성';

export type WorkoutCategory = 'diet' | 'strength' | 'stamina' | 'stretch';

export type WorkoutItem = {
  id: string;
  name: string;
  category: WorkoutCategory;
  duration: number; // minutes
  calories: number;
  difficulty: Difficulty;
  bodyTarget: BodyTarget;
  icon: string;
  description: string;
};

export const WORKOUT_CATEGORY_LABELS: Record<WorkoutCategory, string> = {
  diet: '다이어트',
  strength: '근력 향상',
  stamina: '체력 증진',
  stretch: '자세 교정',
};

// ── Meals ────────────────────────────────────────────────

export type MealCategory = 'lose' | 'gain' | 'balance' | 'quick' | 'vegan';

export type MealItem = {
  id: string;
  name: string;
  category: MealCategory;
  mealType: '아침' | '점심' | '저녁' | '간식';
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
  recipe: string;
};

export const MEAL_CATEGORY_LABELS: Record<MealCategory, string> = {
  lose: '체중 감량식',
  gain: '근육 증가식',
  balance: '균형 건강식',
  quick: '간편 조합식',
  vegan: '채식/비건',
};

export const GOAL_TO_WORKOUT_CAT: Record<TargetGoal, WorkoutCategory> = {
  lose: 'diet',
  maintain: 'stamina',
  gain: 'strength',
};

export const GOAL_TO_MEAL_CAT: Record<TargetGoal, MealCategory> = {
  lose: 'lose',
  maintain: 'balance',
  gain: 'gain',
};

// ── Filters ──────────────────────────────────────────────

export const WORKOUT_QUICK_FILTERS: { label: string; test: (w: WorkoutItem) => boolean }[] = [
  { label: '15분 이내', test: (w) => w.duration <= 15 },
  { label: '초급만', test: (w) => w.difficulty === '초급' },
  { label: '상체', test: (w) => w.bodyTarget === '상체' },
  { label: '하체', test: (w) => w.bodyTarget === '하체' },
  { label: '복근/코어', test: (w) => w.bodyTarget === '복근' || w.bodyTarget === '코어' },
];

export const MEAL_QUICK_FILTERS: { label: string; test: (m: MealItem) => boolean }[] = [
  { label: '간편/편의점', test: (m) => m.category === 'quick' },
  { label: '300kcal 이하', test: (m) => m.calories <= 300 },
  { label: '고단백 (30g+)', test: (m) => m.protein >= 30 },
  { label: '아침', test: (m) => m.mealType === '아침' },
  { label: '저녁', test: (m) => m.mealType === '저녁' },
];
