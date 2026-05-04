import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';

import { User, Session } from '@supabase/supabase-js';

interface AuthState {
  clientId: string | null;
  user: User | null;
  session: Session | null;
  initialize: () => Promise<void>;
  setUser: (user: User | null, session: Session | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  clientId: null,
  user: null,
  session: null,
  setUser: (user, session) => set({ user, session }),
  initialize: async () => {
    const key = 'momentum_client_id';
    let id: string | null = null;

    if (Platform.OS === 'web') {
      id = localStorage.getItem(key);
    } else {
      id = await SecureStore.getItemAsync(key);
    }

    if (!id) {
      id = uuidv4();
      if (Platform.OS === 'web') {
        localStorage.setItem(key, id);
      } else {
        await SecureStore.setItemAsync(key, id);
      }
    }
    set({ clientId: id });
  },
}));
