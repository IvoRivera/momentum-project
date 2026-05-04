<!-- 
  WHEN: A bug is discovered by a Human or System at any point. 
  USE CASE: Fixing undetected issues, explaining root causes, and ensuring human-verified stability. 
-->
# 05 - Debugging & Human-in-the-Loop Guidelines

Protocol for resolving unexpected issues and maintaining high reliability.

## 1. Bug Identification
- Human discovery triggers this flow immediately.
- Define severity: **[P0]** (Blocker) or **[P1]** (Glitch).
- Log entry in **[.mydocs/BUG_LOG.md]**.

## 2. Root Cause Analysis (RCA)
- **Explain:** Why did it happen? Why did the system not catch it?
- Identify if **ADR** or **PRD** logic was violated.

## 3. Fix Implementation
- Follow **02 - EXECUTION** rules for the code change.
- Commit format: `fix(scope): concise fix [Human Verified]`
- **Note:** The `[Human Verified]` tag is mandatory for closing the loop.

## 4. Human Verification
- Human must perform the test described in the fix.
- Provide "Proof of Fix" (Log snippet, Screenshot, or Step-by-step confirmation).

## 5. Prevention
- Ask: "Should we add a new **Validation Metric** to **01-PLANNING** to prevent this forever?"
