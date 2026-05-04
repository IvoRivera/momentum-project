# ADR 0004: Momentum Shield (Gamified Pause)

## Context
Standard pause buttons break focus flow. Users need a way to take short breaks (restroom, water) without losing their "Momentum" streak, but without making "Pause" a default state.

## Decision
Implement a "Momentum Shield" system.

- **Grace Period:** 5 minutes (300s).
- **Behavior:**
  - Timer stops locally but `status` in DB remains `active` (or `paused` if we add it).
  - A 5-minute countdown starts.
  - If user resumes before 0:00 -> Momentum state preserved.
  - If user fails -> Session auto-stops (Ghost Stop).
- **Resource Management:** 
  - Shield is a limited resource. 
  - Earn 1 "Shield Charge" per 25 minutes of continuous focus.
  - Limit: 2 charges max.

## Alternatives Considered
- **Standard Pause:** Too easy to forget and leave running for hours.
- **No Pause:** Too punitive for natural human needs.

## Consequences
- Requires new state `shieldCharges` in `timerStore`.
- Requires visual countdown UI during pause state.
- Increases session complexity.
