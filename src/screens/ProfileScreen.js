import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { currentUser } = useAuth();
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>LC</Text>
        </View>
        <Text style={styles.title}>{currentUser?.name || 'Little Coder'}</Text>
        <Text style={styles.subtitle}>@{currentUser?.username || 'coder'} • Level 1 Explorer</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary, padding: 20 },
  card: {
    alignItems: 'center',
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    padding: 32,
  },
  avatar: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 44,
    backgroundColor: mobileTheme.colors.primary.pastel,
  },
  avatarText: { color: mobileTheme.colors.primary.dark, fontSize: 28, fontWeight: '800' },
  title: { color: mobileTheme.colors.text.primary, fontSize: 28, fontWeight: '800', marginTop: 16 },
  subtitle: { color: mobileTheme.colors.text.secondary, marginTop: 6 },
});
