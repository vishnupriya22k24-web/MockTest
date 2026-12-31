import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

export default function AppTextInput({
  label,
  icon,
  style,
  ...props
}) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>
        {icon ? `${icon}  ` : ''}
        {label}
      </Text>
      <TextInput
        style={styles.input}
        placeholderTextColor={mobileTheme.colors.text.muted}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 7,
  },
  label: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 14,
    fontWeight: '800',
  },
  input: {
    minHeight: 52,
    borderWidth: 2,
    borderColor: '#E8E0FF',
    borderRadius: mobileTheme.borderRadius.md,
    backgroundColor: '#FFFFFF',
    color: mobileTheme.colors.text.primary,
    paddingHorizontal: 15,
    fontSize: 16,
  },
});
