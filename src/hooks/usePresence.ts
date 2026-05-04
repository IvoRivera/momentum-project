import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export const usePresence = () => {
  const [realCount, setRealCount] = useState(0);
  const [botCount, setBotCount] = useState(0);
  const [focusers, setFocusers] = useState<string[]>([]);
  const { clientId } = useAuthStore();

  useEffect(() => {
    if (!clientId) return;

    const fetchBots = async () => {
      const { data, count } = await supabase
        .from('active_bots')
        .select('alias', { count: 'exact' })
        .eq('status', 'active');
      
      setBotCount(count || 0);
      return data?.map(b => b.alias) || [];
    };

    const syncAll = async () => {
      const bots = await fetchBots();
      setFocusers(prev => [...new Set([...prev.filter(f => !bots.includes(f)), ...bots])]);
    };

    syncAll();

    const channel = supabase.channel('global-lobby', {
      config: { presence: { key: clientId } }
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const realNames = Object.keys(state).map(k => `User ${k.slice(0, 4)}`);
        setRealCount(Object.keys(state).length);
        // We'll merge bots and real in a more robust way if needed, 
        // for now just update real count
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ online_at: new Date().toISOString() });
        }
      });

    const botSubscription = supabase
      .channel('bot-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'active_bots' }, () => syncAll())
      .subscribe();

    return () => {
      channel.unsubscribe();
      botSubscription.unsubscribe();
    };
  }, [clientId]);

  return {
    realCount,
    botCount,
    total: realCount + botCount,
    focusers // Future: proper merging
  };
};
