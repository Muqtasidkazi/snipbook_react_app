import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type AppLanguage = 'en' | 'hi' | 'mr';

type PreferencesState = {
  language: AppLanguage;
  onboardingComplete: boolean;
  locationPreference: 'pending' | 'enabled' | 'skipped';
  notificationPreference: 'pending' | 'enabled' | 'skipped';
  setLanguage: (language: AppLanguage) => void;
  completeOnboarding: () => void;
  setLocationPreference: (value: 'enabled' | 'skipped') => void;
  setNotificationPreference: (value: 'enabled' | 'skipped') => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      language: 'en',
      onboardingComplete: false,
      locationPreference: 'pending',
      notificationPreference: 'pending',
      setLanguage: (language) => set({ language }),
      completeOnboarding: () => set({ onboardingComplete: true }),
      setLocationPreference: (locationPreference) => set({ locationPreference }),
      setNotificationPreference: (notificationPreference) => set({ notificationPreference }),
    }),
    {
      name: 'snipbook-preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({
        language,
        onboardingComplete,
        locationPreference,
        notificationPreference,
      }) => ({ language, onboardingComplete, locationPreference, notificationPreference }),
    },
  ),
);
