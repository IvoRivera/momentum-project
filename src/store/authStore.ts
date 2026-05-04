import * as SecureStore from 'expo-secure-store';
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
    let id = await SecureStore.getItemAsync('momentum_client_id');
    if (!id) {
      id = uuidv4();
      await SecureStore.setItemAsync('momentum_client_id', id);
    }
    set({ clientId: id });
  },
}));
