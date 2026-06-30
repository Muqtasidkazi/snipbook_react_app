import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { PropsWithChildren } from 'react';
import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LocalizationProvider } from './localization-provider';
import { SessionProvider } from './session-provider';
import { AppThemeProvider } from './theme-provider';

export function AppProviders({ children }: PropsWithChildren) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: 1, staleTime: 30_000 }, mutations: { retry: 0 } },
      }),
  );
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={client}>
        <LocalizationProvider>
          <AppThemeProvider>
            <SessionProvider>{children}</SessionProvider>
          </AppThemeProvider>
        </LocalizationProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
