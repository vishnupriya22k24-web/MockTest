import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import {
  defaultPreferences,
  loadPreferences,
  savePreferences,
} from '../utils/preferences';

export default function SettingsScreen({ navigation }) {
  const { currentUser, logout, authError } = useAuth();
  const [preferences, setPreferences] = useState(defaultPreferences);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const load = async () => {
        const saved = await loadPreferences(currentUser?.id);
        if (active) setPreferences(saved);
      };
      load();
      return () => {
        active = false;
      };
    }, [currentUser?.id]),
  );

  const updatePreference = async (key, value) => {
    const next = { ...preferences, [key]: value };
    setPreferences(next);
    await savePreferences(currentUser?.id, next);
  };

  const confirmLogout = () => {
    Alert.alert(
      'Log out?',
      'Your saved progress will stay on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: logout,
        },
      ],
    );
  };

  const renderToggle = (label, icon, key) => (
    <View style={styles.settingRow}>
      <View style={styles.settingLabel}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <Text style={styles.settingText}>{label}</Text>
      </View>
      <Switch
        value={Boolean(preferences[key])}
        onValueChange={(value) => updatePreference(key, value)}
        trackColor={{
          false: '#D7D3E3',
          true: mobileTheme.colors.primary.light,
        }}
        thumbColor={
          preferences[key]
            ? mobileTheme.colors.primary.dark
            : '#FFFFFF'
        }
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Make LittleCoders feel just right.</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          <View style={styles.card}>
            {renderToggle('Sound effects', '🔊', 'sound')}
            {renderToggle('Background music', '🎵', 'music')}
            {renderToggle('Animations', '✨', 'animations')}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Theme preference</Text>
          <View style={styles.themeRow}>
            {[
              ['pastel', '☁️', 'Pastel'],
              ['bright', '🌈', 'Bright'],
              ['calm', '🌙', 'Calm'],
            ].map(([value, icon, label]) => (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => updatePreference('theme', value)}
                style={[
                  styles.themeCard,
                  preferences.theme === value && styles.themeCardSelected,
                ]}
              >
                <Text style={styles.themeIcon}>{icon}</Text>
                <Text
                  style={[
                    styles.themeLabel,
                    preferences.theme === value && styles.themeLabelSelected,
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account information</Text>
          <View style={styles.card}>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Name</Text>
              <Text style={styles.accountValue}>
                {currentUser?.name || 'Little Coder'}
              </Text>
            </View>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Username</Text>
              <Text style={styles.accountValue}>
                @{currentUser?.username || 'coder'}
              </Text>
            </View>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Email</Text>
              <Text style={styles.accountValue}>
                {currentUser?.email || 'Not available'}
              </Text>
            </View>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Age</Text>
              <Text style={styles.accountValue}>
                {currentUser?.age || '—'}
              </Text>
            </View>
          </View>
        </View>

        {authError ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>{authError}</Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={confirmLogout}
          style={({ pressed }) => [
            styles.logout,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  content: { padding: 20, paddingBottom: 36 },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 4,
  },
  section: { marginTop: 18 },
  sectionTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 8,
  },
  card: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
  },
  settingRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEAF7',
  },
  settingLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    width: 28,
    fontSize: 18,
  },
  settingText: {
    color: mobileTheme.colors.text.primary,
    fontWeight: '700',
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  themeCard: {
    flex: 1,
    minHeight: 82,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E8E0FF',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  themeCardSelected: {
    borderColor: mobileTheme.colors.primary.main,
    backgroundColor: '#F2ECFF',
  },
  themeIcon: { fontSize: 24 },
  themeLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 5,
  },
  themeLabelSelected: {
    color: mobileTheme.colors.primary.dark,
  },
  accountRow: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEAF7',
  },
  accountLabel: {
    color: mobileTheme.colors.text.secondary,
  },
  accountValue: {
    maxWidth: '58%',
    color: mobileTheme.colors.text.primary,
    fontWeight: '800',
    textAlign: 'right',
  },
  logout: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#FFE3E2',
    marginTop: 18,
  },
  pressed: { opacity: 0.82 },
  logoutText: {
    color: mobileTheme.colors.error.dark,
    fontWeight: '800',
  },
  errorCard: {
    borderRadius: 12,
    backgroundColor: '#FFE3E2',
    marginTop: 12,
    padding: 12,
  },
  errorText: {
    color: mobileTheme.colors.error.dark,
    textAlign: 'center',
  },
});
