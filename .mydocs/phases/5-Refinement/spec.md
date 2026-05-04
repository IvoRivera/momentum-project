# Phase 5 Specification: Refinement & Scaling

## 1. Timer UX Refinement (T1)
- **Gestures (Mobile):**
  - `onPress`: Toggle Pause/Resume.
  - `onLongPress` (1000ms): Trigger Stop flow.
  - Haptic feedback: `Impact-Medium` on pause/resume, `Notification-Success` on stop trigger.
- **Keyboard (Web):**
  - `Space`: Toggle Pause/Resume.
  - `Escape`: Trigger Stop flow.
- **Stop Logic:**
  - On Web: Show `confirmStop` modal before calling `stopTimer`.
  - On Mobile: Immediate stop after long-press (friction is the hold).

## 2. Pause Overlay (T2)
- **Visuals:** Full-screen `BlurView` (intensity: 80, tint: "dark").
- **Components:**
  - Header: "Momentum Pausado".
  - Stats: Display `elapsed` and `points` (subtle).
  - Main CTA: Large white "RESUMIR" button.
  - Secondary CTA: "Finalizar Sesión" (red text).
- **Shield Constraint:**
  - Pausing consumes 1 `shieldCharges`.
  - If `shieldCharges == 0`, tapping the timer button should NOT pause.

## 3. Session Summary (T3)
- **Trigger:** Occurs after `stopTimer` is resolved.
- **Visuals:** Centered Modal or Full-screen Blur.
- **Inputs:**
  - `Focus Tag`: TextInput for "What did you work on?".
- **Metrics:**
  - Display Final `Time` and `Points`.
- **Action:** "Guardar y Cerrar" dismisses the summary.

## 4. Total Points Sync (T4)
- **Logic:** After `stopTimer`, add session points to `totalPoints`.
- **Sync:** Proactively update Supabase `users.metadata` or dedicated `profiles` table (Upcoming).
