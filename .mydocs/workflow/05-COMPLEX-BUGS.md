<!-- 
  WHEN: A bug requires deep investigation, multiple attempts, or spans multiple turns.
  USE CASE: Race conditions, database constraints, or architectural failures.
-->
# 05 - Complex Bugs (Deep Investigation)

Guidelines for disciplined debugging of non-trivial issues.

## 1. Documentation First
- **Action:** Create directory **[.mydocs/debugging/PHASE-XX-BUG-YYY-description/]**.
- **PHASE-XX**: Use the phase number where the bug originated.
- **Contents:**
  - `context.md`: Logs, RCA, and environment state.
  - `status.md`: Progress tracking and decision log.
  - `attempts.md`: Record of failed solutions to avoid repeating mistakes.

## 2. Root Cause Analysis (RCA)
- **Skill:** Use `diagnose` skill for instrumentation and reproduction.
- Check against **ADR**s and **PRD** requirements.
- Use **Supabase MCP** or other tools to verify external state (DB, Auth).

## 3. Iterative Implementation
- Record each attempt in `attempts.md`.
- **Commit Context:** `docs(bug): record context for PHASE-XX-BUG-YYY` (Commit folder before code fix).

## 4. Resolution & Auto-Commit
- Once fixed and verified by Human:
- **Commit Format:** `fix(scope): resolve PHASE-XX-BUG-YYY [Human Verified]`
- **Auto-Commit:** Trigger on user confirmation "fixed".

## 5. Central Log Sync
- Update **[.mydocs/BUG_LOG.md]**.
- **Description**: Must link to the debugging folder: `[Description](./debugging/PHASE-XX-BUG-YYY-description/)`.
- **Status**: `FIXED` or `POSTPONED`.

## 6. Project Health
- If unresolved at Phase end, move to **[project_status.md]** under Technical Debt.
- Evaluate if an **ADR** needs update to prevent regression.
