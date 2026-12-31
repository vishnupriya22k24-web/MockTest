import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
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
import {
  getLevelProgress,
  getPathProgress,
} from '../utils/levelProgress';

const learningPaths = [
  {
    id: 'coding-basics',
    title: 'Coding Basics',
    icon: '🚦',
    levelCount: 5,
    accent: '#E8E0FF',
    concepts: ['Sequential execution', 'Movement blocks'],
  },
  {
    id: 'loops',
    title: 'Loops',
    icon: '🔁',
    levelCount: 5,
    accent: '#DCF4FC',
    concepts: ['Repeat blocks', 'Nested loops'],
  },
  {
    id: 'conditions',
    title: 'Conditions',
    icon: '🔀',
    levelCount: 5,
    accent: '#FFF7D6',
    concepts: ['IF statements', 'IF / ELSE'],
  },
  {
    id: 'functions',
    title: 'Functions',
    icon: '🧩',
    levelCount: 5,
    accent: '#E5FBF8',
    concepts: ['Create functions', 'Reuse code'],
  },
];

export default function ProgressScreen({ navigation }) {
  const { currentUser } = useAuth();
  const [progress, setProgress] = useState({});

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const loadProgress = async () => {
        if (!currentUser?.id) {
          if (active) setProgress({});
          return;
        }
        const saved = await getLevelProgress(currentUser.id);
        if (active) setProgress(saved);
      };
      loadProgress();
      return () => {
        active = false;
      };
    }, [currentUser?.id]),
  );

  const pathResults = learningPaths.map((path) => {
    const result = getPathProgress(progress, path.id, path.levelCount);
    return {
      ...path,
      ...result,
      percentage: Math.round(
        (result.completed / path.levelCount) * 100,
      ),
    };
  });

  const totalLevels = learningPaths.reduce(
    (total, path) => total + path.levelCount,
    0,
  );
  const totalCompleted = pathResults.reduce(
    (total, path) => total + path.completed,
    0,
  );
  const totalStars = pathResults.reduce(
    (total, path) => total + path.stars,
    0,
  );
  const overallPercentage = totalLevels
    ? Math.round((totalCompleted / totalLevels) * 100)
    : 0;
  const bestPath = [...pathResults].sort(
    (left, right) =>
      right.percentage - left.percentage ||
      right.stars - left.stars,
  )[0];

  const learnedConcepts = learningPaths
    .filter((path) =>
      pathResults.find(
        (result) => result.id === path.id && result.completed > 0,
      ),
    )
    .flatMap((path) => path.concepts);

  const recentActivities = Object.entries(progress)
    .filter(([, value]) => value.completed)
    .sort(([, left], [, right]) => {
      const leftTime = new Date(left.lastCompletedAt || 0).getTime();
      const rightTime = new Date(right.lastCompletedAt || 0).getTime();
      return rightTime - leftTime;
    })
    .slice(0, 5)
    .map(([key, value]) => {
      const [pathId, levelText] = key.split(/-(\d+)$/);
      const path = learningPaths.find((item) => item.id === pathId);
      return {
        title: `${path?.title || 'Coding'} • Level ${levelText}`,
        stars: value.stars || 0,
      };
    });

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
          <Text style={styles.title}>My Progress</Text>
          <Text style={styles.subtitle}>
            Your coding adventure at a glance.
          </Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#E8E0FF' }]}>
            <Text style={styles.statIcon}>🏁</Text>
            <Text style={styles.statValue}>{totalCompleted}</Text>
            <Text style={styles.statLabel}>Levels completed</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#FFF7D6' }]}>
            <Text style={styles.statIcon}>⭐</Text>
            <Text style={styles.statValue}>{totalStars}</Text>
            <Text style={styles.statLabel}>Stars collected</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E5FBF8' }]}>
            <Text style={styles.statIcon}>📈</Text>
            <Text style={styles.statValue}>{overallPercentage}%</Text>
            <Text style={styles.statLabel}>Overall complete</Text>
          </View>
        </View>

        <View style={styles.overallCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Overall progress</Text>
            <Text style={styles.percentageText}>{overallPercentage}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${overallPercentage}%` },
              ]}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Learning paths</Text>
          {pathResults.map((path) => (
            <View key={path.id} style={styles.pathCard}>
              <View
                style={[
                  styles.pathIcon,
                  { backgroundColor: path.accent },
                ]}
              >
                <Text style={styles.pathIconText}>{path.icon}</Text>
              </View>
              <View style={styles.pathCopy}>
                <View style={styles.pathHeader}>
                  <Text style={styles.pathTitle}>{path.title}</Text>
                  <Text style={styles.pathPercentage}>
                    {path.completed}/{path.levelCount}
                  </Text>
                </View>
                <View style={styles.smallTrack}>
                  <View
                    style={[
                      styles.smallFill,
                      { width: `${path.percentage}%` },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance</Text>
          <View style={styles.performanceCard}>
            <View style={styles.performanceIcon}>
              <Text style={styles.performanceIconText}>🏆</Text>
            </View>
            <View style={styles.performanceCopy}>
              <Text style={styles.performanceLabel}>Best performance</Text>
              <Text style={styles.performanceValue}>
                {bestPath?.percentage
                  ? `${bestPath.title} • ${bestPath.percentage}%`
                  : 'Complete a level to start your streak'}
              </Text>
              <Text style={styles.performanceStars}>
                {bestPath?.stars ? `${bestPath.stars} stars earned` : 'No stars yet'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent activities</Text>
          {recentActivities.length ? (
            recentActivities.map((activity, index) => (
              <View key={`${activity.title}-${index}`} style={styles.activityCard}>
                <View style={styles.activityIcon}>
                  <Text style={styles.activityIconText}>✓</Text>
                </View>
                <View style={styles.activityCopy}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityStars}>
                    {'★'.repeat(activity.stars)}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                Complete a level to see your recent activities.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Programming concepts learned</Text>
          <View style={styles.conceptGrid}>
            {learnedConcepts.length ? (
              [...new Set(learnedConcepts)].map((concept) => (
                <View key={concept} style={styles.conceptChip}>
                  <Text style={styles.conceptText}>{concept}</Text>
                </View>
              ))
            ) : (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyText}>
                  Concepts unlock as you complete levels.
                </Text>
              </View>
            )}
          </View>
        </View>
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
  header: {
    marginBottom: 18,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  backText: {
    color: mobileTheme.colors.text.secondary,
    fontWeight: '800',
  },
  title: {
    color: mobileTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statCard: {
    flex: 1,
    minHeight: 118,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    paddingHorizontal: 6,
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    color: mobileTheme.colors.text.primary,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 5,
  },
  statLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 11,
    textAlign: 'center',
  },
  overallCard: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 19,
    fontWeight: '800',
  },
  percentageText: {
    color: mobileTheme.colors.primary.dark,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    overflow: 'hidden',
    borderRadius: 999,
    backgroundColor: '#EEEAF7',
    marginTop: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: mobileTheme.colors.accent.turquoise,
  },
  section: {
    marginTop: 18,
  },
  pathCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    padding: 10,
  },
  pathIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  pathIconText: {
    fontSize: 24,
  },
  pathCopy: {
    flex: 1,
    marginLeft: 12,
  },
  pathHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pathTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  pathPercentage: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  smallTrack: {
    height: 7,
    overflow: 'hidden',
    borderRadius: 999,
    backgroundColor: '#EEEAF7',
    marginTop: 8,
  },
  smallFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: mobileTheme.colors.primary.light,
  },
  performanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#FFF7D6',
    marginTop: 8,
    padding: 14,
  },
  performanceIcon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  performanceIconText: {
    fontSize: 28,
  },
  performanceCopy: {
    flex: 1,
    marginLeft: 12,
  },
  performanceLabel: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 11,
  },
  performanceValue: {
    color: mobileTheme.colors.text.primary,
    fontWeight: '800',
    marginTop: 2,
  },
  performanceStars: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 12,
    marginTop: 3,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    padding: 12,
  },
  activityIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#DCF7E9',
  },
  activityIconText: {
    color: mobileTheme.colors.success.dark,
    fontWeight: '800',
  },
  activityCopy: {
    flex: 1,
    marginLeft: 10,
  },
  activityTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  activityStars: {
    color: '#F5A623',
    marginTop: 3,
  },
  emptyCard: {
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    padding: 16,
  },
  emptyText: {
    color: mobileTheme.colors.text.secondary,
    textAlign: 'center',
  },
  conceptGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  conceptChip: {
    borderRadius: 999,
    backgroundColor: '#E8E0FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  conceptText: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 12,
    fontWeight: '800',
  },
});
