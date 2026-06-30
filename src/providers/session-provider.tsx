import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';

import { useSessionStore } from '@/stores/session-store';

export function SessionProvider({ children }: PropsWithChildren) {
  const hydrate = useSessionStore((state) => state.hydrate);
  useEffect(() => {
    void hydrate();
  }, [hydrate]);
  return children;
}
