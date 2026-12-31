import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppTextInput from '../components/AppTextInput.native';
import AppButton from '../components/AppButton.native';
import { mobileTheme } from '../theme/mobileTheme';

export default function RegistrationScreen({ navigation }) {
  const [secure, setSecure] = useState(true);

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
            <AppTextInput label="Student name" icon="👋" placeholder="Enter your full name" autoComplete="name" />
            <AppTextInput label="Username" icon="@" placeholder="Choose a fun username" autoCapitalize="none" />
            <AppTextInput label="Email" icon="✉" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
            <AppTextInput label="Age" icon="🎂" placeholder="Enter age" keyboardType="number-pad" />
            <View style={styles.passwordWrap}>
              <AppTextInput label="Password" icon="🔒" placeholder="At least 6 characters" secureTextEntry={secure} autoComplete="new-password" />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={secure ? 'Show password' : 'Hide password'}
                onPress={() => setSecure((value) => !value)}
                style={styles.eye}
              >
                <Text>{secure ? 'Show' : 'Hide'}</Text>
              </Pressable>
            </View>
            <AppButton text="Register" onPress={() => {}} />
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
});
