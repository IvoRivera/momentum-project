# Phase 6 Specification: The Momentum Laws

## 1. Banking Logic (The 25m Law)
- **State Changes:**
  - `pendingPoints`: Points accumulated in current 25m block.
  - `bankedPoints`: Sum of points from completed 25m blocks.
- **Logic:**
  - Every 1500s (25m) focus: `bankedPoints += pendingPoints`, `totalPoints += pendingPoints`, `pendingPoints = 0`.
  - On Stop: If `elapsed % 1500 != 0`, the remainder points in `pendingPoints` are **LOST**.
- **UI:** 
  - Radial progress bar or secondary text: `✦ {pending} / 25 to bank`.
  - Points shown with 🔒 icon until banked.

## 2. Penalty & Failure System (The Strikes Law)
- **Fails Tracking:** `sessionFails` (0, 1, or 2).
- **Limits:**
  - IF `elapsed < 1500s` (25m): Pause limit = 60s.
  - IF `elapsed >= 1500s`: Pause limit = 600s (10m).
- **Triggers:**
  - If `pauseDuration > limit`:
    - IF `shieldCharges > 0`: `shieldCharges--`, `pauseDuration` resets? No, shield buys a "free pass" for that pause? 
    - **Decision:** Shield *prevents* the fail. If no shields, `sessionFails++`.
- **Penalties:**
  - `fails == 1`: `bankedPoints *= 0.9`. IF `bankedPoints == 0`: `totalPoints -= 10` (Min Fee).
  - `fails == 2`: `bankedPoints *= 0.7`, `stopTimer()`.
- **UI:** Show "STRIKE I" or "STRIKE II" in red on pause screen.

## 3. Shield Refinement
- Shield earned every 25m (banked block).
- Shield ONLY consumed if user violates the pause limit.
- Pause itself is "free" as long as it's short.

## 4. Visual Pressure
- **Pause Overlay:**
  - Display large countdown: `REGRESA EN: MM:SS`.
  - Color shift: Becomes more red as countdown nears 0.

## 5. Ghost Mode (Penalty State)
- **Trigger:** Reaching **Strike II**.
- **Cooldown:** 5 Minutes (300s).
- **Behavior:**
  - User can start a timer, but `isGhosting` is true.
  - Points earned: **0**.
  - Banking: **Disabled**.
- **UI:** Show "GHOST MODE" and remaining cooldown in place of the timer or as an overlay.
