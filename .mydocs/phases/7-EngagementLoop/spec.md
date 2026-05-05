# Phase 7: Engagement Loop - Technical Spec

## 1. Squad Infrastructure (The Room System)
### Database Schema
- **Table: `rooms`**
  - `id`: UUID (Primary Key)
  - `short_code`: TEXT (Unique, 6 chars for sharing)
  - `type`: TEXT (default: 'public', options: ['public', 'private'])
  - `created_at`: TIMESTAMP
- **Table: `sessions` (Update)**
  - `room_id`: UUID (Foreign Key to `rooms.id`)

### Matchmaking Logic (P0)
1. User clicks **START**.
2. Query `rooms` with `type = 'public'`.
3. Filter rooms using `active_sessions` count (via Realtime or SQL query).
4. IF room with space (< 5) exists -> JOIN.
5. ELSE -> CREATE new public room -> JOIN.

## 2. Human-Bot Behavior (P1)
### Bot Manager Update
- Bots now belong to a `room_id`.
- If a room has < 3 humans and is empty of bots -> Add 1 bot.
- **Heartbeat**: Edge Function periodically (every 5m) checks rooms.
- **Organic Pause**: 10% chance for bot to pause for 1-2 mins.
- **Exit**: Bots exit after 3-5 hours or if no humans left in room.

## 3. XP & Rank Core (P1)
### Profile Schema Evolution
- **Table: `profiles`**
  - `total_xp`: INTEGER (Total cumulative XP)
  - `shards`: INTEGER (Free currency)
  - `gems`: INTEGER (Premium currency)
  - `completed_sessions`: INTEGER (Consistency counter for rank gating)
- **Rank Gating Logic**:
  - Level Up check: `XP >= threshold AND completed_sessions >= gate_requirement`.
  - Gate Example: Level 10 requires 10 successful sessions.

### Earning Logic
- **XP**: 1m focus = 1 XP.
- **Strike Multiplier**: If `sessionFails > 0` during session -> session XP is multiplied by `0.5` on end.
- **Shards**:
  - Banked Block (25m): +2 Shards.
  - Level Up: +50 Shards.

## 4. Human-Bot v2 (P1)
- **Join Delay**: If room has 1 human -> Trigger Bot Join event in Edge Function with 180s-300s delay.
- **Fake Timer**: Bots initialize with `startTime = now - random(3m, 5h)`.
- **Consistency**: Bot status and elapsed time must persist in `active_bots` table.

## 5. Economy Infrastructure (P2)
- **Table: `user_assets`**
  - `user_id`: UUID (FK)
  - `asset_id`: TEXT (e.g. 'hat_shield_01')
  - `equipped`: BOOLEAN
- **Buff Logic (Preview)**:
  - Frontend checks `equipped` assets to modify `timerStore` initial state (e.g., `initialShields = 2`).

## Validation Metrics
- **Matchmaking**: User never alone for > 5 mins (Bot or Human joins).
- **Gating**: XP reach Level 10 but `completed_sessions < 10` -> Level remains 9 with "Consistency required" message.
