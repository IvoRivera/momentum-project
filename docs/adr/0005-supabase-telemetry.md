# 0005: Supabase-based Telemetry for MVP

KPI tracking (Activation, Engagement) needed for validation. 

Decided: Custom `telemetry_events` table in Supabase. 
- Fast impl. 
- No extra SDK overhead. 
- Direct access to session data for joined analysis. 

Upgrade path: Move to PostHog/Mixpanel if query complexity outgrows SQL or visual funnel needs arise.
