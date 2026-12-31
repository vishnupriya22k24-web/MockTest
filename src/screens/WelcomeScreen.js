import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.content}>
        <Text style={styles.brand}>LittleCoders</Text>
        <Text style={styles.title}>
          Learn coding{'\n'}
          <Text style={styles.accent}>through play!</Text>
        </Text>
        <Text style={styles.intro}>
          Solve colourful puzzles, build clever projects and discover how
          programming brings imagination to life.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Login')}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Log in</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Registration')}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>Sign up</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: mobileTheme.colors.background.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 24,
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 48,
    lineHeight: 54,
    fontWeight: '800',
  },
  accent: {
    color: mobileTheme.colors.primary.main,
  },
  intro: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 18,
    lineHeight: 28,
    marginVertical: 24,
  },
  button: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: mobileTheme.borderRadius.lg,
    backgroundColor: mobileTheme.colors.primary.main,
  },
  secondaryButton: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: mobileTheme.colors.primary.light,
    borderRadius: mobileTheme.borderRadius.lg,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
  },
  secondaryText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 17,
    fontWeight: '800',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.85,
  },
});
