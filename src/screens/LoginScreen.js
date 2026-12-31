import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AppTextInput from '../components/AppTextInput.native';
import AppButton from '../components/AppButton.native';
import { mobileTheme } from '../theme/mobileTheme';
import { validateLogin } from '../utils/validation';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login, authError, clearAuthError } = useAuth();
  const [secure, setSecure] = useState(true);
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const updateIdentity = (value) => {
    setIdentity(value);
    clearAuthError();
    setTouched((current) => ({ ...current, identity: true }));
    setErrors(validateLogin({ identity: value, password }).errors);
  };

  const updatePassword = (value) => {
    setPassword(value);
    clearAuthError();
    setTouched((current) => ({ ...current, password: true }));
    setErrors(validateLogin({ identity, password: value }).errors);
  };

  const submit = async () => {
    const validation = validateLogin({ identity, password });
    setErrors(validation.errors);
    if (validation.isValid) {
      await login({ identity, password });
    }
  };

  const validation = validateLogin({ identity, password });

  return (
    <SafeAreaView style={styles.page}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome back!</Text>
          <Text style={styles.intro}>Log in and continue your coding adventure.</Text>
          <AppTextInput
            label="Email or username"
            placeholder="Enter email or username"
            autoCapitalize="none"
            autoComplete="username"
            keyboardType="email-address"
            value={identity}
            onChangeText={updateIdentity}
          />
          {touched.identity && errors.identity ? <Text style={styles.error}>{errors.identity}</Text> : null}
          <View style={styles.passwordWrap}>
            <AppTextInput
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              secureTextEntry={secure}
              value={password}
              onChangeText={updatePassword}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={secure ? 'Show password' : 'Hide password'}
              onPress={() => setSecure((value) => !value)}
              style={styles.eye}
            >
              <Text>{secure ? 'Show' : 'Hide'}</Text>
            </Pressable>
          </View>
          {touched.password && errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}
          {authError ? <Text style={styles.error}>{authError}</Text> : null}
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              Alert.alert(
                'Password recovery',
                'Ask a parent or teacher to verify your account and reset the password.',
              )
            }
          >
            <Text style={styles.link}>Forgot password?</Text>
          </Pressable>
          <AppButton
            text="Log in"
            onPress={submit}
            disabled={!validation.isValid}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('Registration')}
          >
            <Text style={styles.register}>
              New here? <Text style={styles.linkInline}>Register</Text>
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  back: {
    marginBottom: 16,
    color: mobileTheme.colors.text.secondary,
    fontWeight: '800',
  },
  card: {
    gap: 16,
    borderRadius: mobileTheme.borderRadius.xl,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: '800',
  },
  intro: {
    color: mobileTheme.colors.text.secondary,
  },
  passwordWrap: { position: 'relative' },
  eye: {
    position: 'absolute',
    right: 10,
    bottom: 14,
  },
  link: {
    alignSelf: 'flex-end',
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  register: {
    textAlign: 'center',
    color: mobileTheme.colors.text.secondary,
  },
  linkInline: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  error: {
    color: mobileTheme.colors.error.dark,
    fontSize: 13,
  },
});
