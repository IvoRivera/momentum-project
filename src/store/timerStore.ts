import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { supabase } from '../lib/supabase';
import { logEvent } from '../lib/telemetry';
import { useAuthStore } from './authStore';
import { usePresenceStore } from './presenceStore';

interface TimerState {
  elapsed: number;
  isActive: boolean;
  sessionId: string | null;
  startTime: number | null;
  isGhosting: boolean;
  isPaused: boolean;
  shieldCharges: number;
  points: number;
  bankedPoints: number;
  totalPoints: number;
  sessionFails: number;
  pauseStartTime: number | null;
  lastInteraction: number;
  lastTick: number;
  testMode: boolean;
  cooldownExpiry: number | null;
  toggleTestMode: () => void;
  startTimer: (clientId: string) => Promise<void>;
  stopTimer: (tag?: string) => Promise<void>;
  pauseTimer: () => void;
  tick: (clientId: string) => void;
  syncSession: (clientId: string) => Promise<void>;
  resetTimer: () => void;
  registerInteraction: () => void;
}

const secureStorage = {
  getItem: (name: string) => SecureStore.getItemAsync(name),
  setItem: (name: string, value: string) => SecureStore.setItemAsync(name, value),
  removeItem: (name: string) => SecureStore.deleteItemAsync(name),
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      elapsed: 0,
      isActive: false,
      sessionId: null,
      startTime: null,
      isGhosting: false,
      isPaused: false,
      shieldCharges: 0,
      points: 0,
      bankedPoints: 0,
      totalPoints: 0,
      sessionFails: 0,
      pauseStartTime: null,
      lastInteraction: Date.now(),
      lastTick: Date.now(),
      testMode: false,
      cooldownExpiry: null,
      toggleTestMode: () => set((state) => ({ testMode: !state.testMode })),
      registerInteraction: () => set({ lastInteraction: Date.now() }),
      pauseTimer: () => {
        const { isActive, isPaused } = get();
        if (isActive && !isPaused) {
          set({ isPaused: true, pauseStartTime: Date.now() });
        } else if (isPaused) {
          set({ isPaused: false, pauseStartTime: null });
        }
      },

  startTimer: async (clientId: string) => {
    const { cooldownExpiry } = get();
    const ghosting = !!(cooldownExpiry && Date.now() < cooldownExpiry);
    
    // Initial state for rapid feedback
    set({ 
      isActive: true, 
      isGhosting: ghosting,
      elapsed: 0, 
      points: 0, 
      bankedPoints: 0, 
      sessionFails: 0, 
      shieldCharges: 1 
    });

    const { data, error } = await supabase
      .from('sessions')
      .insert({ client_id: clientId, status: 'active' })
      .select()
      .single();

    if (!error && data) {
      set({ 
        sessionId: data.id, 
        startTime: new Date(data.started_at).getTime(),
      });
      logEvent(clientId, 'session_start');
    } else {
      // Fallback for offline or error
      set({ 
        sessionId: `local-${Date.now()}`,
        startTime: Date.now()
      });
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
  stopTimer: async (tag?: string) => {
    const { sessionId, elapsed } = get();
    const clientId = useAuthStore.getState().clientId;

    if (sessionId) {
      await supabase
        .from('sessions')
        .update({ 
          duration_seconds: elapsed, 
          ended_at: new Date().toISOString(),
          status: 'completed',
          label: tag || null 
        })
        .eq('id', sessionId);
      
      if (clientId) {
        logEvent(clientId, 'session_complete', { duration: elapsed, points: get().points, tag });
      }
    }
    set((state) => ({ 
      isActive: false, 
      isPaused: false,
      elapsed: 0,
      sessionId: null, 
      startTime: null,
      bankedPoints: 0,
      points: 0,
      sessionFails: 0,
      pauseStartTime: null,
      cooldownExpiry: tag === 'STRIKE_II' ? Date.now() + (get().testMode ? 30000 : 300000) : state.cooldownExpiry
    }));
  },

  tick: (clientId: string) => {
    const { startTime, sessionId, isActive, isPaused, pauseStartTime, shieldCharges, points, bankedPoints, sessionFails, totalPoints } = get();
    if (!isActive || !startTime) return;

    if (isPaused && pauseStartTime) {
      const pauseDuration = Math.floor((Date.now() - pauseStartTime) / 1000);
      const limitRaw = (startTime && (Math.floor((Date.now() - startTime) / 1000) < (get().testMode ? 25 : 1500))) ? 60 : 600;
      const limit = get().testMode ? (limitRaw === 60 ? 5 : 10) : limitRaw;

      if (pauseDuration > limit) {
        if (shieldCharges > 0) {
          // Consume shield to extend or ignore? 
          // Spec says: Shield prevents the fail. 
          set({ shieldCharges: shieldCharges - 1, pauseStartTime: Date.now() }); // Reset pause timer
        } else {
          // Strike!
          const newFails = sessionFails + 1;
          if (newFails === 1) {
            const penalty = Math.max(10, Math.floor(bankedPoints * 0.1));
            set({ 
              sessionFails: newFails, 
              totalPoints: Math.max(0, totalPoints - penalty), 
              bankedPoints: Math.max(0, bankedPoints - Math.floor(bankedPoints * 0.1)), 
              pauseStartTime: Date.now() 
            });
          } else {
            // 2nd Strike -> 30% Penalty + Terminal
            const penalty = Math.floor(bankedPoints * 0.3);
            set({ 
              totalPoints: Math.max(0, totalPoints - penalty),
              bankedPoints: Math.max(0, bankedPoints - penalty)
            });
            get().stopTimer('STRIKE_II');
          }
        }
      }
      set({ startTime: startTime + 1000, lastTick: Date.now() });
      return;
    }

    const newElapsed = Math.floor((Date.now() - startTime) / 1000);
    const bankThreshold = get().testMode ? 25 : 1500;
    
    // Banking Law: Every 25m (or 25s in test)
    if (newElapsed > 0 && newElapsed % bankThreshold === 0 && !get().isGhosting) {
      const blockPoints = 25; // 1 pt per min
      set((state) => ({
        bankedPoints: state.bankedPoints + blockPoints,
        totalPoints: state.totalPoints + blockPoints,
        points: 0,
      }));
    } else if (!get().isGhosting) {
      // Normal point gain
      const newPoints = Math.floor(newElapsed / 60);
      if (newPoints !== points) {
        set({ points: newPoints });
      }
    }

    const expiry = get().cooldownExpiry;
    const isGhostingNow = !!(expiry && Date.now() < expiry);
    set({ 
      elapsed: newElapsed,
      isGhosting: isGhostingNow,
      lastTick: Date.now()
    });

    // Heartbeat every 60s
    if (sessionId && newElapsed % 60 === 0 && newElapsed > 0) {
      supabase.from('sessions').update({ duration_seconds: newElapsed }).eq('id', sessionId).then();
    }
  },

  resetTimer: () => set({ elapsed: 0, isActive: false, sessionId: null, startTime: null }),
    }),
    {
      name: 'momentum-timer-storage',
      storage: createJSONStorage(() => (Platform.OS === 'web' ? localStorage : secureStorage as any)),
      partialize: (state) => ({ 
        totalPoints: state.totalPoints, 
        shieldCharges: state.shieldCharges 
      }),
    }
  )
);

