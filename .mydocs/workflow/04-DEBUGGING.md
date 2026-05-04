<!-- 
  WHEN: A bug is discovered by a Human or System at any point. 
  USE CASE: Fixing undetected issues, explaining root causes, and ensuring human-verified stability. 
-->
# 04 - Debugging & Human-in-the-Loop Guidelines

Protocol for resolving unexpected issues and maintaining high reliability.

## 1. Bug Identification
- Human discovery triggers this flow immediately.
- Define severity: **[P0]** (Blocker) or **[P1]** (Glitch).
- Log entry in **[.mydocs/BUG_LOG.md]**.

## 2. Root Cause Analysis (RCA)
- **Skill:** Use `diagnose` skill for disciplined reproduction and instrumentation.
- **Explain:** Why did it happen? Why did the system not catch it?
- Identify if **ADR** or **PRD** logic was violated.

## 3. Fix Implementation
- Follow **02 - EXECUTION** rules for the code change.
- **Commit Format:** `fix(scope): concise fix [Human Verified]`
- **Auto-Commit:** When the user confirms a fix, immediately generate a commit with the reasoning.
- **Note:** The `[Human Verified]` tag is mandatory for closing the loop.

## 4. Human Verification
- Human must perform the test described in the fix.
- Provide "Proof of Fix" (Log snippet, Screenshot, or Step-by-step confirmation).

## 5. Prevention
- Ask: "Should we add a new **Validation Metric** to **01-PLANNING** to prevent this forever?"

## 6. Complex Bugs (>1 Iteration)
- **Trigger:** Bug not fixed after 1 full turn or 30+ mins work.
- **Action:** Create directory **[.mydocs/debugging/PHASE-XX-BUG-YYY-description/]**.
- **Contents:**
  - `context.md`: Detailed logs, stack traces, and environment state.
  - `status.md`: Progress tracking and resolution details.
  - `attempts.md`: List of failed fixes and why they didn't work.
- **Commit:** `docs(bug): record context for PHASE-XX-BUG-YYY` (Commit folder before code fix).

## 7. Postponement & Backlog
- **Rule:** If bug is [P1/P2] and fix is high-effort, user may postpone.
- **Status:** Update `BUG_LOG.md` to `POSTPONED`.
- **Sync:** If unresolved at Phase end, move to **[project_status.md]** under Technical Debt.
