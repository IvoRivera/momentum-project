# Phase 4 Specification: Engagement & Identity

## 1. Anonymous Identity (T1)
- **Generator:**
  - English: `[Adjective] [Meme Animal]` (e.g. "Grumpy Cat").
  - Spanish: `[Meme Animal] [Adjective]` (e.g. "Gato Gruñón").
- **Persistence:** Store `anonName` in `authStore` alongside `clientId`.
- **UI:** Show "Hola, [Nombre]" on top of Timer screen for 5s on app open.

## 2. Social & Lobby (T2)
- **Self-Highlight:** Apply border/glow to the user's card in `lobby.tsx`.
- **Bots:**
  - Ensure `bot-sync` Edge Function updates `presence` table.
  - Bots should NOT have bot-like names (use human names or Meme names).
  - Bots status should mimic human (Enfoque/Momentum).

## 3. Momentum Shield (T3)
- **State:** `isPaused`, `shieldExpiry`.
- **Grace Period:** 300 seconds (5m).
- **Points:** 1 point per 60s focus. 
- **Point Visibility:** ONLY in History and Lobby. Never during active focus.
- **Rules:** 1 Shield charge granted per 25m focus. Max 2 charges banked.

## 4. Mobile UX (T4)
- **Thumb Zone:**
  - Move "Lobby" and "History" buttons to bottom bar/row.
  - Profile button to bottom row.
- **Gestures:**
  - Swipe down from top half to close modals/sub-screens.
  - Swipe up on Timer text to open Stats overlay.
- **Haptics:**
  - Light impact on every button press.
  - Success notification on Momentum Reached.
