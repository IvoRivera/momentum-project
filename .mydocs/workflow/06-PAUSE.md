<!-- 
  WHEN: User says "Pause", "See you later", or "Session end".
  USE CASE: Preserving state for the next AI agent.
-->
# 06 - Pause Guidelines (Handover)

Systematic process for closing a session and ensuring no context is lost.

## 1. State Snapshot
- Update **[.mydocs/phases/<current-phase>/status.md]**.
- Ensure all finished tasks are checked `[x]`.
- Record any pending lint errors or half-finished logic.

## 2. Generate Checkpoint
- Create **[.mydocs/phases/<current-phase>/CHECKPOINT.md]**.
- **Contents:**
  - **Objective:** What were we trying to achieve in the last 5 turns?
  - **Status:** Where exactly did we stop?
  - **The Next 3 Steps:** Explicit list for the next agent.
  - **Gotchas:** Any "weird" behavior or logic decisions not yet in ADR.

## 3. Git Sync
- Commit all changes (Atomic Rule applies).
- Commit the `CHECKPOINT.md`.
- Format: `docs(handover): checkpoint for Phase <N> [Human Verified]`

## 4. Final Summary
- Report to User: "State saved in CHECKPOINT.md. Ready to resume."
