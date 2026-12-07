/*
# Create inbody_logs table (single-tenant, no auth)

Stores body composition measurements (inbody records) over time so users can
track changes in weight, skeletal muscle mass, and body fat percentage.

1. New Tables
- `inbody_logs`: time-series of body composition measurements.
  - id (uuid pk), measured_date (date, not null), weight_kg (numeric),
    muscle_kg (numeric), body_fat_pct (numeric), note (text),
    created_at (timestamptz)
2. Security
- Enable RLS on `inbody_logs`.
- Single-tenant (no sign-in): allow anon + authenticated full CRUD.
3. Index
- Index on measured_date descending for quick "latest vs previous" lookups.
*/

CREATE TABLE IF NOT EXISTS inbody_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  measured_date date NOT NULL,
  weight_kg numeric NOT NULL DEFAULT 0,
  muscle_kg numeric NOT NULL DEFAULT 0,
  body_fat_pct numeric NOT NULL DEFAULT 0,
  note text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inbody_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_inbody_logs" ON inbody_logs;
CREATE POLICY "anon_select_inbody_logs" ON inbody_logs FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_inbody_logs" ON inbody_logs;
CREATE POLICY "anon_insert_inbody_logs" ON inbody_logs FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_inbody_logs" ON inbody_logs;
CREATE POLICY "anon_update_inbody_logs" ON inbody_logs FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_inbody_logs" ON inbody_logs;
CREATE POLICY "anon_delete_inbody_logs" ON inbody_logs FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_inbody_logs_measured_date ON inbody_logs (measured_date DESC);
