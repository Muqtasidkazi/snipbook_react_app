import { Redirect } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { LoadingState, Screen } from '@/components/ui';
import { roleHomeHref } from '@/navigation/roles';
import { useSessionStore } from '@/stores/session-store';

export default function BootstrapRoute() {
  const { t } = useTranslation('common');
  const hydrationState = useSessionStore((state) => state.hydrationState);
  const user = useSessionStore((state) => state.user);
  const activeRole = useSessionStore((state) => state.activeRole);
  if (hydrationState !== 'hydrated')
    return (
      <Screen scroll={false}>
        <LoadingState label={t('loading')} />
      </Screen>
    );
  return <Redirect href={user ? roleHomeHref(activeRole) : '/(auth)'} />;
}
