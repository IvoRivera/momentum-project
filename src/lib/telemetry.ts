import { supabase } from './supabase';

export type EventName = 
  | 'session_start' 
  | 'session_complete' 
  | 'lobby_view' 
  | 'momentum_reached';

export const logEvent = async (clientId: string, eventName: EventName, metadata: any = {}) => {
  const { error } = await supabase
    .from('telemetry_events')
    .insert({
      client_id: clientId,
      event_name: eventName,
      metadata
    });

  if (error) {
    console.error(`[Telemetry] Error logging ${eventName}:`, error.message);
  }
};
