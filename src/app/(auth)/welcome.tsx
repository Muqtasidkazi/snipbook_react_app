import { router } from 'expo-router';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Button, Screen, Text } from '@/components/ui';
import { environment } from '@/config/environment';
import { colors, radii, spacing } from '@/theme/tokens';
const salonHero = require('../../../assets/images/salon-hero.png');
export default function WelcomeScreen() {
  return (
    <Screen scroll={false} edges={[]} contentStyle={styles.screen}>
      <ImageBackground
        source={salonHero}
        resizeMode="cover"
        style={styles.background}
        imageStyle={styles.image}
      >
        <View style={styles.scrim} />
        <View style={styles.brand}>
          <Text variant="title" color={colors.razorGold}>
            SNIPBOOK
          </Text>
          <Text variant="caption">Your style. Your time.</Text>
        </View>
        <View style={styles.content}>
          <Text variant="display">Look Great.{`\n`}Feel Confident.</Text>
          <Text color={colors.textSecondary}>
            Discover trusted salons, expert barbers and premium grooming near you.
          </Text>
          <Button onPress={() => router.push('/(auth)/language' as never)}>Get Started</Button>
          <Button variant="secondary" onPress={() => router.push('/(auth)/login')}>
            Sign In
          </Button>
          {environment.appEnv !== 'production' ? (
            <Button variant="ghost" onPress={() => router.push('/(auth)/development')}>
              Development preview · OTP 123456
            </Button>
          ) : null}
        </View>
      </ImageBackground>
    </Screen>
  );
}
const styles = StyleSheet.create({
  screen: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 0 },
  background: { flex: 1, justifyContent: 'space-between', padding: spacing[4] },
  image: { width: '100%', maxWidth: '100%' },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,8,10,0.58)' },
  brand: { paddingTop: spacing[8], gap: spacing[1] },
  content: {
    gap: spacing[3],
    padding: spacing[4],
    borderRadius: radii.large,
    backgroundColor: 'rgba(18,20,20,0.9)',
  },
});
