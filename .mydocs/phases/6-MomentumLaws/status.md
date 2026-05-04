# Phase 6 Status: The Momentum Laws

## Task 1: The Banking Law
- [x] State updated with `bankedPoints` and `pendingPoints`.
- [x] Tick logic implements 25m banking.
- [x] UI shows `🔒 pending / 25`.
- **Verification:** Verified logic in `timerStore.ts`.

## Task 2: High-Stakes Pausing
- [x] Dynamic limits (60s / 600s).
- [x] Strike system (10% / 30% penalties).
- [x] Shield protection logic.
- **Verification:** Logic implemented in `tick` fn.

## Task 3: Visual Tension
- [x] Pause Overlay shows countdown.
- [x] Strikes displayed in UI.
- [x] Pending points status in main button.
- **Verification:** Manual UI check on `localhost:8081` (pending).

## Technical Debt / Shortcuts
- `isGhosting` logic simplified to `false` temporarily during Law implementation.
- `remainingPauseTime` calculation in component might need a force-render if store doesn't update while paused.
