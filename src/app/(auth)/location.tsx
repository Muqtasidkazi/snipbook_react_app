import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { Button, Header, Screen, Text } from '@/components/ui';
import { usePreferencesStore } from '@/stores/preferences-store';
import { colors, spacing } from '@/theme/tokens';
import * as Location from 'expo-location';
import { useState } from 'react';
export default function LocationScreen() {
  const setPreference = usePreferencesStore((s) => s.setLocationPreference);
  const [error, setError] = useState<string | null>(null);
  const next = (value: 'enabled' | 'skipped') => {
    setPreference(value);
    router.push('/(auth)/notifications' as never);
  };
  const enable = async () => {
    const result = await Location.requestForegroundPermissionsAsync();
    if (result.granted) next('enabled');
    else setError('Location permission was not granted. You can still search by city or area.');
  };
  return (
    <Screen scroll={false}>
      <Header title="Your location" onBack={() => router.back()} />
      <View style={styles.center}>
        <Ionicons name="location-outline" size={64} color={colors.razorGold} />
        <Text variant="title">Find great grooming nearby</Text>
        <Text color={colors.textSecondary} style={styles.copy}>
          Use your location for nearby results, or search by city and area anytime.
        </Text>
        {error ? (
          <Text color={colors.error} style={styles.copy}>
            {error}
          </Text>
        ) : null}
      </View>
      <Button onPress={() => void enable()}>Enable location</Button>
      <Button variant="ghost" onPress={() => next('skipped')}>
        Not now
      </Button>
    </Screen>
  );
}
const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing[3] },
  copy: { textAlign: 'center' },
});
