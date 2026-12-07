export type CustomWorkout = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number; // kg, 0 if time-based
  duration: number; // minutes, 0 if weight-based
  calories: number;
  completed: boolean;
};

export type MealCategory = '아침' | '점심' | '저녁' | '간식';

export type CustomMeal = {
  id: string;
  name: string;
  category: MealCategory;
  calories: number;
  carbs: number;
  protein: number;
  fat: number;
};

export const MEAL_CATEGORIES: MealCategory[] = ['아침', '점심', '저녁', '간식'];
