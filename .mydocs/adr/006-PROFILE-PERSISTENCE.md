# ADR 006: User Profile & Point Persistence

## Status
Accepted

## Context
Momentum rewards users with "Total Points" earned across sessions. 
- Anonymous users store points in local storage (`momentum-timer-storage`).
- Registered users must persist points in the database to enable cross-device sync and leaderboards.
- Edge Functions (like `bot-manager`) need CORS headers to work with `localhost` development.

## Decision
1. **Profiles Table**: Create `public.profiles` linked to `auth.users` via trigger.
2. **Persistence**: `timerStore` syncs `totalPoints` with the `profiles` table upon Login and Banking.
3. **CORS**: `bot-manager` updated to allow `localhost:8081` and standard Supabase headers.
4. **Resilience**: `local-` prefix used for session IDs before DB sync to avoid 400 errors during offline/anon usage.

## Consequences
- Points are now durable for registered users.
- Database schema supports future "Leaderboard" features.
- Minor overhead on Banking (1 extra DB call).
