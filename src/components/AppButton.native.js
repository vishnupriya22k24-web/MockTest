import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

export default function AppButton({ text, onPress, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: mobileTheme.borderRadius.lg,
    backgroundColor: mobileTheme.colors.primary.main,
  },
  pressed: {
    transform: [{ translateY(2 })],
  },
  disabled: {
    opacity: 0.55,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
