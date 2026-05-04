# Momentum App

A mobile-first, ADHD-friendly focus platform built with React Native (Expo) and Supabase.

## Project Structure
- `app/`: Expo Router application screens.
- `src/`: Core logic, components, and state management (Zustand).
- `.mydocs/`: Project documentation and workflow guidelines.
  - `phases/`: Vertical slices of development with `plan.md`, `spec.md`, `status.md`, and `SUMMARY.md`.
  - `workflow/`: Canonical instructions for planning, execution, and closure.
  - `adr/`: Architectural Decision Records.
  - `roadmap.md`: Chronological plan and **Global Backlog**.

## Workflow Protocol
1. **Planning**: Check `roadmap.md#Backlog` before starting new phases.
2. **Execution**: Atomic commits (max 2 files) and task tracking in `status.md`.
3. **Closure**: Create `SUMMARY.md` and move postponed items to the `Backlog`.

## Tech Stack
- **Frontend**: React Native, Expo, Reanimated, Zustand.
- **Backend**: Supabase (Auth, DB, Realtime, Edge Functions).
- **Styling**: Vanilla Stylesheet (Mobile-optimized).
