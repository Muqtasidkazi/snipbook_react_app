import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const deviceKey = 'snipbook.installation.id';
let webDeviceId: string | null = null;

function createUuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16);
    const value = character === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

export async function getDeviceId(): Promise<string> {
  if (Platform.OS === 'web') {
    webDeviceId ??= createUuid();
    return webDeviceId;
  }
  const existing = await SecureStore.getItemAsync(deviceKey);
  if (existing) return existing;
  const created = createUuid();
  await SecureStore.setItemAsync(deviceKey, created, {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
  return created;
}
