import { forwardRef } from 'react';
import type { TextInputProps } from 'react-native';
import { StyleSheet, TextInput, View } from 'react-native';

import { colors, radii, spacing, touchTarget, typography } from '@/theme/tokens';
import { Text } from './text';

type Props = TextInputProps & { label: string; error?: string };

export const Input = forwardRef<TextInput, Props>(function Input(
  { label, error, style, ...props },
  ref,
) {
  return (
    <View style={styles.wrapper}>
      <Text variant="label">{label}</Text>
      <TextInput
        ref={ref}
        placeholderTextColor={colors.muted}
        {...props}
        style={[styles.input, error && styles.invalid, style]}
      />
      {error ? (
        <Text variant="caption" color={colors.danger}>
          {error}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: spacing[2] },
  input: {
    minHeight: touchTarget.minimum,
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.graphite,
    borderRadius: radii.medium,
    backgroundColor: colors.charcoal,
    color: colors.ivory,
    fontFamily: typography.family.regular,
    fontSize: typography.size.body,
  },
  invalid: { borderColor: colors.danger },
});
