import { router } from 'expo-router';
import { useEffect } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Screen, Text } from '@/components/ui';
import { colors, spacing } from '@/theme/tokens';
import { usePreferencesStore } from '@/stores/preferences-store';

export default function SplashScreen() {
  const onboardingComplete = usePreferencesStore((state) => state.onboardingComplete);
  useEffect(() => {
    const timer = setTimeout(
      () => router.replace((onboardingComplete ? '/(auth)/login' : '/(auth)/welcome') as never),
      1400,
    );
    return () => clearTimeout(timer);
  }, [onboardingComplete]);
  return (
    <Screen scroll={false} edges={[]} contentStyle={styles.screen}>
      <ImageBackground
        source={require('../../../assets/images/barber-profile.png')}
        resizeMode="cover"
        style={styles.background}
        imageStyle={styles.image}
      >
        <View style={styles.scrim} />
        <View style={styles.center}>
          <View style={styles.mark}>
            <Text variant="display" color={colors.obsidianMatte}>
              S
            </Text>
          </View>
          <Text variant="display" color={colors.razorGold}>
            SNIPBOOK
          </Text>
          <Text variant="caption">Premium Grooming & Barbering Platform</Text>
          <View style={styles.loader} />
          <Text variant="caption" color={colors.textSecondary}>
            Your style. Your time.
          </Text>
        </View>
      </ImageBackground>
    </Screen>
  );
}
const styles = StyleSheet.create({
  screen: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0 },
  background: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  image: { width: '100%', maxWidth: '100%' },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,8,10,0.38)' },
  center: { alignItems: 'center', gap: spacing[2], padding: spacing[6], paddingBottom: spacing[8] },
  mark: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    backgroundColor: colors.razorGold,
  },
  loader: {
    width: 18,
    height: 18,
    marginTop: spacing[4],
    borderWidth: 2,
    borderColor: colors.border,
    borderTopColor: colors.razorGold,
    borderRadius: 9,
  },
});
