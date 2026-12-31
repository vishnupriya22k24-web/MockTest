import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppTextInput from '../components/AppTextInput.native';
import AppButton from '../components/AppButton.native';
import { mobileTheme } from '../theme/mobileTheme';
import { validateRegistration } from '../utils/validation';
import { useAuth } from '../context/AuthContext';

export default function RegistrationScreen({ navigation }) {
  const { register, authError, clearAuthError } = useAuth();
  const [secure, setSecure] = useState(true);
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    age: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const update = (field, value) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    clearAuthError();
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateRegistration(nextForm).errors);
  };

  const submit = async () => {
    const validation = validateRegistration(form);
    setErrors(validation.errors);
    if (validation.isValid) {
      await register(form);
    }
  };

  const validation = validateRegistration(form);

  return (
    <SafeAreaView style={styles.page}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </Pressable>
          <View style={styles.card}>
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.intro}>Join the adventure and start learning through play.</Text>
            <AppTextInput label="Student name" icon="👋" placeholder="Enter your full name" autoComplete="name" value={form.name} onChangeText={(value) => update('name', value)} />
            {touched.name && errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}
            <AppTextInput label="Username" icon="@" placeholder="Choose a fun username" autoCapitalize="none" value={form.username} onChangeText={(value) => update('username', value)} />
            {touched.username && errors.username ? <Text style={styles.error}>{errors.username}</Text> : null}
            <AppTextInput label="Email" icon="✉" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" value={form.email} onChangeText={(value) => update('email', value)} />
            {touched.email && errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}
            <AppTextInput label="Age" icon="🎂" placeholder="Enter age" keyboardType="number-pad" value={form.age} onChangeText={(value) => update('age', value)} />
            {touched.age && errors.age ? <Text style={styles.error}>{errors.age}</Text> : null}
            <View style={styles.passwordWrap}>
              <AppTextInput label="Password" icon="🔒" placeholder="At least 6 characters" secureTextEntry={secure} autoComplete="new-password" value={form.password} onChangeText={(value) => update('password', value)} />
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
            <AppTextInput
              label="Confirm password"
              icon="🔐"
              placeholder="Re-enter your password"
              secureTextEntry={secure}
              autoComplete="new-password"
              value={form.confirmPassword}
              onChangeText={(value) => update('confirmPassword', value)}
            />
            {touched.confirmPassword && errors.confirmPassword ? (
              <Text style={styles.error}>{errors.confirmPassword}</Text>
            ) : null}
            {authError ? <Text style={styles.error}>{authError}</Text> : null}
            <AppButton
              text="Register"
              onPress={submit}
              disabled={!validation.isValid}
            />
            <Pressable onPress={() => navigation.navigate('Login')}>
              <Text style={styles.login}>
                Already have an account? <Text style={styles.link}>Log in</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  container: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  back: { marginBottom: 16, color: mobileTheme.colors.text.secondary, fontWeight: '800' },
  card: {
    gap: 14,
    borderRadius: mobileTheme.borderRadius.xl,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  title: { color: mobileTheme.colors.text.primary, fontSize: 34, fontWeight: '800' },
  intro: { color: mobileTheme.colors.text.secondary, marginBottom: 4 },
  passwordWrap: { position: 'relative' },
  eye: { position: 'absolute', right: 10, bottom: 14 },
  login: { textAlign: 'center', color: mobileTheme.colors.text.secondary },
  link: { color: mobileTheme.colors.primary.dark, fontWeight: '800' },
  error: { color: mobileTheme.colors.error.dark, fontSize: 13 },
});
