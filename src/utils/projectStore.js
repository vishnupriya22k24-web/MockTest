import AsyncStorage from '@react-native-async-storage/async-storage';

const GALLERY_KEY = '@littlecoders/class-gallery';

export const getProjectKey = (userId) =>
  `@littlecoders/projects/${userId || 'guest'}`;

export const loadStudentProjects = async (userId) => {
  if (!userId) {
    return [];
  }
  try {
    const json = await AsyncStorage.getItem(getProjectKey(userId));
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
};

export const saveStudentProjects = async (userId, projects) => {
  if (!userId) {
    throw new Error('A signed-in student is required.');
  }
  await AsyncStorage.setItem(
    getProjectKey(userId),
    JSON.stringify(projects),
  );
};

export const loadClassGallery = async () => {
  try {
    const json = await AsyncStorage.getItem(GALLERY_KEY);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
};

export const saveClassGallery = async (projects) => {
  await AsyncStorage.setItem(GALLERY_KEY, JSON.stringify(projects));
};

export const createProject = ({
  title,
  description,
  concept,
  blocks = [],
}) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  title: title.trim(),
  description: description.trim(),
  concept,
  blocks,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  published: false,
});
