# Phase 6 Summary: The Momentum Laws

High-stakes focus enforcement via loss-aversion mechanics and strict temporal banking.

## 🚀 Features Added
- **Banking Law**: Points stay "Pending" until 25:00 mark. Blocks are 25pts each. 
- **Strike System**: 
  - Dynamic limits: 60s (Early session), 600s (Deep focus > 25m).
  - Penalties: 10% (Strike I) / 30% + Termination (Strike II).
  - 10pt Flat Fee for early failures (prevents tactical resets).
- **Visual Tension**:
  - Timer button shows `🔒 pending / 25`.
  - Pause Overlay displays live `REGRESA EN` countdown + Strike status.
- **System Resilience**:
  - DB Partial Unique Index allows history + single active session.
  - Optimistic start/stop logic.

## 🧠 Key Decisions (ADR-0008)
- **Ghosting State**: Strike II triggers transition to Ghost Mode with 5m Cooldown.
- **Shield Start**: Every session begins with 1 Shield Charge for better early retention.
- **Hard Banking**: No grace for partial blocks. 25:00 is the binary threshold.

## 📈 Bug Resolution
- **BUG-001 (P06-019)**: Restart failure due to UNIQUE constraint. Fixed via Partial Index.
- **Timer Persistence**: Fixed `isPaused` and `elapsed` reset on stop.

## 📋 Remaining Backlog
- [ ] UI implementation for Ghost Mode & Cooldown overlay.
- [ ] Integration of "Focus Streaks" into Banking logic.
- [ ] Sound/Visual cues for imminent Strike (countdown < 10s).
