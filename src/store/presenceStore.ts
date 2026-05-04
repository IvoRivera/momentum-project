import { create } from 'zustand';
import { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface PresenceState {
  realCount: number;
  botCount: number;
  focusers: string[];
  channel: RealtimeChannel | null;
  botChannel: RealtimeChannel | null;
  init: (clientId: string) => void;
  syncBots: () => Promise<void>;
  cleanup: () => void;
}

export const usePresenceStore = create<PresenceState>((set, get) => ({
  realCount: 0,
  botCount: 0,
  focusers: [],
  channel: null,
  botChannel: null,

  syncBots: async () => {
    const { data, count } = await supabase
      .from('active_bots')
      .select('alias', { count: 'exact' })
      .eq('status', 'active');
    
    set({ botCount: count || 0, focusers: data?.map(b => b.alias) || [] });
  },

  init: (clientId: string) => {
    const { channel: existing, botChannel: existingBot } = get();
    if (existing) return;

    // 1. Presence Channel
    const channel = supabase.channel('global-lobby', {
      config: { presence: { key: clientId } }
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        set({ realCount: Object.keys(state).length });
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ online_at: new Date().toISOString() });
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
  },

  cleanup: () => {
    const { channel } = get();
    if (channel) {
      supabase.removeChannel(channel);
      set({ channel: null });
    }
  },
}));
