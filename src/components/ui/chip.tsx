import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { colors, radii, spacing, touchTarget } from '@/theme/tokens';
import { Text } from './text';

type Props = Omit<ComponentProps<typeof Pressable>, 'children'> & {
  children: ReactNode;
  selected?: boolean;
};

export function Chip({ children, selected = false, style, ...props }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      {...props}
      style={(state) => [
        styles.base,
        selected && styles.selected,
        state.pressed && styles.pressed,
        typeof style === 'function' ? style(state) : style,
      ]}
    >
      <Text variant="label" color={selected ? colors.obsidianMatte : colors.offWhite}>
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
    paddingHorizontal: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    backgroundColor: colors.transparent,
  },
  selected: { backgroundColor: colors.razorGold, borderColor: colors.razorGold },
  pressed: { opacity: 0.78 },
});
