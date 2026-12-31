import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';

export default function SettingsScreen() {
  const { logout, authError } = useAuth();
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your LittleCoders account.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={logout}
          style={({ pressed }) => [styles.logout, pressed && styles.pressed]}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
        {authError ? <Text style={styles.error}>{authError}</Text> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary, padding: 20 },
  card: { borderRadius: 32, backgroundColor: '#FFFFFF', padding: 24 },
  title: { color: mobileTheme.colors.text.primary, fontSize: 32, fontWeight: '800' },
  subtitle: { color: mobileTheme.colors.text.secondary, marginTop: 8, marginBottom: 24 },
  logout: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: mobileTheme.colors.error.light,
  },
  pressed: { opacity: 0.82 },
  logoutText: { color: mobileTheme.colors.error.dark, fontWeight: '800' },
  error: { color: mobileTheme.colors.error.dark, marginTop: 12, textAlign: 'center' },
});
