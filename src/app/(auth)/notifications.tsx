import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { Alert, StyleSheet, View } from 'react-native';
import { Button, Header, Screen, Text } from '@/components/ui';
import { usePreferencesStore } from '@/stores/preferences-store';
import { colors, spacing } from '@/theme/tokens';
import { useState } from 'react';
export default function NotificationScreen() {
  const setPreference = usePreferencesStore((s) => s.setNotificationPreference);
  const complete = usePreferencesStore((s) => s.completeOnboarding);
  const [error, setError] = useState<string | null>(null);
  const finish = (value: 'enabled' | 'skipped') => {
    setPreference(value);
    complete();
    router.replace('/(auth)/register');
  };
  const enable = async () => {
    if (Constants.appOwnership === 'expo') {
      Alert.alert(
        'Development build required',
        'Expo Go cannot request Android push-notification permission. Continue the UI preview now; the real prompt works in the SnipBook development build.',
        [
          { text: 'Not now', style: 'cancel' },
          { text: 'Continue preview', onPress: () => finish('enabled') },
        ],
      );
      return;
    }
    try {
      const Notifications = await import('expo-notifications');
      const result = await Notifications.requestPermissionsAsync();
      if (result.granted) finish('enabled');
      else
        setError(
          'Notification permission was not granted. You can enable it later from device settings.',
        );
    } catch {
      setError(
        'Notification permission is unavailable in this build. You can continue and enable it later.',
      );
    }
  };
  return (
    <Screen scroll={false}>
      <Header title="Stay updated" onBack={() => router.back()} />
      <View style={styles.center}>
        <Ionicons name="notifications-outline" size={64} color={colors.razorGold} />
        <Text variant="title">Never miss an appointment</Text>
        <Text color={colors.textSecondary} style={styles.copy}>
          Get booking confirmations, reminders and important salon updates.
        </Text>
        {error ? (
          <Text color={colors.error} style={styles.copy}>
            {error}
          </Text>
        ) : null}
      </View>
      <Button onPress={() => void enable()}>Enable notifications</Button>
      <Button variant="ghost" onPress={() => finish('skipped')}>
        Not now
      </Button>
    </Screen>
  );
}
const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing[3] },
  copy: { textAlign: 'center' },
});
