import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';

import { User, Session } from '@supabase/supabase-js';

interface AuthState {
  clientId: string | null;
  anonName: string | null;
  user: User | null;
  session: Session | null;
  isPremium: boolean;
  initialize: () => Promise<void>;
  setUser: (user: User | null, session: Session | null) => void;
  setPremium: (isPremium: boolean) => void;
}

const ANIMALS_ES = ['Carpincho', 'Ajolote', 'Mapache', 'Pato', 'Gato', 'Perro', 'Llama', 'Dino'];
const ADJECTIVES_ES = ['Gritón', 'Elegante', 'Ansioso', 'Enojado', 'Relajado', 'Loco', 'Serio', 'Programador'];

const ANIMALS_EN = ['Capybara', 'Axolotl', 'Raccoon', 'Duck', 'Cat', 'Dog', 'Llama', 'Dino'];
const ADJECTIVES_EN = ['Screaming', 'Fancy', 'Anxious', 'Angry', 'Chill', 'Wild', 'Serious', 'Coder'];

const generateName = () => {
  const isSpanish = true; // TODO: Detection logic
  const animalIdx = Math.floor(Math.random() * ANIMALS_ES.length);
  const adjIdx = Math.floor(Math.random() * ADJECTIVES_ES.length);

  if (isSpanish) {
    return `${ANIMALS_ES[animalIdx]} ${ADJECTIVES_ES[adjIdx]}`;
  }
  return `${ADJECTIVES_EN[adjIdx]} ${ANIMALS_EN[animalIdx]}`;
};

export const useAuthStore = create<AuthState>((set) => ({
  clientId: null,
  anonName: null,
  user: null,
  session: null,
  isPremium: false,
  setUser: (user, session) => set({ user, session }),
  setPremium: (isPremium) => set({ isPremium }),
  initialize: async () => {
    const idKey = 'momentum_client_id';
    const nameKey = 'momentum_anon_name';
    let id: string | null = null;
    let name: string | null = null;

    if (Platform.OS === 'web') {
      id = localStorage.getItem(idKey);
      name = localStorage.getItem(nameKey);
    } else {
      id = await SecureStore.getItemAsync(idKey);
      name = await SecureStore.getItemAsync(nameKey);
    }

    if (!id) {
      id = uuidv4();
      if (Platform.OS === 'web') {
        localStorage.setItem(idKey, id);
      } else {
        await SecureStore.setItemAsync(idKey, id);
      }
    }

    if (!name) {
      name = generateName();
      if (Platform.OS === 'web') {
        localStorage.setItem(nameKey, name);
      } else {
        await SecureStore.setItemAsync(nameKey, name);
      }
    }

    set({ clientId: id, anonName: name });
  },
}));
