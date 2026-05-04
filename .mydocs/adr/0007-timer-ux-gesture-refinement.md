# ADR 0007: Timer UX & Gesture Refinement

## Context
Initial timer implementation relied on a single tap to stop, which is too destructive for focused work (ADHD-context). Pausing was also under-defined in terms of UI feedback and platform-specific behavior (Desktop vs Mobile).

## Decision
Refine the interaction model to provide friction against accidental stops and better feedback during breaks.

### 1. Gesture System (Mobile-First)
- **Tap:** Triggers Pause/Resume.
  - Pausing consumes 1 Momentum Shield charge.
  - If 0 charges, pause is disabled (micro-feedback shown).
- **Long Press (1s):** Triggers Session End.
  - Intentional friction to prevent accidental stopping.
  - Haptic feedback on trigger.

### 2. Desktop Interaction
- **Keyboard:** `Space` for Pause/Resume, `Esc` for Stop.
- **Confirmation:** A "Stop Session?" modal is required on Desktop before final save.

### 3. Pause UI (Momentum Shield)
- Full-screen `BlurView` (Mobile) or Semi-transparent Overlay (Desktop).
- Clear "Resume" action.
- Subtle "Session Stats" (Points earned, current duration) to motivate return.

### 4. Post-Session Flow
- "Momentum Summary" screen.
- User can input a "Focus Tag" (e.g., "Deep Work") before saving.

## Alternatives
- **Double Tap for Stop:** Harder to discover, less natural on mobile than long-press.
- **Separate Buttons:** Clutters the "Editorial" minimalist UI.

## Consequences
- Requires `PauseOverlay` and `EndSummary` components.
- Platform-specific logic branch in `handleToggle`.
- Keyboard event listeners in `index.tsx`.
