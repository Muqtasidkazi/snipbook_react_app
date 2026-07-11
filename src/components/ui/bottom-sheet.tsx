import type { PropsWithChildren } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '@/theme/tokens';

export function BottomSheet({
  visible,
  onDismiss,
  children,
}: PropsWithChildren<{ visible: boolean; onDismiss: () => void }>) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onDismiss}
    >
      <View style={styles.root}>
        <Pressable accessibilityLabel="Close sheet" style={styles.backdrop} onPress={onDismiss} />
        <View style={styles.sheet}>
          <SafeAreaView edges={['bottom']} style={styles.safeContent}>
            <View style={styles.handle} />
            {children}
          </SafeAreaView>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.64)' },
  sheet: {
    maxHeight: '88%',
    borderTopLeftRadius: radii.large,
    borderTopRightRadius: radii.large,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.obsidianMatte,
    overflow: 'hidden',
  },
  safeContent: { gap: spacing[4], padding: spacing[4], backgroundColor: colors.obsidianMatte },
  handle: {
    width: 40,
    height: 4,
    alignSelf: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.textSecondary,
  },
});
