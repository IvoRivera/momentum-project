import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { usePresenceStore } from '../store/presenceStore';
import { useTimerStore } from '../store/timerStore';

export const usePresence = () => {
  const { clientId, anonName } = useAuthStore();
  const { realCount, botCount, realFocusers, botFocusers, init } = usePresenceStore();
  const { roomId } = useTimerStore();

  useEffect(() => {
    if (clientId && anonName) {
      init(clientId, anonName, roomId || undefined);
    }
  }, [clientId, anonName, init, roomId]);

  return {
    realCount,
    botCount,
    total: realCount + botCount,
    focusers: [...realFocusers, ...botFocusers]
  };
};
