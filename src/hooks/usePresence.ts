import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';
import { usePresenceStore } from '../store/presenceStore';

export const usePresence = () => {
  const [botCount, setBotCount] = useState(0);
  const [focusers, setFocusers] = useState<string[]>([]);
  const { clientId } = useAuthStore();
  const { realCount, init, cleanup } = usePresenceStore();

  useEffect(() => {
    if (!clientId) return;
    init(clientId);
    
    // We don't cleanup here because we want presence to persist across screens
    // But we will sync bots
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
      setFocusers(bots);
    };

    syncAll();

    const botSubscription = supabase
      .channel('bot-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'active_bots' }, () => syncAll())
      .subscribe();

    return () => {
      supabase.removeChannel(botSubscription);
    };
  }, [clientId, init]);

  return {
    realCount,
    botCount,
    total: realCount + botCount,
    focusers
  };
};
