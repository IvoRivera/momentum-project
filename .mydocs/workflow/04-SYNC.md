<!-- 
  WHEN: After review/refinement is settled. 
  USE CASE: Updating the high-level project narrative and roadmap for long-term tracking. 
-->
# 04 - Sync Guidelines (Project State & Roadmap)

**PREREQUISITE:** All tasks must pass **03 - REVIEW** before syncing.

Maintaining the high-level project narrative and alignment.

## 1. Roadmap & PRD Sync
- **[.mydocs/roadmap.md]**: Update checkboxes `[x]` for high-level progress.
- **[mometum-app-PRD.md]**: Update "Technical Architecture" if new core logic (Singletons, Bots, etc) implemented.

## 2. Project Status Sync
- **[.mydocs/project_status.md]**: Update after each task or iteration.
- Move items from **Technical Debt** to **Features** as they are resolved.
- Maintain accurate **Known Bugs** list.

## 3. Phase Integrity
- **[.mydocs/phases/<current-phase>/status.md]**: Sync with implementation reality.
- **[.mydocs/phases/<current-phase>/SUMMARY.md]**: Generate upon phase completion.

## 4. Final Reporting
- Always report:
  - 1. Files modified.
  - 2. Git commit hashes/messages.
  - 3. Next steps.
