# Test Plan: Momentum Laws & Engagement (P6-P7)

Comprehensive verification strategy for gamification, progression, and squad systems.

## 1. Automated Regression Suite (Logic & DB)

### Phase 6: Momentum Laws
- **Strike I Penalty**: Verify 10% banked points loss on 1st pause expiry (1500s focus).
- **Strike II Terminal**: Verify 30% loss and session termination on 2nd pause expiry.
- **Banking Law**: Verify shards increment (+2) and points banking exactly every 25m (1500s).
- **Pause Limits**: Verify pause limit transitions (60s early vs 600s late session).

### Phase 6.5: Stability
- **Auth Migration**: Verify `total_points` and session history transfer from `anon` to `authenticated` user.
- **RLS Check**: Ensure `authenticated` users cannot modify other users' sessions.
- **Upsert Deduplication**: Ensure multiple rapid `startTimer` calls result in only 1 active session.

### Phase 7: Engagement Loop
- **XP Formula**: Verify XP = Minutes * (0.5 if failed, 1.0 if clean).
- **Rank Gating**: 
  - XP 500 + 2 sessions -> Level 3 (Gated at 4).
  - XP 500 + 5 sessions -> Level 4 (Passed Gate).
- **Matchmaking**: 
  - 1st user creates room.
  - 2nd-5th user joins same room.
  - 6th user creates new room.
- **Buffs**: Verify `shieldCharges` starts at 2 if `hat_shield_01` is equipped in `user_assets`.

---

## 2. Manual UX Verification (Human-in-the-Loop)

These tests require observing "Feel", "Timing", and "Visuals".

### T-M1: Momentum Tension (UI)
- **Action**: Bank points (25m) and then trigger a Strike.
- **Observe**: 
  - Does the "Tension" UI show the point loss clearly?
  - Does the screen shake or glow change color (red for strike)?
  - Is the haptic feedback appropriate?

### T-M2: Organic Bot Presence
- **Action**: Start a session alone in a public room. Wait 3-5 mins.
- **Observe**: 
  - Does a Bot join with a realistic animal name?
  - Does the bot's timer start at a non-zero value (e.g., 15:42) to feel "already there"?
  - Does the "Lobby" feel alive or robotic?

### T-M3: Frictionless Resumption
- **Action**: Start session -> Force close app -> Reopen app.
- **Observe**: 
  - Does the timer restore immediately with the correct elapsed time?
  - Is there any "jump" or flicker in the UI?

### T-M4: Rank Gating Feedback
- **Action**: Reach XP threshold for Level 5 but with only 1 session completed.
- **Observe**: 
  - Does the Level Badge show the 🔒 icon?
  - Is there a clear tooltip/message explaining "Consistency Required (4 more sessions)"?

---

## 3. Test Scripts Index
| Script | Purpose |
| :--- | :--- |
| `src/scripts/test_progression.ts` | XP & Gating Math. |
| `src/scripts/chaos_test.ts` | Multi-session deduplication. |
| `src/scripts/test_strikes.ts` | **[NEW]** Penalty & Strike termination logic. |
| `src/scripts/test_matchmaking.ts` | **[NEW]** Room assignment concurrency. |
