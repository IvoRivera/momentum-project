# 0003: Anonymous Device-ID Auth for MVP

The core principle of Momentum is "Zero Friction" (start in < 3 seconds).

Requiring a login before the first **Session** violates this. We will use a unique device/client ID persisted in local storage to track **Momentum** and **Sessions** anonymously until the user decides to create a permanent account.
