# 0004: DB-Backed Session Persistence

**Sessions** currently reset on reload and stop when app backgrounded. 

Decided: Supabase `sessions` table = source of truth. 
- Client fetch active **Session** on mount. 
- **Timer** calc = `now() - session_start_time`. 
- Logic resilient to tab close, app crash, background throttle.
