<!-- 
  WHEN: A bug is discovered and can be fixed within the current turn.
  USE CASE: Instant patches, UI glitches, or logic errors with clear root causes.
-->
# 04 - Fresh Bugs (Instant Fixes)

Guidelines for rapid bug resolution using current session context.

## 1. Fast-Track Discovery
- Triggered by user feedback or immediate error observation.
- **Rule:** If the fix is obvious and requires < 15 mins, use this flow.
- **Severity:** Usually [P1] or [P2], but can be [P0] if resolution is instant.

## 2. Context-Driven RCA
- Leverage `current_problems` and tool outputs (logs, terminal).
- No separate directory required.
- Explain the fix concisely in the response.

## 3. Immediate Implementation
- Apply fix using standard **02 - EXECUTION** tools.
- **Commit Format:** `fix(scope): concise fix [Human Verified]`
- **Auto-Commit:** Once user says "fixed" or "working", commit immediately.

## 4. Central Logging
- **Mandatory:** Add a new entry to **[.mydocs/BUG_LOG.md]**.
- If the bug originated in the current phase, prefix the ID with `PXX-`.
- Status: `FIXED`.

## 5. Promotion to Complex
- **Trigger:** If the fix fails twice or takes > 15 mins, IMMEDIATELY stop and follow **05 - COMPLEX BUGS**.
