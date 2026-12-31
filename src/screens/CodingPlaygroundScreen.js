import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import { completeLevel } from '../utils/levelProgress';

export default function CodingPlaygroundScreen({ navigation, route }) {
  const { currentUser } = useAuth();
  const [completed, setCompleted] = useState(false);
  const pathId = route.params?.pathId || 'coding-basics';
  const level = route.params?.level || 1;
  const pathTitle = route.params?.pathTitle || 'Coding Basics';
  const levelTitle = route.params?.levelTitle || 'Coding Challenge';

  const finishLevel = async () => {
    if (!currentUser?.id) {
      return;
    }
    await completeLevel(currentUser.id, pathId, level, 3);
    setCompleted(true);
  };

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>{pathTitle}</Text>
            <Text style={styles.title}>Level {level}</Text>
          </View>
          <View style={styles.levelBadge}>
            <Text style={styles.levelBadgeText}>Level {level}</Text>
          </View>
        </View>

        <View style={styles.challengeCard}>
          <Text style={styles.challengeIcon}>💻</Text>
          <Text style={styles.challengeTitle}>{levelTitle}</Text>
          <Text style={styles.challengeText}>
            Arrange the blocks, solve the challenge and help Robo reach the star.
          </Text>
        </View>

        {completed ? (
          <View style={styles.successCard}>
            <Text style={styles.successIcon}>🏆</Text>
            <Text style={styles.successTitle}>Level completed!</Text>
            <Text style={styles.successText}>You earned 3 stars ⭐⭐⭐</Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={finishLevel}
          disabled={completed}
          style={({ pressed }) => [
            styles.completeButton,
            completed && styles.completeButtonDisabled,
            pressed && !completed && styles.pressed,
          ]}
        >
          <Text style={styles.completeText}>
            {completed ? 'Completed' : 'Complete Level'}
          </Text>
        </Pressable>

        {completed ? (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              navigation.navigate('LevelSelection', {
                pathId,
                pathTitle,
              })
            }
            style={styles.nextButton}
          >
            <Text style={styles.nextText}>Back to Levels</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: mobileTheme.colors.background.primary,
  },
  content: {
    padding: 20,
    paddingBottom: 36,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  backText: {
    color: mobileTheme.colors.text.secondary,
    fontWeight: '800',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 12,
    fontWeight: '800',
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: '800',
  },
  levelBadge: {
    borderRadius: 999,
    backgroundColor: '#E8E0FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  levelBadgeText: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  challengeCard: {
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: '#DCF4FC',
    marginTop: 18,
    padding: 24,
  },
  challengeIcon: {
    fontSize: 64,
  },
  challengeTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 10,
    textAlign: 'center',
  },
  challengeText: {
    color: mobileTheme.colors.text.secondary,
    lineHeight: 22,
    marginTop: 8,
    textAlign: 'center',
  },
  successCard: {
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#DCF7E9',
    marginTop: 14,
    padding: 18,
  },
  successIcon: {
    fontSize: 38,
  },
  successTitle: {
    color: mobileTheme.colors.success.dark,
    fontSize: 20,
    fontWeight: '800',
  },
  successText: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 5,
  },
  completeButton: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 14,
  },
  completeButtonDisabled: {
    backgroundColor: mobileTheme.colors.success.main,
  },
  completeText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  nextButton: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 10,
  },
  nextText: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.82,
  },
});
