/*
# Create tour_signups table (notify-me list for the 2027 tour)

1. New Tables
- `tour_signups`
  - `id` (uuid, primary key, auto-generated)
  - `email` (text, not null, unique — the fan's email address)
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `tour_signups`.
- This site has no sign-in, so policies target `anon` and `authenticated`.
- Only INSERT is allowed: visitors can join the list, but nobody can read,
  change, or delete signups through the public site (a select policy is
  deliberately NOT added, since the list is private).
- Grant INSERT on `tour_signups` to `anon` + `authenticated` so the Data API
  can accept submissions; no other verbs are granted.
*/

CREATE TABLE IF NOT EXISTS tour_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE tour_signups ENABLE ROW LEVEL SECURITY;

GRANT INSERT (email) ON tour_signups TO anon, authenticated;

DROP POLICY IF EXISTS "anyone can join the notify list" ON tour_signups;
CREATE POLICY "anyone can join the notify list"
ON tour_signups FOR INSERT
TO anon, authenticated
WITH CHECK (true);
