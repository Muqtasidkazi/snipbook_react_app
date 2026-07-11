import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { authApi } from '@/api/auth';
import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button, Text } from '@/components/ui';
import { colors } from '@/theme/tokens';
import { PasswordInput } from '@/components/password-input';
import { useAuthFlowStore } from '@/stores/auth-flow-store';
import { resetPasswordSchema } from '@/schemas/auth';

export default function ResetPasswordScreen() {
  const { t } = useTranslation('auth');
  const token = useAuthFlowStore((state) => state.verificationToken);
  const clear = useAuthFlowStore((state) => state.clear);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    setError: setFieldError,
  } = useForm<{ password: string; confirmPassword: string }>({
    defaultValues: { password: '', confirmPassword: '' },
  });
  if (!token) return <Redirect href="/(auth)" />;
  const submit = handleSubmit(async (values) => {
    const parsed = resetPasswordSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) =>
        setFieldError(issue.path[0] as 'password' | 'confirmPassword', { message: issue.message }),
      );
      return;
    }
    const { password } = parsed.data;
    setLoading(true);
    const result = await authApi.resetPassword({ resetToken: token, newPassword: password });
    setLoading(false);
    if (!result.success) return setError(result.error.message);
    clear();
    router.replace('/(auth)/login');
  });
  return (
    <AuthFormLayout
      title={t('resetTitle')}
      body={t('resetBody')}
      error={error}
      onBack={() => router.back()}
    >
      <Controller
        control={control}
        name="password"
        rules={{ required: t('passwordRequired'), minLength: 10 }}
        render={({ field, fieldState }) => (
          <PasswordInput
            label={t('newPassword')}
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <Text variant="caption" color={colors.textSecondary}>
        ✓ At least 10 characters
      </Text>
      <Text variant="caption" color={colors.textSecondary}>
        ✓ Include a number and a special character for a stronger password
      </Text>
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <PasswordInput
            label="Confirm password"
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <Button loading={loading} onPress={() => void submit()}>
        {t('resetPassword')}
      </Button>
    </AuthFormLayout>
  );
}
