import { Stack } from 'expo-router';
import { RoleGuard } from '@/components/role-guard';
export default function OwnerLayout() {
  return (
    <RoleGuard allowedRoles={['salon_owner']}>
      <Stack screenOptions={{ headerShown: false }} />
    </RoleGuard>
  );
}
