<!-- 
  WHEN: During the actual coding/implementation process. 
  USE CASE: Executing vertical slices, logging changes, and maintaining version history. 
-->
# 02 - Execution & Tracking Guidelines (Coding & Implementation)

Systematic flow for task execution and atomic logging.

## 1. Task Execution
- Pick next priority task from **[.mydocs/phases/<current-phase>/plan.md]**.
- Verify logic against **[.mydocs/phases/<current-phase>/spec.md]**.
- Implement code changes following established architecture.
- **Rule (Atomic Logic):** No more than 1-2 files per commit. Keep changes focused.
- **Skill:** Use `caveman-commit` to generate ultra-compressed commit messages.

## 2. Atomic Git Commits
- Commit after every functional sub-task or task completion.
- **Mandatory:** Max 2 files per commit. If > 2 files, split into separate logic steps.
- **Automation:** Invoke `caveman-commit` skill for standardized formatting.
- Format: `type(scope): concise description`.
  - `feat`: New functionality.
  - `debt`: Technical debt cleanup.
  - `fix`: Bug fix.
  - `docs`: Documentation update.
- Never batch multiple unrelated features in one commit.

## 3. Modification Log
- Maintain **[.mydocs/phases/<current-phase>/status.md]**.
- For every task finished:
  - List files changed + concise "why".
  - Record verification results (UI screenshots, logs, console output).

## 4. Technical Debt Identification
- If a shortcut is taken, record it immediately in **status.md** and **project_status.md**.

## 5. Verification
- Run build/test to ensure no regressions.
- Cross-reference code with PRD principles.

## 6. Phase Closure (Closure Protocol)
- **Mandatory:** Create **[.mydocs/phases/<current-phase>/SUMMARY.md]** after Phase end.
- **Backlog Sync:** Move all `POSTPONED` or incomplete `[P2]` items from `SUMMARY.md` to **[roadmap.md#Backlog]**.
- Update **[project_status.md]** with new features and refined Technical Debt.
- Update **[roadmap.md]** marking Phase as `DONE`.
