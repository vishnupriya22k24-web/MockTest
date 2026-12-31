import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLevelProgress, getPathProgress } from './levelProgress';

export const getAchievementsKey = (userId) =>
  `@littlecoders/achievements/${userId || 'guest'}`;

export const badgeDefinitions = [
  {
    id: 'first-steps',
    title: 'First Steps',
    icon: '👣',
    description: 'Complete your first coding level.',
    requirement: '1 level',
  },
  {
    id: 'loop-master',
    title: 'Loop Master',
    icon: '🔁',
    description: 'Complete every level in Loops.',
    requirement: 'Loops 100%',
  },
  {
    id: 'decision-maker',
    title: 'Decision Maker',
    icon: '🔀',
    description: 'Complete every level in Conditions.',
    requirement: 'Conditions 100%',
  },
  {
    id: 'function-maker',
    title: 'Function Maker',
    icon: '🧩',
    description: 'Complete every level in Functions.',
    requirement: 'Functions 100%',
  },
  {
    id: 'puzzle-solver',
    title: 'Puzzle Solver',
    icon: '🧠',
    description: 'Complete 10 puzzles across any paths.',
    requirement: '10 puzzles',
  },
  {
    id: 'coding-champion',
    title: 'Coding Champion',
    icon: '🏆',
    description: 'Complete all 20 programming levels.',
    requirement: '20 levels',
  },
];

export const getUnlockedBadgeIds = (progress) => {
  const pathCounts = {
    'coding-basics': getPathProgress(progress, 'coding-basics', 5).completed,
    loops: getPathProgress(progress, 'loops', 5).completed,
    conditions: getPathProgress(progress, 'conditions', 5).completed,
    functions: getPathProgress(progress, 'functions', 5).completed,
  };
  const totalCompleted = Object.values(pathCounts).reduce(
    (total, count) => total + count,
    0,
  );

  const unlocked = [];
  if (totalCompleted >= 1) unlocked.push('first-steps');
  if (pathCounts.loops >= 5) unlocked.push('loop-master');
  if (pathCounts.conditions >= 5) unlocked.push('decision-maker');
  if (pathCounts.functions >= 5) unlocked.push('function-maker');
  if (totalCompleted >= 10) unlocked.push('puzzle-solver');
  if (totalCompleted >= 20) unlocked.push('coding-champion');
  return unlocked;
};

export const loadAchievements = async (userId) => {
  if (!userId) {
    return { progress: {}, unlockedIds: [], newlyUnlockedIds: [] };
  }

  const [progress, savedJson] = await Promise.all([
    getLevelProgress(userId),
    AsyncStorage.getItem(getAchievementsKey(userId)),
  ]);
  const previousIds = savedJson ? JSON.parse(savedJson) : [];
  const unlockedIds = getUnlockedBadgeIds(progress);
  const newlyUnlockedIds = unlockedIds.filter(
    (id) => !previousIds.includes(id),
  );

  await AsyncStorage.setItem(
    getAchievementsKey(userId),
    JSON.stringify(unlockedIds),
  );

  return { progress, unlockedIds, newlyUnlockedIds };
};
