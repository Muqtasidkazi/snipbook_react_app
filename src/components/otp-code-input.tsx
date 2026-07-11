import { useRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radii, spacing, touchTarget, typography } from '@/theme/tokens';

export function OtpCodeInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const input = useRef<TextInput>(null);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Enter verification code"
      onPress={() => input.current?.focus()}
    >
      <View style={styles.row}>
        {Array.from({ length: 6 }, (_, index) => (
          <View key={index} style={[styles.box, index === value.length && styles.active]}>
            <Text variant="title" color={colors.gold}>
              {value[index] ?? ''}
            </Text>
          </View>
        ))}
      </View>
      <TextInput
        ref={input}
        value={value}
        onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, 6))}
        keyboardType="number-pad"
        maxLength={6}
        autoFocus
        style={styles.hidden}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing[2] },
  box: {
    flex: 1,
    minHeight: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.graphite,
    borderRadius: radii.small,
    backgroundColor: colors.obsidian,
  },
  active: { borderColor: colors.gold },
  hidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
    fontFamily: typography.family.regular,
  },
});
