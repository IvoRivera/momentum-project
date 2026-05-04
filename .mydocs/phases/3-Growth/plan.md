# Phase 3: Growth & Monetization - Plan

## Objective
Convert anonymous usage into a persistent, premium ecosystem without introducing friction.

## Tasks

### T1: Auth Infrastructure [P0]
- **Goal:** Enable Email/Password or Social login as an upgrade to Anonymous `client_id`.
- **Validation:** User logs in -> `sessions` previously marked with `client_id` now associated with `user_id`.
- **Success Criteria:** Zero data loss during transition. Timer continues running during login.

### T2: Persistence & Ghost Stop [P1]
- **Goal:** Prevent "Forgot to stop" drift and handle multi-device sync.
- **Validation:** App in background + 1h inactivity -> Session auto-terminates at `last_heartbeat`.
- **Success Criteria:** Stats reflect actual focus time, not app-open time.

### T3: History & Editorial Stats [P1]
- **Goal:** Premium "Deep Focus" dashboard.
- **Validation:** View showing total Momentum, session counts, and streaks.
- **Success Criteria:** "Premium" feel (Glassmorphism, charts, high-end typography).

### T4: Paywall Integration [P2]
- **Goal:** Implement "7 days / 10 sessions" logic.
- **Validation:** User sees Paywall after 10th session (including Anonymous).
- **Success Criteria:** Clear value prop for Premium (History, stats, private rooms).
