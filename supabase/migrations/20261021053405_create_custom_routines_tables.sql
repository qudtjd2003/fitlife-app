/*
# Create custom workouts and meals tables (single-tenant, no auth)

Moves custom routine persistence from browser LocalStorage into the Supabase
database so data survives across devices/browsers.

1. New Tables
- `custom_workouts`: user-created workout routines.
  - id (uuid pk), name (text), sets (int), reps (int), weight_kg (numeric), duration_min (int), calories (int), completed (bool), created_at (timestamptz)
- `custom_meals`: user-created meal entries.
  - id (uuid pk), name (text), category (text: 아침/점심/저녁/간식), calories (int), carbs_g (numeric), protein_g (numeric), fat_g (numeric), created_at (timestamptz)
2. Security
- Enable RLS on both tables.
- Single-tenant (no sign-in): allow anon + authenticated CRUD (data is intentionally shared/public).
*/

CREATE TABLE IF NOT EXISTS custom_workouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sets int NOT NULL DEFAULT 0,
  reps int NOT NULL DEFAULT 0,
  weight_kg numeric NOT NULL DEFAULT 0,
  duration_min int NOT NULL DEFAULT 0,
  calories int NOT NULL DEFAULT 0,
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE custom_workouts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_custom_workouts" ON custom_workouts;
CREATE POLICY "anon_select_custom_workouts" ON custom_workouts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_custom_workouts" ON custom_workouts;
CREATE POLICY "anon_insert_custom_workouts" ON custom_workouts FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_custom_workouts" ON custom_workouts;
CREATE POLICY "anon_update_custom_workouts" ON custom_workouts FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_custom_workouts" ON custom_workouts;
CREATE POLICY "anon_delete_custom_workouts" ON custom_workouts FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS custom_meals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL DEFAULT '아침',
  calories int NOT NULL DEFAULT 0,
  carbs_g numeric NOT NULL DEFAULT 0,
  protein_g numeric NOT NULL DEFAULT 0,
  fat_g numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE custom_meals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_custom_meals" ON custom_meals;
CREATE POLICY "anon_select_custom_meals" ON custom_meals FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_custom_meals" ON custom_meals;
CREATE POLICY "anon_insert_custom_meals" ON custom_meals FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_custom_meals" ON custom_meals;
CREATE POLICY "anon_update_custom_meals" ON custom_meals FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_custom_meals" ON custom_meals;
CREATE POLICY "anon_delete_custom_meals" ON custom_meals FOR DELETE
  TO anon, authenticated USING (true);
