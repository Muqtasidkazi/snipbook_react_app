import type { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  obsidian: '#0D0D0F',
  charcoal: '#17171B',
  graphite: '#232329',
  gold: '#D7A84B',
  goldSoft: '#F0CE88',
  ivory: '#F7F2E8',
  muted: '#AAA6A0',
  danger: '#FF7878',
  success: '#67C79A',
  transparent: 'transparent',
} as const;

export const typography = {
  family: {
    regular: 'Montserrat_400Regular',
    medium: 'Montserrat_500Medium',
    semibold: 'Montserrat_600SemiBold',
    bold: 'Montserrat_700Bold',
  },
  size: { caption: 12, body: 16, label: 14, title: 24, display: 34 },
  lineHeight: { caption: 16, body: 24, label: 20, title: 32, display: 42 },
} as const;

export const spacing = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40 } as const;
export const radii = { small: 8, medium: 14, large: 22, pill: 999 } as const;
export const touchTarget = { minimum: 48 } as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 6,
  } satisfies ViewStyle,
} as const;

export type AppTextStyle = TextStyle;
