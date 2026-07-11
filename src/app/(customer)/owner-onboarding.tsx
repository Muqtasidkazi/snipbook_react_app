import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { authApi } from '@/api/auth';
import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button, Input, Text } from '@/components/ui';
import { colors } from '@/theme/tokens';

type FormValues = {
  legalName: string;
  contactName: string;
  email: string;
  phone: string;
  proposedStoreName: string;
  city: string;
};

const fields: (keyof FormValues)[] = [
  'legalName',
  'contactName',
  'email',
  'phone',
  'proposedStoreName',
  'city',
];

export default function OwnerOnboardingScreen() {
  const { t } = useTranslation('auth');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(false);
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: {
      legalName: '',
      contactName: '',
      email: '',
      phone: '',
      proposedStoreName: '',
      city: '',
    },
  });
  const submit = handleSubmit(async (values) => {
    setLoading(true);
    const result = await authApi.ownerOnboarding(values);
    setLoading(false);
    if (!result.success) return setError(result.error.message);
    setPending(result.data.status === 'pending');
  });
  return (
    <AuthFormLayout title={t('ownerOnboardingTitle')} body={t('ownerOnboardingBody')} error={error}>
      {pending ? <Text color={colors.gold}>{t('requestPending')}</Text> : null}
      {!pending
        ? fields.map((name) => (
            <Controller
              key={name}
              control={control}
              name={name}
              rules={{ required: t('fieldRequired') }}
              render={({ field, fieldState }) => (
                <Input
                  label={t(name)}
                  value={field.value}
                  onChangeText={field.onChange}
                  autoCapitalize={name === 'email' ? 'none' : 'words'}
                  keyboardType={
                    name === 'phone' ? 'phone-pad' : name === 'email' ? 'email-address' : 'default'
                  }
                  error={fieldState.error?.message}
                />
              )}
            />
          ))
        : null}
      {!pending ? (
        <Button disabled={loading} onPress={() => void submit()}>
          {loading ? t('working') : t('submitRequest')}
        </Button>
      ) : null}
    </AuthFormLayout>
  );
}
