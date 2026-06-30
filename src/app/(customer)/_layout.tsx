import { Tabs } from 'expo-router';
import { RoleGuard } from '@/components/role-guard';
import { colors } from '@/theme/tokens';
export default function CustomerLayout() {
  return (
    <RoleGuard allowedRoles={['customer']}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.gold,
          tabBarStyle: { backgroundColor: colors.charcoal, borderTopColor: colors.graphite },
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
      </Tabs>
    </RoleGuard>
  );
}
