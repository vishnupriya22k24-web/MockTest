import React, { useMemo, useState } from 'react';
import { useCallback } from 'react';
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
import { getLevelProgress } from '../utils/levelProgress';

const levelPaths = [
  {
    id: 'coding-basics',
    title: 'Coding Basics',
    icon: '🚦',
    accent: '#E8E0FF',
    levels: [
      ['Welcome to Coding', 'Meet Start, End and the command blocks.', 'Beginner'],
      ['Take a Step', 'Move the robot one block at a time.', 'Beginner'],
      ['Turn the Corner', 'Use turn blocks to change direction.', 'Beginner'],
      ['Make a Path', 'Place movement blocks in the right order.', 'Intermediate'],
      ['Robot Crossing', 'Guide Robo across the first course.', 'Advanced'],
    ],
  },
  {
    id: 'loops',
    title: 'Loops',
    icon: '🔁',
    accent: '#DCF4FC',
    levels: [
      ['Repeat a Move', 'Use a repeat block for repeated steps.', 'Beginner'],
      ['The Long Road', 'Reduce repeated commands with a loop.', 'Beginner'],
      ['Circle Dance', 'Combine repeats and turn blocks.', 'Intermediate'],
      ['Loop Builder', 'Build a loop with two commands.', 'Intermediate'],
      ['Loop Inside a Loop', 'Use nested loops for a pattern.', 'Advanced'],
    ],
  },
  {
    id: 'conditions',
    title: 'Conditions',
    icon: '🔀',
    accent: '#FFF7D6',
    levels: [
      ['What If?', 'Choose an action with an IF statement.', 'Beginner'],
      ['Two Choices', 'Use IF / ELSE to handle outcomes.', 'Intermediate'],
      ['Sensor Check', 'React when the robot finds an obstacle.', 'Intermediate'],
      ['Smart Robot', 'Combine conditions to make decisions.', 'Advanced'],
      ['Decision Maze', 'Solve a maze using choices and checks.', 'Advanced'],
    ],
  },
  {
    id: 'functions',
    title: 'Functions',
    icon: '🧩',
    accent: '#E5FBF8',
    levels: [
      ['Create a Function', 'Bundle useful steps into a function.', 'Beginner'],
      ['Call It Back', 'Call a function from the main sequence.', 'Intermediate'],
      ['Reusable Steps', 'Reuse one function more than once.', 'Intermediate'],
      ['Function Pattern', 'Combine functions to draw a pattern.', 'Advanced'],
      ['Master Builder', 'Build and reuse a complete solution.', 'Advanced'],
    ],
  },
];

