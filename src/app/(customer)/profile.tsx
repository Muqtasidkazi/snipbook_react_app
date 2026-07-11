import { router } from 'expo-router';
import { Button, Card, Screen, Text } from '@/components/ui';
import { useSessionStore } from '@/stores/session-store';
export default function ProfileScreen() {
  const user = useSessionStore((state) => state.user);
  const signOut = useSessionStore((state) => state.signOut);
  return (
    <Screen>
      <Text variant="display">Profile</Text>
      <Card>
        <Text variant="title">{user?.displayName}</Text>
        <Text>{user?.email ?? user?.phone}</Text>
      </Card>
      <Button
        variant="secondary"
        onPress={() => void signOut().then(() => router.replace('/(auth)'))}
      >
        Sign out
      </Button>
    </Screen>
  );
}
