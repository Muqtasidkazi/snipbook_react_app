import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button } from '@/components/ui';
import { roleHomeHref } from '@/navigation/roles';
import { useSessionStore } from '@/stores/session-store';
import type { UserRole } from '@/types/session';

const roles: UserRole[] = ['customer', 'barber', 'salon_staff', 'salon_owner'];

export default function DevelopmentRoleScreen() {
  const { t } = useTranslation('auth');
  const start = useSessionStore((state) => state.startDevelopmentSession);
  return (
    <AuthFormLayout title={t('developmentTitle')} body={t('developmentBody')}>
      <View>
        {roles.map((role) => (
          <Button
            key={role}
            variant={role === 'customer' ? 'primary' : 'secondary'}
            onPress={() => {
              start(role);
              router.replace(roleHomeHref(role));
            }}
          >
            {t('continueAs', { role })}
          </Button>
        ))}
      </View>
    </AuthFormLayout>
  );
}
