# ADR 0003: Ghost Stop & Interaction Heartbeat

## Context
ADHD users may forget to stop their timers. Leaving a timer running for 24+ hours ruins data accuracy. However, interrupting focus with "Are you still there?" popups is unacceptable.

## Decision
We will implement "Inferred Termination":
1. Track `lastInteraction` (timestamp of last touch/scroll) in the `useTimer` hook.
2. If the app goes to `background` and `now - lastInteraction > 60m`, the session is considered "forgotten".
3. The session is closed automatically using the `last_heartbeat` recorded in Supabase Presence.
4. If the app is in `foreground` but no interaction occurs for `2h`, the timer UI fades (ambient feedback) but does NOT stop.

## Consequences
- **Positive:** Accurate history without focus-breaking modals.
- **Negative:** Slightly more complex timer state management (tracking touches).
