import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { logEvent } from '../lib/telemetry';
import { useAuthStore } from './authStore';
import { usePresenceStore } from './presenceStore';

interface TimerState {
  elapsed: number;
  isActive: boolean;
  sessionId: string | null;
  isGhosting: boolean;
  isPaused: boolean;
  shieldCharges: number;
  points: number;
  lastInteraction: number;
  startTimer: (clientId: string) => Promise<void>;
  stopTimer: () => Promise<void>;
  pauseTimer: () => void;
  tick: (clientId: string) => void;
  syncSession: (clientId: string) => Promise<void>;
  resetTimer: () => void;
  registerInteraction: () => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  elapsed: 0,
  isActive: false,
  sessionId: null,
  startTime: null,
  isGhosting: false,
  isPaused: false,
  shieldCharges: 0,
  points: 0,
  lastInteraction: Date.now(),
  registerInteraction: () => set({ lastInteraction: Date.now() }),
  pauseTimer: () => {
    const { isActive, isPaused, shieldCharges } = get();
    if (isActive && !isPaused && shieldCharges > 0) {
      set({ isPaused: true, shieldCharges: shieldCharges - 1 });
    } else if (isPaused) {
      set({ isPaused: false });
    }
  },

  startTimer: async (clientId: string) => {
    const { data, error } = await supabase
      .from('sessions')
      .insert({ client_id: clientId, status: 'active' })
      .select()
      .single();

    if (!error && data) {
      set({ 
        isActive: true, 
        sessionId: data.id, 
        startTime: new Date(data.started_at).getTime(),
        elapsed: 0 
      });
      logEvent(clientId, 'session_start');
    }
  },

  syncSession: async (clientId: string) => {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('client_id', clientId)
      .eq('status', 'active')
      .order('started_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      const start = new Date(data.started_at).getTime();
      const now = Date.now();
      const diff = Math.floor((now - start) / 1000);
      
      set({ 
        isActive: true, 
        sessionId: data.id, 
        startTime: start,
        elapsed: diff 
      });
    }
  },

  stopTimer: async () => {
    const { sessionId, elapsed } = get();
    const clientId = useAuthStore.getState().clientId;

    if (sessionId) {
      await supabase
        .from('sessions')
        .update({ status: 'completed', duration_seconds: elapsed, ended_at: new Date().toISOString() })
        .eq('id', sessionId);
      
      if (clientId) {
        logEvent(clientId, 'session_complete', { duration: elapsed });
      }
    }
    set({ isActive: false, sessionId: null, startTime: null });
  },

  tick: (clientId: string) => {
    const { startTime, sessionId, isActive, isPaused, lastInteraction, shieldCharges, points } = get();
    if (!isActive || !startTime) return;

    if (isPaused) {
      const pausedSeconds = Math.floor((Date.now() - lastInteraction) / 1000);
      if (pausedSeconds > 300) { // 5m limit
        get().stopTimer();
        return;
      }
      // Offset startTime to freeze elapsed
      set({ startTime: startTime + 1000 });
      return;
    }

    const newElapsed = Math.floor((Date.now() - startTime) / 1000);
    const inactiveSeconds = Math.floor((Date.now() - lastInteraction) / 1000);
    
    // Shield charging: 1 charge per 1500s (25m)
    const newShieldCharges = Math.min(2, Math.floor(newElapsed / 1500));
    
    // Points: 1 point per 60s
    const newPoints = Math.floor(newElapsed / 60);

    set({ 
      elapsed: newElapsed,
      isGhosting: inactiveSeconds > 7200, // 2 hours
      shieldCharges: Math.max(shieldCharges, newShieldCharges),
      points: newPoints
    });

    // Sync Presence every 5 seconds (approx) for lobby visibility
    if (newElapsed % 5 === 0) {
      usePresenceStore.getState().updatePresence({ elapsed: newElapsed });
    }

    // Heartbeat every 60 seconds (approx) to DB
    if (sessionId && newElapsed % 60 === 0 && newElapsed > 0) {
      supabase
        .from('sessions')
        .update({ duration_seconds: newElapsed })
        .eq('id', sessionId)
        .then();
    }
  },

  resetTimer: () => set({ elapsed: 0, isActive: false, sessionId: null, startTime: null }),
}));

