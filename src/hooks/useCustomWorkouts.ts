import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { CustomWorkout } from '@/lib/customRoutines';

type InsertInput = Omit<CustomWorkout, 'id' | 'completed'>;

export function useCustomWorkouts() {
  const [workouts, setWorkouts] = useState<CustomWorkout[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('custom_workouts')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error('custom_workouts load', error);
    }
    const mapped: CustomWorkout[] = (data ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      sets: r.sets,
      reps: r.reps,
      weight: Number(r.weight_kg),
      duration: r.duration_min,
      calories: r.calories,
      completed: r.completed,
    }));
    setWorkouts(mapped);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    async (input: InsertInput): Promise<CustomWorkout | null> => {
      const { data, error } = await supabase
        .from('custom_workouts')
        .insert({
          name: input.name,
          sets: input.sets,
          reps: input.reps,
          weight_kg: input.weight,
          duration_min: input.duration,
          calories: input.calories,
          completed: false,
        })
        .select()
        .maybeSingle();
      if (error) {
        console.error('custom_workouts insert', error);
        return null;
      }
      if (!data) return null;
      const mapped: CustomWorkout = {
        id: data.id,
        name: data.name,
        sets: data.sets,
        reps: data.reps,
        weight: Number(data.weight_kg),
        duration: data.duration_min,
        calories: data.calories,
        completed: data.completed,
      };
      setWorkouts((prev) => [mapped, ...prev]);
      return mapped;
    },
    [],
  );

  const toggleComplete = useCallback(async (id: string) => {
    const target = (await supabase.from('custom_workouts').select('completed').eq('id', id).maybeSingle()).data;
    const next = !target?.completed;
    setWorkouts((prev) => prev.map((w) => (w.id === id ? { ...w, completed: next } : w)));
    await supabase.from('custom_workouts').update({ completed: next }).eq('id', id);
  }, []);

  const remove = useCallback(async (id: string) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
    await supabase.from('custom_workouts').delete().eq('id', id);
  }, []);

  return { workouts, loading, add, toggleComplete, remove, reload: load };
}
