<!-- 
  WHEN: After a task or phase is completed. 
  USE CASE: Maintaining project-wide alignment and closing phases. 
-->
# 03 - Project Synchronization (Maintenance)

Procedures for keeping the high-level documentation in sync with reality.

## 1. Roadmap & Backlog Maintenance
- **Rule:** Every completed task in `status.md` must be checked off in `roadmap.md`.
- **Backlog Sync:** If a task is moved to the backlog (e.g., P2 items), add them to the bottom of `roadmap.md` with the origin phase tagged (e.g., `[Phase 7] Item Name`).

## 2. Project Status Update
- Update **[.mydocs/project_status.md]**:
  - Add newly implemented features to the `🚀 Features` list.
  - Sync `⚠️ Technical Debt` and `Known Bugs`.

## 3. Phase Closure (SUMMARY.md)
Once all tasks are finished, generate the summary in the phase folder:
```markdown
# Phase [N] Summary: [Name]

## Achievements
- [x] High-level wins.

## Key Decisions
- [x] Architectural/Domain choices.

## Unresolved Items (Moved to Backlog)
- [x] List items moved to roadmap.md backlog.

## Final Status
**PASSED** | **PARTIAL**
```

## 4. Automation
- Use `caveman-compress` on the status/spec files if they exceed 2k tokens to keep the phase context lean.
