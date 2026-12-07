/*
# Tighten access to tour_signups

1. Modified Tables
- `tour_signups`: no schema changes.

2. Security
- Removes the default all-verb privileges (SELECT, UPDATE, DELETE) that anon and
  authenticated inherited on this table, keeping only the column-restricted
  INSERT on `email` that the notify-me form needs.
- Row level security remains enabled with the insert-only policy, so the signup
  list stays fully private: nobody can read, edit, or delete entries through
  the public site.
*/

REVOKE SELECT, UPDATE, DELETE ON tour_signups FROM anon, authenticated;

GRANT INSERT (email) ON tour_signups TO anon, authenticated;
