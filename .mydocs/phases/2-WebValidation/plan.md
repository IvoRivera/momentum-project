# Phase 2 Plan: Web Validation & Social Presence

## Goals
- **Real-time Presence**: Implement dynamic **Presence** counting via Supabase, aggregating all active **Focusers** (Real + **Simulated Users**).
- **Lobby Experience**: Build the **Lobby** UI to display active **Sessions**, facilitating **Body Doubling** through the "Join" mechanic.
- **Web Momentum**: Deploy to Vercel and implement Dynamic **Session** Titles (FR8) to sustain **Momentum** on desktop.
- **Simulated User Polish**: Refine **Simulated User** behavior in Edge Functions with organic "Deep Work" pauses (1-10m).

## Tasks & Priorities
1. **[P0] Web Deployment (Vercel)**: Stabilize the web build and verify public accessibility.
2. **[P0] Session Resilience**: Restore **Sessions** on reload and fix **Timer** drift (critical debt).
3. **[P1] Presence Engine**: Develop `usePresence` hook to sync Realtime state with the `active_bots` database.
4. **[P1] Global Lobby**: Create the entry point where users discover other **Focusers** and join **Sessions**.
5. **[P2] Dynamic Tab Title**: Real-time **Timer** feedback in the browser tab.
6. **[P2] Growth Telemetry**: Instrument KPI tracking (Activation, Engagement).
7. **[P2] Bot Manager v2**: Deploy organic behavioral logic for **Simulated Users**.

## Technical Focus
- Supabase Realtime Channels & Presence.
- Cross-platform navigation (Lobby <-> Timer).
- Persistence of anonymous `client_id` for **Session** recovery.
