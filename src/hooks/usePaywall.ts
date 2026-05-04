import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export const usePaywall = () => {
  const { clientId, isPremium } = useAuthStore();
  const [shouldShowPaywall, setShouldShowPaywall] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    if (isPremium) {
      setShouldShowPaywall(false);
      return;
    }

    if (clientId) {
      checkPaywallStatus(clientId);
    }
  }, [clientId, isPremium]);

  const checkPaywallStatus = async (cid: string) => {
    // 1. Count sessions
    const { count, error } = await supabase
      .from('sessions')
      .select('*', { count: 'exact', head: true })
      .eq('client_id', cid);

    if (!error) {
      setSessionCount(count || 0);
    }

    // 2. Check 7-day limit
    const { data: firstSession } = await supabase
      .from('sessions')
      .select('created_at')
      .eq('client_id', cid)
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();

    const isSessionLimitReached = (count || 0) >= 10;
    
    let isTimeLimitReached = false;
    if (firstSession) {
      const created = new Date(firstSession.created_at).getTime();
      const diffDays = (Date.now() - created) / (1000 * 60 * 60 * 24);
      isTimeLimitReached = diffDays >= 7;
    }

    setShouldShowPaywall(isSessionLimitReached || isTimeLimitReached);
  };

  return { shouldShowPaywall, sessionCount };
};
