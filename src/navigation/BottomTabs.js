import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

function TabIcon({ label, color }) {
  const icons = {
    Dashboard: '⌂',
    Profile: '☺',
    Settings: '⚙',
  };

  return (
    <Text style={{ color, fontSize: 20, lineHeight: 22 }}>
      {icons[label]}
    </Text>
  );
}

export default function BottomTabs({ onLogout }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#7C5CFC',
        tabBarInactiveTintColor: '#8B879F',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '800', paddingBottom: 4 },
        tabBarStyle: {
          height: 70,
          paddingTop: 8,
          borderTopWidth: 0,
          backgroundColor: '#FFFFFF',
          elevation: 12,
          shadowColor: '#2D2850',
          shadowOpacity: 0.08,
          shadowRadius: 12,
        },
        tabBarIcon: ({ color }) => (
          <TabIcon label={route.name} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Profile">
        {(props) => <ProfileScreen {...props} />}
      </Tab.Screen>
      <Tab.Screen name="Settings">
        {(props) => <SettingsScreen {...props} onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
