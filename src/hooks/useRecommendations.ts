import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type {
  WorkoutCategory,
  WorkoutItem,
  MealCategory,
  MealItem,
} from '@/lib/recommendations';

export function useRecommendations() {
  const [workouts, setWorkouts] = useState<WorkoutItem[]>([]);
  const [meals, setMeals] = useState<MealItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const [wRes, mRes] = await Promise.all([
      supabase.from('recommended_workouts').select('*').order('sort_order', { ascending: true }),
      supabase.from('recommended_meals').select('*').order('sort_order', { ascending: true }),
    ]);
    if (wRes.error) console.error('recommended_workouts load', wRes.error);
    if (mRes.error) console.error('recommended_meals load', mRes.error);

    const mappedWorkouts: WorkoutItem[] = (wRes.data ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category as WorkoutCategory,
      duration: r.duration_min,
      calories: r.calories,
      difficulty: r.difficulty,
      bodyTarget: r.body_target,
      icon: r.icon,
      description: r.description,
    }));
    const mappedMeals: MealItem[] = (mRes.data ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category as MealCategory,
      mealType: r.meal_type,
      calories: r.calories,
      carbs: Number(r.carbs_g),
      protein: Number(r.protein_g),
      fat: Number(r.fat_g),
      recipe: r.recipe,
    }));

    setWorkouts(mappedWorkouts);
    setMeals(mappedMeals);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { workouts, meals, loading, reload: load };
}
