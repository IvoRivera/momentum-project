import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { usePresenceStore } from '../store/presenceStore';

export const usePresence = () => {
  const { clientId, anonName } = useAuthStore();
  const { realCount, botCount, realFocusers, botFocusers, init } = usePresenceStore();

  useEffect(() => {
    if (clientId && anonName) {
      init(clientId, anonName);
    }
  }, [clientId, anonName, init]);

  return {
    realCount,
    botCount,
    total: realCount + botCount,
    focusers: [...realFocusers, ...botFocusers]
  };
};
