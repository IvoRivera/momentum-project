<!-- 
  WHEN: After a task or horizontal slice is finished, but before syncing global state. 
  USE CASE: Evaluating if implemented goals meet the UX/Product standard and adjusting subsequent targets. 
-->
# 03 - Review & Refinement Guidelines (Reflection)

Process for discussing advances and re-targeting phase objectives.

## 1. Outcome Assessment (The "Validation" Pass)
- Compare implementation vs **Validation Metrics** defined in **spec.md**.
- **Performance:** Check start times and bundle sizes if applicable.
- **UX Audit:** Does the feature feel premium? (Glassmorphism, smooth animations).

## 2. Objective Re-targeting
- Based on findings, adjust remaining tasks in the phase plan.
- Promote/Demote priorities [P0] <-> [P1] if technical roadblocks emerge.

## 3. Discussion & Commit
- Present "Advances vs Expectations" to the User.
- **Review Commit:** `git commit -m "docs(review): validation pass [reason] [Human Verified]"`
- The `[Human Verified]` tag confirms the roadmap sync is accurate.

## 4. Project Synchronization (High-Level)
- **[.mydocs/roadmap.md]**: Check off completed high-level items.
- **[.mydocs/project_status.md]**: Update the "Current State" and "Known Issues".
- **[.mydocs/phases/<current-phase>/status.md]**: Final sync for the task/slice.

## 5. Next Slice Preparation
- Propose the next vertical slice based on the review.
- If the current path is blocked, use `grill-me` to pivot.
