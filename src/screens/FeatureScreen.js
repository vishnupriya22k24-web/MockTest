import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

export default function FeatureScreen({ navigation, title, subtitle, icon, accent }) {
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <View style={[styles.card, { backgroundColor: accent }]}>
          <Text style={styles.icon}>{icon}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate('Tabs', { screen: 'Dashboard' })}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Back to dashboard</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: mobileTheme.colors.background.primary },
  content: { flex: 1, padding: 20 },
  back: { color: mobileTheme.colors.text.secondary, fontWeight: '800', marginBottom: 20 },
  card: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    padding: 24,
  },
  icon: { fontSize: 72, marginBottom: 16 },
  title: { color: mobileTheme.colors.text.primary, fontSize: 34, textAlign: 'center', fontWeight: '800' },
  subtitle: { color: mobileTheme.colors.text.secondary, fontSize: 17, textAlign: 'center', lineHeight: 24, marginVertical: 16 },
  button: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  buttonText: { color: mobileTheme.colors.primary.dark, fontWeight: '800' },
});
