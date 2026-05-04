import { create } from 'zustand';
import { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface PresenceState {
  realCount: number;
  botCount: number;
  channel: RealtimeChannel | null;
  init: (clientId: string) => void;
  cleanup: () => void;
}

export const usePresenceStore = create<PresenceState>((set, get) => ({
  realCount: 0,
  botCount: 0,
  channel: null,

  init: (clientId: string) => {
    const existing = get().channel;
    if (existing) return;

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
