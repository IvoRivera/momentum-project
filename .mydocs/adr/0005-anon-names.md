# ADR 0005: Anonymous Identity & Language-Specific Naming

## Context
Anonymous users need a sense of identity to feel part of the social lobby, but forced registration is a friction point. 

## Decision
Generate "Meme Animal" pseudonyms on the client side.

- **Storage:** Persisted in `authStore` via `localStorage`/`SecureStore`.
- **Language Logic:**
  - Detect system language (or default to Spanish if in LatAm context).
  - **English Format:** `[Adjective] [Meme Animal]` (e.g. "Screaming Capybara").
  - **Spanish Format:** `[Meme Animal] [Adjective]` (e.g. "Carpincho Gritón").
- **Sync:**
  - Upon registration (Auth Bridge), this name is saved to `auth.users.metadata`.

## Consequences
- Requires a curated list of adjectives and animals.
- Improves Lobby UI by replacing GUIDs with human-readable names.
