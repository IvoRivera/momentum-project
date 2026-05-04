import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { usePresenceStore } from '../store/presenceStore';

export const usePresence = () => {
  const { clientId } = useAuthStore();
  const { realCount, botCount, realFocusers, botFocusers, init } = usePresenceStore();

  useEffect(() => {
    if (clientId) {
      init(clientId);
    }
  }, [clientId, init]);

  return {
    realCount,
    botCount,
    total: realCount + botCount,
    focusers: [...realFocusers, ...botFocusers]
  };
};
