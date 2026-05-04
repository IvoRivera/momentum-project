import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';

interface AuthState {
  clientId: string | null;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  clientId: null,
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
