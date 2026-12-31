import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';

import LearningPathsScreen from '../screens/LearningPathsScreen';
import LevelSelectionScreen from '../screens/LevelSelectionScreen';
import CodingPlaygroundScreen from '../screens/CodingPlaygroundScreen';
import ProgressScreen from '../screens/ProgressScreen';
import AchievementsScreen from '../screens/AchievementsScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import GalleryScreen from '../screens/GalleryScreen';
import LevelCompletionScreen from '../screens/LevelCompletionScreen';

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: '#F7F8FF' },
      }}
    >
      <Stack.Screen name="Tabs" component={BottomTabs} />
      <Stack.Screen name="LearningPaths" component={LearningPathsScreen} />
      <Stack.Screen name="LevelSelection" component={LevelSelectionScreen} />
      <Stack.Screen name="CodingPlayground" component={CodingPlaygroundScreen} />
      <Stack.Screen name="Progress" component={ProgressScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
      <Stack.Screen name="Projects" component={ProjectsScreen} />
      <Stack.Screen name="Gallery" component={GalleryScreen} />
      <Stack.Screen name="LevelCompletion" component={LevelCompletionScreen} />
    </Stack.Navigator>
  );
}
