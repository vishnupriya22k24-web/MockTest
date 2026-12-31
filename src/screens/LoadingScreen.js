import React from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

export default function LoadingScreen() {
  return (
    <SafeAreaView style={styles.page}>
      <ActivityIndicator
        size="large"
        color={mobileTheme.colors.primary.main}
        accessibilityLabel="Checking saved login"
      />
      <Text style={styles.text}>Checking your coding adventure...</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: mobileTheme.colors.background.primary,
  },
  text: {
    marginTop: 16,
    color: mobileTheme.colors.text.secondary,
    fontSize: 16,
    fontWeight: '700',
  },
});
