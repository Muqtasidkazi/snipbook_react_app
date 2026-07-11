import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { authApi } from '@/api/auth';
import { getDeviceId } from '@/auth/device-id';
import { normalizeIdentity } from '@/auth/identity';
import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button, Divider, Input, Text } from '@/components/ui';
import { colors, spacing, touchTarget } from '@/theme/tokens';
import { PasswordInput } from '@/components/password-input';
import { roleHomeHref } from '@/navigation/roles';
import { useAuthFlowStore } from '@/stores/auth-flow-store';
import { useSessionStore } from '@/stores/session-store';
import { loginSchema } from '@/schemas/auth';

type FormValues = { identity: string; password: string };
export default function LoginScreen() {
  const { t } = useTranslation('auth');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const completeSession = useSessionStore((state) => state.completeSession);
  const setChallenge = useAuthFlowStore((state) => state.setChallenge);
  const {
    control,
    handleSubmit,
    getValues,
    setError: setFieldError,
  } = useForm<FormValues>({
    defaultValues: { identity: '', password: '' },
  });

  const signIn = handleSubmit(async (values) => {
    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) =>
        setFieldError(issue.path[0] as keyof FormValues, { message: issue.message }),
      );
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await authApi.passwordSession({
        identity: normalizeIdentity(values.identity),
        password: values.password,
        deviceId: await getDeviceId(),
      });
      if (!result.success) return setError(result.error.message);
      await completeSession(result.data);
      router.replace(roleHomeHref(result.data.availableRoles[0]));
    } catch {
      setError('Sign in could not be completed on this device. Please try again.');
    } finally {
      setLoading(false);
    }
  });

  const requestOtp = async () => {
    const identity = normalizeIdentity(getValues('identity'));
    if (!identity.value) return setError(t('identityRequired'));
    setLoading(true);
    try {
      const result = await authApi.requestOtp({
        identity,
        channel: identity.type === 'email' ? 'email' : 'sms',
        purpose: 'login',
      });
      if (!result.success) return setError(result.error.message);
      setChallenge(result.data.challengeId, 'login', identity);
      router.push('/(auth)/otp');
    } catch {
      setError('OTP sign in could not be started. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormLayout
      title={t('signInTitle')}
      body={t('signInBody')}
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
      <Controller
        control={control}
        name="password"
        rules={{ required: t('passwordRequired'), minLength: 10 }}
        render={({ field, fieldState }) => (
          <PasswordInput
            label={t('password')}
            value={field.value}
            onChangeText={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <View style={styles.options}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: remember }}
          onPress={() => setRemember((value) => !value)}
          style={styles.remember}
        >
          <View style={[styles.checkbox, remember && styles.checked]}>
            {remember ? <Ionicons name="checkmark" size={14} color={colors.obsidianMatte} /> : null}
          </View>
          <Text variant="caption">Remember me</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(auth)/forgot-password')}
        >
          <Text variant="caption" color={colors.razorGold}>
            {t('forgotPassword')}
          </Text>
        </Pressable>
      </View>
      <Button loading={loading} onPress={() => void signIn()}>
        {t('signIn')}
      </Button>
      <Button disabled={loading} variant="secondary" onPress={() => void requestOtp()}>
        {t('signInWithOtp')}
      </Button>
      <View style={styles.or}>
        <Divider />
        <Text variant="caption" color={colors.textSecondary}>
          or continue with
        </Text>
      </View>
      <View style={styles.social}>
        {(['logo-google', 'logo-apple', 'logo-facebook'] as const).map((icon) => (
          <Pressable
            key={icon}
            accessibilityRole="button"
            accessibilityLabel={`${icon.replace('logo-', '')} sign in is not configured`}
            onPress={() =>
              Alert.alert(
                'Provider setup pending',
                `${icon.replace('logo-', '')} sign-in UI is ready. Credentials and backend callback configuration will be added later.`,
              )
            }
            style={styles.socialButton}
          >
            <Ionicons name={icon} size={22} color={colors.textSecondary} />
          </Pressable>
        ))}
      </View>
      <Button variant="ghost" onPress={() => router.push('/(auth)/register')}>
        Don&apos;t have an account? Sign up
      </Button>
    </AuthFormLayout>
  );
}

const styles = StyleSheet.create({
  options: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[2],
  },
  remember: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  checkbox: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
  },
  checked: { backgroundColor: colors.razorGold },
  or: { alignItems: 'center', gap: spacing[2] },
  social: { flexDirection: 'row', justifyContent: 'center', gap: spacing[3] },
  socialButton: {
    width: 48,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.obsidianMatte,
  },
});