export default function LevelSelectionScreen({ navigation, route }) {
  const { currentUser } = useAuth();
  const selectedPathId = route.params?.pathId;
  const [activePath, setActivePath] = useState(
    selectedPathId ||
      levelPaths[0].id,
  );
  const [progress, setProgress] = useState({});

  const loadProgress = useCallback(async () => {
    if (!currentUser?.id) {
      setProgress({});
      return;
    }
    setProgress(await getLevelProgress(currentUser.id));
  }, [currentUser?.id]);

  useFocusEffect(
    useCallback(() => {
      loadProgress();
    }, [loadProgress]),
  );

  const path = useMemo(
    () =>
      levelPaths.find((item) => item.id === activePath) || levelPaths[0],
    [activePath],
  );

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

        <Text style={styles.eyebrow}>LEVEL MAP</Text>
        <Text style={styles.title}>Choose a Level</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pathTabs}
        >
          {levelPaths.map((item) => {
            const selected = item.id === activePath;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                onPress={() => setActivePath(item.id)}
                style={[
                  styles.pathTab,
                  selected && styles.pathTabSelected,
                  { borderColor: item.accent },
                ]}
              >
                <Text style={styles.pathIcon}>{item.icon}</Text>
                <Text
                  style={[
                    styles.pathTabText,
                    selected && styles.pathTabTextSelected,
                  ]}
                >
                  {item.title}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={[styles.pathBanner, { backgroundColor: path.accent }]}>
          <Text style={styles.pathBannerIcon}>{path.icon}</Text>
          <View style={styles.pathBannerCopy}>
            <Text style={styles.pathBannerTitle}>{path.title}</Text>
            <Text style={styles.pathBannerText}>
              5 levels • {path.levels.length * 3} stars available
            </Text>
          </View>
        </View>

        <View style={styles.levelList}>
          {levelPaths.map((currentPath) => {
            if (currentPath.id !== activePath) {
              return null;
            }

            return currentPath.levels.map(([title, objective, difficulty], index) => {
              const levelNumber = index + 1;
              const levelKey = `${currentPath.id}-${levelNumber}`;
              const levelProgress = progress[levelKey];
              const completed = Boolean(levelProgress?.completed);
              const previousKey = `${currentPath.id}-${levelNumber - 1}`;
              const unlocked =
                levelNumber === 1 ||
                Boolean(progress[previousKey]?.completed);
              const stars = completed ? levelProgress.stars || 0 : 0;

              return (
                <View
                  key={`${currentPath.id}-${index}`}
                  style={[
                    styles.levelCard,
                    unlocked ? styles.levelCardUnlocked : styles.levelCardLocked,
                  ]}
                >
                  <View style={styles.levelNumberWrap}>
                    <Text style={styles.levelNumber}>
                      {unlocked ? levelNumber : '🔒'}
                    </Text>
                  </View>

                  <View style={styles.levelCopy}>
                    <View style={styles.levelHeader}>
                      <Text style={styles.levelTitle}>{title}</Text>
                      <Text style={styles.difficulty}>{difficulty}</Text>
                    </View>
                    <Text style={styles.objective}>{objective}</Text>
                    <View style={styles.rewardRow}>
                      <Text style={styles.rewardLabel}>Reward</Text>
                      <Text style={styles.rewardStars}>
                        {'★'.repeat(stars)}
                        <Text style={styles.emptyStars}>
                          {'☆'.repeat(3 - stars)}
                        </Text>
                      </Text>
                      {completed ? (
                        <Text style={styles.completedStatus}>Completed</Text>
                      ) : (
                        <Text style={styles.pendingStatus}>
                          {unlocked ? 'Not completed' : 'Locked'}
                        </Text>
                      )}
                    </View>
                  </View>

                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !unlocked }}
                    disabled={!unlocked}
                    onPress={() =>
                      navigation.navigate('CodingPlayground', {
                        pathTitle: currentPath.title,
                        pathId: currentPath.id,
                        level: levelNumber,
                        levelTitle: title,
                      })
                    }
                    style={({ pressed }) => [
                      styles.startButton,
                      !unlocked && styles.startButtonLocked,
                      pressed && unlocked && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.startText,
                        !unlocked && styles.startTextLocked,
                      ]}
                    >
                      {completed
                        ? 'Play Again'
                        : unlocked
                          ? 'Start Level'
                          : 'Locked'}
                    </Text>
                  </Pressable>
                </View>
              );
            });
          })}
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
    fontSize: 34,
    fontWeight: '800',
  },
  pathTabs: {
    gap: 8,
    paddingVertical: 16,
  },
  pathTab: {
    minWidth: 124,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
  },
  pathTabSelected: {
    borderColor: mobileTheme.colors.primary.main,
  },
  pathIcon: {
    fontSize: 20,
    marginRight: 7,
  },
  pathTabText: {
    flex: 1,
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: '800',
  },
  pathTabTextSelected: {
    color: mobileTheme.colors.primary.dark,
  },
  pathBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
  },
  pathBannerIcon: {
    fontSize: 36,
  },
  pathBannerCopy: {
    marginLeft: 12,
  },
  pathBannerTitle: {
    color: mobileTheme.colors.text.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  pathBannerText: {
    color: mobileTheme.colors.text.secondary,
    marginTop: 3,
  },
  levelList: {
    gap: 12,
    marginTop: 14,
  },
  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  levelCardUnlocked: {
    borderWidth: 1,
    borderColor: '#E8E0FF',
  },
  levelCardLocked: {
    opacity: 0.68,
  },
  levelNumberWrap: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#F2ECFF',
  },
  levelNumber: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 14,
    fontWeight: '800',
  },
  levelCopy: {
    flex: 1,
    paddingHorizontal: 10,
  },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  levelTitle: {
    flex: 1,
    color: mobileTheme.colors.text.primary,
    fontSize: 15,
    fontWeight: '800',
  },
  difficulty: {
    color: mobileTheme.colors.primary.dark,
    fontSize: 10,
    fontWeight: '800',
  },
  objective: {
    color: mobileTheme.colors.text.secondary,
    fontSize: 12,
    marginTop: 4,
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  rewardLabel: {
    color: mobileTheme.colors.text.muted,
    fontSize: 11,
    marginRight: 6,
  },
  rewardStars: {
    color: '#F5A623',
    fontSize: 12,
  },
  emptyStars: {
    color: '#D7D3E3',
  },
  completedStatus: {
    color: mobileTheme.colors.success.dark,
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 8,
  },
  pendingStatus: {
    color: mobileTheme.colors.text.muted,
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 8,
  },
  startButton: {
    minWidth: 76,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: mobileTheme.colors.primary.main,
  },
  startButtonLocked: {
    backgroundColor: '#F0EEF5',
  },
  startText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  startTextLocked: {
    color: mobileTheme.colors.text.muted,
  },
  pressed: {
    opacity: 0.82,
  },
});
