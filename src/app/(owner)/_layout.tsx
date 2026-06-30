import { Stack } from 'expo-router';
import { RoleGuard } from '@/components/role-guard';
export default function OwnerLayout() {
  return (
    <RoleGuard allowedRoles={['owner', 'admin']}>
      <Stack screenOptions={{ headerShown: false }} />
    </RoleGuard>
  );
}
