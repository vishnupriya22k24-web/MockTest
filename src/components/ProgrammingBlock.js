import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function ProgrammingBlock({ block, onPress, disabled = false, compact = false, number }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={block.label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.block,
        { backgroundColor: block.color },
        compact && styles.compact,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {number ? (
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{number}</Text>
        </View>
      ) : null}
      <Text style={styles.icon}>{block.icon}</Text>
      <Text style={[styles.label, compact && styles.compactLabel]} numberOfLines={2}>
        {block.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  block: {
    width: 108,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderRadius: 16,
  },
  compact: {
    width: 92,
    height: 96,
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  numberBadge: {
    position: 'absolute',
    left: 7,
    top: 5,
  },
  numberText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  icon: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4,
    textAlign: 'center',
  },
  compactLabel: {
    fontSize: 10,
  },
});
