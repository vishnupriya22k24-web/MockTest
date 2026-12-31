import AsyncStorage from '@react-native-async-storage/async-storage';

export const getProgressKey = (userId) =>
  `@littlecoders/level-progress/${userId || 'guest'}`;

export const getLevelProgress = async (userId) => {
  try {
    const json = await AsyncStorage.getItem(getProgressKey(userId));
    return json ? JSON.parse(json) : {};
  } catch {
    return {};
  }
};

export const completeLevel = async (userId, pathId, levelNumber, stars = 3) => {
  if (!userId) {
    throw new Error('A signed-in student is required to save progress.');
  }

  const progress = await getLevelProgress(userId);
  const levelKey = `${pathId}-${levelNumber}`;
  const current = progress[levelKey];

  progress[levelKey] = {
    completed: true,
    stars: Math.max(current?.stars || 0, stars),
    completedAt: current?.completedAt || new Date().toISOString(),
    lastCompletedAt: new Date().toISOString(),
  };

  await AsyncStorage.setItem(getProgressKey(userId), JSON.stringify(progress));
  return progress;
};

export const getPathProgress = (progress, pathId, levelCount) => {
  let completed = 0;
  let stars = 0;

  for (let level = 1; level <= levelCount; level += 1) {
    const levelProgress = progress[`${pathId}-${level}`];
    if (levelProgress?.completed) {
      completed += 1;
      stars += levelProgress.stars || 0;
    }
  }

  return { completed, stars };
};
