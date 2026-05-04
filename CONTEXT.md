# Momentum Context

Momentum is an ADHD-focused productivity tool designed to eliminate analysis paralysis and sustain focus through social presence.

## Language

**Momentum**:
The state of sustained engagement in a task, quantified by an ascending timer.
_Avoid_: Task time, work period.

**Session**:
A continuous block of focused work started by a **User**.
_Avoid_: Task, pomodoro.

**Timer**:
An ascending counter that tracks the duration of the current **Session**.
_Avoid_: Countdown, clock.

**Focuser**:
Any **User** or **Simulated User** currently engaged in a **Session**.
_Avoid_: Worker, participant.

**Body Doubling**:
The psychological effect of improved focus by being in the presence of others.
_Avoid_: Social work, multiplayer.

**Presence**:
The real-time awareness of how many **Focusers** are active.
_Avoid_: Online count, concurrent users.

**Lobby**:
The shared space where active **Sessions** are visible and joinable.
_Avoid_: Main screen, dashboard.

**Simulated User**:
An automated agent that exhibits organic behavior to provide **Body Doubling** in low-concurrency states.
_Avoid_: Bot, fake user.

## Relationships

- A **User** starts a **Session** to build **Momentum**.
- A **Session** is tracked by a **Timer**.
- Multiple **Focusers** are visible via **Presence**.
- A **Lobby** displays active **Sessions** for **Body Doubling**.
- **Simulated Users** contribute to **Presence** to maintain the **Body Doubling** effect.

## Example dialogue

> **Dev:** "Should we show the **Timer** in the **Lobby**?"
> **Domain expert:** "Yes, seeing the **Momentum** of other **Focusers** encourages the **User** to start their own **Session**."

## Flagged ambiguities

- "task" was used to mean both the work being done and the **Session** itself — resolved: we track **Sessions** and **Momentum**, the specific task details are secondary.
