# Phase 7 Plan: Engagement Loop

## Vertical Slices

### Task 1: The Side-line (Ghost Mode) [P0]
- [ ] Implement `cooldownExpiry` in `timerStore`.
- [ ] Add `isGhosting` reactive state.
- [ ] Create `GhostOverlay` component with countdown.
- [ ] Update `handleToggle` to respect cooldown.
- **Validation**: Manual fail (Strike II) -> Confirm 5m lockout.

### Task 2: Momentum Streaks [P1]
- [ ] Add `currentStreak` to session state.
- [ ] Implement multiplier logic in `tick` (e.g., +5 pts per consecutive block).
- [ ] Visual indicator of current streak in `pointsStatus` (e.g., `x2`, `x3`).
- **Validation**: Complete two 25m blocks -> Confirm total points = 25 + 30 = 55.

### Task 3: Achievement Infrastructure [P2]
- [ ] Create `badges` table in Supabase.
- [ ] Create `BadgePopUp` component.
- [ ] Logic to check for "Steady Hand" milestone at end of session.
- **Validation**: Sync 3 sessions -> Confirm badge awarded in DB.

## Success Criteria
- Cooldown effectively prevents "Rage Starting" after a failure.
- Multipliers provide a clear incentive to push for the "Next Block".
- User profile shows initial badge progress.
