# Phase 6.5 Plan: System Validation & Chaos Testing

## Objective
Verify all core mechanics from Phase 1-6 are robust and match current ADRs before adding new Engagement Loop features.

## Validation Steps

### 1. The Banking Law (Hard Stakes)
- **Action**: Start session. Wait or mock timer to 24m 50s.
- **Action**: Stop timer at 24m 59s.
- **Expected**: `bankedPoints` = 0. `totalPoints` unchanged.
- **Action**: Start session. Wait to 25m 01s.
- **Expected**: `bankedPoints` = 25. `points` reset to 0. `shieldCharges` +1.

### 2. The Strike System (Pause Discipline)
- **Action**: Start session. Pause immediately (< 25m focus).
- **Action**: Wait 61 seconds.
- **Expected**: Strike I notification. -10 points flat fee (since banked=0).
- **Action**: Pause again. Wait 61 seconds.
- **Expected**: Strike II -> Session Terminated. -30% (of current banked).

### 3. Session Resilience (State Sync)
- **Action**: Start session. Close tab/browser. Reopen.
- **Expected**: Timer restores `startTime` and `points`.
- **Action**: Open two tabs with same client.
- **Expected**: Presence count = 1 (Deduplicated). Both tabs sync state.

### 4. Auth Transition (Identity)
- **Action**: Create session as Anon.
- **Action**: Sign up / Log in with Email.
- **Expected**: Session history migrated to new User ID.

### 5. Shield Logic (Safety Net)
- **Action**: Pause session. 
- **Expected**: Countdown starts at 60s (Early) or 600s (Late).
- **Action**: Wait for countdown to hit 0.
- **Expected**: If Shield > 0, Shield consumed, countdown resets. No Strike.

## Success Criteria
- 100% adherence to Momentum Laws in all edge cases.
- No UI glitches during Strike transitions.
- DB records accurately reflect "completed" status on all stops.
