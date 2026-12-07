import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  age: number;
  height: number;
  weight: number;
  target_goal: string;
  created_at: string;
  updated_at: string;
};

export type DailyLog = {
  id: string;
  log_date: string;
  calories_consumed: number;
  carbs_g: number;
  protein_g: number;
  fat_g: number;
  calories_burned: number;
  notes: string;
  created_at: string;
  updated_at: string;
};

export type TargetGoal = 'lose' | 'maintain' | 'gain';
