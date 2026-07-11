import type { ComponentProps, ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

import { Text } from './text';

type Props = Omit<ComponentProps<typeof Pressable>, 'children'> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  loading?: boolean;
};

export function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled,
  style,
  ...props
}: Props) {
  const isDisabled = disabled || loading;
  const foreground = variant === 'primary' ? colors.obsidianMatte : colors.offWhite;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...props}
      style={(state) => {
        const { pressed } = state;
        return [
          styles.base,
          styles[variant],
          pressed && styles.pressed,
          isDisabled && styles.disabled,
          typeof style === 'function' ? style(state) : style,
        ];
      }}
    >
      {loading ? (
        <ActivityIndicator color={foreground} />
      ) : (
        <Text variant="label" color={foreground}>
          {children}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: touchTarget.minimum,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[5],
    borderRadius: radii.medium,
    borderWidth: 1,
  },
  primary: { backgroundColor: colors.gold, borderColor: colors.gold },
  secondary: { backgroundColor: colors.deepSlate, borderColor: colors.razorGold },
  ghost: { backgroundColor: colors.transparent, borderColor: colors.border },
  destructive: { backgroundColor: colors.error, borderColor: colors.error },
  pressed: { opacity: 0.78 },
  disabled: { opacity: 0.45 },
});
