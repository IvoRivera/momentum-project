# Momentum App - Technical Spec

## Stack
- **Frontend**: React Native, Expo, Expo Router (Web + Android).
- **Backend**: Supabase (Postgres, Realtime).
- **Hosting**: Vercel (Web), Play Store (Android).

## Architecture
- **Auth**: LocalStorage / Device ID for MVP. No DB user record until paywall conversion. Use unique `client_id` generated on first launch.
- **State Management**: Zustand / Context API (TBD).
- **Realtime**: Supabase Realtime Presence. Clients sync `client_id`. UI handles `Total = Real + Simulated`.
- **Bot Engine**: Simple client-side randomizer. 
  - **Naming**: `[Adjective] + [Meme Animal]` (EN/ES). 
  - **Animals**: Capybara, Duck, Awawa, Awebo, Racoon, etc. 
  - **Examples**: "Capybara de combate", "Focused Duck", "Awebo supremo".
  - **Implementation**: Supabase Edge Function (Bot Manager). Runs on schedule to update a `active_bots` state in Realtime channel. Ensures shared reality for all users.
  - **Population**: 
    - If Users = 0: Spawn 1-2 bots.
    - If Users > 1: Max 3 bots total.
  - **Scaling (Future)**: "Shard" the lobby into virtual rooms (max 5-10 occupants) to maintain intimacy and avoid competitive clutter.
  - **Drift/Break**: After 25m continuous focus, bot has 30% chance to pause for 1-10m (simulates break).






- **Lobby**: Public-by-default global channel. Users broadcast `client_id` + `elapsed_seconds` + `alias`. Bots injected into this list. No PII shared.


## Data Model (Draft)
### `sessions`
- `id` (uuid)
- `user_id` (uuid, nullable/anon)
- `started_at` (timestamp)
- `ended_at` (timestamp)
- `status` (active, completed)
- `duration_seconds` (int)

## Offline / Flow
- App must load instantly. Timer starts locally.
- **Timer Behavior**: Counts UP from 0:00. At 5:00 (Base Time), UI shifts color/state but timer continues without interruption.
- **Sync**: Session data sent to Supabase `sessions` table on start, heartbeat (every 60s), and completion.

- **Trial Logic**: Client checks `sessions` count and first session date via Supabase on launch to trigger paywall.

