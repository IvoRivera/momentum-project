# Phase 7 Spec: Engagement Loop (Badges & Streaks)

## Core Objective
Establish a long-term retention loop by rewarding consistency and penalizing toxicity through "Ghost Mode" and Achievement mechanics.

## Technical Requirements

### 1. Ghost Mode & Cooldown
- **State**: Add `cooldownExpiry` (timestamp) and `isGhosting` to `timerStore`.
- **Logic**: 
  - On `Strike II` fail: Set `cooldownExpiry = now + 5m`. Set `isGhosting = true`.
  - While `now < cooldownExpiry`: `startTimer` button is disabled/shows countdown.
- **UI**: 
  - Ghost Overlay: Gray-scale version of the timer screen or semi-transparent overlay indicating "In Cooldown".
  - Presence: Ghost users show up in Lobby with a "Ghost" icon (👻) instead of the standard dot.

### 2. Focus Streaks
- **Concept**: Consecutive 25m blocks without stopping.
- **Logic**:
  - `currentStreak`: Increments every time 25m is banked.
  - Reset: Resets to 0 if the user stops the timer or fails.
- **Reward**: Bonus points multiplier or flat bonus (e.g., 2nd block = 30 pts, 3rd = 35 pts).

### 3. Achievement System (Badges)
- **Concept**: One-time or recurring milestone badges.
- **Tier 1 (Consistency)**: "Steady Hand" (3 blocks in one day).
- **Tier 2 (Endurance)**: "Deep Diver" (2 hours straight).
- **Tier 3 (Social)**: "Lobby Legend" (Focused with 10+ others).
- **Storage**: New `badges` table in Supabase.

## Validation Metrics
- **Cooldown**: `startTimer` must return `false` or block until expiry.
- **Streaks**: Points awarded must match the multiplier logic in `tick`.
- **Persistence**: Ghost state must survive app reload if cooldown is active.
