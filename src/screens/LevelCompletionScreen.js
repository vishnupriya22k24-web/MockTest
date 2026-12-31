import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

export default function LevelCompletionScreen({ navigation, route }) {
  const {
    stars = 3,
    blockCount = 0,
    concept = 'Programming',
    pathId,
    pathTitle,
    level = 1,
  } = route.params || {};

  const nextLevel = level + 1;

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.card}>
        <View style={styles.confetti}>
          <Text style={styles.confettiText}>✨ ★ 🎉 ★ ✨</Text>
        </View>
        <Text style={styles.robot}>🤖</Text>
        <Text style={styles.title}>Congratulations!</Text>
        <Text style={styles.subtitle}>
          Excellent! You solved the puzzle!
        </Text>

        <View style={styles.stars}>
          {[1, 2, 3].map((star) => (
            <Text
              key={star}
              style={[
                styles.star,
                star <= stars ? styles.starEarned : styles.starEmpty,
              ]}
            >
              ★
            </Text>
          ))}
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{blockCount}</Text>
            <Text style={styles.summaryLabel}>Blocks used</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{stars}</Text>
            <Text style={styles.summaryLabel}>Stars earned</Text>
          </View>
        </View>

        <View style={styles.conceptCard}>
          <Text style={styles.conceptLabel}>CONCEPT LEARNED</Text>
          <Text style={styles.conceptText}>{concept}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            navigation.navigate('CodingPlayground', {
              pathId,
              pathTitle,
              level: nextLevel,
            })
          }
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.primaryText}>Next Level →</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            navigation.navigate('CodingPlayground', {
              pathId,
              pathTitle,
              level,
            })
          }
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryText}>Try Again</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            navigation.navigate('Tabs', { screen: 'Dashboard' })
          }
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryText}>Back to Dashboard</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: mobileTheme.colors.background.primary,
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 470,
    alignItems: 'center',
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  confetti: {
    height: 34,
  },
  confettiText: {
    color: mobileTheme.colors.accent.orange,
    fontSize: 18,
  },
  robot: {
    fontSize: 58,
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 5,
  },
  stars: {
    flexDirection: 'row',
    marginVertical: 12,
  },
  star: {
    fontSize: 44,
    marginHorizontal: 4,
  },
  starEarned: {
    color: '#FFD166',
  },
  starEmpty: {
    color: '#DDD8E8',
  },
  summary: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#F7F8FF',
    padding: 14,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 42,
    backgroundColor: '#DDD8E8',
  },
  summaryValue: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 22,
    fontWeight: '800',
  },
  summaryLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
  },
  conceptCard: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#FFF7D6',
    marginTop: 12,
    padding: 12,
  },
  conceptLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 10,
    fontWeight: '800',
  },
  conceptText: {
    color: mobileTheme.colors.text.primary,
    fontWeight: '800',
    marginTop: 3,
  },
  primaryButton: {
    width: '100%',
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 14,
  },
  pressed: {
    opacity: 0.85,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  secondaryButton: {
    width: '100%',
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
});
