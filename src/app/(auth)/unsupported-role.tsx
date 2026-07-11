import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button, Card, Screen, Text } from '@/components/ui';
import { useSessionStore } from '@/stores/session-store';

export default function UnsupportedRoleScreen() {
  const { t } = useTranslation('auth');
  const signOut = useSessionStore((state) => state.signOut);
  return (
    <Screen>
      <Card>
        <Text variant="title">{t('administrationTitle')}</Text>
        <Text>{t('administrationBody')}</Text>
        <Button
          onPress={() => {
            void signOut().then(() => router.replace('/(auth)'));
          }}
        >
          {t('signOut')}
        </Button>
      </Card>
    </Screen>
  );
}
