<!-- 
  WHEN: After a task or horizontal slice is finished, but before syncing global state. 
  USE CASE: Evaluating if implemented goals meet the UX/Product standard and adjusting subsequent targets. 
-->
# 03 - Review & Refinement Guidelines (Reflection)

Process for discussing advances and re-targeting phase objectives.

## 1. Outcome Assessment
- Compare implementation vs **PRD** principles.
- **Perf Check:** Verify start time < 3s (Web/Android). No feature bloat.
- Ask: "Friction reduced?" or "Presence organic?"

## 2. Objective Re-targeting
- Based on implementation findings, adjust remaining tasks in **plan.md**.
- Promote/Demote priorities [P0] <-> [P1] if technical roadblocks emerge.

## 3. Discussion & Commit
- Present "Advances vs Expectations".
- **Review Commit:** `git commit -m "docs(review): validation pass [reason] [Human Verified]"`
- **Mandatory:** The `[Human Verified]` tag proves roadmap sync accuracy.
- Propose refinements for the next vertical slice.

## 4. Project Synchronization
- **[.mydocs/roadmap.md]**: Update high-level progress checkboxes `[x]`.
- **[mometum-app-PRD.md]**: Update "Technical Architecture" if core logic changed.
- **[.mydocs/project_status.md]**: Update Technical Debt and Known Bugs.
- **[.mydocs/phases/<current-phase>/status.md]**: Sync with implementation reality.

## 5. Final Reporting
- Always report:
  - 1. Files modified.
  - 2. Git commit hashes/messages.
  - 3. Next steps.
