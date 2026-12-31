import AsyncStorage from '@react-native-async-storage/async-storage';

const getPreferencesKey = (userId) =>
  `@littlecoders/preferences/${userId || 'guest'}`;

export const defaultPreferences = {
  sound: true,
  music: false,
  animations: true,
  theme: 'pastel',
};

export const loadPreferences = async (userId) => {
  if (!userId) {
    return defaultPreferences;
  }
  try {
    const json = await AsyncStorage.getItem(getPreferencesKey(userId));
    return json
      ? { ...defaultPreferences, ...JSON.parse(json) }
      : defaultPreferences;
  } catch {
    return defaultPreferences;
  }
};

export const savePreferences = async (userId, preferences) => {
  if (!userId) {
    return;
  }
  await AsyncStorage.setItem(
    getPreferencesKey(userId),
    JSON.stringify(preferences),
  );
};
