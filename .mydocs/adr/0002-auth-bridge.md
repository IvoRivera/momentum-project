# ADR 0002: Anonymous to Authenticated Bridge

## Context
Momentum prioritizes zero-friction starts. Users often start sessions anonymously. We need to allow them to "upgrade" to a persistent account without stopping their active timer or losing history.

## Decision
We will use a "Soft Association" strategy. 
1. Every session is born with a `client_id` (hardware-linked UUID).
2. The `sessions` table in Supabase will have both `client_id` (required) and `user_id` (optional).
3. Upon sign-in/sign-up, the app will execute a batch update:
   `UPDATE sessions SET user_id = :new_uid WHERE client_id = :local_cid AND user_id IS NULL`.

## Consequences
- **Positive:** No timer interruption. Seamless "Save History" experience.
- **Negative:** If a user clears app data before signing in, history is lost (expected for anonymous). 
- **Security:** RLS must allow `UPDATE` where `client_id` matches the one presented by the client during the session.
