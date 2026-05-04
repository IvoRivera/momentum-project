import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { setUser, clientId } = useAuthStore();

  useEffect(() => {
    // Check active session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null, session);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null, session);

      // BRIDGE LOGIC: Link anonymous sessions/telemetry to user upon sign-in
      if ((event === 'SIGNED_IN' || event === 'USER_UPDATED') && session?.user && clientId) {
        // Link sessions
        await supabase
          .from('sessions')
          .update({ user_id: session.user.id })
          .eq('client_id', clientId)
          .is('user_id', null);

        // Link telemetry
        await supabase
          .from('telemetry_events')
          .update({ user_id: session.user.id })
          .eq('client_id', clientId)
          .is('user_id', null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [clientId, setUser]);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return { signOut };
};
