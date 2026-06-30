import { Stack } from 'expo-router';
import { RoleGuard } from '@/components/role-guard';
export default function ProfessionalLayout() {
  return (
    <RoleGuard allowedRoles={['barber']}>
      <Stack screenOptions={{ headerShown: false }} />
    </RoleGuard>
  );
}
