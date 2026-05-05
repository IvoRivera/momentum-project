# Phase 7 Plan: Squad Infrastructure & XP Core

## Vertical Slices

### Task 1: Squad Matchmaking (P0)
- **Goal**: Group users into rooms of max 5.
- **Scope**: DB `rooms` table, `room_id` in `sessions`, `timerStore` logic.
- **Validation**: Start session -> Verify `room_id` assigned in DB.

### Task 2: XP & Rank Logic (P1)
- **Goal**: Core progression and level gating.
- **Scope**: Profile updates, XP calculation, Rank gating (Level check + consistency).
- **Validation**: Complete session -> Verify XP grant. Check level gating logic.

### Task 3: Human-Bot v2 (P1)
- **Goal**: Social presence in rooms.
- **Scope**: `bot-manager` Edge Function update (room occupancy, delays, random timers).
- **Validation**: Confirm bot joins room with 1 human within delay window.

### Task 4: Economy Infrastructure (P2)
- **Goal**: Asset ownership and Buffs.
- **Scope**: `user_assets` table, `shards` economy, initial state Buff logic.
- **Validation**: Bank block -> Verify shards. Equip asset -> Verify timer buff.

## Success Criteria
- Users are never "orphaned" in an empty global lobby.
- XP provides meaningful progression feedback.
- Infrastructure supports "Buffs" for Phase 8 Shop.
