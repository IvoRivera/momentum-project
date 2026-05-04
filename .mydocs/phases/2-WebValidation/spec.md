# Phase 2 Spec: Web Validation & Social Presence

## Stack & Architecture
- **Web Host**: Vercel.
- **Navigation**: Expo Router (Native Stack).
- **Realtime**: Supabase Realtime Channels (Presence).
- **Telemetry**: Supabase `telemetry_events` table (Internal).

## Core Interactions
- **App Launch Flow**: **Timer** First (Direct Entry). PRD "Zero Friction" priority. **Lobby** accessible via secondary navigation.
- **Web Tab Title**: `useEffect` hook to update `document.title` conditionally (Web only) to show elapsed time.

## Data & Sync
- **Real Presence Hook**: `usePresence` connects to a Supabase channel `global-lobby`.
- **Bot Integration**: Client merges Realtime Presence states with rows fetched from `active_bots` table.
- **Analytics**: Basic event tracking (Session Start, Session End, Lobby Viewed).
- **Future Upgrade**: Transition to PostHog/Mixpanel if funnel analysis needs dedicated UI/tooling.

## UI/UX Polish
- Resolve "Timer Recovery" technical debt: Restore elapsed time from Supabase `sessions` if active session exists on mount.
- Fix JS `setInterval` drift using `Date.now()` diffing against `session_start_time`.
