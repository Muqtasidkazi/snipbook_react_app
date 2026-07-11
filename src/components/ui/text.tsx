import type { ComponentProps } from 'react';
import { StyleSheet, Text as NativeText } from 'react-native';

import { colors, typography } from '@/theme/tokens';

type Variant = 'body' | 'caption' | 'label' | 'title' | 'display';
type Props = ComponentProps<typeof NativeText> & { variant?: Variant; color?: string };

export function Text({ variant = 'body', color = colors.ivory, style, ...props }: Props) {
  return <NativeText {...props} style={[styles.base, styles[variant], { color }, style]} />;
}

export const AppText = Text;

const styles = StyleSheet.create({
  base: { fontFamily: typography.family.regular },
  body: { fontSize: typography.size.body, lineHeight: typography.lineHeight.body },
  caption: { fontSize: typography.size.caption, lineHeight: typography.lineHeight.caption },
  label: {
    fontFamily: typography.family.semibold,
    fontSize: typography.size.label,
    lineHeight: typography.lineHeight.label,
  },
  title: {
    fontFamily: typography.family.bold,
    fontSize: typography.size.title,
    lineHeight: typography.lineHeight.title,
  },
  display: {
    fontFamily: typography.family.bold,
    fontSize: typography.size.display,
    lineHeight: typography.lineHeight.display,
  },
});
