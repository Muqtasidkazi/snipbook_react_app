import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { SessionTokens } from '@/types/session';

const tokenKey = 'snipbook.session.tokens';
let webMemoryTokens: SessionTokens | null = null;

export const tokenStore = {
  async get(): Promise<SessionTokens | null> {
    if (Platform.OS === 'web') return webMemoryTokens;
    const value = await SecureStore.getItemAsync(tokenKey);
    if (!value) return null;
    try {
      return JSON.parse(value) as SessionTokens;
    } catch {
      await SecureStore.deleteItemAsync(tokenKey);
      return null;
    }
  },

  async set(tokens: SessionTokens): Promise<void> {
    if (Platform.OS === 'web') {
      webMemoryTokens = tokens;
      return;
    }
    await SecureStore.setItemAsync(tokenKey, JSON.stringify(tokens), {
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  },

  async clear(): Promise<void> {
    webMemoryTokens = null;
    if (Platform.OS !== 'web') await SecureStore.deleteItemAsync(tokenKey);
  },
};
