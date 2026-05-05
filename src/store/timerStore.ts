import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { supabase } from '../lib/supabase';
import { logEvent } from '../lib/telemetry';
import { useAuthStore } from './authStore';
import { usePresenceStore } from './presenceStore';
import { checkRankGate } from '../lib/progression';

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
  roomId: string | null;
  roomCode: string | null;
  totalXp: number;
  completedSessions: number;
  level: number;
  isGated: boolean;
  toggleTestMode: () => void;
  startTimer: (clientId: string) => Promise<void>;
  stopTimer: (tag?: string) => Promise<void>;
  pauseTimer: () => void;
  tick: (clientId: string) => void;
  syncSession: (clientId: string) => Promise<void>;
  syncPoints: () => Promise<void>;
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
      roomId: null,
      roomCode: null,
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
      totalXp: 0,
      completedSessions: 0,
      level: 1,
      isGated: false,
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

    // Matchmaking: Find public room with < 5 users
    let finalRoomId = null;
    let finalRoomCode: string | null = null;

    try {
      // 1. Get counts of active sessions grouped by room
      const { data: counts } = await supabase
        .from('sessions')
        .select('room_id')
        .eq('status', 'active')
        .not('room_id', 'is', null);

      const roomCounts: Record<string, number> = {};
      counts?.forEach(s => {
        if (s.room_id) roomCounts[s.room_id] = (roomCounts[s.room_id] || 0) + 1;
      });

      // 2. Find public room with space
      const { data: publicRooms } = await supabase
        .from('rooms')
        .select('id')
        .eq('type', 'public');

      const availableRoom = publicRooms?.find(r => (roomCounts[r.id] || 0) < 5);

      if (availableRoom) {
        finalRoomId = availableRoom.id;
        // Fetch short_code for existing room
        const { data: r } = await supabase.from('rooms').select('short_code').eq('id', finalRoomId).single();
        finalRoomCode = r?.short_code || null;
      } else {
        // 3. Create new room
        const shortCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        const { data: newRoom } = await supabase
          .from('rooms')
          .insert({ short_code: shortCode, type: 'public' })
          .select()
          .single();
        if (newRoom) {
          finalRoomId = newRoom.id;
          finalRoomCode = newRoom.short_code;
        }
      }
    } catch (err) {
      console.error('Matchmaking error:', err);
    }

    const { data, error } = await supabase
      .from('sessions')
      .insert({ client_id: clientId, status: 'active', room_id: finalRoomId })
      .select()
      .single();

    if (!error && data) {
      set({ 
        sessionId: data.id, 
        roomId: finalRoomId,
        roomCode: finalRoomCode,
        startTime: new Date(data.started_at).getTime(),
      });
    }

    // Step 4: Apply Buffs from equipped assets
    const user = useAuthStore.getState().user;
    if (user) {
      try {
        const { data: assets } = await supabase
          .from('user_assets')
          .select('asset_id')
          .eq('user_id', user.id)
          .eq('equipped', true);
        
        if (assets && assets.length > 0) {
          // Asset Logic: 'hat_shield_01' grants +1 initial shield
          const hasShieldHat = assets.some(a => a.asset_id === 'hat_shield_01');
          if (hasShieldHat) {
            set((state) => ({ shieldCharges: state.shieldCharges + 1 }));
          }
        }
      } catch (err) {
        console.error('Buff application error:', err);
      }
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
      // We found an orphan session. Mark it as completed.
      await supabase
        .from('sessions')
        .update({ status: 'completed', label: 'orphan_reload' })
        .eq('id', data.id);
    }
  },
  stopTimer: async (tag?: string) => {
    const { sessionId, elapsed, sessionFails, bankedPoints } = get();
    const clientId = useAuthStore.getState().clientId;
    const user = useAuthStore.getState().user;

    if (sessionId && !sessionId.startsWith('local-')) {
      const minutes = Math.floor(elapsed / 60);
      const xpMultiplier = sessionFails > 0 ? 0.5 : 1;
      const sessionXp = Math.floor(minutes * xpMultiplier);

      await supabase
        .from('sessions')
        .update({ 
          duration_seconds: elapsed, 
          ended_at: new Date().toISOString(),
          status: 'completed',
          label: tag || null,
          points_earned: get().points
        })
        .eq('id', sessionId);
      
      if (user) {
        // Update Profile with XP and increment session count
        const { data: profile } = await supabase
          .from('profiles')
          .select('total_xp, completed_sessions')
          .eq('id', user.id)
          .single();

        if (profile) {
          await supabase
            .from('profiles')
            .update({ 
              total_xp: profile.total_xp + sessionXp,
              completed_sessions: profile.completed_sessions + 1
            })
            .eq('id', user.id);
        }
      }

      if (clientId) {
        logEvent(clientId, 'session_complete', { 
          duration: elapsed, 
          points: get().points, 
          xp: sessionXp,
          tag 
        });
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
      const newTotal = get().totalPoints + blockPoints;
      
      set((state) => ({
        bankedPoints: state.bankedPoints + blockPoints,
        totalPoints: newTotal,
        points: 0,
      }));

      // Push to DB if logged in
      const user = useAuthStore.getState().user;
      if (user) {
        // Fetch current shards and update
        supabase.from('profiles').select('shards').eq('id', user.id).single().then(({ data }) => {
          supabase.from('profiles').update({ 
            total_points: newTotal,
            shards: (data?.shards || 0) + 2
          }).eq('id', user.id).then();
        });
      }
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
    if (sessionId && !sessionId.startsWith('local-') && newElapsed % 60 === 0 && newElapsed > 0) {
      supabase.from('sessions').update({ duration_seconds: newElapsed }).eq('id', sessionId).then();
    }
  },

  syncPoints: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;
    
    const { totalPoints: localPoints } = get();
    const { data, error } = await supabase
      .from('profiles')
      .select('total_points, total_xp, shards, gems, completed_sessions')
      .eq('id', user.id)
      .maybeSingle();
    
    if (!error && data) {
      if (data.total_points === 0 && localPoints > 0) {
        // Migration: User just signed up and has local points
        await supabase.from('profiles').update({ total_points: localPoints }).eq('id', user.id);
      } else {
        // Sync: Overwrite with DB points (authoritative)
        set({ totalPoints: data.total_points });
      }
      
      const { level, isGated } = checkRankGate(data.total_xp, data.completed_sessions);
      set({ 
        totalXp: data.total_xp, 
        completedSessions: data.completed_sessions,
        level,
        isGated
      });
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

