# Project Status - Phase 1: MVP Core

## 🧠 MOBILE CHECKPOINT
- **Platform**: Android + Web (as per PRD)
- **Framework**: React Native + Expo (v50+)
- **Navigation**: Expo Router (Stack/Tabs)
- **Offline**: Local timer logic first. Sync to Supabase second.

### 3 Principles Applied:
1. **Zero Friction**: One big button, no login.
2. **Body Doubling**: Shared presence count + bots.
3. **Flow State**: Continuous timer, no stops.

### Anti-Patterns Avoided:
1. **Cognitive Load**: No configuration before starting.
2. **Competition**: No "Leaderboard", only "Follow the rhythm".

---

## 🚀 Advances
- [x] Phase 1 folder structure established.
- [x] Expo project initialized (TypeScript template).
- [x] Documentation organized in `phases/1-MVPcore`.
- [x] Core Timer UI implemented in `App.tsx`.
- [x] Timer state management with Zustand.
- [x] Haptic feedback integrated.
- [x] Supabase project setup (`vtubtdvbmkktzsasxmtf`).
- [x] Architecture documentation created.
- [x] Supabase client configured in app.
- [x] Bot Manager Edge Function (`bot-manager`) + `pg_cron`.
- [x] Anonymous session logging logic (`client_id` persistence).
- [x] Database Schema: `sessions` and `active_bots` tables.

## ⚠️ Technical Debt & Known Bugs
- **Debt**: Hardcoded presence in UI. Needs real count sync.
- **Debt**: No session recovery. Reload = Reset.
- **Bug**: JS `setInterval` drift over long sessions.
- **Risk**: Edge Function cron might fail; needs stale bot cleanup logic.

## 🛑 Blockers or Future Risks
- **Apple Review**: Potential rejection if "simulated users" aren't disclosed or are misleading.
- **Web Scaling**: Supabase Realtime limits for massive presence (Shard needed).

