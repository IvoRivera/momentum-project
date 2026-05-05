# ADR 007: Phase 6.5 DB & RLS Hardening

## Status
Accepted

## Context (Origin: Phase 6.5 Validation)
During manual validation of "Momentum Laws", several API failures occurred:
- 400: Missing columns `points_earned` and `label` in `sessions` table.
- 401: RLS policies restricted to `anon`, blocking `authenticated` users.
- 409: `profiles` trigger conflict during re-signup attempts.

## Decision
1. **Schema Update**: Added `points_earned` (INTEGER) and `label` (TEXT) to `public.sessions`.
2. **RLS Expansion**: Updated `sessions`, `profiles`, and `active_bots` policies to include the `authenticated` role.
3. **Trigger Resilience**: Modified `handle_new_user` trigger with `ON CONFLICT (id) DO NOTHING`.
4. **Auth Flow**: Retained email confirmation (user confirmed manually).

## Consequences
- Error-free session lifecycle for both Anon and Registered users.
- Robust data migration path from Local -> DB.
- Future-proof RLS for collaborative features.
