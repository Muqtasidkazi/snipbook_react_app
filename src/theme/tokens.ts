import type { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  razorGold: '#C9A84C',
  obsidianMatte: '#121414',
  deepSlate: '#1A1C1C',
  offWhite: '#F0EDE8',
  textSecondary: 'rgba(240,237,232,0.68)',
  border: 'rgba(201,168,76,0.28)',
  error: '#D9534F',
  success: '#4CAF50',
  warning: '#F5A623',
  transparent: 'transparent',

  // Compatibility aliases used by existing screens during slice-wise migration.
  gold: '#C9A84C',
  goldSoft: '#D9BF79',
  obsidian: '#121414',
  charcoal: '#1A1C1C',
  graphite: 'rgba(201,168,76,0.28)',
  ivory: '#F0EDE8',
  muted: 'rgba(240,237,232,0.68)',
  danger: '#D9534F',
} as const;

export const typography = {
  family: {
    regular: 'Montserrat_400Regular',
    medium: 'Montserrat_500Medium',
    semibold: 'Montserrat_600SemiBold',
    bold: 'Montserrat_700Bold',
  },
  size: { caption: 12, body: 16, label: 14, title: 24, display: 32 },
  lineHeight: { caption: 16, body: 24, label: 20, title: 32, display: 40 },
} as const;

// An 8px base grid; half steps remain available for compact icon/text alignment.
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  8: 48,
  10: 64,
} as const;

export const sectionSpacing = 32;
export const radii = { small: 8, medium: 8, large: 8, pill: 999 } as const;
export const touchTarget = { minimum: 44 } as const;

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  } satisfies ViewStyle,
} as const;

export type AppTextStyle = TextStyle;
