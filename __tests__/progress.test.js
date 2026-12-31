jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  completeLevel,
  getLevelProgress,
  getPathProgress,
  getProgressKey,
} from '../src/utils/levelProgress';
import { getUnlockedBadgeIds } from '../src/utils/achievements';

describe('student progress', () => {
  beforeEach(() => {
    AsyncStorage.getItem.mockResolvedValue(null);
  });

  test('uses a separate key for each student', () => {
    expect(getProgressKey('student-a')).not.toBe(getProgressKey('student-b'));
  });

  test('saves completed levels and stars', async () => {
    await completeLevel('student-a', 'loops', 1, 3);
    expect(AsyncStorage.setItem).toHaveBeenCalled();
  });

  test('does not allow guest progress writes', async () => {
    await expect(completeLevel(null, 'loops', 1, 3)).rejects.toThrow(
      'signed-in student',
    );
  });

  test('calculates path progress', () => {
    const progress = {
      'loops-1': { completed: true, stars: 3 },
      'loops-2': { completed: true, stars: 2 },
    };
    expect(getPathProgress(progress, 'loops', 5)).toEqual({
      completed: 2,
      stars: 5,
    });
  });

  test('returns stored progress', async () => {
    AsyncStorage.getItem.mockResolvedValue(
      JSON.stringify({ 'loops-1': { completed: true, stars: 3 } }),
    );
    await expect(getLevelProgress('student-a')).resolves.toHaveProperty(
      'loops-1.completed',
      true,
    );
  });

  test('unlocks achievements from progress', () => {
    const progress = {
      'coding-basics-1': { completed: true, stars: 3 },
      'loops-1': { completed: true, stars: 3 },
      'loops-2': { completed: true, stars: 3 },
      'loops-3': { completed: true, stars: 3 },
      'loops-4': { completed: true, stars: 3 },
      'loops-5': { completed: true, stars: 3 },
    };
    expect(getUnlockedBadgeIds(progress)).toContain('first-steps');
    expect(getUnlockedBadgeIds(progress)).toContain('loop-master');
  });
});
