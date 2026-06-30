import { createContext } from 'react';
import type { PropsWithChildren } from 'react';

import { colors, radii, shadows, spacing, touchTarget, typography } from '@/theme/tokens';

export const appTheme = { colors, typography, spacing, radii, shadows, touchTarget } as const;
export const AppThemeContext = createContext(appTheme);

export function AppThemeProvider({ children }: PropsWithChildren) {
  return <AppThemeContext.Provider value={appTheme}>{children}</AppThemeContext.Provider>;
}
