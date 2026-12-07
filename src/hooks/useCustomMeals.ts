import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { CustomMeal, MealCategory } from '@/lib/customRoutines';

type InsertInput = Omit<CustomMeal, 'id'>;

export function useCustomMeals() {
  const [meals, setMeals] = useState<CustomMeal[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('custom_meals')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error('custom_meals load', error);
    }
    const mapped: CustomMeal[] = (data ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      category: r.category as MealCategory,
      calories: r.calories,
      carbs: Number(r.carbs_g),
      protein: Number(r.protein_g),
      fat: Number(r.fat_g),
    }));
    setMeals(mapped);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    async (input: InsertInput): Promise<CustomMeal | null> => {
      const { data, error } = await supabase
        .from('custom_meals')
        .insert({
          name: input.name,
          category: input.category,
          calories: input.calories,
          carbs_g: input.carbs,
          protein_g: input.protein,
          fat_g: input.fat,
        })
        .select()
        .maybeSingle();
      if (error) {
        console.error('custom_meals insert', error);
        return null;
      }
      if (!data) return null;
      const mapped: CustomMeal = {
        id: data.id,
        name: data.name,
        category: data.category as MealCategory,
        calories: data.calories,
        carbs: Number(data.carbs_g),
        protein: Number(data.protein_g),
        fat: Number(data.fat_g),
      };
      setMeals((prev) => [mapped, ...prev]);
      return mapped;
    },
    [],
  );

  const remove = useCallback(async (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
    await supabase.from('custom_meals').delete().eq('id', id);
  }, []);

  const byCategory = useCallback(
    (cat: MealCategory) => meals.filter((m) => m.category === cat),
    [meals],
  );

  return { meals, loading, add, remove, byCategory, reload: load };
}
