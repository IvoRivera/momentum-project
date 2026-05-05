# Phase 6.5 Validation Plan (Refined)

## Objective
Finalize "Momentum Laws" stability and data integrity.

## 1. Banking & Shield Law
- [ ] **Test**: Run timer for 25m (25s in TEST_MODE).
- [ ] **Verify**: `totalPoints` += 25. `shieldCharges` += 1 (Max 2).
- [ ] **Edge Case**: Bank with 2 shields. Verify no overflow.

## 2. Strike Law (Chaos Testing)
- [ ] **Strike I**: Pause > 60s (No shields). Verify: -10pts (if banked=0) or -10% banked.
- [ ] **Strike II**: Violate pause limit again. Verify: -30% banked, session stops, Ghost Mode starts.
- [ ] **Shield Rescue**: Violate limit WITH shields. Verify: Shield consumed, NO penalty, NO session stop.

## 3. Ghost Mode
- [ ] **Trigger**: Reach Strike II.
- [ ] **Verify**: Cannot earn points for next 5m (30s in TEST).
- [ ] **UI**: "GHOST MODE" banner visible.

## 4. Auth & Migration
- [ ] **Setup**: Clear DB/Storage. Start as Anon. Bank 25 points.
- [ ] **Signup**: Create account.
- [ ] **Verify**: `profiles` table in DB now shows `total_points: 25`.
- [ ] **Relogin**: Logout -> Login. Verify `totalPoints` restored to 25.

## 5. UI Resilience
- [ ] **Layering**: Open `PauseOverlay` -> Press "Finalizar". Verify confirmation modal is ON TOP.
- [ ] **Visuals**: Check colors shift (Yellow -> Orange -> Red) during pause.
