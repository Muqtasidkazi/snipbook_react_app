import { forwardRef, type ReactNode } from 'react';
import type { TextInputProps } from 'react-native';
import { StyleSheet, TextInput, View } from 'react-native';

import { colors, radii, spacing, touchTarget, typography } from '@/theme/tokens';
import { Text } from './text';

type Props = TextInputProps & {
  label: string;
  error?: string | undefined;
  helperText?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export const Input = forwardRef<TextInput, Props>(function Input(
  { label, error, helperText, leading, trailing, style, ...props },
  ref,
) {
  return (
    <View style={styles.wrapper}>
      <Text variant="label">{label}</Text>
      <View style={[styles.inputFrame, error && styles.invalid]}>
        {leading}
        {
          <TextInput
            ref={ref}
            placeholderTextColor={colors.muted}
            {...props}
            style={[styles.input, style]}
          />
        }
        {trailing}
      </View>
      {error ? (
        <Text variant="caption" color={colors.danger}>
          {error}
        </Text>
      ) : helperText ? (
        <Text variant="caption" color={colors.textSecondary}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: spacing[1] },
  inputFrame: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.medium,
    backgroundColor: colors.deepSlate,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: spacing[2],
    color: colors.offWhite,
    fontFamily: typography.family.regular,
    fontSize: typography.size.body,
  },
  invalid: { borderColor: colors.danger },
});
