# ADR 0008: High-Stakes Focus Laws

## Context
Standard gamification often lacks "negative friction" or stakes. To maximize focus for ADHD-brain contexts, "loss aversion" and "binary goals" (Pomodoro) are more effective than linear growth.

## Decision
Implement strict focus "Laws" that punish inconsistency and reward completion of blocks.

1. **The 25m Banking Law**: Points are volatile until a 25m block is finished. This creates a "Goal Gradient Effect" where users focus harder as they approach the 25m mark.
2. **The Strikes System**: Instead of immediate shield consumption, we allow "Short Breaks". Violation of break limits leads to "Strikes" with exponential point penalties.
3. **Terminal Failure**: A 2-strike limit enforces a hard reset on broken focus sessions, preventing "half-focus" lingering.

## Alternatives Considered
- **Linear Decay**: Points leak over time while paused. (Harder to track/understand than discrete strikes).
- **Hard Block**: No pausing at all. (Too punitive for bio-needs).

## Consequences
- Requires complex state handling for `pending` vs `banked` points.
- Requires robust `isPaused` timer logic.
- UI must clearly communicate the "Stakes" to avoid user frustration.
