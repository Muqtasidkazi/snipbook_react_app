import { router } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { authApi } from '@/api/auth';
import { normalizeIdentity } from '@/auth/identity';
import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button, Input } from '@/components/ui';
import { useAuthFlowStore } from '@/stores/auth-flow-store';
import { forgotPasswordSchema } from '@/schemas/auth';

export default function ForgotPasswordScreen() {
  const { t } = useTranslation('auth');
  const setChallenge = useAuthFlowStore((state) => state.setChallenge);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    setError: setFieldError,
  } = useForm<{ identity: string }>({
    defaultValues: { identity: '' },
  });
  const submit = handleSubmit(async ({ identity: rawIdentity }) => {
    const parsed = forgotPasswordSchema.safeParse({ identity: rawIdentity });
    if (!parsed.success) {
      setFieldError('identity', {
        message: parsed.error.issues[0]?.message ?? t('identityRequired'),
      });
      return;
    }
    const identity = normalizeIdentity(rawIdentity);
    setLoading(true);
    const result = await authApi.forgotPassword(identity);
    setLoading(false);
    if (!result.success) return setError(result.error.message);
    setChallenge(result.data.challengeId, 'password_reset', identity);
    router.push('/(auth)/otp');
  });
  return (
    <AuthFormLayout
      title={t('forgotTitle')}
      body={t('forgotBody')}
      error={error}
      onBack={() => router.back()}
    >
      <Controller
        control={control}
        name="identity"
        rules={{ required: t('identityRequired') }}
        render={({ field, fieldState }) => (
          <Input
            label={t('emailOrPhone')}
            value={field.value}
            onChangeText={field.onChange}
            autoCapitalize="none"
            placeholder="Email or +91 phone number"
            error={fieldState.error?.message}
          />
        )}
      />
      <Button loading={loading} onPress={() => void submit()}>
        {t('sendOtp')}
      </Button>
      <Button variant="ghost" onPress={() => router.replace('/(auth)/login')}>
        Remembered your password? Login
      </Button>
    </AuthFormLayout>
  );
}
