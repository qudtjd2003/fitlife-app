/*
# Create health & fitness schema (single-tenant, no auth)

1. New Tables
- `profiles`: single user profile with age, height, weight, and target goal.
  - id (uuid pk), age (int), height (numeric cm), weight (numeric kg), target_goal (text), created_at, updated_at
- `daily_logs`: per-date nutrition and workout tracking entries.
  - id (uuid pk), log_date (date unique), calories_consumed (int), carbs_g (numeric), protein_g (numeric), fat_g (numeric), calories_burned (int), notes (text), created_at, updated_at
2. Security
- Enable RLS on both tables.
- Single-tenant: allow anon + authenticated CRUD on both (data is intentionally shared/public, no sign-in screen).
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  age int NOT NULL,
  height numeric NOT NULL,
  weight numeric NOT NULL,
  target_goal text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_profiles" ON profiles;
CREATE POLICY "anon_select_profiles" ON profiles FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_profiles" ON profiles;
CREATE POLICY "anon_insert_profiles" ON profiles FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_profiles" ON profiles;
CREATE POLICY "anon_update_profiles" ON profiles FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_profiles" ON profiles;
CREATE POLICY "anon_delete_profiles" ON profiles FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS daily_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  log_date date NOT NULL UNIQUE DEFAULT CURRENT_DATE,
  calories_consumed int NOT NULL DEFAULT 0,
  carbs_g numeric NOT NULL DEFAULT 0,
  protein_g numeric NOT NULL DEFAULT 0,
  fat_g numeric NOT NULL DEFAULT 0,
  calories_burned int NOT NULL DEFAULT 0,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE daily_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_daily_logs" ON daily_logs;
CREATE POLICY "anon_select_daily_logs" ON daily_logs FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_daily_logs" ON daily_logs;
CREATE POLICY "anon_insert_daily_logs" ON daily_logs FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_daily_logs" ON daily_logs;
CREATE POLICY "anon_update_daily_logs" ON daily_logs FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_daily_logs" ON daily_logs;
CREATE POLICY "anon_delete_daily_logs" ON daily_logs FOR DELETE
  TO anon, authenticated USING (true);
