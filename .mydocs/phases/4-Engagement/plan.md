# Phase 4: Engagement & Identity

Focus: Building user identity for anonymous focusers and refining social interaction/gamification.

## 🎯 Objectives
- Implement "Meme Animal" anonymous naming (ES/EN).
- Polish Lobby with self-highlighting and stealth bots.
- Introduce "Momentum Shield" gamified pause.
- Refine Mobile UX (Bottom-heavy + Gestures).

## 📅 Roadmap
- **T1: Anonymous Identity** [P0]
  - Name generator logic.
  - Store in `authStore`.
  - Welcome Banner UI.
- **T2: Lobby & Social Polish** [P0]
  - Self-highlighting logic.
  - Fix bot sync heartbeat.
  - Humanize bot behavior.
- **T3: Momentum Shield (Gamified Pause)** [P1]
  - 5-minute grace period logic.
  - Point banking system (Hidden UI).
- **T4: Mobile-First UX Refinement** [P1]
  - Thumb-zone layout refactor.
  - Gesture-based navigation.
  - Haptic feedback pass.

## 🧪 Validation Metrics
- **T1:** Name generated on first mount (100% success).
- **T2:** Self highlighted in lobby list.
- **T3:** Momentum preserved if resume < 5m.
- **T4:** Reachability score (all primary actions in bottom 30% of screen).
