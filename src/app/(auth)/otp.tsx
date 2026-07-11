import { Redirect, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { authApi } from '@/api/auth';
import { getDeviceId } from '@/auth/device-id';
import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button, Text } from '@/components/ui';
import { OtpCodeInput } from '@/components/otp-code-input';
import { colors } from '@/theme/tokens';
import { roleHomeHref } from '@/navigation/roles';
import { useAuthFlowStore } from '@/stores/auth-flow-store';
import { useSessionStore } from '@/stores/session-store';
import { environment } from '@/config/environment';
import { otpSchema } from '@/schemas/auth';

export default function OtpScreen() {
  const { t } = useTranslation('auth');
  const challengeId = useAuthFlowStore((state) => state.challengeId);
  const purpose = useAuthFlowStore((state) => state.purpose);
  const setVerificationToken = useAuthFlowStore((state) => state.setVerificationToken);
  const resendIdentity = useAuthFlowStore((state) => state.resendIdentity);
  const setChallenge = useAuthFlowStore((state) => state.setChallenge);
  const clear = useAuthFlowStore((state) => state.clear);
  const completeSession = useSessionStore((state) => state.completeSession);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const {
    control,
    handleSubmit,
    setError: setFieldError,
  } = useForm<{ code: string }>({ defaultValues: { code: '' } });
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  if (!challengeId || !purpose) return <Redirect href="/(auth)" />;

  const resend = async () => {
    if (!resendIdentity || seconds > 0) return;
    setLoading(true);
    setError(null);
    const result = await authApi.requestOtp({
      identity: resendIdentity,
      channel: resendIdentity.type === 'email' ? 'email' : 'sms',
      purpose,
    });
    setLoading(false);
    if (!result.success) return setError(result.error.message);
    setChallenge(result.data.challengeId, purpose, resendIdentity);
    setSeconds(30);
  };
  const destination =
    resendIdentity?.type === 'phone'
      ? resendIdentity.value.replace(/.(?=.{4})/g, '•')
      : resendIdentity?.value;

  const submit = handleSubmit(async ({ code }) => {
    const parsed = otpSchema.safeParse({ code });
    if (!parsed.success) {
      setFieldError('code', { message: parsed.error.issues[0]?.message ?? t('fieldRequired') });
      return;
    }
    setLoading(true);
    setError(null);
    const verified = await authApi.verifyOtp({ challengeId, code });
    if (!verified.success) {
      setLoading(false);
      return setError(verified.error.message);
    }
    if (purpose === 'password_reset') {
      setVerificationToken(verified.data.verificationToken);
      setLoading(false);
      router.replace('/(auth)/reset-password');
      return;
    }
    const session = await authApi.otpSession({
      verificationToken: verified.data.verificationToken,
      deviceId: await getDeviceId(),
    });
    setLoading(false);
    if (!session.success) return setError(session.error.message);
    await completeSession(session.data);
    clear();
    router.replace(roleHomeHref(session.data.availableRoles[0]));
  });

  return (
    <AuthFormLayout
      title={t('otpTitle')}
      body={destination ? `Enter the 6-digit code sent to ${destination}.` : t('otpBody')}
      error={error}
      onBack={() => router.back()}
    >
      <Controller
        control={control}
        name="code"
        rules={{ required: t('fieldRequired'), minLength: 6, maxLength: 6 }}
        render={({ field, fieldState }) => (
          <>
            <OtpCodeInput value={field.value} onChange={field.onChange} />
            {fieldState.error?.message ? (
              <Text variant="caption" color={colors.danger}>
                {fieldState.error.message}
              </Text>
            ) : null}
          </>
        )}
      />
      <Button loading={loading} onPress={() => void submit()}>
        {t('verify')}
      </Button>
      <Button
        variant="ghost"
        disabled={seconds > 0 || !resendIdentity || loading}
        onPress={() => void resend()}
      >
        {seconds > 0 ? `Resend code in 00:${String(seconds).padStart(2, '0')}` : 'Resend code'}
      </Button>
      {environment.appEnv !== 'production' ? (
        <Text variant="caption" color={colors.muted}>
          Development code: 123456
        </Text>
      ) : null}
    </AuthFormLayout>
  );
}
