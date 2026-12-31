import React from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';

const learningPaths = [
  {
    id: 'coding-basics',
    title: 'Coding Basics',
    illustration: '🚦',
    description: 'Learn start, end and how blocks create a clear sequence.',
    difficulty: 'Beginner',
    levels: 6,
    completion: 68,
    topics: ['Start & End', 'Movement blocks', 'Sequential execution'],
    accent: '#E8E0FF',
  },
  {
    id: 'loops',
    title: 'Loops',
    illustration: '🔁',
    description: 'Repeat actions efficiently and discover nested loops.',
    difficulty: 'Easy',
    levels: 5,
    completion: 40,
    topics: ['Repeat blocks', 'Repeated actions', 'Nested loops'],
    accent: '#DCF4FC',
  },
  {
    id: 'conditions',
    title: 'Conditions',
    illustration: '🔀',
    description: 'Make decisions using IF and IF/ELSE statements.',
    difficulty: 'Medium',
    levels: 7,
    completion: 18,
    topics: ['IF statements', 'IF / ELSE', 'Decision-making'],
    accent: '#FFF7D6',
  },
  {
    id: 'functions',
    title: 'Functions',
    illustration: '🧩',
    description: 'Create reusable code blocks and call them whenever needed.',
    difficulty: 'Challenge',
    levels: 8,
    completion: 0,
    topics: ['Create functions', 'Call functions', 'Reuse code'],
    accent: '#E5FBF8',
  },
];

export default function LearningPathsScreen({ navigation }) {
  const openLevels = (path) => {
    navigation.navigate('LevelSelection', {
      pathId: path.id,
      pathTitle: path.title,
    });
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

        <Text style={styles.eyebrow}>CHOOSE YOUR ADVENTURE</Text>
        <Text style={styles.title}>Learning Paths</Text>
        <Text style={styles.intro}>
          Build coding skills one playful challenge at a time.
        </Text>

        {learningPaths.map((path) => (
          <View key={path.id} style={[styles.card, { backgroundColor: path.accent }]}>
            <View style={styles.cardHeader}>
              <View style={styles.illustration}>
                <Text style={styles.illustrationText}>{path.illustration}</Text>
              </View>
              <View style={styles.difficulty}>
                <Text style={styles.difficultyText}>{path.difficulty}</Text>
              </View>
            </View>

            <Text style={styles.cardTitle}>{path.title}</Text>
            <Text style={styles.description}>{path.description}</Text>

            <View style={styles.topicList}>
              {path.topics.map((topic) => (
                <View key={topic} style={styles.topic}>
                  <Text style={styles.topicCheck}>✓</Text>
                  <Text style={styles.topicText}>{topic}</Text>
                </View>
              ))}
            </View>

            <View style={styles.progressHeader}>
              <Text style={styles.levelCount}>{path.levels} levels</Text>
              <Text style={styles.percentage}>{path.completion}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${path.completion}%` },
                ]}
              />
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => openLevels(path)}
              style={({ pressed }) => [
                styles.startButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.startText}>
                {path.completion > 0 ? 'Continue Learning' : 'Start Learning'}
              </Text>
              <Text style={styles.startArrow}>→</Text>
            </Pressable>
          </View>
        ))}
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
  eyebrow: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 12,
    fontWeight: '800',
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
  },
  intro: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 16,
    marginTop: 4,
    marginBottom: 18,
  },
  card: {
    borderRadius: 24,
    marginBottom: 16,
    padding: 18,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  illustration: {
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#FFFFFF',
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.78)',
  },
  illustrationText: {
    fontSize: 38,
  },
  difficulty: {
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  difficultyText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 12,
    fontWeight: '800',
  },
  cardTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 14,
  },
  description: {
    color: mobileTheme.colors.text.secondary,
    lineHeight: 21,
    marginTop: 5,
  },
  topicList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  topic: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.82)',
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  topicCheck: {
    color: mobileTheme.colors.success.dark,
    fontSize: 12,
    fontWeight: '800',
    marginRight: 5,
  },
  topicText: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  levelCount: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  percentage: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 13,
    fontWeight: '800',
  },
  progressTrack: {
    height: 9,
    overflow: 'hidden',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.82)',
    marginTop: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: mobileTheme.colors.accent.turquoise,
  },
  startButton: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: mobileTheme.colors.primary.main,
    marginTop: 14,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  startText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  startArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    marginLeft: 8,
  },
});
