# Phase 3: Growth & Monetization - Spec

## 1. Auth Bridge Logic
- **Existing:** `client_id` (UUID) stored in `SecureStore`.
- **New:** `user_id` (UUID from Supabase Auth).
- **Table Change:** `sessions` table should have nullable `user_id`. 
- **Transition:** 
  1. `signIn()` success.
  2. Background job: `UPDATE sessions SET user_id = auth.uid() WHERE client_id = current_client_id`.
  3. `client_id` persists in `SecureStore` to track device context.

## 2. Ghost Stop Protocol (Interaction Heartbeat)
- **Local:** `useTimer` hook tracks `lastInteraction` timestamp (updated on any touch).
- **Background:** `AppState` listener detects transition to `background`.
- **Logic:**
  - If `now - lastInteraction > 60m` AND `AppState == background` for `> 15m` -> Stop Session.
  - Set `ended_at = last_successful_heartbeat`.

## 3. Paywall Logic
- **Trigger A:** `sessions.count() >= 10`.
- **Trigger B:** `now() - first_session.created_at >= 7 days`.
- **Blockers:** 
  - Anonymous users: Redirect to Auth after 10 sessions.
  - Authenticated (Free): Show Paywall for History/Stats.

## 4. UI/UX
- **Auth Overlay:** BottomSheet (non-blocking).
- **History:** `app/history.tsx` using `FlatList` with Glassmorphism cards (similar to Lobby but personal).
