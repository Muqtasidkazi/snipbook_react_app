import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type AppLanguage = 'en' | 'hi' | 'mr';

type PreferencesState = {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist((set) => ({ language: 'en', setLanguage: (language) => set({ language }) }), {
    name: 'snipbook-preferences',
    storage: createJSONStorage(() => AsyncStorage),
    partialize: ({ language }) => ({ language }),
  }),
);
