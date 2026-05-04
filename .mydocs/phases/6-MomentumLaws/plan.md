# Phase 6: The Momentum Laws - Plan

## Objective
Implement strict Pomodoro-based focus laws to maximize pressure and focus retention.

## Tasks
### 1. The Banking Law [P0]
- [ ] Implement 25-minute "Pending -> Banked" logic.
- [ ] Logic: Only full 25m blocks added to `totalPoints`.
- [ ] UI: "Progress to Bank" visualization on main timer.

### 2. High-Stakes Pausing [P0]
- [ ] Dynamic Pause Expiry:
  - Focus < 25m: 60s limit.
  - Focus > 25m: 10m limit.
- [ ] Delayed Shield Consumption: Shield only spent if limit exceeded.
- [ ] Fail System: 
  - 1st Fail: 10% session loss or min-fee.
  - 2nd Fail: 30% session loss + Auto-Terminate.

### 3. Visual Tension [P1]
- [ ] Pending points with "Lock" icon.
- [ ] "Shield Expiry" countdown in Pause Overlay.
- [ ] "Strikes" indicator (X / XX) on screen.

## Validation Metrics
- **Retention**: Increase in sessions reaching 25m mark.
- **Urgency**: Average pause duration < 2 minutes.
- **Stakes**: User reported increase in focus pressure (Qualitative).
