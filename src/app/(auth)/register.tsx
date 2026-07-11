import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { authApi } from '@/api/auth';
import { normalizePhone } from '@/auth/identity';
import { AuthFormLayout } from '@/components/auth-form-layout';
import { Button, Input, Text } from '@/components/ui';
import { PasswordInput } from '@/components/password-input';
import { colors, spacing, touchTarget } from '@/theme/tokens';
import { useAuthFlowStore } from '@/stores/auth-flow-store';
import { registerSchema } from '@/schemas/auth';

type FormValues = {
  displayName: string;
  phone: string;
  email: string;
  password: string;
};

export default function RegisterScreen() {
  const { t } = useTranslation('auth');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const setChallenge = useAuthFlowStore((state) => state.setChallenge);
  const {
    control,
    handleSubmit,
    setError: setFieldError,
  } = useForm<FormValues>({
    defaultValues: { displayName: '', phone: '', email: '', password: '' },
  });
  const submit = handleSubmit(async (values) => {
    if (!acceptedTerms) {
      setError('Accept the Terms & Conditions and Privacy Policy to continue.');
      return;
    }
    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) =>
        setFieldError(issue.path[0] as keyof FormValues, { message: issue.message }),
      );
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await authApi.registerCustomer({
        displayName: values.displayName.trim(),
        phone: normalizePhone(values.phone),
        ...(values.email.trim() ? { email: values.email.trim().toLowerCase() } : {}),
        password: values.password,
        acceptedTermsVersion: '2026-06-01',
      });
      if (!result.success) return setError(result.error.message);
      setChallenge(result.data.challengeId, 'registration', {
        type: 'phone',
        value: normalizePhone(values.phone),
      });
      router.push('/(auth)/otp');
    } catch {
      setError('Account creation could not be completed. Check the connection and try again.');
    } finally {
      setLoading(false);
    }
  });

  return (
    <AuthFormLayout
      title={t('registerTitle')}
      body={t('registerBody')}
      error={error}
      onBack={() => router.back()}
    >
      {(['displayName', 'phone', 'email', 'password'] as const).map((name) => (
        <Controller
          key={name}
          control={control}
          name={name}
          rules={{
            required: name === 'email' ? false : t('fieldRequired'),
            ...(name === 'password' ? { minLength: 10 } : {}),
          }}
          render={({ field, fieldState }) => {
            const Field = name === 'password' ? PasswordInput : Input;
            return (
              <Field
                label={t(name)}
                value={field.value}
                onChangeText={field.onChange}
                autoCapitalize={name === 'displayName' ? 'words' : 'none'}
                keyboardType={
                  name === 'phone' ? 'phone-pad' : name === 'email' ? 'email-address' : 'default'
                }
                placeholder={name === 'phone' ? '98765 43210' : undefined}
                leading={name === 'phone' ? <Text color={colors.offWhite}>+91</Text> : undefined}
                error={fieldState.error?.message}
              />
            );
          }}
        />
      ))}
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: acceptedTerms }}
        onPress={() => setAcceptedTerms((value) => !value)}
        style={styles.terms}
      >
        <View style={[styles.checkbox, acceptedTerms && styles.checked]}>
          {acceptedTerms ? (
            <Ionicons name="checkmark" size={16} color={colors.obsidianMatte} />
          ) : null}
        </View>
        <Text variant="caption" color={colors.textSecondary} style={styles.termsCopy}>
          I agree to the{' '}
          <Text variant="caption" color={colors.razorGold}>
            Terms & Conditions
          </Text>{' '}
          and{' '}
          <Text variant="caption" color={colors.razorGold}>
            Privacy Policy
          </Text>
          .
        </Text>
      </Pressable>
      <Button loading={loading} onPress={() => void submit()}>
        {t('createAccount')}
      </Button>
      <Button variant="ghost" onPress={() => router.replace('/(auth)/login')}>
        Already have an account? Login
      </Button>
    </AuthFormLayout>
  );
}

const styles = StyleSheet.create({
  terms: {
    minHeight: touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  checkbox: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
  },
  checked: { backgroundColor: colors.razorGold, borderColor: colors.razorGold },
  termsCopy: { flex: 1 },
});
