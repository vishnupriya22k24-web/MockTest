import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegistrationScreen from '../screens/RegistrationScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack({ onAuthenticated }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        contentStyle: { backgroundColor: '#F7F8FF' },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login">
        {(props) => (
          <LoginScreen {...props} onAuthenticated={onAuthenticated} />
        )}
      </Stack.Screen>
      <Stack.Screen name="Registration">
        {(props) => (
          <RegistrationScreen {...props} onAuthenticated={onAuthenticated} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
