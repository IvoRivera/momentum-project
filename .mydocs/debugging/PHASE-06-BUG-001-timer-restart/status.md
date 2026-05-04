# BUG-001 Status: Timer Restart Fixed

## Investigation Log
- **[2026-05-04 19:21]**: Verified `sessions` table constraints via Supabase MCP.
- **[2026-05-04 19:21]**: Confirmed `unique_active_client` constraint was blocking multiple sessions for same `client_id`.

## Remediation
- **Database**: 
  - Dropped `unique_active_client` constraint.
  - Created partial index `unique_active_client_idx` on `(client_id)` where `status = 'active'`.
- **Logic**:
  - Ensured `stopTimer` sets `status: 'completed'` to clear the partial index for the next session.

## Verification
- [ ] Run app.
- [ ] Start session -> Stop session.
- [ ] Start new session immediately -> **Expected: Success**.
