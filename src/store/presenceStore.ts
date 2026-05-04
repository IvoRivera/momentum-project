import { create } from 'zustand';
import { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface PresenceState {
  realCount: number;
  botCount: number;
  realFocusers: { id: string; name: string; elapsed?: number }[];
  botFocusers: { id: string; name: string; elapsed?: number }[];
  channel: RealtimeChannel | null;
  botChannel: RealtimeChannel | null;
  init: (clientId: string, name: string) => void;
  updatePresence: (data: any) => Promise<void>;
  syncBots: () => Promise<void>;
  tickBots: () => void;
  cleanup: () => void;
}

let botTickInterval: NodeJS.Timeout;

export const usePresenceStore = create<PresenceState>((set, get) => ({
  realCount: 0,
  botCount: 0,
  realFocusers: [],
  botFocusers: [],
  channel: null,
  botChannel: null,

  updatePresence: async (data: any) => {
    const { channel } = get();
    if (channel) {
      await channel.track(data);
    }
  },

  syncBots: async () => {
    // Trigger bot manager if needed (every sync check)
    supabase.functions.invoke('bot-manager').then();

    const { data, count } = await supabase
      .from('active_bots')
      .select('id, alias, elapsed_seconds')
      .eq('status', 'active');
    
    set({ 
      botCount: count || 0, 
      botFocusers: data?.map(b => ({ id: b.id, name: b.alias, elapsed: b.elapsed_seconds })) || [] 
    });
  },

  init: (clientId: string, name: string) => {
    const { channel: existing, botChannel: existingBot } = get();
    if (existing) return;

    // 1. Presence Channel
    const channel = supabase.channel('global-lobby', {
      config: { presence: { key: clientId } }
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const realUsers = Object.entries(state).map(([id, presences]) => {
          const pres = presences[0] as any;
          return {
            id,
            name: pres.name || `User ${id.slice(0, 4)}`,
            elapsed: pres.elapsed
          };
        });
        
        set({ realCount: realUsers.length, realFocusers: realUsers });
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ 
            name,
            online_at: new Date().toISOString() 
          });
        }
      });

    // 2. Bot Sync Channel (Postgres Changes)
    if (!existingBot) {
      const botChannel = supabase.channel('bot-sync')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'active_bots' }, () => get().syncBots())
        .subscribe();
      set({ botChannel });
    }

    get().syncBots();
    set({ channel });

    if (!botTickInterval) {
      botTickInterval = setInterval(() => get().tickBots(), 1000);
    }
  },

  tickBots: () => {
    const { botFocusers } = get();
    if (botFocusers.length === 0) return;
    
    set({
      botFocusers: botFocusers.map(b => ({
        ...b,
        elapsed: (b.elapsed || 0) + 1
      }))
    });
  },

  cleanup: () => {
    const { channel } = get();
    if (channel) {
      supabase.removeChannel(channel);
      set({ channel: null });
    }
  },
}));
