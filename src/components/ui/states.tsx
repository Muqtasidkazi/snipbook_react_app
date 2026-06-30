import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme/tokens';
import { Button } from './button';
import { Text } from './text';

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <View style={styles.state}>
      <ActivityIndicator color={colors.gold} size="large" />
      <Text color={colors.muted}>{label}</Text>
    </View>
  );
}
export function EmptyState({ title, body }: { title: string; body?: string }) {
  return (
    <View style={styles.state}>
      <Text variant="title">{title}</Text>
      {body ? <Text color={colors.muted}>{body}</Text> : null}
    </View>
  );
}
export function ErrorState({ title, onRetry }: { title: string; onRetry?: () => void }) {
  return (
    <View style={styles.state}>
      <Text variant="title" color={colors.danger}>
        {title}
      </Text>
      {onRetry ? <Button onPress={onRetry}>Try again</Button> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  state: { alignItems: 'center', justifyContent: 'center', gap: spacing[3], padding: spacing[6] },
});
