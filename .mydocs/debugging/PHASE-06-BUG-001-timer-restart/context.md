# Bug Context: Timer Restart Failure (BUG-001)

## Problem Identification
- **Symptom:** User cannot start a new timer session after completing or stopping a previous one.
- **Context:** Occurs on both Web and Mobile.
- **Severity:** [P0] Blocker.

## Root Cause Analysis (RCA)
- **Database Constraint:** The `public.sessions` table in Supabase has a `UNIQUE(client_id)` constraint (`unique_active_client`).
- **Conflict:** When `startTimer` attempts to `INSERT` a new session for a returning `client_id`, Supabase returns a 409 Conflict error.
- **Architectural Drift:** The initial schema assumed one session per client for MVP, but the app now supports session history.

## Affected Files
- **Database:** `public.sessions` table schema.
- **State:** `timerStore.ts` (optimistic start logic partially masked the failure but DB sync still fails).

## Decision Record
- **Action:** Drop the hard `UNIQUE` constraint on `client_id`.
- **Optimization:** Implement a partial unique index to allow only one **active** session per client while permitting infinite completed history records.
- **Fix:** Update `timerStore.ts` to ensure `status: 'completed'` is set on stop (previously added).
