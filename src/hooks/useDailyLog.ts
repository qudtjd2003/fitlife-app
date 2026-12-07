import { useCallback, useEffect, useState } from 'react';
import { supabase, type DailyLog } from '@/lib/supabase';

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function useDailyLog(date: string = todayStr()) {
  const [log, setLog] = useState<DailyLog | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('log_date', date)
      .maybeSingle();
    if (error) console.error('daily log load', error);
    setLog(data);
    setLoading(false);
  }, [date]);

  useEffect(() => {
    load();
  }, [load]);

  const addMeal = useCallback(
    async (input: { calories: number; carbs: number; protein: number; fat: number }) => {
      const existing = log;
      const payload = {
        log_date: date,
        calories_consumed: (existing?.calories_consumed ?? 0) + input.calories,
        carbs_g: Number(((existing?.carbs_g ?? 0) + input.carbs).toFixed(1)),
        protein_g: Number(((existing?.protein_g ?? 0) + input.protein).toFixed(1)),
        fat_g: Number(((existing?.fat_g ?? 0) + input.fat).toFixed(1)),
        calories_burned: existing?.calories_burned ?? 0,
        notes: existing?.notes ?? '',
      };

      if (existing) {
        const { data, error } = await supabase
          .from('daily_logs')
          .update(payload)
          .eq('id', existing.id)
          .select()
          .maybeSingle();
        if (error) throw error;
        if (data) setLog(data);
        return data;
      }
      const { data, error } = await supabase
        .from('daily_logs')
        .insert(payload)
        .select()
        .maybeSingle();
      if (error) throw error;
      if (data) setLog(data);
      return data;
    },
    [log, date],
  );

  const addWorkout = useCallback(
    async (calories: number) => {
      const existing = log;
      const payload = {
        log_date: date,
        calories_consumed: existing?.calories_consumed ?? 0,
        carbs_g: existing?.carbs_g ?? 0,
        protein_g: existing?.protein_g ?? 0,
        fat_g: existing?.fat_g ?? 0,
        calories_burned: (existing?.calories_burned ?? 0) + calories,
        notes: existing?.notes ?? '',
      };
      if (existing) {
        const { data, error } = await supabase
          .from('daily_logs')
          .update(payload)
          .eq('id', existing.id)
          .select()
          .maybeSingle();
        if (error) throw error;
        if (data) setLog(data);
        return data;
      }
      const { data, error } = await supabase
        .from('daily_logs')
        .insert(payload)
        .select()
        .maybeSingle();
      if (error) throw error;
      if (data) setLog(data);
      return data;
    },
    [log, date],
  );

  const reset = useCallback(async () => {
    if (!log) return;
    const { data, error } = await supabase
      .from('daily_logs')
      .update({
        calories_consumed: 0,
        carbs_g: 0,
        protein_g: 0,
        fat_g: 0,
        calories_burned: 0,
      })
      .eq('id', log.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (data) setLog(data);
  }, [log]);

  return { log, loading, addMeal, addWorkout, reset, reload: load };
}
