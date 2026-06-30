import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';

import { i18n } from '@/localization/i18n';
import { usePreferencesStore } from '@/stores/preferences-store';

export function LocalizationProvider({ children }: PropsWithChildren) {
  const language = usePreferencesStore((state) => state.language);
  useEffect(() => {
    void i18n.changeLanguage(language);
  }, [language]);
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
