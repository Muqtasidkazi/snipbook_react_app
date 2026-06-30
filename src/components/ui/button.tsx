import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radii, spacing, touchTarget } from '@/theme/tokens';

import { Text } from './text';

type Props = Omit<ComponentProps<typeof Pressable>, 'children'> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({ children, variant = 'primary', disabled, style, ...props }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      {...props}
      style={(state) => {
        const { pressed } = state;
        return [
          styles.base,
          styles[variant],
          pressed && styles.pressed,
          disabled && styles.disabled,
          typeof style === 'function' ? style(state) : style,
        ];
      }}
    >
      <Text variant="label" color={variant === 'primary' ? colors.obsidian : colors.ivory}>
        {children}
      </Text>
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
  secondary: { backgroundColor: colors.graphite, borderColor: colors.gold },
  ghost: { backgroundColor: colors.transparent, borderColor: colors.graphite },
  pressed: { opacity: 0.78 },
  disabled: { opacity: 0.45 },
});
