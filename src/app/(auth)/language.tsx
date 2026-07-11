import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, Card, Chip, Header, Screen, Text } from '@/components/ui';
import { i18n } from '@/localization/i18n';
import { usePreferencesStore, type AppLanguage } from '@/stores/preferences-store';
import { colors, spacing } from '@/theme/tokens';
const languages: { code: AppLanguage; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
];
export default function LanguageScreen() {
  const language = usePreferencesStore((s) => s.language);
  const setLanguage = usePreferencesStore((s) => s.setLanguage);
  const select = (code: AppLanguage) => {
    setLanguage(code);
    void i18n.changeLanguage(code);
  };
  return (
    <Screen>
      <Header title="Choose language" onBack={() => router.back()} />
      <Text color={colors.textSecondary}>You can change this later from Profile.</Text>
      <Card>
        {languages.map((item) => (
          <Chip key={item.code} selected={language === item.code} onPress={() => select(item.code)}>
            <View style={styles.option}>
              <Text color={language === item.code ? colors.obsidianMatte : colors.offWhite}>
                {item.native}
              </Text>
              <Text
                variant="caption"
                color={language === item.code ? colors.obsidianMatte : colors.textSecondary}
              >
                {item.label}
              </Text>
            </View>
          </Chip>
        ))}
      </Card>
      <Button onPress={() => router.push('/(auth)/location' as never)}>Continue</Button>
    </Screen>
  );
}
const styles = StyleSheet.create({
  option: { minWidth: 180, alignItems: 'center', gap: spacing[1] },
});
